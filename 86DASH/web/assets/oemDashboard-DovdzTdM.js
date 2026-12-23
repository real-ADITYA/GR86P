const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/EffectComposer-DmINUfsh.js","assets/CopyShader-BzTUYzf6.js","assets/Pass-DzMjAYN2.js","assets/index-Cst43SzX.js","assets/RenderPass-CdvDyQf9.js","assets/GTAOPass-OHmj2MYv.js","assets/OutputPass-CC3cXSQo.js"])))=>i.map(i=>d[i]);
var Z0=Object.defineProperty;var Wf=s=>{throw TypeError(s)};var J0=(s,e,t)=>e in s?Z0(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var ie=(s,e,t)=>J0(s,typeof e!="symbol"?e+"":e,t),jh=(s,e,t)=>e.has(s)||Wf("Cannot "+t);var x=(s,e,t)=>(jh(s,e,"read from private field"),t?t.call(s):e.get(s)),W=(s,e,t)=>e.has(s)?Wf("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(s):e.set(s,t),H=(s,e,t,n)=>(jh(s,e,"write to private field"),n?n.call(s,t):e.set(s,t),t),nt=(s,e,t)=>(jh(s,e,"access private method"),t);var ss=(s,e,t,n)=>({set _(i){H(s,e,i,t)},get _(){return x(s,e,n)}});import{_ as jl}from"./index-Cst43SzX.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const hf="176",da={ROTATE:0,DOLLY:1,PAN:2},ca={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Q0=0,Xf=1,e_=2,Ag=1,Rg=2,Fi=3,Ti=0,hn=1,cn=2,zs=0,Rr=1,nh=2,$f=3,jf=4,t_=5,ir=100,n_=101,i_=102,s_=103,r_=104,a_=200,o_=201,l_=202,c_=203,ed=204,td=205,h_=206,u_=207,d_=208,f_=209,p_=210,m_=211,g_=212,__=213,v_=214,nd=0,id=1,sd=2,Eo=3,rd=4,ad=5,od=6,ld=7,Cg=0,x_=1,M_=2,Hs=0,y_=1,S_=2,b_=3,uf=4,E_=5,Pg=6,Dg=7,Yf="attached",w_="detached",Lg=300,wo=301,To=302,cd=303,hd=304,Fh=306,Lr=1e3,Si=1001,ih=1002,Mn=1003,Ig=1004,Qo=1005,Rt=1006,Vc=1007,bi=1008,Ai=1009,Ug=1010,Ng=1011,ul=1012,df=1013,Ir=1014,xn=1015,Xn=1016,ff=1017,pf=1018,dl=1020,Fg=35902,Og=1021,Bg=1022,$n=1023,fl=1026,pl=1027,mf=1028,gf=1029,kg=1030,_f=1031,vf=1033,Wc=33776,Xc=33777,$c=33778,jc=33779,ud=35840,dd=35841,fd=35842,pd=35843,md=36196,gd=37492,_d=37496,vd=37808,xd=37809,Md=37810,yd=37811,Sd=37812,bd=37813,Ed=37814,wd=37815,Td=37816,Ad=37817,Rd=37818,Cd=37819,Pd=37820,Dd=37821,Yc=36492,Ld=36494,Id=36495,zg=36283,Ud=36284,Nd=36285,Fd=36286,ml=2300,gl=2301,Yh=2302,qf=2400,Kf=2401,Zf=2402,T_=2500,A_=0,Hg=1,Od=2,R_=3200,C_=3201,xf=0,P_=1,gs="",It="srgb",un="srgb-linear",sh="linear",wt="srgb",zr=7680,Jf=519,D_=512,L_=513,I_=514,Gg=515,U_=516,N_=517,F_=518,O_=519,Bd=35044,Qf="300 es",Yi=2e3,rh=2001;class Fr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ep=1234567;const rl=Math.PI/180,Ao=180/Math.PI;function ri(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[s&255]+an[s>>8&255]+an[s>>16&255]+an[s>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function Je(s,e,t){return Math.max(e,Math.min(t,s))}function Mf(s,e){return(s%e+e)%e}function B_(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function k_(s,e,t){return s!==e?(t-s)/(e-s):0}function al(s,e,t){return(1-t)*s+t*e}function z_(s,e,t,n){return al(s,e,1-Math.exp(-t*n))}function H_(s,e=1){return e-Math.abs(Mf(s,e*2)-e)}function G_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function V_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function W_(s,e){return s+Math.floor(Math.random()*(e-s+1))}function X_(s,e){return s+Math.random()*(e-s)}function $_(s){return s*(.5-Math.random())}function j_(s){s!==void 0&&(ep=s);let e=ep+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Y_(s){return s*rl}function q_(s){return s*Ao}function K_(s){return(s&s-1)===0&&s!==0}function Z_(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function J_(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Q_(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ni(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Mt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Oh={DEG2RAD:rl,RAD2DEG:Ao,generateUUID:ri,clamp:Je,euclideanModulo:Mf,mapLinear:B_,inverseLerp:k_,lerp:al,damp:z_,pingpong:H_,smoothstep:G_,smootherstep:V_,randInt:W_,randFloat:X_,randFloatSpread:$_,seededRandom:j_,degToRad:Y_,radToDeg:q_,isPowerOfTwo:K_,ceilPowerOfTwo:Z_,floorPowerOfTwo:J_,setQuaternionFromProperEuler:Q_,normalize:Mt,denormalize:ni};class Ae{constructor(e=0,t=0){Ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ze{constructor(e,t,n,i,r,a,o,l,c){Ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],_=i[0],f=i[3],m=i[6],y=i[1],b=i[4],v=i[7],R=i[2],E=i[5],A=i[8];return r[0]=a*_+o*y+l*R,r[3]=a*f+o*b+l*E,r[6]=a*m+o*v+l*A,r[1]=c*_+h*y+u*R,r[4]=c*f+h*b+u*E,r[7]=c*m+h*v+u*A,r[2]=d*_+p*y+g*R,r[5]=d*f+p*b+g*E,r[8]=d*m+p*v+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=d*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(qh.makeScale(e,t)),this}rotate(e){return this.premultiply(qh.makeRotation(-e)),this}translate(e,t){return this.premultiply(qh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const qh=new Ze;function Vg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function _l(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ev(){const s=_l("canvas");return s.style.display="block",s}const tp={};function qc(s){s in tp||(tp[s]=!0,console.warn(s))}function tv(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function nv(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function iv(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const np=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ip=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sv(){const s={enabled:!0,workingColorSpace:un,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(i.r=fa(i.r),i.g=fa(i.g),i.b=fa(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===gs?sh:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[un]:{primaries:e,whitePoint:n,transfer:sh,toXYZ:np,fromXYZ:ip,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:np,fromXYZ:ip,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),s}const ht=sv();function Zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Hr;class rv{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hr===void 0&&(Hr=_l("canvas")),Hr.width=e.width,Hr.height=e.height;const i=Hr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Hr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_l("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zi(t[n]/255)*255):t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let av=0;class yf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:av++}),this.uuid=ri(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Kh(i[a].image)):r.push(Kh(i[a]))}else r=Kh(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Kh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?rv.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ov=0;class $t extends Fr{constructor(e=$t.DEFAULT_IMAGE,t=$t.DEFAULT_MAPPING,n=Si,i=Si,r=Rt,a=bi,o=$n,l=Ai,c=$t.DEFAULT_ANISOTROPY,h=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ov++}),this.uuid=ri(),this.name="",this.source=new yf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lr:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case ih:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lr:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case ih:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=Lg;$t.DEFAULT_ANISOTROPY=1;class Qe{constructor(e=0,t=0,n=0,i=1){Qe.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],_=l[2],f=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,v=(p+1)/2,R=(m+1)/2,E=(h+d)/4,A=(u+_)/4,C=(g+f)/4;return b>v&&b>R?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=E/n,r=A/n):v>R?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=E/i,r=C/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=A/r,i=C/r),this.set(n,i,r,t),this}let y=Math.sqrt((f-g)*(f-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(f-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lv extends Fr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth?n.depth:1,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t);const i={width:e,height:t,depth:this.depth};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},n);const r=new $t(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new yf(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ai extends lv{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Wg extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class cv extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ri{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==p||h!==g){let f=1-o;const m=l*d+c*p+h*g+u*_,y=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){const R=Math.sqrt(b),E=Math.atan2(R,m*y);f=Math.sin(f*E)/R,o=Math.sin(o*E)/R}const v=o*y;if(l=l*f+d*v,c=c*f+p*v,h=h*f+g*v,u=u*f+_*v,f===1-o){const R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),p=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sp.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zh.copy(this).projectOnVector(e),this.sub(Zh)}reflect(e){return this.sub(Zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zh=new L,sp=new Ri;class pn{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yl.copy(n.boundingBox)),Yl.applyMatrix4(e.matrixWorld),this.union(Yl)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ko),ql.subVectors(this.max,ko),Gr.subVectors(e.a,ko),Vr.subVectors(e.b,ko),Wr.subVectors(e.c,ko),rs.subVectors(Vr,Gr),as.subVectors(Wr,Vr),Xs.subVectors(Gr,Wr);let t=[0,-rs.z,rs.y,0,-as.z,as.y,0,-Xs.z,Xs.y,rs.z,0,-rs.x,as.z,0,-as.x,Xs.z,0,-Xs.x,-rs.y,rs.x,0,-as.y,as.x,0,-Xs.y,Xs.x,0];return!Jh(t,Gr,Vr,Wr,ql)||(t=[1,0,0,0,1,0,0,0,1],!Jh(t,Gr,Vr,Wr,ql))?!1:(Kl.crossVectors(rs,as),t=[Kl.x,Kl.y,Kl.z],Jh(t,Gr,Vr,Wr,ql))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Pi=[new L,new L,new L,new L,new L,new L,new L,new L],Kn=new L,Yl=new pn,Gr=new L,Vr=new L,Wr=new L,rs=new L,as=new L,Xs=new L,ko=new L,ql=new L,Kl=new L,$s=new L;function Jh(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){$s.fromArray(s,r);const o=i.x*Math.abs($s.x)+i.y*Math.abs($s.y)+i.z*Math.abs($s.z),l=e.dot($s),c=t.dot($s),h=n.dot($s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const hv=new pn,zo=new L,Qh=new L;class Nn{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):hv.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zo.subVectors(e,this.center);const t=zo.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(zo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zo.copy(e.center).add(Qh)),this.expandByPoint(zo.copy(e.center).sub(Qh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Di=new L,eu=new L,Zl=new L,os=new L,tu=new L,Jl=new L,nu=new L;class kl{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){eu.copy(e).add(t).multiplyScalar(.5),Zl.copy(t).sub(e).normalize(),os.copy(this.origin).sub(eu);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Zl),o=os.dot(this.direction),l=-os.dot(Zl),c=os.lengthSq(),h=Math.abs(1-a*a);let u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(eu).addScaledVector(Zl,d),p}intersectSphere(e,t){Di.subVectors(e.center,this.origin);const n=Di.dot(this.direction),i=Di.dot(Di)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,n,i,r){tu.subVectors(t,e),Jl.subVectors(n,e),nu.crossVectors(tu,Jl);let a=this.direction.dot(nu),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;os.subVectors(this.origin,e);const l=o*this.direction.dot(Jl.crossVectors(os,Jl));if(l<0)return null;const c=o*this.direction.dot(tu.cross(os));if(c<0||l+c>a)return null;const h=-o*os.dot(nu);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $e{constructor(e,t,n,i,r,a,o,l,c,h,u,d,p,g,_,f){$e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,d,p,g,_,f)}set(e,t,n,i,r,a,o,l,c,h,u,d,p,g,_,f){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $e().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Xr.setFromMatrixColumn(e,0).length(),r=1/Xr.setFromMatrixColumn(e,1).length(),a=1/Xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,p=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,p=l*u,g=c*h,_=c*u;t[0]=d+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,p=l*u,g=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,p=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-_*u}else if(e.order==="XZY"){const d=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uv,e,dv)}lookAt(e,t,n){const i=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),ls.crossVectors(n,Dn),ls.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),ls.crossVectors(n,Dn)),ls.normalize(),Ql.crossVectors(Dn,ls),i[0]=ls.x,i[4]=Ql.x,i[8]=Dn.x,i[1]=ls.y,i[5]=Ql.y,i[9]=Dn.y,i[2]=ls.z,i[6]=Ql.z,i[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],_=n[6],f=n[10],m=n[14],y=n[3],b=n[7],v=n[11],R=n[15],E=i[0],A=i[4],C=i[8],S=i[12],M=i[1],P=i[5],U=i[9],I=i[13],N=i[2],O=i[6],B=i[10],K=i[14],X=i[3],Z=i[7],ee=i[11],ae=i[15];return r[0]=a*E+o*M+l*N+c*X,r[4]=a*A+o*P+l*O+c*Z,r[8]=a*C+o*U+l*B+c*ee,r[12]=a*S+o*I+l*K+c*ae,r[1]=h*E+u*M+d*N+p*X,r[5]=h*A+u*P+d*O+p*Z,r[9]=h*C+u*U+d*B+p*ee,r[13]=h*S+u*I+d*K+p*ae,r[2]=g*E+_*M+f*N+m*X,r[6]=g*A+_*P+f*O+m*Z,r[10]=g*C+_*U+f*B+m*ee,r[14]=g*S+_*I+f*K+m*ae,r[3]=y*E+b*M+v*N+R*X,r[7]=y*A+b*P+v*O+R*Z,r[11]=y*C+b*U+v*B+R*ee,r[15]=y*S+b*I+v*K+R*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],_=e[7],f=e[11],m=e[15];return g*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*p-n*l*p)+_*(+t*l*p-t*c*d+r*a*d-i*a*p+i*c*h-r*l*h)+f*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+m*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],_=e[13],f=e[14],m=e[15],y=u*f*c-_*d*c+_*l*p-o*f*p-u*l*m+o*d*m,b=g*d*c-h*f*c-g*l*p+a*f*p+h*l*m-a*d*m,v=h*_*c-g*u*c+g*o*p-a*_*p-h*o*m+a*u*m,R=g*u*l-h*_*l-g*o*d+a*_*d+h*o*f-a*u*f,E=t*y+n*b+i*v+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=y*A,e[1]=(_*d*r-u*f*r-_*i*p+n*f*p+u*i*m-n*d*m)*A,e[2]=(o*f*r-_*l*r+_*i*c-n*f*c-o*i*m+n*l*m)*A,e[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*p-n*l*p)*A,e[4]=b*A,e[5]=(h*f*r-g*d*r+g*i*p-t*f*p-h*i*m+t*d*m)*A,e[6]=(g*l*r-a*f*r-g*i*c+t*f*c+a*i*m-t*l*m)*A,e[7]=(a*d*r-h*l*r+h*i*c-t*d*c-a*i*p+t*l*p)*A,e[8]=v*A,e[9]=(g*u*r-h*_*r-g*n*p+t*_*p+h*n*m-t*u*m)*A,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*m+t*o*m)*A,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*A,e[12]=R*A,e[13]=(h*_*i-g*u*i+g*n*d-t*_*d-h*n*f+t*u*f)*A,e[14]=(g*o*i-a*_*i-g*n*l+t*_*l+a*n*f-t*o*f)*A,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*A,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,_=a*h,f=a*u,m=o*u,y=l*c,b=l*h,v=l*u,R=n.x,E=n.y,A=n.z;return i[0]=(1-(_+m))*R,i[1]=(p+v)*R,i[2]=(g-b)*R,i[3]=0,i[4]=(p-v)*E,i[5]=(1-(d+m))*E,i[6]=(f+y)*E,i[7]=0,i[8]=(g+b)*A,i[9]=(f-y)*A,i[10]=(1-(d+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Xr.set(i[0],i[1],i[2]).length();const a=Xr.set(i[4],i[5],i[6]).length(),o=Xr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Zn.copy(this);const c=1/r,h=1/a,u=1/o;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,t.setFromRotationMatrix(Zn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Yi){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let p,g;if(o===Yi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===rh)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Yi){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-r),d=(t+e)*c,p=(n+i)*h;let g,_;if(o===Yi)g=(a+r)*u,_=-2*u;else if(o===rh)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Xr=new L,Zn=new $e,uv=new L(0,0,0),dv=new L(1,1,1),ls=new L,Ql=new L,Dn=new L,rp=new $e,ap=new Ri;class li{constructor(e=0,t=0,n=0,i=li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ap.setFromEuler(this),this.setFromQuaternion(ap,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}li.DEFAULT_ORDER="XYZ";class Xg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let fv=0;const op=new L,$r=new Ri,Li=new $e,ec=new L,Ho=new L,pv=new L,mv=new Ri,lp=new L(1,0,0),cp=new L(0,1,0),hp=new L(0,0,1),up={type:"added"},gv={type:"removed"},jr={type:"childadded",child:null},iu={type:"childremoved",child:null};class Dt extends Fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dt.DEFAULT_UP.clone();const e=new L,t=new li,n=new Ri,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $e},normalMatrix:{value:new Ze}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=Dt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.multiply($r),this}rotateOnWorldAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.premultiply($r),this}rotateX(e){return this.rotateOnAxis(lp,e)}rotateY(e){return this.rotateOnAxis(cp,e)}rotateZ(e){return this.rotateOnAxis(hp,e)}translateOnAxis(e,t){return op.copy(e).applyQuaternion(this.quaternion),this.position.add(op.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lp,e)}translateY(e){return this.translateOnAxis(cp,e)}translateZ(e){return this.translateOnAxis(hp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ec.copy(e):ec.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Ho,ec,this.up):Li.lookAt(ec,Ho,this.up),this.quaternion.setFromRotationMatrix(Li),i&&(Li.extractRotation(i.matrixWorld),$r.setFromRotationMatrix(Li),this.quaternion.premultiply($r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(up),jr.child=e,this.dispatchEvent(jr),jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gv),iu.child=e,this.dispatchEvent(iu),iu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(up),jr.child=e,this.dispatchEvent(jr),jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,e,pv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,mv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?{min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}:void 0,boundingSphere:o.boundingSphere?{radius:o.boundingSphere.radius,center:o.boundingSphere.center.toArray()}:void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Dt.DEFAULT_UP=new L(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jn=new L,Ii=new L,su=new L,Ui=new L,Yr=new L,qr=new L,dp=new L,ru=new L,au=new L,ou=new L,lu=new Qe,cu=new Qe,hu=new Qe;class Wn{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Jn.subVectors(e,t),i.cross(Jn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Jn.subVectors(i,t),Ii.subVectors(n,t),su.subVectors(e,t);const a=Jn.dot(Jn),o=Jn.dot(Ii),l=Jn.dot(su),c=Ii.dot(Ii),h=Ii.dot(su),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(a,Ui.y),l.addScaledVector(o,Ui.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return lu.setScalar(0),cu.setScalar(0),hu.setScalar(0),lu.fromBufferAttribute(e,t),cu.fromBufferAttribute(e,n),hu.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(lu,r.x),a.addScaledVector(cu,r.y),a.addScaledVector(hu,r.z),a}static isFrontFacing(e,t,n,i){return Jn.subVectors(n,t),Ii.subVectors(e,t),Jn.cross(Ii).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),Jn.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Wn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Wn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Wn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Wn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Wn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;Yr.subVectors(i,n),qr.subVectors(r,n),ru.subVectors(e,n);const l=Yr.dot(ru),c=qr.dot(ru);if(l<=0&&c<=0)return t.copy(n);au.subVectors(e,i);const h=Yr.dot(au),u=qr.dot(au);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Yr,a);ou.subVectors(e,r);const p=Yr.dot(ou),g=qr.dot(ou);if(g>=0&&p<=g)return t.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(qr,o);const f=h*g-p*u;if(f<=0&&u-h>=0&&p-g>=0)return dp.subVectors(r,i),o=(u-h)/(u-h+(p-g)),t.copy(i).addScaledVector(dp,o);const m=1/(f+_+d);return a=_*m,o=d*m,t.copy(n).addScaledVector(Yr,a).addScaledVector(qr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const $g={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},tc={h:0,s:0,l:0};function uu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class we{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ht.workingColorSpace){if(e=Mf(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=uu(a,r,e+1/3),this.g=uu(a,r,e),this.b=uu(a,r,e-1/3)}return ht.toWorkingColorSpace(this,i),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){const n=$g[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=fa(e.r),this.g=fa(e.g),this.b=fa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return ht.fromWorkingColorSpace(on.copy(this),e),Math.round(Je(on.r*255,0,255))*65536+Math.round(Je(on.g*255,0,255))*256+Math.round(Je(on.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.fromWorkingColorSpace(on.copy(this),t);const n=on.r,i=on.g,r=on.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.fromWorkingColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=It){ht.fromWorkingColorSpace(on.copy(this),e);const t=on.r,n=on.g,i=on.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+t,cs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(cs),e.getHSL(tc);const n=al(cs.h,tc.h,t),i=al(cs.s,tc.s,t),r=al(cs.l,tc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new we;we.NAMES=$g;let _v=0;class Yn extends Fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_v++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=Rr,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ed,this.blendDst=td,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=Eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zr,this.stencilZFail=zr,this.stencilZPass=zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rr&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ed&&(n.blendSrc=this.blendSrc),this.blendDst!==td&&(n.blendDst=this.blendDst),this.blendEquation!==ir&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Eo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Rn extends Yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Cg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ji=vv();function vv(){const s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function xv(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Je(s,-65504,65504),ji.floatView[0]=s;const e=ji.uint32View[0],t=e>>23&511;return ji.baseTable[t]+((e&8388607)>>ji.shiftTable[t])}function Mv(s){const e=s>>10;return ji.uint32View[0]=ji.mantissaTable[ji.offsetTable[e]+(s&1023)]+ji.exponentTable[e],ji.floatView[0]}class el{static toHalfFloat(e){return xv(e)}static fromHalfFloat(e){return Mv(e)}}const Ht=new L,nc=new Ae;let yv=0;class pt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bd,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nc.fromBufferAttribute(this,t),nc.applyMatrix3(e),this.setXY(t,nc.x,nc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bd&&(e.usage=this.usage),e}}class jg extends pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Yg extends pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ot extends pt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Sv=0;const On=new $e,du=new Dt,Kr=new L,Ln=new pn,Go=new pn,Kt=new L;class Ut extends Fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sv++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vg(e)?Yg:jg)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return du.lookAt(e),du.updateMatrix(),this.applyMatrix4(du.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ot(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Go.setFromBufferAttribute(o),this.morphTargetsRelative?(Kt.addVectors(Ln.min,Go.min),Ln.expandByPoint(Kt),Kt.addVectors(Ln.max,Go.max),Ln.expandByPoint(Kt)):(Ln.expandByPoint(Go.min),Ln.expandByPoint(Go.max))}Ln.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Kt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Kt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Kt.fromBufferAttribute(o,c),l&&(Kr.fromBufferAttribute(e,c),Kt.add(Kr)),i=Math.max(i,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new L,l[C]=new L;const c=new L,h=new L,u=new L,d=new Ae,p=new Ae,g=new Ae,_=new L,f=new L;function m(C,S,M){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),p.sub(d),g.sub(d);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),o[C].add(_),o[S].add(_),o[M].add(_),l[C].add(f),l[S].add(f),l[M].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,S=y.length;C<S;++C){const M=y[C],P=M.start,U=M.count;for(let I=P,N=P+U;I<N;I+=3)m(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const b=new L,v=new L,R=new L,E=new L;function A(C){R.fromBufferAttribute(i,C),E.copy(R);const S=o[C];b.copy(S),b.sub(R.multiplyScalar(R.dot(S))).normalize(),v.crossVectors(E,S);const P=v.dot(l[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,P)}for(let C=0,S=y.length;C<S;++C){const M=y[C],P=M.start,U=M.count;for(let I=P,N=P+U;I<N;I+=3)A(e.getX(I+0)),A(e.getX(I+1)),A(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const i=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),_=e.getX(d+1),f=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let m=0;m<h;m++)d[g++]=c[p++]}return new pt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ut,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fp=new $e,js=new kl,ic=new Nn,pp=new L,sc=new L,rc=new L,ac=new L,fu=new L,oc=new L,mp=new L,lc=new L;class St extends Dt{constructor(e=new Ut,t=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){oc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(fu.fromBufferAttribute(u,e),a?oc.addScaledVector(fu,h):oc.addScaledVector(fu.sub(t),h))}t.add(oc)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(r),js.copy(e.ray).recast(e.near),!(ic.containsPoint(js.origin)===!1&&(js.intersectSphere(ic,pp)===null||js.origin.distanceToSquared(pp)>(e.far-e.near)**2))&&(fp.copy(r).invert(),js.copy(e.ray).applyMatrix4(fp),!(n.boundingBox!==null&&js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,js)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const f=d[g],m=a[f.materialIndex],y=Math.max(f.start,p.start),b=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let v=y,R=b;v<R;v+=3){const E=o.getX(v),A=o.getX(v+1),C=o.getX(v+2);i=cc(this,m,e,n,c,h,u,E,A,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let f=g,m=_;f<m;f+=3){const y=o.getX(f),b=o.getX(f+1),v=o.getX(f+2);i=cc(this,a,e,n,c,h,u,y,b,v),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const f=d[g],m=a[f.materialIndex],y=Math.max(f.start,p.start),b=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let v=y,R=b;v<R;v+=3){const E=v,A=v+1,C=v+2;i=cc(this,m,e,n,c,h,u,E,A,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let f=g,m=_;f<m;f+=3){const y=f,b=f+1,v=f+2;i=cc(this,a,e,n,c,h,u,y,b,v),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}}}function bv(s,e,t,n,i,r,a,o){let l;if(e.side===hn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Ti,o),l===null)return null;lc.copy(o),lc.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(lc);return c<t.near||c>t.far?null:{distance:c,point:lc.clone(),object:s}}function cc(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,sc),s.getVertexPosition(l,rc),s.getVertexPosition(c,ac);const h=bv(s,e,t,n,sc,rc,ac,mp);if(h){const u=new L;Wn.getBarycoord(mp,sc,rc,ac,u),i&&(h.uv=Wn.getInterpolatedAttribute(i,o,l,c,u,new Ae)),r&&(h.uv1=Wn.getInterpolatedAttribute(r,o,l,c,u,new Ae)),a&&(h.normal=Wn.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new L,materialIndex:0};Wn.getNormal(sc,rc,ac,d.normal),h.face=d,h.barycoord=u}return h}class Io extends Ut{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(u,2));function g(_,f,m,y,b,v,R,E,A,C,S){const M=v/A,P=R/C,U=v/2,I=R/2,N=E/2,O=A+1,B=C+1;let K=0,X=0;const Z=new L;for(let ee=0;ee<B;ee++){const ae=ee*P-I;for(let de=0;de<O;de++){const Pe=de*M-U;Z[_]=Pe*y,Z[f]=ae*b,Z[m]=N,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[f]=0,Z[m]=E>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(de/A),u.push(1-ee/C),K+=1}}for(let ee=0;ee<C;ee++)for(let ae=0;ae<A;ae++){const de=d+ae+O*ee,Pe=d+ae+O*(ee+1),z=d+(ae+1)+O*(ee+1),ne=d+(ae+1)+O*ee;l.push(de,Pe,ne),l.push(Pe,z,ne),X+=6}o.addGroup(p,X,S),p+=X,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Io(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ro(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function gn(s){const e={};for(let t=0;t<s.length;t++){const n=Ro(s[t]);for(const i in n)e[i]=n[i]}return e}function Ev(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function qg(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const Bh={clone:Ro,merge:gn};var wv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class dn extends Yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wv,this.fragmentShader=Tv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ro(e.uniforms),this.uniformsGroups=Ev(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Kg extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Yi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hs=new L,gp=new Ae,_p=new Ae;class ln extends Kg{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(rl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(rl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,gp,_p),t.subVectors(_p,gp)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(rl*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Zr=-90,Jr=1;class Av extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ln(Zr,Jr,e,t);i.layers=this.layers,this.add(i);const r=new ln(Zr,Jr,e,t);r.layers=this.layers,this.add(r);const a=new ln(Zr,Jr,e,t);a.layers=this.layers,this.add(a);const o=new ln(Zr,Jr,e,t);o.layers=this.layers,this.add(o);const l=new ln(Zr,Jr,e,t);l.layers=this.layers,this.add(l);const c=new ln(Zr,Jr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Yi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===rh)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Zg extends $t{constructor(e=[],t=wo,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Rv extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Zg(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Rt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Io(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:Ro(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:zs});r.uniforms.tEquirect.value=t;const a=new St(i,r),o=t.minFilter;return t.minFilter===bi&&(t.minFilter=Rt),new Av(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}class Jt extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cv={type:"move"};class pu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const f=t.getJointPose(_,n),m=this._getHandJoint(c,_);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cv)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Ji{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new we(e),this.near=t,this.far=n}clone(){return new Ji(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class vl extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Sf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bd,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const mn=new L;class Un{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ni(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Un(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Jg extends Yn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Qr;const Vo=new L,ea=new L,ta=new L,na=new Ae,Wo=new Ae,Qg=new $e,hc=new L,Xo=new L,uc=new L,vp=new Ae,mu=new Ae,xp=new Ae;class Pv extends Dt{constructor(e=new Jg){if(super(),this.isSprite=!0,this.type="Sprite",Qr===void 0){Qr=new Ut;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Sf(t,5);Qr.setIndex([0,1,2,0,2,3]),Qr.setAttribute("position",new Un(n,3,0,!1)),Qr.setAttribute("uv",new Un(n,2,3,!1))}this.geometry=Qr,this.material=e,this.center=new Ae(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ea.setFromMatrixScale(this.matrixWorld),Qg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ta.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ea.multiplyScalar(-ta.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;dc(hc.set(-.5,-.5,0),ta,a,ea,i,r),dc(Xo.set(.5,-.5,0),ta,a,ea,i,r),dc(uc.set(.5,.5,0),ta,a,ea,i,r),vp.set(0,0),mu.set(1,0),xp.set(1,1);let o=e.ray.intersectTriangle(hc,Xo,uc,!1,Vo);if(o===null&&(dc(Xo.set(-.5,.5,0),ta,a,ea,i,r),mu.set(0,1),o=e.ray.intersectTriangle(hc,uc,Xo,!1,Vo),o===null))return;const l=e.ray.origin.distanceTo(Vo);l<e.near||l>e.far||t.push({distance:l,point:Vo.clone(),uv:Wn.getInterpolation(Vo,hc,Xo,uc,vp,mu,xp,new Ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function dc(s,e,t,n,i,r){na.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Wo.x=r*na.x-i*na.y,Wo.y=i*na.x+r*na.y):Wo.copy(na),s.copy(e),s.x+=Wo.x,s.y+=Wo.y,s.applyMatrix4(Qg)}const Mp=new L,yp=new Qe,Sp=new Qe,Dv=new L,bp=new $e,fc=new L,gu=new Nn,Ep=new $e,_u=new kl;class Lv extends St{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yf,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fc),this.boundingBox.expandByPoint(fc)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fc),this.boundingSphere.expandByPoint(fc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gu.copy(this.boundingSphere),gu.applyMatrix4(i),e.ray.intersectsSphere(gu)!==!1&&(Ep.copy(i).invert(),_u.copy(e.ray).applyMatrix4(Ep),!(this.boundingBox!==null&&_u.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,_u)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Qe,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===w_?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;yp.fromBufferAttribute(i.attributes.skinIndex,e),Sp.fromBufferAttribute(i.attributes.skinWeight,e),Mp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Sp.getComponent(r);if(a!==0){const o=yp.getComponent(r);bp.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Dv.copy(Mp).applyMatrix4(bp),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class e0 extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class kh extends $t{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Mn,h=Mn,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const wp=new $e,Iv=new $e;class bf{constructor(e=[],t=[]){this.uuid=ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Iv;wp.multiplyMatrices(o,t[r]),wp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new bf(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new kh(t,e,e,$n,xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new e0),this.bones.push(a),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class kd extends pt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ia=new $e,Tp=new $e,pc=[],Ap=new pn,Uv=new $e,$o=new St,jo=new Nn;class Nv extends St{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new kd(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Uv)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ia),Ap.copy(e.boundingBox).applyMatrix4(ia),this.boundingBox.union(Ap)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ia),jo.copy(e.boundingSphere).applyMatrix4(ia),this.boundingSphere.union(jo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if($o.geometry=this.geometry,$o.material=this.material,$o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(n),e.ray.intersectsSphere(jo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ia),Tp.multiplyMatrices(n,ia),$o.matrixWorld=Tp,$o.raycast(e,pc);for(let a=0,o=pc.length;a<o;a++){const l=pc[a];l.instanceId=r,l.object=this,t.push(l)}pc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new kd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new kh(new Float32Array(i*this.count),i,this.count,mf,xn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const vu=new L,Fv=new L,Ov=new Ze;class ms{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=vu.subVectors(n,t).cross(Fv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(vu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Ov.getNormalMatrix(e),i=this.coplanarPoint(vu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ys=new Nn,mc=new L;class Ef{constructor(e=new ms,t=new ms,n=new ms,i=new ms,r=new ms,a=new ms){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yi){const n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],p=i[8],g=i[9],_=i[10],f=i[11],m=i[12],y=i[13],b=i[14],v=i[15];if(n[0].setComponents(l-r,d-c,f-p,v-m).normalize(),n[1].setComponents(l+r,d+c,f+p,v+m).normalize(),n[2].setComponents(l+a,d+h,f+g,v+y).normalize(),n[3].setComponents(l-a,d-h,f-g,v-y).normalize(),n[4].setComponents(l-o,d-u,f-_,v-b).normalize(),t===Yi)n[5].setComponents(l+o,d+u,f+_,v+b).normalize();else if(t===rh)n[5].setComponents(o,u,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(e){return Ys.center.set(0,0,0),Ys.radius=.7071067811865476,Ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(mc.x=i.normal.x>0?e.max.x:e.min.x,mc.y=i.normal.y>0?e.max.y:e.min.y,mc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(mc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Oi extends Yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ah=new L,oh=new L,Rp=new $e,Yo=new kl,gc=new Nn,xu=new L,Cp=new L;class wf extends Dt{constructor(e=new Ut,t=new Oi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ah.fromBufferAttribute(t,i-1),oh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ah.distanceTo(oh);e.setAttribute("lineDistance",new Ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(i),gc.radius+=r,e.ray.intersectsSphere(gc)===!1)return;Rp.copy(i).invert(),Yo.copy(e.ray).applyMatrix4(Rp);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,f=g-1;_<f;_+=c){const m=h.getX(_),y=h.getX(_+1),b=_c(this,e,Yo,l,m,y,_);b&&t.push(b)}if(this.isLineLoop){const _=h.getX(g-1),f=h.getX(p),m=_c(this,e,Yo,l,_,f,g-1);m&&t.push(m)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=p,f=g-1;_<f;_+=c){const m=_c(this,e,Yo,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){const _=_c(this,e,Yo,l,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function _c(s,e,t,n,i,r,a){const o=s.geometry.attributes.position;if(ah.fromBufferAttribute(o,i),oh.fromBufferAttribute(o,r),t.distanceSqToSegment(ah,oh,xu,Cp)>n)return;xu.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(xu);if(!(c<e.near||c>e.far))return{distance:c,point:Cp.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Pp=new L,Dp=new L;class pi extends wf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Pp.fromBufferAttribute(t,i),Dp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Pp.distanceTo(Dp);e.setAttribute("lineDistance",new Ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Bv extends wf{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class t0 extends Yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Lp=new $e,zd=new kl,vc=new Nn,xc=new L;class n0 extends Dt{constructor(e=new Ut,t=new t0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(i),vc.radius+=r,e.ray.intersectsSphere(vc)===!1)return;Lp.copy(i).invert(),zd.copy(e.ray).applyMatrix4(Lp);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,_=p;g<_;g++){const f=c.getX(g);xc.fromBufferAttribute(u,f),Ip(xc,f,l,i,e,t,this)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,_=p;g<_;g++)xc.fromBufferAttribute(u,g),Ip(xc,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ip(s,e,t,n,i,r,a){const o=zd.distanceSqToPoint(s);if(o<t){const l=new L;zd.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class zh extends $t{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class i0 extends $t{constructor(e,t,n=Ir,i,r,a,o=Mn,l=Mn,c,h=fl){if(h!==fl&&h!==pl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Hh extends Ut{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new L,h=new Ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const p=n+u/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(o,3)),this.setAttribute("uv",new Ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hh(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Tf extends Ut{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const _=[],f=n/2;let m=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(p,2));function y(){const v=new L,R=new L;let E=0;const A=(t-e)/n;for(let C=0;C<=r;C++){const S=[],M=C/r,P=M*(t-e)+e;for(let U=0;U<=i;U++){const I=U/i,N=I*l+o,O=Math.sin(N),B=Math.cos(N);R.x=P*O,R.y=-M*n+f,R.z=P*B,u.push(R.x,R.y,R.z),v.set(O,A,B).normalize(),d.push(v.x,v.y,v.z),p.push(I,1-M),S.push(g++)}_.push(S)}for(let C=0;C<i;C++)for(let S=0;S<r;S++){const M=_[S][C],P=_[S+1][C],U=_[S+1][C+1],I=_[S][C+1];(e>0||S!==0)&&(h.push(M,P,I),E+=3),(t>0||S!==r-1)&&(h.push(P,U,I),E+=3)}c.addGroup(m,E,0),m+=E}function b(v){const R=g,E=new Ae,A=new L;let C=0;const S=v===!0?e:t,M=v===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,f*M,0),d.push(0,M,0),p.push(.5,.5),g++;const P=g;for(let U=0;U<=i;U++){const N=U/i*l+o,O=Math.cos(N),B=Math.sin(N);A.x=S*B,A.y=f*M,A.z=S*O,u.push(A.x,A.y,A.z),d.push(0,M,0),E.x=O*.5+.5,E.y=B*.5*M+.5,p.push(E.x,E.y),g++}for(let U=0;U<i;U++){const I=R+U,N=P+U;v===!0?h.push(N,N+1,I):h.push(N+1,N,I),C+=3}c.addGroup(m,C,v===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tf(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ci extends Ut{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],_=[],f=[];for(let m=0;m<h;m++){const y=m*d-a;for(let b=0;b<c;b++){const v=b*u-r;g.push(v,-y,0),_.push(0,0,1),f.push(b/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){const b=y+c*m,v=y+c*(m+1),R=y+1+c*(m+1),E=y+1+c*m;p.push(b,v,E),p.push(v,R,E)}this.setIndex(p),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(_,3)),this.setAttribute("uv",new Ot(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.width,e.height,e.widthSegments,e.heightSegments)}}class Af extends Ut{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new L,d=new L,p=[],g=[],_=[],f=[];for(let m=0;m<=n;m++){const y=[],b=m/n;let v=0;m===0&&a===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){const E=R/t;u.x=-e*Math.cos(i+E*r)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(i+E*r)*Math.sin(a+b*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),f.push(E+v,1-b),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){const b=h[m][y+1],v=h[m][y],R=h[m+1][y],E=h[m+1][y+1];(m!==0||a>0)&&p.push(b,v,E),(m!==n-1||l<Math.PI)&&p.push(v,R,E)}this.setIndex(p),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(_,3)),this.setAttribute("uv",new Ot(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Af(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class kv extends Ut{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],n=new Set,i=new L,r=new L;if(e.index!==null){const a=e.attributes.position,o=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){const u=l[c],d=u.start,p=u.count;for(let g=d,_=d+p;g<_;g+=3)for(let f=0;f<3;f++){const m=o.getX(g+f),y=o.getX(g+(f+1)%3);i.fromBufferAttribute(a,m),r.fromBufferAttribute(a,y),Up(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{const a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){const h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),Up(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ot(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function Up(s,e,t){const n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}class UR extends dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class si extends Yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xf,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fn extends si{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class NR extends Yn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xf,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class zv extends Yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=R_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Hv extends Yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Mc(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Gv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Vv(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Np(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function s0(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}class zl{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Wv extends zl{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qf,endingEnd:qf}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kf:r=e,o=2*t-n;break;case Zf:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kf:a=e,l=2*n-t;break;case Zf:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),_=g*g,f=_*g,m=-d*f+2*d*_-d*g,y=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*g+1,b=(-1-p)*f+(1.5+p)*_+.5*g,v=p*f-p*_;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+y*a[c+R]+b*a[l+R]+v*a[u+R];return r}}class Xv extends zl{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}}class $v extends zl{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class hi{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mc(t,this.TimeBufferType),this.values=Mc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Mc(e.times,Array),values:Mc(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $v(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wv(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ml:t=this.InterpolantFactoryMethodDiscrete;break;case gl:t=this.InterpolantFactoryMethodLinear;break;case Yh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ml;case this.InterpolantFactoryMethodLinear:return gl;case this.InterpolantFactoryMethodSmooth:return Yh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Gv(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Yh,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{const u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){const _=t[u+g];if(_!==t[d+g]||_!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=gl;class Uo extends hi{constructor(e,t,n){super(e,t,n)}}Uo.prototype.ValueTypeName="bool";Uo.prototype.ValueBufferType=Array;Uo.prototype.DefaultInterpolation=ml;Uo.prototype.InterpolantFactoryMethodLinear=void 0;Uo.prototype.InterpolantFactoryMethodSmooth=void 0;class r0 extends hi{constructor(e,t,n,i){super(e,t,n,i)}}r0.prototype.ValueTypeName="color";class Co extends hi{constructor(e,t,n,i){super(e,t,n,i)}}Co.prototype.ValueTypeName="number";class jv extends zl{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let c=e*o;for(let h=c+o;c!==h;c+=4)Ri.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Po extends hi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new jv(this.times,this.values,this.getValueSize(),e)}}Po.prototype.ValueTypeName="quaternion";Po.prototype.InterpolantFactoryMethodSmooth=void 0;class No extends hi{constructor(e,t,n){super(e,t,n)}}No.prototype.ValueTypeName="string";No.prototype.ValueBufferType=Array;No.prototype.DefaultInterpolation=ml;No.prototype.InterpolantFactoryMethodLinear=void 0;No.prototype.InterpolantFactoryMethodSmooth=void 0;class Do extends hi{constructor(e,t,n,i){super(e,t,n,i)}}Do.prototype.ValueTypeName="vector";class Yv{constructor(e="",t=-1,n=[],i=T_){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ri(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Kv(n[a]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(hi.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=Vv(l);l=Np(l,1,h),c=Np(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Co(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,p,g,_){if(p.length!==0){const f=[],m=[];s0(p,f,m,g),f.length!==0&&_.push(new u(d,f,m))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const p={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)p[d[g].morphTargets[_]]=-1;for(const _ in p){const f=[],m=[];for(let y=0;y!==d[g].morphTargets.length;++y){const b=d[g];f.push(b.time),m.push(b.morphTarget===_?1:0)}i.push(new Co(".morphTargetInfluence["+_+"]",f,m))}l=p.length*a}else{const p=".bones["+t[u].name+"]";n(Do,p+".position",d,"pos",i),n(Po,p+".quaternion",d,"rot",i),n(Do,p+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function qv(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Co;case"vector":case"vector2":case"vector3":case"vector4":return Do;case"color":return r0;case"quaternion":return Po;case"bool":case"boolean":return Uo;case"string":return No}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Kv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=qv(s.type);if(s.times===void 0){const t=[],n=[];s0(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const ks={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Zv{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}}const Jv=new Zv;class Or{constructor(e){this.manager=e!==void 0?e:Jv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Or.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ni={};class Qv extends Error{constructor(e,t){super(e),this.response=t}}class Rf extends Or{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ks.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ni[e]!==void 0){Ni[e].push({onLoad:t,onProgress:n,onError:i});return}Ni[e]=[],Ni[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Ni[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0;let _=0;const f=new ReadableStream({start(m){y();function y(){u.read().then(({done:b,value:v})=>{if(b)m.close();else{_+=v.byteLength;const R=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:p});for(let E=0,A=h.length;E<A;E++){const C=h[E];C.onProgress&&C.onProgress(R)}m.enqueue(v),y()}},b=>{m.error(b)})}}});return new Response(f)}else throw new Qv(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{ks.add(e,c);const h=Ni[e];delete Ni[e];for(let u=0,d=h.length;u<d;u++){const p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{const h=Ni[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ni[e];for(let u=0,d=h.length;u<d;u++){const p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class ex extends Or{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ks.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=_l("img");function l(){h(),ks.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class tx extends Or{constructor(e){super(e)}load(e,t,n,i){const r=this,a=new kh,o=new Rf(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:Si,a.wrapT=c.wrapT!==void 0?c.wrapT:Si,a.magFilter=c.magFilter!==void 0?c.magFilter:Rt,a.minFilter=c.minFilter!==void 0?c.minFilter:Rt,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(a.colorSpace=c.colorSpace),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=bi),c.mipmapCount===1&&(a.minFilter=Rt),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,t&&t(a,c)},n,i),a}}class Gh extends Or{constructor(e){super(e)}load(e,t,n,i){const r=new $t,a=new ex(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Cf extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Mu=new $e,Fp=new L,Op=new L;class Pf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=Ai,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ef,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Fp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fp),Op.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Op),t.updateMatrixWorld(),Mu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class nx extends Pf{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Ao*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class ix extends Cf{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new nx}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Bp=new $e,qo=new L,yu=new L;class sx extends Pf{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ae(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),qo.setFromMatrixPosition(e.matrixWorld),n.position.copy(qo),yu.copy(n.position),yu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(yu),n.updateMatrixWorld(),i.makeTranslation(-qo.x,-qo.y,-qo.z),Bp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bp)}}class rx extends Cf{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new sx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Hl extends Kg{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ax extends Pf{constructor(){super(new Hl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class a0 extends Cf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new ax}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ol{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class o0 extends Ut{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class ox extends Or{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ks.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ks.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),ks.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ks.add(e,l),r.manager.itemStart(e)}}class lx extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class cx{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=kp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=kp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function kp(){return performance.now()}const Df="\\[\\]\\.:\\/",hx=new RegExp("["+Df+"]","g"),Lf="[^"+Df+"]",ux="[^"+Df.replace("\\.","")+"]",dx=/((?:WC+[\/:])*)/.source.replace("WC",Lf),fx=/(WCOD+)?/.source.replace("WCOD",ux),px=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lf),mx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lf),gx=new RegExp("^"+dx+fx+px+mx+"$"),_x=["material","materials","bones","map"];class vx{constructor(e,t,n){const i=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class yt{constructor(e,t,n){this.path=t,this.parsedPath=n||yt.parseTrackName(t),this.node=yt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new yt.Composite(e,t,n):new yt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hx,"")}static parseTrackName(e){const t=gx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);_x.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=yt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[i];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}yt.Composite=vx;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class lh extends Sf{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}class zp{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const Hp=new L,yc=new L;class xx{constructor(e=new L,t=new L){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Hp.subVectors(e,this.start),yc.subVectors(this.end,this.start);const n=yc.dot(yc);let r=yc.dot(Hp)/n;return t&&(r=Je(r,0,1)),r}closestPointToPoint(e,t,n){const i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class Mx extends Fr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Gp(s,e,t,n){const i=yx(n);switch(t){case Og:return s*e;case mf:return s*e/i.components*i.byteLength;case gf:return s*e/i.components*i.byteLength;case kg:return s*e*2/i.components*i.byteLength;case _f:return s*e*2/i.components*i.byteLength;case Bg:return s*e*3/i.components*i.byteLength;case $n:return s*e*4/i.components*i.byteLength;case vf:return s*e*4/i.components*i.byteLength;case Wc:case Xc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case $c:case jc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case dd:case pd:return Math.max(s,16)*Math.max(e,8)/4;case ud:case fd:return Math.max(s,8)*Math.max(e,8)/2;case md:case gd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case _d:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case vd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case xd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Md:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case yd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Sd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case bd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ed:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case wd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Td:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ad:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Rd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Cd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Pd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Dd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Yc:case Ld:case Id:return Math.ceil(s/4)*Math.ceil(e/4)*16;case zg:case Ud:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Nd:case Fd:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yx(s){switch(s){case Ai:case Ug:return{byteLength:1,components:1};case ul:case Ng:case Xn:return{byteLength:2,components:1};case ff:case pf:return{byteLength:2,components:4};case Ir:case df:case xn:return{byteLength:4,components:1};case Fg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hf);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function l0(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Sx(s){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var bx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ex=`#ifdef USE_ALPHAHASH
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
#endif`,wx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ax=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cx=`#ifdef USE_AOMAP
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
#endif`,Px=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dx=`#ifdef USE_BATCHING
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
#endif`,Lx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ux=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fx=`#ifdef USE_IRIDESCENCE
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
#endif`,Ox=`#ifdef USE_BUMPMAP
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
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$x=`#define PI 3.141592653589793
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
} // validated`,jx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yx=`vec3 transformedNormal = objectNormal;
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
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qx="gl_FragColor = linearToOutputTexel( gl_FragColor );",eM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tM=`#ifdef USE_ENVMAP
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
#endif`,nM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,iM=`#ifdef USE_ENVMAP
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
#endif`,sM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rM=`#ifdef USE_ENVMAP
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
#endif`,aM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,oM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hM=`#ifdef USE_GRADIENTMAP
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
}`,uM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pM=`uniform bool receiveShadow;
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
#endif`,mM=`#ifdef USE_ENVMAP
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
#endif`,gM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_M=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,MM=`PhysicalMaterial material;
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
#endif`,yM=`struct PhysicalMaterial {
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
}`,SM=`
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
#endif`,bM=`#if defined( RE_IndirectDiffuse )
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
#endif`,EM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,TM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,AM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,RM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,CM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,PM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,DM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,LM=`#if defined( USE_POINTS_UV )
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
#endif`,IM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,UM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,NM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,FM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,OM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,BM=`#ifdef USE_MORPHTARGETS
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
#endif`,kM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,HM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,GM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,VM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,WM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,XM=`#ifdef USE_NORMALMAP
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
#endif`,$M=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,YM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,KM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ZM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,JM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,QM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ey=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ty=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ny=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ay=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,oy=`float getShadowMask() {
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
}`,ly=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cy=`#ifdef USE_SKINNING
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
#endif`,hy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uy=`#ifdef USE_SKINNING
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
#endif`,dy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,py=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,my=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gy=`#ifdef USE_TRANSMISSION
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
#endif`,_y=`#ifdef USE_TRANSMISSION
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
#endif`,vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,My=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,by=`uniform sampler2D t2D;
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ay=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ry=`#include <common>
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
}`,Cy=`#if DEPTH_PACKING == 3200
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
}`,Py=`#define DISTANCE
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
}`,Dy=`#define DISTANCE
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
}`,Ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uy=`uniform float scale;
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
}`,Ny=`uniform vec3 diffuse;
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
}`,Fy=`#include <common>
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
}`,Oy=`uniform vec3 diffuse;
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
}`,By=`#define LAMBERT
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
}`,ky=`#define LAMBERT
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
}`,zy=`#define MATCAP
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
}`,Hy=`#define MATCAP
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
}`,Gy=`#define NORMAL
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
}`,Vy=`#define NORMAL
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
}`,Wy=`#define PHONG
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
}`,Xy=`#define PHONG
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
}`,$y=`#define STANDARD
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
}`,jy=`#define STANDARD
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
}`,Yy=`#define TOON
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
}`,qy=`#define TOON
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
}`,Ky=`uniform float size;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,Jy=`#include <common>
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
}`,Qy=`uniform vec3 color;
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
}`,eS=`uniform float rotation;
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
}`,tS=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:bx,alphahash_pars_fragment:Ex,alphamap_fragment:wx,alphamap_pars_fragment:Tx,alphatest_fragment:Ax,alphatest_pars_fragment:Rx,aomap_fragment:Cx,aomap_pars_fragment:Px,batching_pars_vertex:Dx,batching_vertex:Lx,begin_vertex:Ix,beginnormal_vertex:Ux,bsdfs:Nx,iridescence_fragment:Fx,bumpmap_pars_fragment:Ox,clipping_planes_fragment:Bx,clipping_planes_pars_fragment:kx,clipping_planes_pars_vertex:zx,clipping_planes_vertex:Hx,color_fragment:Gx,color_pars_fragment:Vx,color_pars_vertex:Wx,color_vertex:Xx,common:$x,cube_uv_reflection_fragment:jx,defaultnormal_vertex:Yx,displacementmap_pars_vertex:qx,displacementmap_vertex:Kx,emissivemap_fragment:Zx,emissivemap_pars_fragment:Jx,colorspace_fragment:Qx,colorspace_pars_fragment:eM,envmap_fragment:tM,envmap_common_pars_fragment:nM,envmap_pars_fragment:iM,envmap_pars_vertex:sM,envmap_physical_pars_fragment:mM,envmap_vertex:rM,fog_vertex:aM,fog_pars_vertex:oM,fog_fragment:lM,fog_pars_fragment:cM,gradientmap_pars_fragment:hM,lightmap_pars_fragment:uM,lights_lambert_fragment:dM,lights_lambert_pars_fragment:fM,lights_pars_begin:pM,lights_toon_fragment:gM,lights_toon_pars_fragment:_M,lights_phong_fragment:vM,lights_phong_pars_fragment:xM,lights_physical_fragment:MM,lights_physical_pars_fragment:yM,lights_fragment_begin:SM,lights_fragment_maps:bM,lights_fragment_end:EM,logdepthbuf_fragment:wM,logdepthbuf_pars_fragment:TM,logdepthbuf_pars_vertex:AM,logdepthbuf_vertex:RM,map_fragment:CM,map_pars_fragment:PM,map_particle_fragment:DM,map_particle_pars_fragment:LM,metalnessmap_fragment:IM,metalnessmap_pars_fragment:UM,morphinstance_vertex:NM,morphcolor_vertex:FM,morphnormal_vertex:OM,morphtarget_pars_vertex:BM,morphtarget_vertex:kM,normal_fragment_begin:zM,normal_fragment_maps:HM,normal_pars_fragment:GM,normal_pars_vertex:VM,normal_vertex:WM,normalmap_pars_fragment:XM,clearcoat_normal_fragment_begin:$M,clearcoat_normal_fragment_maps:jM,clearcoat_pars_fragment:YM,iridescence_pars_fragment:qM,opaque_fragment:KM,packing:ZM,premultiplied_alpha_fragment:JM,project_vertex:QM,dithering_fragment:ey,dithering_pars_fragment:ty,roughnessmap_fragment:ny,roughnessmap_pars_fragment:iy,shadowmap_pars_fragment:sy,shadowmap_pars_vertex:ry,shadowmap_vertex:ay,shadowmask_pars_fragment:oy,skinbase_vertex:ly,skinning_pars_vertex:cy,skinning_vertex:hy,skinnormal_vertex:uy,specularmap_fragment:dy,specularmap_pars_fragment:fy,tonemapping_fragment:py,tonemapping_pars_fragment:my,transmission_fragment:gy,transmission_pars_fragment:_y,uv_pars_fragment:vy,uv_pars_vertex:xy,uv_vertex:My,worldpos_vertex:yy,background_vert:Sy,background_frag:by,backgroundCube_vert:Ey,backgroundCube_frag:wy,cube_vert:Ty,cube_frag:Ay,depth_vert:Ry,depth_frag:Cy,distanceRGBA_vert:Py,distanceRGBA_frag:Dy,equirect_vert:Ly,equirect_frag:Iy,linedashed_vert:Uy,linedashed_frag:Ny,meshbasic_vert:Fy,meshbasic_frag:Oy,meshlambert_vert:By,meshlambert_frag:ky,meshmatcap_vert:zy,meshmatcap_frag:Hy,meshnormal_vert:Gy,meshnormal_frag:Vy,meshphong_vert:Wy,meshphong_frag:Xy,meshphysical_vert:$y,meshphysical_frag:jy,meshtoon_vert:Yy,meshtoon_frag:qy,points_vert:Ky,points_frag:Zy,shadow_vert:Jy,shadow_frag:Qy,sprite_vert:eS,sprite_frag:tS},me={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},An={basic:{uniforms:gn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:gn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new we(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:gn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:gn([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:gn([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new we(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:gn([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:gn([me.points,me.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:gn([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:gn([me.common,me.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:gn([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:gn([me.sprite,me.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:gn([me.common,me.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:gn([me.lights,me.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};An.physical={uniforms:gn([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const Sc={r:0,b:0,g:0},qs=new li,nS=new $e;function iS(s,e,t,n,i,r,a){const o=new we(0);let l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function _(b){let v=!1;const R=g(b);R===null?m(o,l):R&&R.isColor&&(m(R,1),v=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function f(b,v){const R=g(v);R&&(R.isCubeTexture||R.mapping===Fh)?(h===void 0&&(h=new St(new Io(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Ro(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),qs.copy(v.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(nS.makeRotationFromEuler(qs)),h.material.toneMapped=ht.getTransfer(R.colorSpace)!==wt,(u!==R||d!==R.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,p=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new St(new ci(2,2),new dn({name:"BackgroundMaterial",uniforms:Ro(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ht.getTransfer(R.colorSpace)!==wt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=R,d=R.version,p=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,v){b.getRGB(Sc,qg(s)),n.buffers.color.setClear(Sc.r,Sc.g,Sc.b,v,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),l=v,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(o,l)},render:_,addToRenderList:f,dispose:y}}function sS(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(M,P,U,I,N){let O=!1;const B=u(I,U,P);r!==B&&(r=B,c(r.object)),O=p(M,I,U,N),O&&g(M,I,U,N),N!==null&&e.update(N,s.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,v(M,P,U,I),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,P,U){const I=U.wireframe===!0;let N=n[M.id];N===void 0&&(N={},n[M.id]=N);let O=N[P.id];O===void 0&&(O={},N[P.id]=O);let B=O[I];return B===void 0&&(B=d(l()),O[I]=B),B}function d(M){const P=[],U=[],I=[];for(let N=0;N<t;N++)P[N]=0,U[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:I,object:M,attributes:{},index:null}}function p(M,P,U,I){const N=r.attributes,O=P.attributes;let B=0;const K=U.getAttributes();for(const X in K)if(K[X].location>=0){const ee=N[X];let ae=O[X];if(ae===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(ae=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(ae=M.instanceColor)),ee===void 0||ee.attribute!==ae||ae&&ee.data!==ae.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function g(M,P,U,I){const N={},O=P.attributes;let B=0;const K=U.getAttributes();for(const X in K)if(K[X].location>=0){let ee=O[X];ee===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(ee=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(ee=M.instanceColor));const ae={};ae.attribute=ee,ee&&ee.data&&(ae.data=ee.data),N[X]=ae,B++}r.attributes=N,r.attributesNum=B,r.index=I}function _(){const M=r.newAttributes;for(let P=0,U=M.length;P<U;P++)M[P]=0}function f(M){m(M,0)}function m(M,P){const U=r.newAttributes,I=r.enabledAttributes,N=r.attributeDivisors;U[M]=1,I[M]===0&&(s.enableVertexAttribArray(M),I[M]=1),N[M]!==P&&(s.vertexAttribDivisor(M,P),N[M]=P)}function y(){const M=r.newAttributes,P=r.enabledAttributes;for(let U=0,I=P.length;U<I;U++)P[U]!==M[U]&&(s.disableVertexAttribArray(U),P[U]=0)}function b(M,P,U,I,N,O,B){B===!0?s.vertexAttribIPointer(M,P,U,N,O):s.vertexAttribPointer(M,P,U,I,N,O)}function v(M,P,U,I){_();const N=I.attributes,O=U.getAttributes(),B=P.defaultAttributeValues;for(const K in O){const X=O[K];if(X.location>=0){let Z=N[K];if(Z===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor)),Z!==void 0){const ee=Z.normalized,ae=Z.itemSize,de=e.get(Z);if(de===void 0)continue;const Pe=de.buffer,z=de.type,ne=de.bytesPerElement,pe=z===s.INT||z===s.UNSIGNED_INT||Z.gpuType===df;if(Z.isInterleavedBufferAttribute){const se=Z.data,ue=se.stride,We=Z.offset;if(se.isInstancedInterleavedBuffer){for(let ge=0;ge<X.locationSize;ge++)m(X.location+ge,se.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ge=0;ge<X.locationSize;ge++)f(X.location+ge);s.bindBuffer(s.ARRAY_BUFFER,Pe);for(let ge=0;ge<X.locationSize;ge++)b(X.location+ge,ae/X.locationSize,z,ee,ue*ne,(We+ae/X.locationSize*ge)*ne,pe)}else{if(Z.isInstancedBufferAttribute){for(let se=0;se<X.locationSize;se++)m(X.location+se,Z.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let se=0;se<X.locationSize;se++)f(X.location+se);s.bindBuffer(s.ARRAY_BUFFER,Pe);for(let se=0;se<X.locationSize;se++)b(X.location+se,ae/X.locationSize,z,ee,ae*ne,ae/X.locationSize*se*ne,pe)}}else if(B!==void 0){const ee=B[K];if(ee!==void 0)switch(ee.length){case 2:s.vertexAttrib2fv(X.location,ee);break;case 3:s.vertexAttrib3fv(X.location,ee);break;case 4:s.vertexAttrib4fv(X.location,ee);break;default:s.vertexAttrib1fv(X.location,ee)}}}}y()}function R(){C();for(const M in n){const P=n[M];for(const U in P){const I=P[U];for(const N in I)h(I[N].object),delete I[N];delete P[U]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const U in P){const I=P[U];for(const N in I)h(I[N].object),delete I[N];delete P[U]}delete n[M.id]}function A(M){for(const P in n){const U=n[P];if(U[M.id]===void 0)continue;const I=U[M.id];for(const N in I)h(I[N].object),delete I[N];delete U[M.id]}}function C(){S(),a=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:f,disableUnusedAttributes:y}}function rS(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function aS(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==$n&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const C=A===Xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ai&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==xn&&!C)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:R,maxSamples:E}}function oS(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new ms,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,_=u.clipIntersection,f=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||r&&!f)r?h(null):c();else{const y=r?0:n,b=y*4;let v=m.clippingState||null;l.value=v,v=h(g,d,b,p);for(let R=0;R!==b;++R)v[R]=t[R];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){const _=u!==null?u.length:0;let f=null;if(_!==0){if(f=l.value,g!==!0||f===null){const m=p+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<m)&&(f=new Float32Array(m));for(let b=0,v=p;b!==_;++b,v+=4)a.copy(u[b]).applyMatrix4(y,o),a.normal.toArray(f,v),f[v+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}function lS(s){let e=new WeakMap;function t(a,o){return o===cd?a.mapping=wo:o===hd&&(a.mapping=To),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===cd||o===hd)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Rv(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const ha=4,Vp=[.125,.215,.35,.446,.526,.582],sr=20,Su=new Hl,Wp=new we;let bu=null,Eu=0,wu=0,Tu=!1;const tr=(1+Math.sqrt(5))/2,sa=1/tr,Xp=[new L(-tr,sa,0),new L(tr,sa,0),new L(-sa,0,tr),new L(sa,0,tr),new L(0,tr,-sa),new L(0,tr,sa),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],cS=new L;class ch{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:a=256,position:o=cS}=r;bu=this._renderer.getRenderTarget(),Eu=this._renderer.getActiveCubeFace(),wu=this._renderer.getActiveMipmapLevel(),Tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bu,Eu,wu),this._renderer.xr.enabled=Tu,e.scissorTest=!1,bc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wo||e.mapping===To?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bu=this._renderer.getRenderTarget(),Eu=this._renderer.getActiveCubeFace(),wu=this._renderer.getActiveMipmapLevel(),Tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rt,minFilter:Rt,generateMipmaps:!1,type:Xn,format:$n,colorSpace:un,depthBuffer:!1},i=$p(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$p(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hS(r)),this._blurMaterial=uS(r,e,t)}return i}_compileMaterial(e){const t=new St(this._lodPlanes[0],e);this._renderer.compile(t,Su)}_sceneToCubeUV(e,t,n,i,r){const l=new ln(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Wp),u.toneMapping=Hs,u.autoClear=!1;const g=new Rn({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),_=new St(new Io,g);let f=!1;const m=e.background;m?m.isColor&&(g.color.copy(m),e.background=null,f=!0):(g.color.copy(Wp),f=!0);for(let y=0;y<6;y++){const b=y%3;b===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):b===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const v=this._cubeSize;bc(i,b*v,y>2?v:0,v,v),u.setRenderTarget(i),f&&u.render(_,l),u.render(e,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===wo||e.mapping===To;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jp());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new St(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;bc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Su)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Xp[(i-r-1)%Xp.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new St(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*sr-1),_=r/g,f=isFinite(r)?1+Math.floor(h*_):sr;f>sr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${sr}`);const m=[];let y=0;for(let A=0;A<sr;++A){const C=A/_,S=Math.exp(-C*C/2);m.push(S),A===0?y+=S:A<f&&(y+=2*S)}for(let A=0;A<m.length;A++)m[A]=m[A]/y;d.envMap.value=e.texture,d.samples.value=f,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;const v=this._sizeLods[i],R=3*v*(i>b-ha?i-b+ha:0),E=4*(this._cubeSize-v);bc(t,R,E,3*v,2*v),l.setRenderTarget(t),l.render(u,Su)}}function hS(s){const e=[],t=[],n=[];let i=s;const r=s-ha+1+Vp.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let l=1/o;a>s-ha?l=Vp[a-s+ha-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,f=2,m=1,y=new Float32Array(_*g*p),b=new Float32Array(f*g*p),v=new Float32Array(m*g*p);for(let E=0;E<p;E++){const A=E%3*2/3-1,C=E>2?0:-1,S=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];y.set(S,_*g*E),b.set(d,f*g*E);const M=[E,E,E,E,E,E];v.set(M,m*g*E)}const R=new Ut;R.setAttribute("position",new pt(y,_)),R.setAttribute("uv",new pt(b,f)),R.setAttribute("faceIndex",new pt(v,m)),e.push(R),i>ha&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $p(s,e,t){const n=new ai(s,e,t);return n.texture.mapping=Fh,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function uS(s,e,t){const n=new Float32Array(sr),i=new L(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:sr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:If(),fragmentShader:`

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
		`,blending:zs,depthTest:!1,depthWrite:!1})}function jp(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:If(),fragmentShader:`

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
		`,blending:zs,depthTest:!1,depthWrite:!1})}function Yp(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:If(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zs,depthTest:!1,depthWrite:!1})}function If(){return`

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
	`}function dS(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===cd||l===hd,h=l===wo||l===To;if(c||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new ch(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&i(p)?(t===null&&(t=new ch(s)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function fS(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&qc("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function pS(s,e,t,n){const i={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete i[d.id];const p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)e.update(d[p],s.ARRAY_BUFFER)}function c(u){const d=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const y=p.array;_=p.version;for(let b=0,v=y.length;b<v;b+=3){const R=y[b+0],E=y[b+1],A=y[b+2];d.push(R,E,E,A,A,R)}}else if(g!==void 0){const y=g.array;_=g.version;for(let b=0,v=y.length/3-1;b<v;b+=3){const R=b+0,E=b+1,A=b+2;d.push(R,E,E,A,A,R)}}else return;const f=new(Vg(d)?Yg:jg)(d,1);f.version=_;const m=r.get(u);m&&e.remove(m),r.set(u,f)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function mS(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){s.drawElements(n,p,r,d*a),t.update(p,n,1)}function c(d,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let f=0;for(let m=0;m<g;m++)f+=p[m];t.update(f,n,1)}function u(d,p,g,_){if(g===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<d.length;m++)c(d[m]/a,p[m],_[m]);else{f.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,g);let m=0;for(let y=0;y<g;y++)m+=p[y]*_[y];t.update(m,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function gS(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function _S(s,e,t){const n=new WeakMap,i=new Qe;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let S=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let b=0;p===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let v=o.attributes.position.count*b,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const E=new Float32Array(v*R*4*u),A=new Wg(E,v,R,u);A.type=xn,A.needsUpdate=!0;const C=b*4;for(let M=0;M<u;M++){const P=f[M],U=m[M],I=y[M],N=v*R*4*M;for(let O=0;O<P.count;O++){const B=O*C;p===!0&&(i.fromBufferAttribute(P,O),E[N+B+0]=i.x,E[N+B+1]=i.y,E[N+B+2]=i.z,E[N+B+3]=0),g===!0&&(i.fromBufferAttribute(U,O),E[N+B+4]=i.x,E[N+B+5]=i.y,E[N+B+6]=i.z,E[N+B+7]=0),_===!0&&(i.fromBufferAttribute(I,O),E[N+B+8]=i.x,E[N+B+9]=i.y,E[N+B+10]=i.z,E[N+B+11]=I.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new Ae(v,R)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function vS(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const c0=new $t,qp=new i0(1,1),h0=new Wg,u0=new cv,d0=new Zg,Kp=[],Zp=[],Jp=new Float32Array(16),Qp=new Float32Array(9),em=new Float32Array(4);function Fo(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Kp[i];if(r===void 0&&(r=new Float32Array(i),Kp[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function jt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Yt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Vh(s,e){let t=Zp[e];t===void 0&&(t=new Int32Array(e),Zp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function xS(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function MS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2fv(this.addr,e),Yt(t,e)}}function yS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;s.uniform3fv(this.addr,e),Yt(t,e)}}function SS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4fv(this.addr,e),Yt(t,e)}}function bS(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,n))return;em.set(n),s.uniformMatrix2fv(this.addr,!1,em),Yt(t,n)}}function ES(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,n))return;Qp.set(n),s.uniformMatrix3fv(this.addr,!1,Qp),Yt(t,n)}}function wS(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,n))return;Jp.set(n),s.uniformMatrix4fv(this.addr,!1,Jp),Yt(t,n)}}function TS(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function AS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2iv(this.addr,e),Yt(t,e)}}function RS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;s.uniform3iv(this.addr,e),Yt(t,e)}}function CS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4iv(this.addr,e),Yt(t,e)}}function PS(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function DS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2uiv(this.addr,e),Yt(t,e)}}function LS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;s.uniform3uiv(this.addr,e),Yt(t,e)}}function IS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4uiv(this.addr,e),Yt(t,e)}}function US(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(qp.compareFunction=Gg,r=qp):r=c0,t.setTexture2D(e||r,i)}function NS(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||u0,i)}function FS(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||d0,i)}function OS(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||h0,i)}function BS(s){switch(s){case 5126:return xS;case 35664:return MS;case 35665:return yS;case 35666:return SS;case 35674:return bS;case 35675:return ES;case 35676:return wS;case 5124:case 35670:return TS;case 35667:case 35671:return AS;case 35668:case 35672:return RS;case 35669:case 35673:return CS;case 5125:return PS;case 36294:return DS;case 36295:return LS;case 36296:return IS;case 35678:case 36198:case 36298:case 36306:case 35682:return US;case 35679:case 36299:case 36307:return NS;case 35680:case 36300:case 36308:case 36293:return FS;case 36289:case 36303:case 36311:case 36292:return OS}}function kS(s,e){s.uniform1fv(this.addr,e)}function zS(s,e){const t=Fo(e,this.size,2);s.uniform2fv(this.addr,t)}function HS(s,e){const t=Fo(e,this.size,3);s.uniform3fv(this.addr,t)}function GS(s,e){const t=Fo(e,this.size,4);s.uniform4fv(this.addr,t)}function VS(s,e){const t=Fo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function WS(s,e){const t=Fo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function XS(s,e){const t=Fo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function $S(s,e){s.uniform1iv(this.addr,e)}function jS(s,e){s.uniform2iv(this.addr,e)}function YS(s,e){s.uniform3iv(this.addr,e)}function qS(s,e){s.uniform4iv(this.addr,e)}function KS(s,e){s.uniform1uiv(this.addr,e)}function ZS(s,e){s.uniform2uiv(this.addr,e)}function JS(s,e){s.uniform3uiv(this.addr,e)}function QS(s,e){s.uniform4uiv(this.addr,e)}function eb(s,e,t){const n=this.cache,i=e.length,r=Vh(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||c0,r[a])}function tb(s,e,t){const n=this.cache,i=e.length,r=Vh(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||u0,r[a])}function nb(s,e,t){const n=this.cache,i=e.length,r=Vh(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||d0,r[a])}function ib(s,e,t){const n=this.cache,i=e.length,r=Vh(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||h0,r[a])}function sb(s){switch(s){case 5126:return kS;case 35664:return zS;case 35665:return HS;case 35666:return GS;case 35674:return VS;case 35675:return WS;case 35676:return XS;case 5124:case 35670:return $S;case 35667:case 35671:return jS;case 35668:case 35672:return YS;case 35669:case 35673:return qS;case 5125:return KS;case 36294:return ZS;case 36295:return JS;case 36296:return QS;case 35678:case 36198:case 36298:case 36306:case 35682:return eb;case 35679:case 36299:case 36307:return tb;case 35680:case 36300:case 36308:case 36293:return nb;case 36289:case 36303:case 36311:case 36292:return ib}}class rb{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=BS(t.type)}}class ab{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sb(t.type)}}class ob{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const Au=/(\w+)(\])?(\[|\.)?/g;function tm(s,e){s.seq.push(e),s.map[e.id]=e}function lb(s,e,t){const n=s.name,i=n.length;for(Au.lastIndex=0;;){const r=Au.exec(n),a=Au.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){tm(t,c===void 0?new rb(o,s,e):new ab(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new ob(o),tm(t,u)),t=u}}}class Kc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);lb(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function nm(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const cb=37297;let hb=0;function ub(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const im=new Ze;function db(s){ht._getMatrix(im,ht.workingColorSpace,s);const e=`mat3( ${im.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(s)){case sh:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function sm(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+ub(s.getShaderSource(e),a)}else return i}function fb(s,e){const t=db(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function pb(s,e){let t;switch(e){case y_:t="Linear";break;case S_:t="Reinhard";break;case b_:t="Cineon";break;case uf:t="ACESFilmic";break;case Pg:t="AgX";break;case Dg:t="Neutral";break;case E_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ec=new L;function mb(){ht.getLuminanceCoefficients(Ec);const s=Ec.x.toFixed(4),e=Ec.y.toFixed(4),t=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tl).join(`
`)}function _b(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vb(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function tl(s){return s!==""}function rm(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function am(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const xb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hd(s){return s.replace(xb,yb)}const Mb=new Map;function yb(s,e){let t=Ye[e];if(t===void 0){const n=Mb.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Hd(t)}const Sb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function om(s){return s.replace(Sb,bb)}function bb(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function lm(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Eb(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ag?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Rg?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Fi&&(e="SHADOWMAP_TYPE_VSM"),e}function wb(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case wo:case To:e="ENVMAP_TYPE_CUBE";break;case Fh:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Tb(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case To:e="ENVMAP_MODE_REFRACTION";break}return e}function Ab(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Cg:e="ENVMAP_BLENDING_MULTIPLY";break;case x_:e="ENVMAP_BLENDING_MIX";break;case M_:e="ENVMAP_BLENDING_ADD";break}return e}function Rb(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Cb(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Eb(t),c=wb(t),h=Tb(t),u=Ab(t),d=Rb(t),p=gb(t),g=_b(r),_=i.createProgram();let f,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(tl).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(tl).join(`
`),m.length>0&&(m+=`
`)):(f=[lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tl).join(`
`),m=[lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hs?"#define TONE_MAPPING":"",t.toneMapping!==Hs?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Hs?pb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,fb("linearToOutputTexel",t.outputColorSpace),mb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(tl).join(`
`)),a=Hd(a),a=rm(a,t),a=am(a,t),o=Hd(o),o=rm(o,t),o=am(o,t),a=om(a),o=om(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===Qf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=y+f+a,v=y+m+o,R=nm(i,i.VERTEX_SHADER,b),E=nm(i,i.FRAGMENT_SHADER,v);i.attachShader(_,R),i.attachShader(_,E),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(P){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(_).trim(),I=i.getShaderInfoLog(R).trim(),N=i.getShaderInfoLog(E).trim();let O=!0,B=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,R,E);else{const K=sm(i,R,"vertex"),X=sm(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+K+`
`+X)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(I===""||N==="")&&(B=!1);B&&(P.diagnostics={runnable:O,programLog:U,vertexShader:{log:I,prefix:f},fragmentShader:{log:N,prefix:m}})}i.deleteShader(R),i.deleteShader(E),C=new Kc(i,_),S=vb(i,_)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,cb)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hb++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=E,this}let Pb=0;class Db{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Lb(e),t.set(e,n)),n}}class Lb{constructor(e){this.id=Pb++,this.code=e,this.usedTimes=0}}function Ib(s,e,t,n,i,r,a){const o=new Xg,l=new Db,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function f(S,M,P,U,I){const N=U.fog,O=I.geometry,B=S.isMeshStandardMaterial?U.environment:null,K=(S.isMeshStandardMaterial?t:e).get(S.envMap||B),X=K&&K.mapping===Fh?K.image.height:null,Z=g[S.type];S.precision!==null&&(p=i.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const ee=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ae=ee!==void 0?ee.length:0;let de=0;O.morphAttributes.position!==void 0&&(de=1),O.morphAttributes.normal!==void 0&&(de=2),O.morphAttributes.color!==void 0&&(de=3);let Pe,z,ne,pe;if(Z){const ut=An[Z];Pe=ut.vertexShader,z=ut.fragmentShader}else Pe=S.vertexShader,z=S.fragmentShader,l.update(S),ne=l.getVertexShaderID(S),pe=l.getFragmentShaderID(S);const se=s.getRenderTarget(),ue=s.state.buffers.depth.getReversed(),We=I.isInstancedMesh===!0,ge=I.isBatchedMesh===!0,gt=!!S.map,ot=!!S.matcap,Xe=!!K,F=!!S.aoMap,Ct=!!S.lightMap,qe=!!S.bumpMap,it=!!S.normalMap,Te=!!S.displacementMap,mt=!!S.emissiveMap,Ce=!!S.metalnessMap,D=!!S.roughnessMap,w=S.anisotropy>0,$=S.clearcoat>0,Q=S.dispersion>0,re=S.iridescence>0,J=S.sheen>0,Re=S.transmission>0,_e=w&&!!S.anisotropyMap,Be=$&&!!S.clearcoatMap,He=$&&!!S.clearcoatNormalMap,le=$&&!!S.clearcoatRoughnessMap,Se=re&&!!S.iridescenceMap,ke=re&&!!S.iridescenceThicknessMap,Ie=J&&!!S.sheenColorMap,Me=J&&!!S.sheenRoughnessMap,je=!!S.specularMap,Fe=!!S.specularColorMap,lt=!!S.specularIntensityMap,k=Re&&!!S.transmissionMap,ve=Re&&!!S.thicknessMap,q=!!S.gradientMap,te=!!S.alphaMap,ye=S.alphaTest>0,xe=!!S.alphaHash,Ge=!!S.extensions;let _t=Hs;S.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(_t=s.toneMapping);const Pt={shaderID:Z,shaderType:S.type,shaderName:S.name,vertexShader:Pe,fragmentShader:z,defines:S.defines,customVertexShaderID:ne,customFragmentShaderID:pe,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:ge,batchingColor:ge&&I._colorsTexture!==null,instancing:We,instancingColor:We&&I.instanceColor!==null,instancingMorph:We&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:se===null?s.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:un,alphaToCoverage:!!S.alphaToCoverage,map:gt,matcap:ot,envMap:Xe,envMapMode:Xe&&K.mapping,envMapCubeUVHeight:X,aoMap:F,lightMap:Ct,bumpMap:qe,normalMap:it,displacementMap:d&&Te,emissiveMap:mt,normalMapObjectSpace:it&&S.normalMapType===P_,normalMapTangentSpace:it&&S.normalMapType===xf,metalnessMap:Ce,roughnessMap:D,anisotropy:w,anisotropyMap:_e,clearcoat:$,clearcoatMap:Be,clearcoatNormalMap:He,clearcoatRoughnessMap:le,dispersion:Q,iridescence:re,iridescenceMap:Se,iridescenceThicknessMap:ke,sheen:J,sheenColorMap:Ie,sheenRoughnessMap:Me,specularMap:je,specularColorMap:Fe,specularIntensityMap:lt,transmission:Re,transmissionMap:k,thicknessMap:ve,gradientMap:q,opaque:S.transparent===!1&&S.blending===Rr&&S.alphaToCoverage===!1,alphaMap:te,alphaTest:ye,alphaHash:xe,combine:S.combine,mapUv:gt&&_(S.map.channel),aoMapUv:F&&_(S.aoMap.channel),lightMapUv:Ct&&_(S.lightMap.channel),bumpMapUv:qe&&_(S.bumpMap.channel),normalMapUv:it&&_(S.normalMap.channel),displacementMapUv:Te&&_(S.displacementMap.channel),emissiveMapUv:mt&&_(S.emissiveMap.channel),metalnessMapUv:Ce&&_(S.metalnessMap.channel),roughnessMapUv:D&&_(S.roughnessMap.channel),anisotropyMapUv:_e&&_(S.anisotropyMap.channel),clearcoatMapUv:Be&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:He&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Me&&_(S.sheenRoughnessMap.channel),specularMapUv:je&&_(S.specularMap.channel),specularColorMapUv:Fe&&_(S.specularColorMap.channel),specularIntensityMapUv:lt&&_(S.specularIntensityMap.channel),transmissionMapUv:k&&_(S.transmissionMap.channel),thicknessMapUv:ve&&_(S.thicknessMap.channel),alphaMapUv:te&&_(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(it||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(gt||te),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ue,skinning:I.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:de,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:_t,decodeVideoTexture:gt&&S.map.isVideoTexture===!0&&ht.getTransfer(S.map.colorSpace)===wt,decodeVideoTextureEmissive:mt&&S.emissiveMap.isVideoTexture===!0&&ht.getTransfer(S.emissiveMap.colorSpace)===wt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===cn,flipSided:S.side===hn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ge&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&S.extensions.multiDraw===!0||ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function m(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(y(M,S),b(M,S),M.push(s.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function b(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){const M=g[S.type];let P;if(M){const U=An[M];P=Bh.clone(U.uniforms)}else P=S.uniforms;return P}function R(S,M){let P;for(let U=0,I=h.length;U<I;U++){const N=h[U];if(N.cacheKey===M){P=N,++P.usedTimes;break}}return P===void 0&&(P=new Cb(s,M,S,r),h.push(P)),P}function E(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function C(){l.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:v,acquireProgram:R,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:C}}function Ub(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Nb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function cm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function hm(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,p,g,_,f){let m=s[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:f},s[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=f),e++,m}function o(u,d,p,g,_,f){const m=a(u,d,p,g,_,f);p.transmission>0?n.push(m):p.transparent===!0?i.push(m):t.push(m)}function l(u,d,p,g,_,f){const m=a(u,d,p,g,_,f);p.transmission>0?n.unshift(m):p.transparent===!0?i.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||Nb),n.length>1&&n.sort(d||cm),i.length>1&&i.sort(d||cm)}function h(){for(let u=e,d=s.length;u<d;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function Fb(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new hm,s.set(n,[a])):i>=r.length?(a=new hm,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Ob(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new we};break;case"SpotLight":t={position:new L,direction:new L,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function Bb(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let kb=0;function zb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Hb(s){const e=new Ob,t=Bb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const i=new L,r=new $e,a=new $e;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,_=0,f=0,m=0,y=0,b=0,v=0,R=0,E=0,A=0;c.sort(zb);for(let S=0,M=c.length;S<M;S++){const P=c[S],U=P.color,I=P.intensity,N=P.distance,O=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=U.r*I,u+=U.g*I,d+=U.b*I;else if(P.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(P.sh.coefficients[B],I);A++}else if(P.isDirectionalLight){const B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,X=t.get(P);X.shadowIntensity=K.intensity,X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=O,n.directionalShadowMatrix[p]=P.shadow.matrix,y++}n.directional[p]=B,p++}else if(P.isSpotLight){const B=e.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(U).multiplyScalar(I),B.distance=N,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,n.spot[_]=B;const K=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,K.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[_]=K.matrix,P.castShadow){const X=t.get(P);X.shadowIntensity=K.intensity,X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=O,v++}_++}else if(P.isRectAreaLight){const B=e.get(P);B.color.copy(U).multiplyScalar(I),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),n.rectArea[f]=B,f++}else if(P.isPointLight){const B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){const K=P.shadow,X=t.get(P);X.shadowIntensity=K.intensity,X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,X.shadowCameraNear=K.camera.near,X.shadowCameraFar=K.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=P.shadow.matrix,b++}n.point[g]=B,g++}else if(P.isHemisphereLight){const B=e.get(P);B.skyColor.copy(P.color).multiplyScalar(I),B.groundColor.copy(P.groundColor).multiplyScalar(I),n.hemi[m]=B,m++}}f>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==f||C.hemiLength!==m||C.numDirectionalShadows!==y||C.numPointShadows!==b||C.numSpotShadows!==v||C.numSpotMaps!==R||C.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=f,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,C.directionalLength=p,C.pointLength=g,C.spotLength=_,C.rectAreaLength=f,C.hemiLength=m,C.numDirectionalShadows=y,C.numPointShadows=b,C.numSpotShadows=v,C.numSpotMaps=R,C.numLightProbes=A,n.version=kb++)}function l(c,h){let u=0,d=0,p=0,g=0,_=0;const f=h.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const b=c[m];if(b.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(f),u++}else if(b.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(f),p++}else if(b.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(f),a.identity(),r.copy(b.matrixWorld),r.premultiply(f),a.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(f),d++}else if(b.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(f),_++}}}return{setup:o,setupView:l,state:n}}function um(s){const e=new Hb(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Gb(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new um(s),e.set(i,[o])):r>=a.length?(o=new um(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Vb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wb=`uniform sampler2D shadow_pass;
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
}`;function Xb(s,e,t){let n=new Ef;const i=new Ae,r=new Ae,a=new Qe,o=new zv({depthPacking:C_}),l=new Hv,c={},h=t.maxTextureSize,u={[Ti]:hn,[hn]:Ti,[cn]:cn},d=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:Vb,fragmentShader:Wb}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ut;g.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new St(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ag;let m=this.type;this.render=function(E,A,C){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;const S=s.getRenderTarget(),M=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),U=s.state;U.setBlending(zs),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const I=m!==Fi&&this.type===Fi,N=m===Fi&&this.type!==Fi;for(let O=0,B=E.length;O<B;O++){const K=E[O],X=K.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const Z=X.getFrameExtents();if(i.multiply(Z),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Z.x),i.x=r.x*Z.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Z.y),i.y=r.y*Z.y,X.mapSize.y=r.y)),X.map===null||I===!0||N===!0){const ae=this.type!==Fi?{minFilter:Mn,magFilter:Mn}:{};X.map!==null&&X.map.dispose(),X.map=new ai(i.x,i.y,ae),X.map.texture.name=K.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();const ee=X.getViewportCount();for(let ae=0;ae<ee;ae++){const de=X.getViewport(ae);a.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),U.viewport(a),X.updateMatrices(K,ae),n=X.getFrustum(),v(A,C,X.camera,K,this.type)}X.isPointLightShadow!==!0&&this.type===Fi&&y(X,C),X.needsUpdate=!1}m=this.type,f.needsUpdate=!1,s.setRenderTarget(S,M,P)};function y(E,A){const C=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ai(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(A,null,C,d,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(A,null,C,p,_,null)}function b(E,A,C,S){let M=null;const P=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)M=P;else if(M=C.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const U=M.uuid,I=A.uuid;let N=c[U];N===void 0&&(N={},c[U]=N);let O=N[I];O===void 0&&(O=M.clone(),N[I]=O,A.addEventListener("dispose",R)),M=O}if(M.visible=A.visible,M.wireframe=A.wireframe,S===Fi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=s.properties.get(M);U.light=C}return M}function v(E,A,C,S,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Fi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);const I=e.update(E),N=E.material;if(Array.isArray(N)){const O=I.groups;for(let B=0,K=O.length;B<K;B++){const X=O[B],Z=N[X.materialIndex];if(Z&&Z.visible){const ee=b(E,Z,S,M);E.onBeforeShadow(s,E,A,C,I,ee,X),s.renderBufferDirect(C,null,I,ee,E,X),E.onAfterShadow(s,E,A,C,I,ee,X)}}}else if(N.visible){const O=b(E,N,S,M);E.onBeforeShadow(s,E,A,C,I,O,null),s.renderBufferDirect(C,null,I,O,E,null),E.onAfterShadow(s,E,A,C,I,O,null)}}const U=E.children;for(let I=0,N=U.length;I<N;I++)v(U[I],A,C,S,M)}function R(E){E.target.removeEventListener("dispose",R);for(const C in c){const S=c[C],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const $b={[nd]:id,[sd]:od,[rd]:ld,[Eo]:ad,[id]:nd,[od]:sd,[ld]:rd,[ad]:Eo};function jb(s,e){function t(){let k=!1;const ve=new Qe;let q=null;const te=new Qe(0,0,0,0);return{setMask:function(ye){q!==ye&&!k&&(s.colorMask(ye,ye,ye,ye),q=ye)},setLocked:function(ye){k=ye},setClear:function(ye,xe,Ge,_t,Pt){Pt===!0&&(ye*=_t,xe*=_t,Ge*=_t),ve.set(ye,xe,Ge,_t),te.equals(ve)===!1&&(s.clearColor(ye,xe,Ge,_t),te.copy(ve))},reset:function(){k=!1,q=null,te.set(-1,0,0,0)}}}function n(){let k=!1,ve=!1,q=null,te=null,ye=null;return{setReversed:function(xe){if(ve!==xe){const Ge=e.get("EXT_clip_control");xe?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),ve=xe;const _t=ye;ye=null,this.setClear(_t)}},getReversed:function(){return ve},setTest:function(xe){xe?se(s.DEPTH_TEST):ue(s.DEPTH_TEST)},setMask:function(xe){q!==xe&&!k&&(s.depthMask(xe),q=xe)},setFunc:function(xe){if(ve&&(xe=$b[xe]),te!==xe){switch(xe){case nd:s.depthFunc(s.NEVER);break;case id:s.depthFunc(s.ALWAYS);break;case sd:s.depthFunc(s.LESS);break;case Eo:s.depthFunc(s.LEQUAL);break;case rd:s.depthFunc(s.EQUAL);break;case ad:s.depthFunc(s.GEQUAL);break;case od:s.depthFunc(s.GREATER);break;case ld:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}te=xe}},setLocked:function(xe){k=xe},setClear:function(xe){ye!==xe&&(ve&&(xe=1-xe),s.clearDepth(xe),ye=xe)},reset:function(){k=!1,q=null,te=null,ye=null,ve=!1}}}function i(){let k=!1,ve=null,q=null,te=null,ye=null,xe=null,Ge=null,_t=null,Pt=null;return{setTest:function(ut){k||(ut?se(s.STENCIL_TEST):ue(s.STENCIL_TEST))},setMask:function(ut){ve!==ut&&!k&&(s.stencilMask(ut),ve=ut)},setFunc:function(ut,yn,Cn){(q!==ut||te!==yn||ye!==Cn)&&(s.stencilFunc(ut,yn,Cn),q=ut,te=yn,ye=Cn)},setOp:function(ut,yn,Cn){(xe!==ut||Ge!==yn||_t!==Cn)&&(s.stencilOp(ut,yn,Cn),xe=ut,Ge=yn,_t=Cn)},setLocked:function(ut){k=ut},setClear:function(ut){Pt!==ut&&(s.clearStencil(ut),Pt=ut)},reset:function(){k=!1,ve=null,q=null,te=null,ye=null,xe=null,Ge=null,_t=null,Pt=null}}}const r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,_=!1,f=null,m=null,y=null,b=null,v=null,R=null,E=null,A=new we(0,0,0),C=0,S=!1,M=null,P=null,U=null,I=null,N=null;const O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,K=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=K>=1):X.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=K>=2);let Z=null,ee={};const ae=s.getParameter(s.SCISSOR_BOX),de=s.getParameter(s.VIEWPORT),Pe=new Qe().fromArray(ae),z=new Qe().fromArray(de);function ne(k,ve,q,te){const ye=new Uint8Array(4),xe=s.createTexture();s.bindTexture(k,xe),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ge=0;Ge<q;Ge++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(ve,0,s.RGBA,1,1,te,0,s.RGBA,s.UNSIGNED_BYTE,ye):s.texImage2D(ve+Ge,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ye);return xe}const pe={};pe[s.TEXTURE_2D]=ne(s.TEXTURE_2D,s.TEXTURE_2D,1),pe[s.TEXTURE_CUBE_MAP]=ne(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[s.TEXTURE_2D_ARRAY]=ne(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),pe[s.TEXTURE_3D]=ne(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(s.DEPTH_TEST),a.setFunc(Eo),qe(!1),it(Xf),se(s.CULL_FACE),F(zs);function se(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function ue(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function We(k,ve){return u[k]!==ve?(s.bindFramebuffer(k,ve),u[k]=ve,k===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ve),k===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ve),!0):!1}function ge(k,ve){let q=p,te=!1;if(k){q=d.get(ve),q===void 0&&(q=[],d.set(ve,q));const ye=k.textures;if(q.length!==ye.length||q[0]!==s.COLOR_ATTACHMENT0){for(let xe=0,Ge=ye.length;xe<Ge;xe++)q[xe]=s.COLOR_ATTACHMENT0+xe;q.length=ye.length,te=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,te=!0);te&&s.drawBuffers(q)}function gt(k){return g!==k?(s.useProgram(k),g=k,!0):!1}const ot={[ir]:s.FUNC_ADD,[n_]:s.FUNC_SUBTRACT,[i_]:s.FUNC_REVERSE_SUBTRACT};ot[s_]=s.MIN,ot[r_]=s.MAX;const Xe={[a_]:s.ZERO,[o_]:s.ONE,[l_]:s.SRC_COLOR,[ed]:s.SRC_ALPHA,[p_]:s.SRC_ALPHA_SATURATE,[d_]:s.DST_COLOR,[h_]:s.DST_ALPHA,[c_]:s.ONE_MINUS_SRC_COLOR,[td]:s.ONE_MINUS_SRC_ALPHA,[f_]:s.ONE_MINUS_DST_COLOR,[u_]:s.ONE_MINUS_DST_ALPHA,[m_]:s.CONSTANT_COLOR,[g_]:s.ONE_MINUS_CONSTANT_COLOR,[__]:s.CONSTANT_ALPHA,[v_]:s.ONE_MINUS_CONSTANT_ALPHA};function F(k,ve,q,te,ye,xe,Ge,_t,Pt,ut){if(k===zs){_===!0&&(ue(s.BLEND),_=!1);return}if(_===!1&&(se(s.BLEND),_=!0),k!==t_){if(k!==f||ut!==S){if((m!==ir||v!==ir)&&(s.blendEquation(s.FUNC_ADD),m=ir,v=ir),ut)switch(k){case Rr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case nh:s.blendFunc(s.ONE,s.ONE);break;case $f:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case jf:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Rr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case nh:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case $f:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case jf:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,b=null,R=null,E=null,A.set(0,0,0),C=0,f=k,S=ut}return}ye=ye||ve,xe=xe||q,Ge=Ge||te,(ve!==m||ye!==v)&&(s.blendEquationSeparate(ot[ve],ot[ye]),m=ve,v=ye),(q!==y||te!==b||xe!==R||Ge!==E)&&(s.blendFuncSeparate(Xe[q],Xe[te],Xe[xe],Xe[Ge]),y=q,b=te,R=xe,E=Ge),(_t.equals(A)===!1||Pt!==C)&&(s.blendColor(_t.r,_t.g,_t.b,Pt),A.copy(_t),C=Pt),f=k,S=!1}function Ct(k,ve){k.side===cn?ue(s.CULL_FACE):se(s.CULL_FACE);let q=k.side===hn;ve&&(q=!q),qe(q),k.blending===Rr&&k.transparent===!1?F(zs):F(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);const te=k.stencilWrite;o.setTest(te),te&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),mt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?se(s.SAMPLE_ALPHA_TO_COVERAGE):ue(s.SAMPLE_ALPHA_TO_COVERAGE)}function qe(k){M!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),M=k)}function it(k){k!==Q0?(se(s.CULL_FACE),k!==P&&(k===Xf?s.cullFace(s.BACK):k===e_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ue(s.CULL_FACE),P=k}function Te(k){k!==U&&(B&&s.lineWidth(k),U=k)}function mt(k,ve,q){k?(se(s.POLYGON_OFFSET_FILL),(I!==ve||N!==q)&&(s.polygonOffset(ve,q),I=ve,N=q)):ue(s.POLYGON_OFFSET_FILL)}function Ce(k){k?se(s.SCISSOR_TEST):ue(s.SCISSOR_TEST)}function D(k){k===void 0&&(k=s.TEXTURE0+O-1),Z!==k&&(s.activeTexture(k),Z=k)}function w(k,ve,q){q===void 0&&(Z===null?q=s.TEXTURE0+O-1:q=Z);let te=ee[q];te===void 0&&(te={type:void 0,texture:void 0},ee[q]=te),(te.type!==k||te.texture!==ve)&&(Z!==q&&(s.activeTexture(q),Z=q),s.bindTexture(k,ve||pe[k]),te.type=k,te.texture=ve)}function $(){const k=ee[Z];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Q(){try{s.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function re(){try{s.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{s.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Re(){try{s.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _e(){try{s.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Be(){try{s.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function He(){try{s.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function le(){try{s.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Se(){try{s.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ke(){try{s.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ie(k){Pe.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),Pe.copy(k))}function Me(k){z.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),z.copy(k))}function je(k,ve){let q=c.get(ve);q===void 0&&(q=new WeakMap,c.set(ve,q));let te=q.get(k);te===void 0&&(te=s.getUniformBlockIndex(ve,k.name),q.set(k,te))}function Fe(k,ve){const te=c.get(ve).get(k);l.get(ve)!==te&&(s.uniformBlockBinding(ve,te,k.__bindingPointIndex),l.set(ve,te))}function lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Z=null,ee={},u={},d=new WeakMap,p=[],g=null,_=!1,f=null,m=null,y=null,b=null,v=null,R=null,E=null,A=new we(0,0,0),C=0,S=!1,M=null,P=null,U=null,I=null,N=null,Pe.set(0,0,s.canvas.width,s.canvas.height),z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:ue,bindFramebuffer:We,drawBuffers:ge,useProgram:gt,setBlending:F,setMaterial:Ct,setFlipSided:qe,setCullFace:it,setLineWidth:Te,setPolygonOffset:mt,setScissorTest:Ce,activeTexture:D,bindTexture:w,unbindTexture:$,compressedTexImage2D:Q,compressedTexImage3D:re,texImage2D:Se,texImage3D:ke,updateUBOMapping:je,uniformBlockBinding:Fe,texStorage2D:He,texStorage3D:le,texSubImage2D:J,texSubImage3D:Re,compressedTexSubImage2D:_e,compressedTexSubImage3D:Be,scissor:Ie,viewport:Me,reset:lt}}function Yb(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,w){return p?new OffscreenCanvas(D,w):_l("canvas")}function _(D,w,$){let Q=1;const re=Ce(D);if((re.width>$||re.height>$)&&(Q=$/Math.max(re.width,re.height)),Q<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const J=Math.floor(Q*re.width),Re=Math.floor(Q*re.height);u===void 0&&(u=g(J,Re));const _e=w?g(J,Re):u;return _e.width=J,_e.height=Re,_e.getContext("2d").drawImage(D,0,0,J,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+J+"x"+Re+")."),_e}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),D;return D}function f(D){return D.generateMipmaps}function m(D){s.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(D,w,$,Q,re=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let J=w;if(w===s.RED&&($===s.FLOAT&&(J=s.R32F),$===s.HALF_FLOAT&&(J=s.R16F),$===s.UNSIGNED_BYTE&&(J=s.R8)),w===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(J=s.R8UI),$===s.UNSIGNED_SHORT&&(J=s.R16UI),$===s.UNSIGNED_INT&&(J=s.R32UI),$===s.BYTE&&(J=s.R8I),$===s.SHORT&&(J=s.R16I),$===s.INT&&(J=s.R32I)),w===s.RG&&($===s.FLOAT&&(J=s.RG32F),$===s.HALF_FLOAT&&(J=s.RG16F),$===s.UNSIGNED_BYTE&&(J=s.RG8)),w===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(J=s.RG8UI),$===s.UNSIGNED_SHORT&&(J=s.RG16UI),$===s.UNSIGNED_INT&&(J=s.RG32UI),$===s.BYTE&&(J=s.RG8I),$===s.SHORT&&(J=s.RG16I),$===s.INT&&(J=s.RG32I)),w===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(J=s.RGB8UI),$===s.UNSIGNED_SHORT&&(J=s.RGB16UI),$===s.UNSIGNED_INT&&(J=s.RGB32UI),$===s.BYTE&&(J=s.RGB8I),$===s.SHORT&&(J=s.RGB16I),$===s.INT&&(J=s.RGB32I)),w===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),$===s.UNSIGNED_INT&&(J=s.RGBA32UI),$===s.BYTE&&(J=s.RGBA8I),$===s.SHORT&&(J=s.RGBA16I),$===s.INT&&(J=s.RGBA32I)),w===s.RGB&&$===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),w===s.RGBA){const Re=re?sh:ht.getTransfer(Q);$===s.FLOAT&&(J=s.RGBA32F),$===s.HALF_FLOAT&&(J=s.RGBA16F),$===s.UNSIGNED_BYTE&&(J=Re===wt?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(D,w){let $;return D?w===null||w===Ir||w===dl?$=s.DEPTH24_STENCIL8:w===xn?$=s.DEPTH32F_STENCIL8:w===ul&&($=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ir||w===dl?$=s.DEPTH_COMPONENT24:w===xn?$=s.DEPTH_COMPONENT32F:w===ul&&($=s.DEPTH_COMPONENT16),$}function R(D,w){return f(D)===!0||D.isFramebufferTexture&&D.minFilter!==Mn&&D.minFilter!==Rt?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function E(D){const w=D.target;w.removeEventListener("dispose",E),C(w),w.isVideoTexture&&h.delete(w)}function A(D){const w=D.target;w.removeEventListener("dispose",A),M(w)}function C(D){const w=n.get(D);if(w.__webglInit===void 0)return;const $=D.source,Q=d.get($);if(Q){const re=Q[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&S(D),Object.keys(Q).length===0&&d.delete($)}n.remove(D)}function S(D){const w=n.get(D);s.deleteTexture(w.__webglTexture);const $=D.source,Q=d.get($);delete Q[w.__cacheKey],a.memory.textures--}function M(D){const w=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let re=0;re<w.__webglFramebuffer[Q].length;re++)s.deleteFramebuffer(w.__webglFramebuffer[Q][re]);else s.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)s.deleteFramebuffer(w.__webglFramebuffer[Q]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const $=D.textures;for(let Q=0,re=$.length;Q<re;Q++){const J=n.get($[Q]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove($[Q])}n.remove(D)}let P=0;function U(){P=0}function I(){const D=P;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),P+=1,D}function N(D){const w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function O(D,w){const $=n.get(D);if(D.isVideoTexture&&Te(D),D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){const Q=D.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z($,D,w);return}}t.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+w)}function B(D,w){const $=n.get(D);if(D.version>0&&$.__version!==D.version){z($,D,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+w)}function K(D,w){const $=n.get(D);if(D.version>0&&$.__version!==D.version){z($,D,w);return}t.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+w)}function X(D,w){const $=n.get(D);if(D.version>0&&$.__version!==D.version){ne($,D,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+w)}const Z={[Lr]:s.REPEAT,[Si]:s.CLAMP_TO_EDGE,[ih]:s.MIRRORED_REPEAT},ee={[Mn]:s.NEAREST,[Ig]:s.NEAREST_MIPMAP_NEAREST,[Qo]:s.NEAREST_MIPMAP_LINEAR,[Rt]:s.LINEAR,[Vc]:s.LINEAR_MIPMAP_NEAREST,[bi]:s.LINEAR_MIPMAP_LINEAR},ae={[D_]:s.NEVER,[O_]:s.ALWAYS,[L_]:s.LESS,[Gg]:s.LEQUAL,[I_]:s.EQUAL,[F_]:s.GEQUAL,[U_]:s.GREATER,[N_]:s.NOTEQUAL};function de(D,w){if(w.type===xn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Rt||w.magFilter===Vc||w.magFilter===Qo||w.magFilter===bi||w.minFilter===Rt||w.minFilter===Vc||w.minFilter===Qo||w.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,Z[w.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,Z[w.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,Z[w.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,ee[w.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,ee[w.minFilter]),w.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,ae[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Mn||w.minFilter!==Qo&&w.minFilter!==bi||w.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Pe(D,w){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",E));const Q=w.source;let re=d.get(Q);re===void 0&&(re={},d.set(Q,re));const J=N(w);if(J!==D.__cacheKey){re[J]===void 0&&(re[J]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,$=!0),re[J].usedTimes++;const Re=re[D.__cacheKey];Re!==void 0&&(re[D.__cacheKey].usedTimes--,Re.usedTimes===0&&S(w)),D.__cacheKey=J,D.__webglTexture=re[J].texture}return $}function z(D,w,$){let Q=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=s.TEXTURE_3D);const re=Pe(D,w),J=w.source;t.bindTexture(Q,D.__webglTexture,s.TEXTURE0+$);const Re=n.get(J);if(J.version!==Re.__version||re===!0){t.activeTexture(s.TEXTURE0+$);const _e=ht.getPrimaries(ht.workingColorSpace),Be=w.colorSpace===gs?null:ht.getPrimaries(w.colorSpace),He=w.colorSpace===gs||_e===Be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let le=_(w.image,!1,i.maxTextureSize);le=mt(w,le);const Se=r.convert(w.format,w.colorSpace),ke=r.convert(w.type);let Ie=b(w.internalFormat,Se,ke,w.colorSpace,w.isVideoTexture);de(Q,w);let Me;const je=w.mipmaps,Fe=w.isVideoTexture!==!0,lt=Re.__version===void 0||re===!0,k=J.dataReady,ve=R(w,le);if(w.isDepthTexture)Ie=v(w.format===pl,w.type),lt&&(Fe?t.texStorage2D(s.TEXTURE_2D,1,Ie,le.width,le.height):t.texImage2D(s.TEXTURE_2D,0,Ie,le.width,le.height,0,Se,ke,null));else if(w.isDataTexture)if(je.length>0){Fe&&lt&&t.texStorage2D(s.TEXTURE_2D,ve,Ie,je[0].width,je[0].height);for(let q=0,te=je.length;q<te;q++)Me=je[q],Fe?k&&t.texSubImage2D(s.TEXTURE_2D,q,0,0,Me.width,Me.height,Se,ke,Me.data):t.texImage2D(s.TEXTURE_2D,q,Ie,Me.width,Me.height,0,Se,ke,Me.data);w.generateMipmaps=!1}else Fe?(lt&&t.texStorage2D(s.TEXTURE_2D,ve,Ie,le.width,le.height),k&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,le.width,le.height,Se,ke,le.data)):t.texImage2D(s.TEXTURE_2D,0,Ie,le.width,le.height,0,Se,ke,le.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Fe&&lt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ve,Ie,je[0].width,je[0].height,le.depth);for(let q=0,te=je.length;q<te;q++)if(Me=je[q],w.format!==$n)if(Se!==null)if(Fe){if(k)if(w.layerUpdates.size>0){const ye=Gp(Me.width,Me.height,w.format,w.type);for(const xe of w.layerUpdates){const Ge=Me.data.subarray(xe*ye/Me.data.BYTES_PER_ELEMENT,(xe+1)*ye/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,xe,Me.width,Me.height,1,Se,Ge)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,Me.width,Me.height,le.depth,Se,Me.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,q,Ie,Me.width,Me.height,le.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?k&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,Me.width,Me.height,le.depth,Se,ke,Me.data):t.texImage3D(s.TEXTURE_2D_ARRAY,q,Ie,Me.width,Me.height,le.depth,0,Se,ke,Me.data)}else{Fe&&lt&&t.texStorage2D(s.TEXTURE_2D,ve,Ie,je[0].width,je[0].height);for(let q=0,te=je.length;q<te;q++)Me=je[q],w.format!==$n?Se!==null?Fe?k&&t.compressedTexSubImage2D(s.TEXTURE_2D,q,0,0,Me.width,Me.height,Se,Me.data):t.compressedTexImage2D(s.TEXTURE_2D,q,Ie,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?k&&t.texSubImage2D(s.TEXTURE_2D,q,0,0,Me.width,Me.height,Se,ke,Me.data):t.texImage2D(s.TEXTURE_2D,q,Ie,Me.width,Me.height,0,Se,ke,Me.data)}else if(w.isDataArrayTexture)if(Fe){if(lt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ve,Ie,le.width,le.height,le.depth),k)if(w.layerUpdates.size>0){const q=Gp(le.width,le.height,w.format,w.type);for(const te of w.layerUpdates){const ye=le.data.subarray(te*q/le.data.BYTES_PER_ELEMENT,(te+1)*q/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,te,le.width,le.height,1,Se,ke,ye)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Se,ke,le.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ie,le.width,le.height,le.depth,0,Se,ke,le.data);else if(w.isData3DTexture)Fe?(lt&&t.texStorage3D(s.TEXTURE_3D,ve,Ie,le.width,le.height,le.depth),k&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Se,ke,le.data)):t.texImage3D(s.TEXTURE_3D,0,Ie,le.width,le.height,le.depth,0,Se,ke,le.data);else if(w.isFramebufferTexture){if(lt)if(Fe)t.texStorage2D(s.TEXTURE_2D,ve,Ie,le.width,le.height);else{let q=le.width,te=le.height;for(let ye=0;ye<ve;ye++)t.texImage2D(s.TEXTURE_2D,ye,Ie,q,te,0,Se,ke,null),q>>=1,te>>=1}}else if(je.length>0){if(Fe&&lt){const q=Ce(je[0]);t.texStorage2D(s.TEXTURE_2D,ve,Ie,q.width,q.height)}for(let q=0,te=je.length;q<te;q++)Me=je[q],Fe?k&&t.texSubImage2D(s.TEXTURE_2D,q,0,0,Se,ke,Me):t.texImage2D(s.TEXTURE_2D,q,Ie,Se,ke,Me);w.generateMipmaps=!1}else if(Fe){if(lt){const q=Ce(le);t.texStorage2D(s.TEXTURE_2D,ve,Ie,q.width,q.height)}k&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Se,ke,le)}else t.texImage2D(s.TEXTURE_2D,0,Ie,Se,ke,le);f(w)&&m(Q),Re.__version=J.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function ne(D,w,$){if(w.image.length!==6)return;const Q=Pe(D,w),re=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+$);const J=n.get(re);if(re.version!==J.__version||Q===!0){t.activeTexture(s.TEXTURE0+$);const Re=ht.getPrimaries(ht.workingColorSpace),_e=w.colorSpace===gs?null:ht.getPrimaries(w.colorSpace),Be=w.colorSpace===gs||Re===_e?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);const He=w.isCompressedTexture||w.image[0].isCompressedTexture,le=w.image[0]&&w.image[0].isDataTexture,Se=[];for(let te=0;te<6;te++)!He&&!le?Se[te]=_(w.image[te],!0,i.maxCubemapSize):Se[te]=le?w.image[te].image:w.image[te],Se[te]=mt(w,Se[te]);const ke=Se[0],Ie=r.convert(w.format,w.colorSpace),Me=r.convert(w.type),je=b(w.internalFormat,Ie,Me,w.colorSpace),Fe=w.isVideoTexture!==!0,lt=J.__version===void 0||Q===!0,k=re.dataReady;let ve=R(w,ke);de(s.TEXTURE_CUBE_MAP,w);let q;if(He){Fe&&lt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ve,je,ke.width,ke.height);for(let te=0;te<6;te++){q=Se[te].mipmaps;for(let ye=0;ye<q.length;ye++){const xe=q[ye];w.format!==$n?Ie!==null?Fe?k&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,0,0,xe.width,xe.height,Ie,xe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,je,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?k&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,0,0,xe.width,xe.height,Ie,Me,xe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,je,xe.width,xe.height,0,Ie,Me,xe.data)}}}else{if(q=w.mipmaps,Fe&&lt){q.length>0&&ve++;const te=Ce(Se[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ve,je,te.width,te.height)}for(let te=0;te<6;te++)if(le){Fe?k&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Se[te].width,Se[te].height,Ie,Me,Se[te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,je,Se[te].width,Se[te].height,0,Ie,Me,Se[te].data);for(let ye=0;ye<q.length;ye++){const Ge=q[ye].image[te].image;Fe?k&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,0,0,Ge.width,Ge.height,Ie,Me,Ge.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,je,Ge.width,Ge.height,0,Ie,Me,Ge.data)}}else{Fe?k&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ie,Me,Se[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,je,Ie,Me,Se[te]);for(let ye=0;ye<q.length;ye++){const xe=q[ye];Fe?k&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,0,0,Ie,Me,xe.image[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,je,Ie,Me,xe.image[te])}}}f(w)&&m(s.TEXTURE_CUBE_MAP),J.__version=re.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function pe(D,w,$,Q,re,J){const Re=r.convert($.format,$.colorSpace),_e=r.convert($.type),Be=b($.internalFormat,Re,_e,$.colorSpace),He=n.get(w),le=n.get($);if(le.__renderTarget=w,!He.__hasExternalTextures){const Se=Math.max(1,w.width>>J),ke=Math.max(1,w.height>>J);re===s.TEXTURE_3D||re===s.TEXTURE_2D_ARRAY?t.texImage3D(re,J,Be,Se,ke,w.depth,0,Re,_e,null):t.texImage2D(re,J,Be,Se,ke,0,Re,_e,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),it(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,re,le.__webglTexture,0,qe(w)):(re===s.TEXTURE_2D||re>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,re,le.__webglTexture,J),t.bindFramebuffer(s.FRAMEBUFFER,null)}function se(D,w,$){if(s.bindRenderbuffer(s.RENDERBUFFER,D),w.depthBuffer){const Q=w.depthTexture,re=Q&&Q.isDepthTexture?Q.type:null,J=v(w.stencilBuffer,re),Re=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=qe(w);it(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e,J,w.width,w.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e,J,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,J,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,D)}else{const Q=w.textures;for(let re=0;re<Q.length;re++){const J=Q[re],Re=r.convert(J.format,J.colorSpace),_e=r.convert(J.type),Be=b(J.internalFormat,Re,_e,J.colorSpace),He=qe(w);$&&it(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,He,Be,w.width,w.height):it(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,He,Be,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Be,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ue(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(w.depthTexture);Q.__renderTarget=w,(!Q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),O(w.depthTexture,0);const re=Q.__webglTexture,J=qe(w);if(w.depthTexture.format===fl)it(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0);else if(w.depthTexture.format===pl)it(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function We(D){const w=n.get(D),$=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){const Q=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Q){const re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Q.removeEventListener("dispose",re)};Q.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=Q}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const Q=D.texture.mipmaps;Q&&Q.length>0?ue(w.__webglFramebuffer[0],D):ue(w.__webglFramebuffer,D)}else if($){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]===void 0)w.__webglDepthbuffer[Q]=s.createRenderbuffer(),se(w.__webglDepthbuffer[Q],D,!1);else{const re=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,J)}}else{const Q=D.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),se(w.__webglDepthbuffer,D,!1);else{const re=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,J)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ge(D,w,$){const Q=n.get(D);w!==void 0&&pe(Q.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&We(D)}function gt(D){const w=D.texture,$=n.get(D),Q=n.get(w);D.addEventListener("dispose",A);const re=D.textures,J=D.isWebGLCubeRenderTarget===!0,Re=re.length>1;if(Re||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=w.version,a.memory.textures++),J){$.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer[_e]=[];for(let Be=0;Be<w.mipmaps.length;Be++)$.__webglFramebuffer[_e][Be]=s.createFramebuffer()}else $.__webglFramebuffer[_e]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer=[];for(let _e=0;_e<w.mipmaps.length;_e++)$.__webglFramebuffer[_e]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(Re)for(let _e=0,Be=re.length;_e<Be;_e++){const He=n.get(re[_e]);He.__webglTexture===void 0&&(He.__webglTexture=s.createTexture(),a.memory.textures++)}if(D.samples>0&&it(D)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let _e=0;_e<re.length;_e++){const Be=re[_e];$.__webglColorRenderbuffer[_e]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[_e]);const He=r.convert(Be.format,Be.colorSpace),le=r.convert(Be.type),Se=b(Be.internalFormat,He,le,Be.colorSpace,D.isXRRenderTarget===!0),ke=qe(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,ke,Se,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,$.__webglColorRenderbuffer[_e])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),se($.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),de(s.TEXTURE_CUBE_MAP,w);for(let _e=0;_e<6;_e++)if(w.mipmaps&&w.mipmaps.length>0)for(let Be=0;Be<w.mipmaps.length;Be++)pe($.__webglFramebuffer[_e][Be],D,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be);else pe($.__webglFramebuffer[_e],D,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);f(w)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let _e=0,Be=re.length;_e<Be;_e++){const He=re[_e],le=n.get(He);t.bindTexture(s.TEXTURE_2D,le.__webglTexture),de(s.TEXTURE_2D,He),pe($.__webglFramebuffer,D,He,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,0),f(He)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let _e=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(_e=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(_e,Q.__webglTexture),de(_e,w),w.mipmaps&&w.mipmaps.length>0)for(let Be=0;Be<w.mipmaps.length;Be++)pe($.__webglFramebuffer[Be],D,w,s.COLOR_ATTACHMENT0,_e,Be);else pe($.__webglFramebuffer,D,w,s.COLOR_ATTACHMENT0,_e,0);f(w)&&m(_e),t.unbindTexture()}D.depthBuffer&&We(D)}function ot(D){const w=D.textures;for(let $=0,Q=w.length;$<Q;$++){const re=w[$];if(f(re)){const J=y(D),Re=n.get(re).__webglTexture;t.bindTexture(J,Re),m(J),t.unbindTexture()}}}const Xe=[],F=[];function Ct(D){if(D.samples>0){if(it(D)===!1){const w=D.textures,$=D.width,Q=D.height;let re=s.COLOR_BUFFER_BIT;const J=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=n.get(D),_e=w.length>1;if(_e)for(let He=0;He<w.length;He++)t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+He,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+He,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);const Be=D.texture.mipmaps;Be&&Be.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let He=0;He<w.length;He++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(re|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(re|=s.STENCIL_BUFFER_BIT)),_e){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Re.__webglColorRenderbuffer[He]);const le=n.get(w[He]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,le,0)}s.blitFramebuffer(0,0,$,Q,0,0,$,Q,re,s.NEAREST),l===!0&&(Xe.length=0,F.length=0,Xe.push(s.COLOR_ATTACHMENT0+He),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Xe.push(J),F.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,F)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),_e)for(let He=0;He<w.length;He++){t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+He,s.RENDERBUFFER,Re.__webglColorRenderbuffer[He]);const le=n.get(w[He]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+He,s.TEXTURE_2D,le,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const w=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function qe(D){return Math.min(i.maxSamples,D.samples)}function it(D){const w=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Te(D){const w=a.render.frame;h.get(D)!==w&&(h.set(D,w),D.update())}function mt(D,w){const $=D.colorSpace,Q=D.format,re=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==un&&$!==gs&&(ht.getTransfer($)===wt?(Q!==$n||re!==Ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),w}function Ce(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=U,this.setTexture2D=O,this.setTexture2DArray=B,this.setTexture3D=K,this.setTextureCube=X,this.rebindTextures=ge,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=it}function qb(s,e){function t(n,i=gs){let r;const a=ht.getTransfer(i);if(n===Ai)return s.UNSIGNED_BYTE;if(n===ff)return s.UNSIGNED_SHORT_4_4_4_4;if(n===pf)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Fg)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ug)return s.BYTE;if(n===Ng)return s.SHORT;if(n===ul)return s.UNSIGNED_SHORT;if(n===df)return s.INT;if(n===Ir)return s.UNSIGNED_INT;if(n===xn)return s.FLOAT;if(n===Xn)return s.HALF_FLOAT;if(n===Og)return s.ALPHA;if(n===Bg)return s.RGB;if(n===$n)return s.RGBA;if(n===fl)return s.DEPTH_COMPONENT;if(n===pl)return s.DEPTH_STENCIL;if(n===mf)return s.RED;if(n===gf)return s.RED_INTEGER;if(n===kg)return s.RG;if(n===_f)return s.RG_INTEGER;if(n===vf)return s.RGBA_INTEGER;if(n===Wc||n===Xc||n===$c||n===jc)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$c)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$c)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ud||n===dd||n===fd||n===pd)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ud)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===md||n===gd||n===_d)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===md||n===gd)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_d)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vd||n===xd||n===Md||n===yd||n===Sd||n===bd||n===Ed||n===wd||n===Td||n===Ad||n===Rd||n===Cd||n===Pd||n===Dd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Md)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ed)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Td)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ad)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yc||n===Ld||n===Id)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Yc)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ld)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Id)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zg||n===Ud||n===Nd||n===Fd)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ud)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nd)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dl?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Kb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zb=`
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

}`;class Jb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new $t,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new dn({vertexShader:Kb,fragmentShader:Zb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qb extends Fr{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const _=new Jb,f=t.getContextAttributes();let m=null,y=null;const b=[],v=[],R=new Ae;let E=null;const A=new ln;A.viewport=new Qe;const C=new ln;C.viewport=new Qe;const S=[A,C],M=new lx;let P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let ne=b[z];return ne===void 0&&(ne=new pu,b[z]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(z){let ne=b[z];return ne===void 0&&(ne=new pu,b[z]=ne),ne.getGripSpace()},this.getHand=function(z){let ne=b[z];return ne===void 0&&(ne=new pu,b[z]=ne),ne.getHandSpace()};function I(z){const ne=v.indexOf(z.inputSource);if(ne===-1)return;const pe=b[ne];pe!==void 0&&(pe.update(z.inputSource,z.frame,c||a),pe.dispatchEvent({type:z.type,data:z.inputSource}))}function N(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",O);for(let z=0;z<b.length;z++){const ne=v[z];ne!==null&&(v[z]=null,b[z].disconnect(ne))}P=null,U=null,_.reset(),e.setRenderTarget(m),p=null,d=null,u=null,i=null,y=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(z){if(i=z,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",N),i.addEventListener("inputsourceschange",O),f.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(R),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,se=null,ue=null;f.depth&&(ue=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=f.stencil?pl:fl,se=f.stencil?dl:Ir);const We={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(We),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ai(d.textureWidth,d.textureHeight,{format:$n,type:Ai,depthTexture:new i0(d.textureWidth,d.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const pe={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,pe),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new ai(p.framebufferWidth,p.framebufferHeight,{format:$n,type:Ai,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Pe.setContext(i),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function O(z){for(let ne=0;ne<z.removed.length;ne++){const pe=z.removed[ne],se=v.indexOf(pe);se>=0&&(v[se]=null,b[se].disconnect(pe))}for(let ne=0;ne<z.added.length;ne++){const pe=z.added[ne];let se=v.indexOf(pe);if(se===-1){for(let We=0;We<b.length;We++)if(We>=v.length){v.push(pe),se=We;break}else if(v[We]===null){v[We]=pe,se=We;break}if(se===-1)break}const ue=b[se];ue&&ue.connect(pe)}}const B=new L,K=new L;function X(z,ne,pe){B.setFromMatrixPosition(ne.matrixWorld),K.setFromMatrixPosition(pe.matrixWorld);const se=B.distanceTo(K),ue=ne.projectionMatrix.elements,We=pe.projectionMatrix.elements,ge=ue[14]/(ue[10]-1),gt=ue[14]/(ue[10]+1),ot=(ue[9]+1)/ue[5],Xe=(ue[9]-1)/ue[5],F=(ue[8]-1)/ue[0],Ct=(We[8]+1)/We[0],qe=ge*F,it=ge*Ct,Te=se/(-F+Ct),mt=Te*-F;if(ne.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(mt),z.translateZ(Te),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),ue[10]===-1)z.projectionMatrix.copy(ne.projectionMatrix),z.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Ce=ge+Te,D=gt+Te,w=qe-mt,$=it+(se-mt),Q=ot*gt/D*Ce,re=Xe*gt/D*Ce;z.projectionMatrix.makePerspective(w,$,Q,re,Ce,D),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function Z(z,ne){ne===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(ne.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(i===null)return;let ne=z.near,pe=z.far;_.texture!==null&&(_.depthNear>0&&(ne=_.depthNear),_.depthFar>0&&(pe=_.depthFar)),M.near=C.near=A.near=ne,M.far=C.far=A.far=pe,(P!==M.near||U!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,U=M.far),A.layers.mask=z.layers.mask|2,C.layers.mask=z.layers.mask|4,M.layers.mask=A.layers.mask|C.layers.mask;const se=z.parent,ue=M.cameras;Z(M,se);for(let We=0;We<ue.length;We++)Z(ue[We],se);ue.length===2?X(M,A,C):M.projectionMatrix.copy(A.projectionMatrix),ee(z,M,se)};function ee(z,ne,pe){pe===null?z.matrix.copy(ne.matrixWorld):(z.matrix.copy(pe.matrixWorld),z.matrix.invert(),z.matrix.multiply(ne.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(ne.projectionMatrix),z.projectionMatrixInverse.copy(ne.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Ao*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(z){l=z,d!==null&&(d.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let ae=null;function de(z,ne){if(h=ne.getViewerPose(c||a),g=ne,h!==null){const pe=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let se=!1;pe.length!==M.cameras.length&&(M.cameras.length=0,se=!0);for(let ge=0;ge<pe.length;ge++){const gt=pe[ge];let ot=null;if(p!==null)ot=p.getViewport(gt);else{const F=u.getViewSubImage(d,gt);ot=F.viewport,ge===0&&(e.setRenderTargetTextures(y,F.colorTexture,F.depthStencilTexture),e.setRenderTarget(y))}let Xe=S[ge];Xe===void 0&&(Xe=new ln,Xe.layers.enable(ge),Xe.viewport=new Qe,S[ge]=Xe),Xe.matrix.fromArray(gt.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(gt.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(ot.x,ot.y,ot.width,ot.height),ge===0&&(M.matrix.copy(Xe.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),se===!0&&M.cameras.push(Xe)}const ue=i.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const ge=u.getDepthInformation(pe[0]);ge&&ge.isValid&&ge.texture&&_.init(e,ge,i.renderState)}}for(let pe=0;pe<b.length;pe++){const se=v[pe],ue=b[pe];se!==null&&ue!==void 0&&ue.update(se,ne,c||a)}ae&&ae(z,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}const Pe=new l0;Pe.setAnimationLoop(de),this.setAnimationLoop=function(z){ae=z},this.dispose=function(){}}}const Ks=new li,e1=new $e;function t1(s,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,qg(s)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function i(f,m,y,b,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(f,m):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,v)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),_(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,y,b):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===hn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===hn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const y=e.get(m),b=y.envMap,v=y.envMapRotation;b&&(f.envMap.value=b,Ks.copy(v),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),f.envMapRotation.value.setFromMatrix4(e1.makeRotationFromEuler(Ks)),f.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,y,b){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*y,f.scale.value=b*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,y){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){const y=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function n1(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){const v=b.program;n.uniformBlockBinding(y,v)}function c(y,b){let v=i[y.id];v===void 0&&(g(y),v=h(y),i[y.id]=v,y.addEventListener("dispose",f));const R=b.program;n.updateUBOMapping(y,R);const E=e.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function h(y){const b=u();y.__bindingPointIndex=b;const v=s.createBuffer(),R=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,R,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,v),v}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const b=i[y.id],v=y.uniforms,R=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let E=0,A=v.length;E<A;E++){const C=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,M=C.length;S<M;S++){const P=C[S];if(p(P,E,S,R)===!0){const U=P.__offset,I=Array.isArray(P.value)?P.value:[P.value];let N=0;for(let O=0;O<I.length;O++){const B=I[O],K=_(B);typeof B=="number"||typeof B=="boolean"?(P.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,U+N,P.__data)):B.isMatrix3?(P.__data[0]=B.elements[0],P.__data[1]=B.elements[1],P.__data[2]=B.elements[2],P.__data[3]=0,P.__data[4]=B.elements[3],P.__data[5]=B.elements[4],P.__data[6]=B.elements[5],P.__data[7]=0,P.__data[8]=B.elements[6],P.__data[9]=B.elements[7],P.__data[10]=B.elements[8],P.__data[11]=0):(B.toArray(P.__data,N),N+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(y,b,v,R){const E=y.value,A=b+"_"+v;if(R[A]===void 0)return typeof E=="number"||typeof E=="boolean"?R[A]=E:R[A]=E.clone(),!0;{const C=R[A];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return R[A]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(y){const b=y.uniforms;let v=0;const R=16;for(let A=0,C=b.length;A<C;A++){const S=Array.isArray(b[A])?b[A]:[b[A]];for(let M=0,P=S.length;M<P;M++){const U=S[M],I=Array.isArray(U.value)?U.value:[U.value];for(let N=0,O=I.length;N<O;N++){const B=I[N],K=_(B),X=v%R,Z=X%K.boundary,ee=X+Z;v+=Z,ee!==0&&R-ee<K.storage&&(v+=R-ee),U.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=K.storage}}}const E=v%R;return E>0&&(v+=R-E),y.__size=v,y.__cache={},this}function _(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function f(y){const b=y.target;b.removeEventListener("dispose",f);const v=a.indexOf(b.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function m(){for(const y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:l,update:c,dispose:m}}class i1{constructor(e={}){const{canvas:t=ev(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let f=null,m=null;const y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let R=!1;this._outputColorSpace=It;let E=0,A=0,C=null,S=-1,M=null;const P=new Qe,U=new Qe;let I=null;const N=new we(0);let O=0,B=t.width,K=t.height,X=1,Z=null,ee=null;const ae=new Qe(0,0,B,K),de=new Qe(0,0,B,K);let Pe=!1;const z=new Ef;let ne=!1,pe=!1;const se=new $e,ue=new $e,We=new L,ge=new Qe,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function Xe(){return C===null?X:1}let F=n;function Ct(T,G){return t.getContext(T,G)}try{const T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${hf}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",xe,!1),F===null){const G="webgl2";if(F=Ct(G,T),F===null)throw Ct(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let qe,it,Te,mt,Ce,D,w,$,Q,re,J,Re,_e,Be,He,le,Se,ke,Ie,Me,je,Fe,lt,k;function ve(){qe=new fS(F),qe.init(),Fe=new qb(F,qe),it=new aS(F,qe,e,Fe),Te=new jb(F,qe),it.reverseDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),mt=new gS(F),Ce=new Ub,D=new Yb(F,qe,Te,Ce,it,Fe,mt),w=new lS(v),$=new dS(v),Q=new Sx(F),lt=new sS(F,Q),re=new pS(F,Q,mt,lt),J=new vS(F,re,Q,mt),Ie=new _S(F,it,D),le=new oS(Ce),Re=new Ib(v,w,$,qe,it,lt,le),_e=new t1(v,Ce),Be=new Fb,He=new Gb(qe),ke=new iS(v,w,$,Te,J,p,l),Se=new Xb(v,J,it),k=new n1(F,mt,it,Te),Me=new rS(F,qe,mt),je=new mS(F,qe,mt),mt.programs=Re.programs,v.capabilities=it,v.extensions=qe,v.properties=Ce,v.renderLists=Be,v.shadowMap=Se,v.state=Te,v.info=mt}ve();const q=new Qb(v,F);this.xr=q,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const T=qe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=qe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize(B,K,!1))},this.getSize=function(T){return T.set(B,K)},this.setSize=function(T,G,j=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=T,K=G,t.width=Math.floor(T*X),t.height=Math.floor(G*X),j===!0&&(t.style.width=T+"px",t.style.height=G+"px"),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(B*X,K*X).floor()},this.setDrawingBufferSize=function(T,G,j){B=T,K=G,X=j,t.width=Math.floor(T*j),t.height=Math.floor(G*j),this.setViewport(0,0,T,G)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(ae)},this.setViewport=function(T,G,j,Y){T.isVector4?ae.set(T.x,T.y,T.z,T.w):ae.set(T,G,j,Y),Te.viewport(P.copy(ae).multiplyScalar(X).round())},this.getScissor=function(T){return T.copy(de)},this.setScissor=function(T,G,j,Y){T.isVector4?de.set(T.x,T.y,T.z,T.w):de.set(T,G,j,Y),Te.scissor(U.copy(de).multiplyScalar(X).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(T){Te.setScissorTest(Pe=T)},this.setOpaqueSort=function(T){Z=T},this.setTransparentSort=function(T){ee=T},this.getClearColor=function(T){return T.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(T=!0,G=!0,j=!0){let Y=0;if(T){let V=!1;if(C!==null){const ce=C.texture.format;V=ce===vf||ce===_f||ce===gf}if(V){const ce=C.texture.type,oe=ce===Ai||ce===Ir||ce===ul||ce===dl||ce===ff||ce===pf,be=ke.getClearColor(),he=ke.getClearAlpha(),Ve=be.r,Ue=be.g,De=be.b;oe?(g[0]=Ve,g[1]=Ue,g[2]=De,g[3]=he,F.clearBufferuiv(F.COLOR,0,g)):(_[0]=Ve,_[1]=Ue,_[2]=De,_[3]=he,F.clearBufferiv(F.COLOR,0,_))}else Y|=F.COLOR_BUFFER_BIT}G&&(Y|=F.DEPTH_BUFFER_BIT),j&&(Y|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),ke.dispose(),Be.dispose(),He.dispose(),Ce.dispose(),w.dispose(),$.dispose(),J.dispose(),lt.dispose(),k.dispose(),Re.dispose(),q.dispose(),q.removeEventListener("sessionstart",Vl),q.removeEventListener("sessionend",Br),ui.stop()};function te(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const T=mt.autoReset,G=Se.enabled,j=Se.autoUpdate,Y=Se.needsUpdate,V=Se.type;ve(),mt.autoReset=T,Se.enabled=G,Se.autoUpdate=j,Se.needsUpdate=Y,Se.type=V}function xe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ge(T){const G=T.target;G.removeEventListener("dispose",Ge),_t(G)}function _t(T){Pt(T),Ce.remove(T)}function Pt(T){const G=Ce.get(T).programs;G!==void 0&&(G.forEach(function(j){Re.releaseProgram(j)}),T.isShaderMaterial&&Re.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,j,Y,V,ce){G===null&&(G=gt);const oe=V.isMesh&&V.matrixWorld.determinant()<0,be=$l(T,G,j,Y,V);Te.setMaterial(Y,oe);let he=j.index,Ve=1;if(Y.wireframe===!0){if(he=re.getWireframeAttribute(j),he===void 0)return;Ve=2}const Ue=j.drawRange,De=j.attributes.position;let tt=Ue.start*Ve,Oe=(Ue.start+Ue.count)*Ve;ce!==null&&(tt=Math.max(tt,ce.start*Ve),Oe=Math.min(Oe,(ce.start+ce.count)*Ve)),he!==null?(tt=Math.max(tt,0),Oe=Math.min(Oe,he.count)):De!=null&&(tt=Math.max(tt,0),Oe=Math.min(Oe,De.count));const Ke=Oe-tt;if(Ke<0||Ke===1/0)return;lt.setup(V,Y,be,j,he);let At,at=Me;if(he!==null&&(At=Q.get(he),at=je,at.setIndex(At)),V.isMesh)Y.wireframe===!0?(Te.setLineWidth(Y.wireframeLinewidth*Xe()),at.setMode(F.LINES)):at.setMode(F.TRIANGLES);else if(V.isLine){let Ne=Y.linewidth;Ne===void 0&&(Ne=1),Te.setLineWidth(Ne*Xe()),V.isLineSegments?at.setMode(F.LINES):V.isLineLoop?at.setMode(F.LINE_LOOP):at.setMode(F.LINE_STRIP)}else V.isPoints?at.setMode(F.POINTS):V.isSprite&&at.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)qc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),at.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))at.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ne=V._multiDrawStarts,Nt=V._multiDrawCounts,ct=V._multiDrawCount,Pn=he?Q.get(he).bytesPerElement:1,Ci=Ce.get(Y).currentProgram.getUniforms();for(let xt=0;xt<ct;xt++)Ci.setValue(F,"_gl_DrawID",xt),at.render(Ne[xt]/Pn,Nt[xt])}else if(V.isInstancedMesh)at.renderInstances(tt,Ke,V.count);else if(j.isInstancedBufferGeometry){const Ne=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Nt=Math.min(j.instanceCount,Ne);at.renderInstances(tt,Ke,Nt)}else at.render(tt,Ke)};function ut(T,G,j){T.transparent===!0&&T.side===cn&&T.forceSinglePass===!1?(T.side=hn,T.needsUpdate=!0,kr(T,G,j),T.side=Ti,T.needsUpdate=!0,kr(T,G,j),T.side=cn):kr(T,G,j)}this.compile=function(T,G,j=null){j===null&&(j=T),m=He.get(j),m.init(G),b.push(m),j.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),T!==j&&T.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();const Y=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ce=V.material;if(ce)if(Array.isArray(ce))for(let oe=0;oe<ce.length;oe++){const be=ce[oe];ut(be,j,V),Y.add(be)}else ut(ce,j,V),Y.add(ce)}),m=b.pop(),Y},this.compileAsync=function(T,G,j=null){const Y=this.compile(T,G,j);return new Promise(V=>{function ce(){if(Y.forEach(function(oe){Ce.get(oe).currentProgram.isReady()&&Y.delete(oe)}),Y.size===0){V(T);return}setTimeout(ce,10)}qe.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let yn=null;function Cn(T){yn&&yn(T)}function Vl(){ui.stop()}function Br(){ui.start()}const ui=new l0;ui.setAnimationLoop(Cn),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(T){yn=T,q.setAnimationLoop(T),T===null?ui.stop():ui.start()},q.addEventListener("sessionstart",Vl),q.addEventListener("sessionend",Br),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(G),G=q.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,G,C),m=He.get(T,b.length),m.init(G),b.push(m),ue.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),z.setFromProjectionMatrix(ue),pe=this.localClippingEnabled,ne=le.init(this.clippingPlanes,pe),f=Be.get(T,y.length),f.init(),y.push(f),q.enabled===!0&&q.isPresenting===!0){const ce=v.xr.getDepthSensingMesh();ce!==null&&Gs(ce,G,-1/0,v.sortObjects)}Gs(T,G,0,v.sortObjects),f.finish(),v.sortObjects===!0&&f.sort(Z,ee),ot=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,ot&&ke.addToRenderList(f,T),this.info.render.frame++,ne===!0&&le.beginShadows();const j=m.state.shadowsArray;Se.render(j,T,G),ne===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=f.opaque,V=f.transmissive;if(m.setupLights(),G.isArrayCamera){const ce=G.cameras;if(V.length>0)for(let oe=0,be=ce.length;oe<be;oe++){const he=ce[oe];Wl(Y,V,T,he)}ot&&ke.render(T);for(let oe=0,be=ce.length;oe<be;oe++){const he=ce[oe];Vs(f,T,he,he.viewport)}}else V.length>0&&Wl(Y,V,T,G),ot&&ke.render(T),Vs(f,T,G);C!==null&&A===0&&(D.updateMultisampleRenderTarget(C),D.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(v,T,G),lt.resetDefaultState(),S=-1,M=null,b.pop(),b.length>0?(m=b[b.length-1],ne===!0&&le.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?f=y[y.length-1]:f=null};function Gs(T,G,j,Y){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||z.intersectsSprite(T)){Y&&ge.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ue);const oe=J.update(T),be=T.material;be.visible&&f.push(T,oe,be,j,ge.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||z.intersectsObject(T))){const oe=J.update(T),be=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ge.copy(T.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),ge.copy(oe.boundingSphere.center)),ge.applyMatrix4(T.matrixWorld).applyMatrix4(ue)),Array.isArray(be)){const he=oe.groups;for(let Ve=0,Ue=he.length;Ve<Ue;Ve++){const De=he[Ve],tt=be[De.materialIndex];tt&&tt.visible&&f.push(T,oe,tt,j,ge.z,De)}}else be.visible&&f.push(T,oe,be,j,ge.z,null)}}const ce=T.children;for(let oe=0,be=ce.length;oe<be;oe++)Gs(ce[oe],G,j,Y)}function Vs(T,G,j,Y){const V=T.opaque,ce=T.transmissive,oe=T.transparent;m.setupLightsView(j),ne===!0&&le.setGlobalState(v.clippingPlanes,j),Y&&Te.viewport(P.copy(Y)),V.length>0&&Ws(V,G,j),ce.length>0&&Ws(ce,G,j),oe.length>0&&Ws(oe,G,j),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Wl(T,G,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new ai(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?Xn:Ai,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));const ce=m.state.transmissionRenderTarget[Y.id],oe=Y.viewport||P;ce.setSize(oe.z*v.transmissionResolutionScale,oe.w*v.transmissionResolutionScale);const be=v.getRenderTarget();v.setRenderTarget(ce),v.getClearColor(N),O=v.getClearAlpha(),O<1&&v.setClearColor(16777215,.5),v.clear(),ot&&ke.render(j);const he=v.toneMapping;v.toneMapping=Hs;const Ve=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),ne===!0&&le.setGlobalState(v.clippingPlanes,Y),Ws(T,j,Y),D.updateMultisampleRenderTarget(ce),D.updateRenderTargetMipmap(ce),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let De=0,tt=G.length;De<tt;De++){const Oe=G[De],Ke=Oe.object,At=Oe.geometry,at=Oe.material,Ne=Oe.group;if(at.side===cn&&Ke.layers.test(Y.layers)){const Nt=at.side;at.side=hn,at.needsUpdate=!0,Xl(Ke,j,Y,At,at,Ne),at.side=Nt,at.needsUpdate=!0,Ue=!0}}Ue===!0&&(D.updateMultisampleRenderTarget(ce),D.updateRenderTargetMipmap(ce))}v.setRenderTarget(be),v.setClearColor(N,O),Ve!==void 0&&(Y.viewport=Ve),v.toneMapping=he}function Ws(T,G,j){const Y=G.isScene===!0?G.overrideMaterial:null;for(let V=0,ce=T.length;V<ce;V++){const oe=T[V],be=oe.object,he=oe.geometry,Ve=oe.group;let Ue=oe.material;Ue.allowOverride===!0&&Y!==null&&(Ue=Y),be.layers.test(j.layers)&&Xl(be,G,j,he,Ue,Ve)}}function Xl(T,G,j,Y,V,ce){T.onBeforeRender(v,G,j,Y,V,ce),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(v,G,j,Y,T,ce),V.transparent===!0&&V.side===cn&&V.forceSinglePass===!1?(V.side=hn,V.needsUpdate=!0,v.renderBufferDirect(j,G,Y,V,T,ce),V.side=Ti,V.needsUpdate=!0,v.renderBufferDirect(j,G,Y,V,T,ce),V.side=cn):v.renderBufferDirect(j,G,Y,V,T,ce),T.onAfterRender(v,G,j,Y,V,ce)}function kr(T,G,j){G.isScene!==!0&&(G=gt);const Y=Ce.get(T),V=m.state.lights,ce=m.state.shadowsArray,oe=V.state.version,be=Re.getParameters(T,V.state,ce,G,j),he=Re.getProgramCacheKey(be);let Ve=Y.programs;Y.environment=T.isMeshStandardMaterial?G.environment:null,Y.fog=G.fog,Y.envMap=(T.isMeshStandardMaterial?$:w).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,Ve===void 0&&(T.addEventListener("dispose",Ge),Ve=new Map,Y.programs=Ve);let Ue=Ve.get(he);if(Ue!==void 0){if(Y.currentProgram===Ue&&Y.lightsStateVersion===oe)return Oo(T,be),Ue}else be.uniforms=Re.getUniforms(T),T.onBeforeCompile(be,v),Ue=Re.acquireProgram(be,he),Ve.set(he,Ue),Y.uniforms=be.uniforms;const De=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(De.clippingPlanes=le.uniform),Oo(T,be),Y.needsLights=et(T),Y.lightsStateVersion=oe,Y.needsLights&&(De.ambientLightColor.value=V.state.ambient,De.lightProbe.value=V.state.probe,De.directionalLights.value=V.state.directional,De.directionalLightShadows.value=V.state.directionalShadow,De.spotLights.value=V.state.spot,De.spotLightShadows.value=V.state.spotShadow,De.rectAreaLights.value=V.state.rectArea,De.ltc_1.value=V.state.rectAreaLTC1,De.ltc_2.value=V.state.rectAreaLTC2,De.pointLights.value=V.state.point,De.pointLightShadows.value=V.state.pointShadow,De.hemisphereLights.value=V.state.hemi,De.directionalShadowMap.value=V.state.directionalShadowMap,De.directionalShadowMatrix.value=V.state.directionalShadowMatrix,De.spotShadowMap.value=V.state.spotShadowMap,De.spotLightMatrix.value=V.state.spotLightMatrix,De.spotLightMap.value=V.state.spotLightMap,De.pointShadowMap.value=V.state.pointShadowMap,De.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=Ue,Y.uniformsList=null,Ue}function ts(T){if(T.uniformsList===null){const G=T.currentProgram.getUniforms();T.uniformsList=Kc.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function Oo(T,G){const j=Ce.get(T);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function $l(T,G,j,Y,V){G.isScene!==!0&&(G=gt),D.resetTextureUnits();const ce=G.fog,oe=Y.isMeshStandardMaterial?G.environment:null,be=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:un,he=(Y.isMeshStandardMaterial?$:w).get(Y.envMap||oe),Ve=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ue=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),De=!!j.morphAttributes.position,tt=!!j.morphAttributes.normal,Oe=!!j.morphAttributes.color;let Ke=Hs;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ke=v.toneMapping);const At=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,at=At!==void 0?At.length:0,Ne=Ce.get(Y),Nt=m.state.lights;if(ne===!0&&(pe===!0||T!==M)){const Et=T===M&&Y.id===S;le.setState(Y,T,Et)}let ct=!1;Y.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Nt.state.version||Ne.outputColorSpace!==be||V.isBatchedMesh&&Ne.batching===!1||!V.isBatchedMesh&&Ne.batching===!0||V.isBatchedMesh&&Ne.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ne.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ne.instancing===!1||!V.isInstancedMesh&&Ne.instancing===!0||V.isSkinnedMesh&&Ne.skinning===!1||!V.isSkinnedMesh&&Ne.skinning===!0||V.isInstancedMesh&&Ne.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ne.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ne.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ne.instancingMorph===!1&&V.morphTexture!==null||Ne.envMap!==he||Y.fog===!0&&Ne.fog!==ce||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==le.numPlanes||Ne.numIntersection!==le.numIntersection)||Ne.vertexAlphas!==Ve||Ne.vertexTangents!==Ue||Ne.morphTargets!==De||Ne.morphNormals!==tt||Ne.morphColors!==Oe||Ne.toneMapping!==Ke||Ne.morphTargetsCount!==at)&&(ct=!0):(ct=!0,Ne.__version=Y.version);let Pn=Ne.currentProgram;ct===!0&&(Pn=kr(Y,G,V));let Ci=!1,xt=!1,ns=!1;const Ee=Pn.getUniforms(),bt=Ne.uniforms;if(Te.useProgram(Pn.program)&&(Ci=!0,xt=!0,ns=!0),Y.id!==S&&(S=Y.id,xt=!0),Ci||M!==T){Te.buffers.depth.getReversed()?(se.copy(T.projectionMatrix),nv(se),iv(se),Ee.setValue(F,"projectionMatrix",se)):Ee.setValue(F,"projectionMatrix",T.projectionMatrix),Ee.setValue(F,"viewMatrix",T.matrixWorldInverse);const Vt=Ee.map.cameraPosition;Vt!==void 0&&Vt.setValue(F,We.setFromMatrixPosition(T.matrixWorld)),it.logarithmicDepthBuffer&&Ee.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ee.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,xt=!0,ns=!0)}if(V.isSkinnedMesh){Ee.setOptional(F,V,"bindMatrix"),Ee.setOptional(F,V,"bindMatrixInverse");const Et=V.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),Ee.setValue(F,"boneTexture",Et.boneTexture,D))}V.isBatchedMesh&&(Ee.setOptional(F,V,"batchingTexture"),Ee.setValue(F,"batchingTexture",V._matricesTexture,D),Ee.setOptional(F,V,"batchingIdTexture"),Ee.setValue(F,"batchingIdTexture",V._indirectTexture,D),Ee.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&Ee.setValue(F,"batchingColorTexture",V._colorsTexture,D));const Gt=j.morphAttributes;if((Gt.position!==void 0||Gt.normal!==void 0||Gt.color!==void 0)&&Ie.update(V,j,Pn),(xt||Ne.receiveShadow!==V.receiveShadow)&&(Ne.receiveShadow=V.receiveShadow,Ee.setValue(F,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(bt.envMap.value=he,bt.flipEnvMap.value=he.isCubeTexture&&he.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&G.environment!==null&&(bt.envMapIntensity.value=G.environmentIntensity),xt&&(Ee.setValue(F,"toneMappingExposure",v.toneMappingExposure),Ne.needsLights&&fe(bt,ns),ce&&Y.fog===!0&&_e.refreshFogUniforms(bt,ce),_e.refreshMaterialUniforms(bt,Y,X,K,m.state.transmissionRenderTarget[T.id]),Kc.upload(F,ts(Ne),bt,D)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Kc.upload(F,ts(Ne),bt,D),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ee.setValue(F,"center",V.center),Ee.setValue(F,"modelViewMatrix",V.modelViewMatrix),Ee.setValue(F,"normalMatrix",V.normalMatrix),Ee.setValue(F,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Et=Y.uniformsGroups;for(let Vt=0,is=Et.length;Vt<is;Vt++){const Fn=Et[Vt];k.update(Fn,Pn),k.bind(Fn,Pn)}}return Pn}function fe(T,G){T.ambientLightColor.needsUpdate=G,T.lightProbe.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function et(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,G,j){const Y=Ce.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ce.get(T.texture).__webglTexture=G,Ce.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,G){const j=Ce.get(T);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0};const rt=F.createFramebuffer();this.setRenderTarget=function(T,G=0,j=0){C=T,E=G,A=j;let Y=!0,V=null,ce=!1,oe=!1;if(T){const he=Ce.get(T);if(he.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(F.FRAMEBUFFER,null),Y=!1;else if(he.__webglFramebuffer===void 0)D.setupRenderTarget(T);else if(he.__hasExternalTextures)D.rebindTextures(T,Ce.get(T.texture).__webglTexture,Ce.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const De=T.depthTexture;if(he.__boundDepthTexture!==De){if(De!==null&&Ce.has(De)&&(T.width!==De.image.width||T.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(T)}}const Ve=T.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(oe=!0);const Ue=Ce.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ue[G])?V=Ue[G][j]:V=Ue[G],ce=!0):T.samples>0&&D.useMultisampledRTT(T)===!1?V=Ce.get(T).__webglMultisampledFramebuffer:Array.isArray(Ue)?V=Ue[j]:V=Ue,P.copy(T.viewport),U.copy(T.scissor),I=T.scissorTest}else P.copy(ae).multiplyScalar(X).floor(),U.copy(de).multiplyScalar(X).floor(),I=Pe;if(j!==0&&(V=rt),Te.bindFramebuffer(F.FRAMEBUFFER,V)&&Y&&Te.drawBuffers(T,V),Te.viewport(P),Te.scissor(U),Te.setScissorTest(I),ce){const he=Ce.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,he.__webglTexture,j)}else if(oe){const he=Ce.get(T.texture),Ve=G;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,he.__webglTexture,j,Ve)}else if(T!==null&&j!==0){const he=Ce.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,he.__webglTexture,j)}S=-1},this.readRenderTargetPixels=function(T,G,j,Y,V,ce,oe){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ce.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&oe!==void 0&&(be=be[oe]),be){Te.bindFramebuffer(F.FRAMEBUFFER,be);try{const he=T.texture,Ve=he.format,Ue=he.type;if(!it.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-Y&&j>=0&&j<=T.height-V&&F.readPixels(G,j,Y,V,Fe.convert(Ve),Fe.convert(Ue),ce)}finally{const he=C!==null?Ce.get(C).__webglFramebuffer:null;Te.bindFramebuffer(F.FRAMEBUFFER,he)}}},this.readRenderTargetPixelsAsync=async function(T,G,j,Y,V,ce,oe){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ce.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&oe!==void 0&&(be=be[oe]),be)if(G>=0&&G<=T.width-Y&&j>=0&&j<=T.height-V){Te.bindFramebuffer(F.FRAMEBUFFER,be);const he=T.texture,Ve=he.format,Ue=he.type;if(!it.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const De=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,De),F.bufferData(F.PIXEL_PACK_BUFFER,ce.byteLength,F.STREAM_READ),F.readPixels(G,j,Y,V,Fe.convert(Ve),Fe.convert(Ue),0);const tt=C!==null?Ce.get(C).__webglFramebuffer:null;Te.bindFramebuffer(F.FRAMEBUFFER,tt);const Oe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await tv(F,Oe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,De),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ce),F.deleteBuffer(De),F.deleteSync(Oe),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,G=null,j=0){const Y=Math.pow(2,-j),V=Math.floor(T.image.width*Y),ce=Math.floor(T.image.height*Y),oe=G!==null?G.x:0,be=G!==null?G.y:0;D.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,j,0,0,oe,be,V,ce),Te.unbindTexture()};const dt=F.createFramebuffer(),Bt=F.createFramebuffer();this.copyTextureToTexture=function(T,G,j=null,Y=null,V=0,ce=null){ce===null&&(V!==0?(qc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=V,V=0):ce=0);let oe,be,he,Ve,Ue,De,tt,Oe,Ke;const At=T.isCompressedTexture?T.mipmaps[ce]:T.image;if(j!==null)oe=j.max.x-j.min.x,be=j.max.y-j.min.y,he=j.isBox3?j.max.z-j.min.z:1,Ve=j.min.x,Ue=j.min.y,De=j.isBox3?j.min.z:0;else{const Gt=Math.pow(2,-V);oe=Math.floor(At.width*Gt),be=Math.floor(At.height*Gt),T.isDataArrayTexture?he=At.depth:T.isData3DTexture?he=Math.floor(At.depth*Gt):he=1,Ve=0,Ue=0,De=0}Y!==null?(tt=Y.x,Oe=Y.y,Ke=Y.z):(tt=0,Oe=0,Ke=0);const at=Fe.convert(G.format),Ne=Fe.convert(G.type);let Nt;G.isData3DTexture?(D.setTexture3D(G,0),Nt=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(D.setTexture2DArray(G,0),Nt=F.TEXTURE_2D_ARRAY):(D.setTexture2D(G,0),Nt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);const ct=F.getParameter(F.UNPACK_ROW_LENGTH),Pn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ci=F.getParameter(F.UNPACK_SKIP_PIXELS),xt=F.getParameter(F.UNPACK_SKIP_ROWS),ns=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,At.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,At.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ve),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ue),F.pixelStorei(F.UNPACK_SKIP_IMAGES,De);const Ee=T.isDataArrayTexture||T.isData3DTexture,bt=G.isDataArrayTexture||G.isData3DTexture;if(T.isDepthTexture){const Gt=Ce.get(T),Et=Ce.get(G),Vt=Ce.get(Gt.__renderTarget),is=Ce.get(Et.__renderTarget);Te.bindFramebuffer(F.READ_FRAMEBUFFER,Vt.__webglFramebuffer),Te.bindFramebuffer(F.DRAW_FRAMEBUFFER,is.__webglFramebuffer);for(let Fn=0;Fn<he;Fn++)Ee&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ce.get(T).__webglTexture,V,De+Fn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ce.get(G).__webglTexture,ce,Ke+Fn)),F.blitFramebuffer(Ve,Ue,oe,be,tt,Oe,oe,be,F.DEPTH_BUFFER_BIT,F.NEAREST);Te.bindFramebuffer(F.READ_FRAMEBUFFER,null),Te.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Ce.has(T)){const Gt=Ce.get(T),Et=Ce.get(G);Te.bindFramebuffer(F.READ_FRAMEBUFFER,dt),Te.bindFramebuffer(F.DRAW_FRAMEBUFFER,Bt);for(let Vt=0;Vt<he;Vt++)Ee?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gt.__webglTexture,V,De+Vt):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Gt.__webglTexture,V),bt?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Et.__webglTexture,ce,Ke+Vt):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Et.__webglTexture,ce),V!==0?F.blitFramebuffer(Ve,Ue,oe,be,tt,Oe,oe,be,F.COLOR_BUFFER_BIT,F.NEAREST):bt?F.copyTexSubImage3D(Nt,ce,tt,Oe,Ke+Vt,Ve,Ue,oe,be):F.copyTexSubImage2D(Nt,ce,tt,Oe,Ve,Ue,oe,be);Te.bindFramebuffer(F.READ_FRAMEBUFFER,null),Te.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else bt?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Nt,ce,tt,Oe,Ke,oe,be,he,at,Ne,At.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(Nt,ce,tt,Oe,Ke,oe,be,he,at,At.data):F.texSubImage3D(Nt,ce,tt,Oe,Ke,oe,be,he,at,Ne,At):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ce,tt,Oe,oe,be,at,Ne,At.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ce,tt,Oe,At.width,At.height,at,At.data):F.texSubImage2D(F.TEXTURE_2D,ce,tt,Oe,oe,be,at,Ne,At);F.pixelStorei(F.UNPACK_ROW_LENGTH,ct),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Pn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ci),F.pixelStorei(F.UNPACK_SKIP_ROWS,xt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ns),ce===0&&G.generateMipmaps&&F.generateMipmap(Nt),Te.unbindTexture()},this.copyTextureToTexture3D=function(T,G,j=null,Y=null,V=0){return qc('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,G,j,Y,V)},this.initRenderTarget=function(T){Ce.get(T).__webglFramebuffer===void 0&&D.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?D.setTextureCube(T,0):T.isData3DTexture?D.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?D.setTexture2DArray(T,0):D.setTexture2D(T,0),Te.unbindTexture()},this.resetState=function(){E=0,A=0,C=null,Te.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}var ga,_a,va,rr,xa,Ma,ya,Sa,rn,Gd,Zc,Vd,Wd,p0;class f0{constructor(e){W(this,rn);ie(this,"renderer");ie(this,"scene",new vl);ie(this,"camera");W(this,ga);W(this,_a);W(this,va,new Set);W(this,rr,new Set);W(this,xa,new Map);W(this,Ma,new cx(!1));W(this,ya,!1);W(this,Sa,null);H(this,ga,e),this.renderer=new i1({antialias:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=It,this.renderer.toneMapping=uf,this.renderer.toneMappingExposure=1,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Rg,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.domElement.style.display="block",e.appendChild(this.renderer.domElement),this.camera=new ln(32,1,.1,200),H(this,_a,new ResizeObserver(()=>this.resize())),x(this,_a).observe(e),this.resize()}add(e){this.scene.add(e)}addInset(e){return x(this,rr).add(e),()=>x(this,rr).delete(e)}setInsetDraw(e,t){t?x(this,xa).set(e,t):x(this,xa).delete(e)}setMainViewport(e){H(this,Sa,e),nt(this,rn,Zc).call(this)}onFrame(e){return x(this,va).add(e),()=>x(this,va).delete(e)}start(){x(this,ya)||(H(this,ya,!0),x(this,Ma).start(),this.renderer.setAnimationLoop(()=>{const e=Math.min(x(this,Ma).getDelta(),.1)*1e6,t=nt(this,rn,Zc).call(this);for(const n of x(this,va))n(e);t&&nt(this,rn,Vd).call(this,t),this.renderer.render(this.scene,this.camera),t&&nt(this,rn,Wd).call(this),x(this,rr).size&&nt(this,rn,p0).call(this)}))}stop(){H(this,ya,!1),this.renderer.setAnimationLoop(null),x(this,Ma).stop()}resize(){const e=Math.max(1,x(this,ga).clientWidth),t=Math.max(1,x(this,ga).clientHeight);this.renderer.setSize(e,t,!0),nt(this,rn,Zc).call(this)}dispose(){this.stop(),x(this,_a).disconnect(),this.renderer.dispose(),this.renderer.domElement.remove()}}ga=new WeakMap,_a=new WeakMap,va=new WeakMap,rr=new WeakMap,xa=new WeakMap,Ma=new WeakMap,ya=new WeakMap,Sa=new WeakMap,rn=new WeakSet,Gd=function(e){const t=this.renderer.domElement,n=t.getBoundingClientRect(),i=e.getBoundingClientRect();if(n.width<1||n.height<1)return null;const r=t.clientWidth/n.width,a=t.clientHeight/n.height,o=Math.round(i.width*r),l=Math.round(i.height*a);return o<2||l<2?null:{x:Math.round((i.left-n.left)*r),y:Math.round((n.bottom-i.bottom)*a),w:o,h:l}},Zc=function(){const e=x(this,Sa)?nt(this,rn,Gd).call(this,x(this,Sa)):null,t=this.renderer.domElement,n=e?e.w/e.h:Math.max(1,t.clientWidth)/Math.max(1,t.clientHeight);return Math.abs(this.camera.aspect-n)>1e-6&&(this.camera.aspect=n,this.camera.updateProjectionMatrix()),e},Vd=function(e){this.renderer.setViewport(e.x,e.y,e.w,e.h),this.renderer.setScissor(e.x,e.y,e.w,e.h),this.renderer.setScissorTest(!0)},Wd=function(){const e=this.renderer.domElement;this.renderer.setScissorTest(!1),this.renderer.setViewport(0,0,e.clientWidth,e.clientHeight)},p0=function(){for(const e of x(this,rr)){const t=nt(this,rn,Gd).call(this,e.element);if(!t)continue;Math.abs(e.camera.aspect-t.w/t.h)>1e-6&&(e.camera.aspect=t.w/t.h,e.camera.updateProjectionMatrix()),nt(this,rn,Vd).call(this,t);const n=x(this,xa).get(e.scene);n?n(this.renderer,e.scene,e.camera,t):this.renderer.render(e.scene,e.camera)}nt(this,rn,Wd).call(this)};const dm={type:"change"},Uf={type:"start"},m0={type:"end"},wc=new kl,fm=new ms,s1=Math.cos(70*Oh.DEG2RAD),Wt=new L,Sn=2*Math.PI,Tt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ru=1e-6;class g0 extends Mx{constructor(e,t=null){super(e,t),this.state=Tt.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:da.ROTATE,MIDDLE:da.DOLLY,RIGHT:da.PAN},this.touches={ONE:ca.ROTATE,TWO:ca.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new Ri,this._lastTargetPosition=new L,this._quat=new Ri().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new zp,this._sphericalDelta=new zp,this._scale=1,this._panOffset=new L,this._rotateStart=new Ae,this._rotateEnd=new Ae,this._rotateDelta=new Ae,this._panStart=new Ae,this._panEnd=new Ae,this._panDelta=new Ae,this._dollyStart=new Ae,this._dollyEnd=new Ae,this._dollyDelta=new Ae,this._dollyDirection=new L,this._mouse=new Ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=a1.bind(this),this._onPointerDown=r1.bind(this),this._onPointerUp=o1.bind(this),this._onContextMenu=p1.bind(this),this._onMouseWheel=h1.bind(this),this._onKeyDown=u1.bind(this),this._onTouchStart=d1.bind(this),this._onTouchMove=f1.bind(this),this._onMouseDown=l1.bind(this),this._onMouseMove=c1.bind(this),this._interceptControlDown=m1.bind(this),this._interceptControlUp=g1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(dm),this.update(),this.state=Tt.NONE}update(e=null){const t=this.object.position;Wt.copy(t).sub(this.target),Wt.applyQuaternion(this._quat),this._spherical.setFromVector3(Wt),this.autoRotate&&this.state===Tt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Sn:n>Math.PI&&(n-=Sn),i<-Math.PI?i+=Sn:i>Math.PI&&(i-=Sn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Wt.setFromSpherical(this._spherical),Wt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Wt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Wt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new L(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Wt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(wc.origin.copy(this.object.position),wc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(wc.direction))<s1?this.object.lookAt(this.target):(fm.setFromNormalAndCoplanarPoint(this.object.up,this.target),wc.intersectPlane(fm,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ru||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ru||this._lastTargetPosition.distanceToSquared(this.target)>Ru?(this.dispatchEvent(dm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Sn/60*this.autoRotateSpeed*e:Sn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Wt.setFromMatrixColumn(t,0),Wt.multiplyScalar(-e),this._panOffset.add(Wt)}_panUp(e,t){this.screenSpacePanning===!0?Wt.setFromMatrixColumn(t,1):(Wt.setFromMatrixColumn(t,0),Wt.crossVectors(this.object.up,Wt)),Wt.multiplyScalar(e),this._panOffset.add(Wt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;Wt.copy(i).sub(this.target);let r=Wt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ae,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function r1(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function a1(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function o1(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(m0),this.state=Tt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function l1(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case da.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Tt.DOLLY;break;case da.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Tt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Tt.ROTATE}break;case da.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Tt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Tt.PAN}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(Uf)}function c1(s){switch(this.state){case Tt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Tt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function h1(s){this.enabled===!1||this.enableZoom===!1||this.state!==Tt.NONE||(s.preventDefault(),this.dispatchEvent(Uf),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(m0))}function u1(s){this.enabled!==!1&&this._handleKeyDown(s)}function d1(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case ca.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Tt.TOUCH_ROTATE;break;case ca.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Tt.TOUCH_PAN;break;default:this.state=Tt.NONE}break;case 2:switch(this.touches.TWO){case ca.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Tt.TOUCH_DOLLY_PAN;break;case ca.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Tt.TOUCH_DOLLY_ROTATE;break;default:this.state=Tt.NONE}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(Uf)}function f1(s){switch(this._trackPointer(s),this.state){case Tt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Tt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Tt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Tt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Tt.NONE}}function p1(s){this.enabled!==!1&&s.preventDefault()}function m1(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function g1(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const _1=.55;class v1{constructor(e,t){ie(this,"controls");this.controls=new g0(e,t);const n=this.controls;n.enableDamping=!0,n.dampingFactor=.06,n.rotateSpeed=.6,n.zoomSpeed=.8,n.panSpeed=.6,n.minDistance=3.2,n.maxDistance=14,n.minPolarAngle=.15,n.maxPolarAngle=Math.PI/2-.04,n.target.set(0,_1,0),e.position.set(-4.6,1.45,-4.9),n.update()}update(){this.controls.update()}dispose(){this.controls.dispose()}}const pm=395016;function x1(s){const e=new ch(s),t=M1(),n=e.fromScene(t,.02).texture;return e.dispose(),v0(t),n}function _0(s,e){const t=x1(s);e.environment=t,e.background=new we(pm),e.fog=new Ji(pm,12,32);const n=new Jt;n.name="Studio";const i=new St(new Hh(40,96),new si({color:789775,roughness:.32,metalness:0,envMapIntensity:.6}));i.name="StudioFloor",i.rotation.x=-Math.PI/2,i.receiveShadow=!0,n.add(i);const r=new St(new ci(3.4,5.6),new Rn({map:y1(),transparent:!0,depthWrite:!1,opacity:.85}));r.name="ContactShadow",r.rotation.x=-Math.PI/2,r.position.y=.002,r.renderOrder=1,n.add(r);const a=new a0(16777215,2.2);a.name="KeyLight",a.position.set(2.5,9,3.5),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.bias=-3e-4,a.shadow.normalBias=.02;const o=a.shadow.camera;return o.left=-3.5,o.right=3.5,o.top=3.5,o.bottom=-3.5,o.near=1,o.far=20,n.add(a,a.target),{group:n,environment:t,dispose(){t.dispose(),v0(n)}}}function M1(){const s=new vl;s.add(new St(new Io(30,14,30),new Rn({color:723982,side:hn})));const e=(t,n,i,r,a,o,l,c)=>{const h=new St(new ci(t,n),new Rn({color:new we(1,1,1).multiplyScalar(i),side:hn}));h.position.set(r,a,o),h.rotation.set(l,c,0),s.add(h)};return e(2.4,9,8,0,6.5,0,-Math.PI/2,0),e(9,.7,4.5,-8,2.4,0,0,-Math.PI/2),e(9,.7,4.5,8,2.4,0,0,Math.PI/2),e(4,1.2,1.6,0,2.2,-10,0,Math.PI),e(4,1.2,1.2,0,2.2,10,0,0),s}function y1(){const s=document.createElement("canvas");s.width=s.height=128;const e=s.getContext("2d");if(!e)throw new Error("2D canvas unavailable");const t=e.createRadialGradient(64,64,8,64,64,64);t.addColorStop(0,"rgba(0,0,0,0.9)"),t.addColorStop(.55,"rgba(0,0,0,0.45)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);const n=new zh(s);return n.colorSpace=It,n}function v0(s){s.traverse(e=>{var i;const t=e;if(!t.isMesh)return;t.geometry.dispose();const n=t.material;(i=n.map)==null||i.dispose(),n.dispose()})}function S1(s){let e=s.groundY??0;s.surfaceY!==null&&s.surfaceY<=s.eyeY&&s.surfaceY>e&&(e=s.surfaceY);const t=Math.max(s.minEyeHeight,s.eyeY-e),n=Math.min(Math.max(t*.25,.3),200),i=Math.max(.1,Math.min(n,.5*s.targetDistance)),r=Math.max(12e3,s.targetDistance*6);return{near:i,far:r}}const b1=s=>s<.5?4*s*s*s:1-(-2*s+2)**3/2;var tn,ba,yl,ar,Sl,ki,Ea,es,Xd,x0,M0;class E1{constructor(e,t,n){W(this,es);ie(this,"controls");W(this,tn);W(this,ba);W(this,yl);W(this,ar);W(this,Sl);W(this,ki,null);W(this,Ea,0);H(this,tn,e),H(this,ba,n.groundHeightAt),H(this,yl,n.surfaceBelow),H(this,ar,n.minEyeHeightMeters??1.5),H(this,Sl,n.transitionSeconds??1.2);const i=this.controls=new g0(e,t);i.enableDamping=!0,i.dampingFactor=.08,i.rotateSpeed=.5,i.zoomSpeed=1,i.panSpeed=1,i.screenSpacePanning=!1,i.zoomToCursor=!0,i.minDistance=3,i.maxDistance=n.maxDistanceMeters??9e3,i.minPolarAngle=0,i.maxPolarAngle=Math.PI/2+.35,i.addEventListener("start",()=>{H(this,ki,null)})}setView(e,t=!0){if(!t){H(this,ki,null),nt(this,es,Xd).call(this,e);return}H(this,ki,{from:this.view(),to:e,t:0}),H(this,Ea,performance.now())}view(){const e=x(this,tn).position,t=this.controls.target;return{position:{x:e.x,y:e.y,z:e.z},target:{x:t.x,y:t.y,z:t.z}}}get transitioning(){return x(this,ki)!==null}get clipPlanes(){return{near:x(this,tn).near,far:x(this,tn).far}}update(){const e=x(this,ki);if(e){const t=performance.now();e.t=Math.min(1,e.t+(t-x(this,Ea))/1e3/x(this,Sl)),H(this,Ea,t);const n=b1(e.t),i=(r,a)=>({x:r.x+(a.x-r.x)*n,y:r.y+(a.y-r.y)*n,z:r.z+(a.z-r.z)*n});nt(this,es,Xd).call(this,{position:i(e.from.position,e.to.position),target:i(e.from.target,e.to.target)}),e.t>=1&&H(this,ki,null)}else this.controls.update();nt(this,es,x0).call(this),nt(this,es,M0).call(this)}dispose(){this.controls.dispose()}}tn=new WeakMap,ba=new WeakMap,yl=new WeakMap,ar=new WeakMap,Sl=new WeakMap,ki=new WeakMap,Ea=new WeakMap,es=new WeakSet,Xd=function(e){x(this,tn).position.set(e.position.x,e.position.y,e.position.z),this.controls.target.set(e.target.x,e.target.y,e.target.z),x(this,tn).up.set(0,1,0),x(this,tn).lookAt(this.controls.target),this.controls.update()},x0=function(){const e=x(this,tn).position,t=x(this,ba).call(this,e.x,e.z);t!==null&&e.y<t+x(this,ar)&&(e.y=t+x(this,ar))},M0=function(){var i;const e=x(this,tn).position,{near:t,far:n}=S1({eyeY:e.y,groundY:x(this,ba).call(this,e.x,e.z),surfaceY:((i=x(this,yl))==null?void 0:i.call(this,e.x,e.z,e.y))??null,targetDistance:e.distanceTo(w1.copy(this.controls.target)),minEyeHeight:x(this,ar)});(Math.abs(t-x(this,tn).near)>.001||n!==x(this,tn).far)&&(x(this,tn).near=t,x(this,tn).far=n,x(this,tn).updateProjectionMatrix())};const w1=new L,T1=/^\d+$/;function A1(s){return T1.test(s)?s:void 0}const mm="86sim.replay-segment",gm=1,Cu=1,y0=new Set([12,4]),R1=["RMC","GGA"],C1=1852/3600;function P1(s){const e=s.lastIndexOf("*");if(!s.startsWith("$")||e<0||e+3>s.length)return!1;let t=0;for(let n=1;n<e;n++)t^=s.charCodeAt(n);return t===parseInt(s.slice(e+1,e+3),16)}function D1(s){const e=s.indexOf(",");if(!(!s.startsWith("$")||e<6))return s.slice(e-3,e)}function L1(s){const e=D1(s);if(!e||!R1.includes(e))return;const n=s.slice(0,s.lastIndexOf("*")).split(",");if(e==="RMC"){const h=n[1]??"",u=n[2]==="A",d=Tc(n[3],n[4],2),p=Tc(n[5],n[6],3),g=nl(n[7]),_=nl(n[8]),f=I1(n[9],h);return{type:e,timeOfDay:h,valid:u,...d!==void 0&&{latitudeDeg:d},...p!==void 0&&{longitudeDeg:p},...g!==void 0&&{speedMps:g*C1},..._!==void 0&&{courseDegTrue:_>=0&&_<360?_:(_%360+360)%360},...f!==void 0&&{receiverUtcUs:f}}}const i=_m(n[6]),r=Tc(n[2],n[3],2),a=Tc(n[4],n[5],3),o=_m(n[7]),l=nl(n[8]),c=n[10]==="M"?nl(n[9]):void 0;return{type:"GGA",timeOfDay:n[1]??"",...i!==void 0&&{fixQuality:i},...r!==void 0&&{latitudeDeg:r},...a!==void 0&&{longitudeDeg:a},...o!==void 0&&{satellites:o},...l!==void 0&&{hdop:l},...c!==void 0&&{altitudeMslM:c}}}function nl(s){if(s===void 0||s==="")return;const e=Number(s);return Number.isFinite(e)?e:void 0}function _m(s){const e=nl(s);return e!==void 0&&Number.isInteger(e)?e:void 0}function Tc(s,e,t){if(!s||!e)return;const n=s.indexOf("."),i=(n<0?s.length:n)-2;if(i!==t)return;const r=Number(s.slice(0,i)),a=Number(s.slice(i));if(!Number.isFinite(r)||!Number.isFinite(a)||a>=60)return;const o=r+a/60;if(e==="N"||e==="E")return o;if(e==="S"||e==="W")return-o}function I1(s,e){const t=/^(\d\d)(\d\d)(\d\d)$/.exec(s??""),n=/^(\d\d)(\d\d)(\d\d)(?:\.(\d{1,6}))?$/.exec(e);if(!t||!n)return;const i=Date.UTC(2e3+Number(t[3]),Number(t[2])-1,Number(t[1]),Number(n[1]),Number(n[2]),Number(n[3])),r=n[4]?Number(n[4].padEnd(6,"0")):0;return Number.isFinite(i)?i*1e3+r:void 0}function vm(s,e){for(let t=1;t<e.length;t++)if(e[t].timeUs<e[t-1].timeUs)throw new Error(`${s} stream is not in time order at index ${t}`);return{kind:s,count:e.length,timeAt(t){return xm(e,t).timeUs},get(t){return xm(e,t)},lowerBound(t){let n=0,i=e.length;for(;n<i;){const r=n+i>>>1;e[r].timeUs<t?n=r+1:i=r}return n}}}function xm(s,e){const t=s[e];if(t===void 0)throw new RangeError(`index ${e} outside 0..${s.length-1}`);return t}function U1(s){const e=[],t=()=>({ok:!1,issues:e.map(u=>({severity:"error",code:"invalid-replay-artifact",message:u}))});if(typeof s!="object"||s===null)return e.push("artifact is not an object"),t();const n=s;n.format!==mm&&e.push(`format is ${String(n.format)}, expected ${mm}`),n.formatVersion!==gm&&e.push(`formatVersion ${String(n.formatVersion)} is not supported (expected ${gm})`),n.contractsSchemaVersion!==Cu&&e.push(`contractsSchemaVersion ${String(n.contractsSchemaVersion)} differs from ${Cu}`);const i=typeof n.sessionId=="string"?A1(n.sessionId):void 0;if(i||e.push(`sessionId ${String(n.sessionId)} is not a numeric session folder name`),e.length)return t();const r=[];let a=0;for(const[u,d]of Object.entries(n.signals)){if(!d)continue;const p=d.timeUs.length;if(d.sourceRecordIndex.length!==p||d.value.length!==p){e.push(`signal ${u}: column lengths differ`);continue}for(let g=0;g<p;g++)g>0&&d.timeUs[g]<d.timeUs[g-1]&&e.push(`signal ${u}: time goes backwards at ${g}`),r.push({t:d.timeUs[g],r:d.sourceRecordIndex[g],order:a,name:u,signal:{value:d.value[g],unit:d.unit,confidence:d.confidence}});a++}if(e.length)return t();r.sort((u,d)=>u.t-d.t||u.r-d.r||u.order-d.order);const o=[];for(let u=0;u<r.length;){const{t:d,r:p}=r[u],g={};for(;u<r.length&&r[u].t===d&&r[u].r===p;u++)g[r[u].name]=r[u].signal;o.push({kind:"vehicle-state",timeUs:d,sourceRecordIndex:p,signals:g})}let l,c;if(n.gnssFixes){const u=n.gnssFixes,d=u.timeUs.length;if([u.sourceRecordIndex,u.latitudeDeg,u.longitudeDeg,u.altitudeMslM,u.speedMps,u.courseDegTrue,u.fixQuality,u.satellites,u.hdop,u.receiverUtcUs].some(g=>g.length!==d))return e.push("gnssFixes: column lengths differ"),t();l=[];for(let g=0;g<d;g++){const _=u.altitudeMslM[g];l.push({kind:"gnss-fix",timeUs:u.timeUs[g],sourceRecordIndex:u.sourceRecordIndex[g],position:{latitudeDeg:u.latitudeDeg[g],longitudeDeg:u.longitudeDeg[g],..._!=null&&{altitudeMeters:_,altitudeReference:"mean-sea-level"}},...ra("speedMps",u.speedMps[g]),...ra("courseDegTrue",u.courseDegTrue[g]),...ra("fixQuality",u.fixQuality[g]),...ra("satellites",u.satellites[g]),...ra("hdop",u.hdop[g]),...ra("receiverUtcUs",u.receiverUtcUs[g])})}d>0&&(c={minLatitudeDeg:Math.min(...u.latitudeDeg),maxLatitudeDeg:Math.max(...u.latitudeDeg),minLongitudeDeg:Math.min(...u.longitudeDeg),maxLongitudeDeg:Math.max(...u.longitudeDeg)})}let h;try{const u=vm("vehicle-state",o),d=l&&vm("gnss-fix",l),p=Math.max(u.count?u.timeAt(u.count-1):0,d!=null&&d.count?d.timeAt(d.count-1):0);h={schemaVersion:Cu,sessionId:i,timeBase:n.timeBase,durationUs:p,streams:{vehicleStates:u,...d&&{gnssFixes:d}},...c&&{bounds:c}}}catch(u){return e.push(u.message),t()}return{ok:!0,session:h,interval:n.interval,segment:n}}function ra(s,e){return e==null?{}:{[s]:e}}const Mm=100/255,Gl=[{name:"engineSpeedRpm",id:64,start:16,length:14,scale:1,offset:0,unit:"rpm",confidence:"high",decimals:0},{name:"acceleratorPedalPct",id:64,start:32,length:8,scale:Mm,offset:0,unit:"percent",confidence:"high",decimals:3},{name:"throttlePositionPct",id:64,start:40,length:8,scale:Mm,offset:0,unit:"percent",confidence:"medium",decimals:3},{name:"engineTorqueNm",id:65,start:16,length:15,scale:.1,offset:-1e3,unit:"Nm",confidence:"medium",decimals:1},{name:"gear",id:577,start:35,length:3,scale:1,offset:0,unit:"enum",confidence:"high",decimals:0,maxRaw:6},{name:"clutchPressed",id:577,start:47,length:1,scale:1,offset:0,unit:"flag",confidence:"high",decimals:0},{name:"reverse",id:552,start:16,length:1,scale:1,offset:0,unit:"flag",confidence:"high",decimals:0},{name:"cruiseMainOn",id:577,start:54,length:1,scale:1,offset:0,unit:"flag",confidence:"high",decimals:0},{name:"cruiseEngaged",id:577,start:55,length:1,scale:1,offset:0,unit:"flag",confidence:"high",decimals:0},{name:"cruiseThrottleControl",id:801,start:35,length:2,scale:1,offset:0,unit:"enum",confidence:"medium",decimals:0,maxRaw:2},{name:"cruiseOnOffButton",id:326,start:42,length:1,scale:1,offset:0,unit:"flag",confidence:"high",decimals:0},{name:"cruiseSetButton",id:326,start:43,length:1,scale:1,offset:0,unit:"flag",confidence:"high",decimals:0},{name:"cruiseResumeButton",id:326,start:44,length:1,scale:1,offset:0,unit:"flag",confidence:"high",decimals:0},{name:"cruiseCancelButton",id:326,start:45,length:1,scale:1,offset:0,unit:"flag",confidence:"high",decimals:0},{name:"vehicleSpeedKph",id:313,start:16,length:13,scale:.05625,offset:0,unit:"km/h",confidence:"high",decimals:5},{name:"brakeLamp",id:313,start:34,length:1,scale:1,offset:0,unit:"flag",confidence:"high",decimals:0},{name:"absActive",id:313,start:36,length:1,scale:1,offset:0,unit:"flag",confidence:"medium",decimals:0},{name:"tractionControlActive",id:313,start:37,length:1,scale:1,offset:0,unit:"flag",confidence:"medium",decimals:0},{name:"stabilityControlActive",id:313,start:38,length:1,scale:1,offset:0,unit:"flag",confidence:"medium",decimals:0},{name:"brakePressureRaw",id:313,start:40,length:8,scale:1,offset:0,unit:"raw",confidence:"medium",decimals:0},{name:"wheelSpeedFlKph",id:314,start:12,length:13,scale:.05625,offset:0,unit:"km/h",confidence:"high",decimals:5},{name:"wheelSpeedFrKph",id:314,start:25,length:13,scale:.05625,offset:0,unit:"km/h",confidence:"high",decimals:5},{name:"wheelSpeedRlKph",id:314,start:38,length:13,scale:.05625,offset:0,unit:"km/h",confidence:"high",decimals:5},{name:"wheelSpeedRrKph",id:314,start:51,length:13,scale:.05625,offset:0,unit:"km/h",confidence:"high",decimals:5},{name:"steeringWheelAngleDeg",id:312,start:16,length:16,signed:!0,scale:-.1,offset:0,unit:"deg",confidence:"high",decimals:1},{name:"yawRateDegPerS",id:312,start:32,length:16,signed:!0,scale:.27,offset:0,unit:"deg/s",confidence:"medium",decimals:2},{name:"lateralAccelMps2",id:315,start:48,length:8,signed:!0,scale:.2,offset:0,unit:"m/s^2",confidence:"medium",decimals:1},{name:"longitudinalAccelMps2",id:315,start:56,length:8,signed:!0,scale:-.1,offset:0,unit:"m/s^2",confidence:"medium",decimals:1},{name:"trackMode",id:808,start:30,length:1,scale:1,offset:0,unit:"flag",confidence:"high",decimals:0},{name:"turnSignalLeft",id:912,start:50,length:1,scale:1,offset:0,unit:"flag",confidence:"high",decimals:0},{name:"turnSignalRight",id:912,start:51,length:1,scale:1,offset:0,unit:"flag",confidence:"high",decimals:0},{name:"intakeAirTempC",id:912,start:32,length:8,scale:.5,offset:-40,unit:"degC",confidence:"high",decimals:1},{name:"parkingLights",id:940,start:56,length:1,scale:1,offset:0,unit:"flag",confidence:"high",decimals:0},{name:"lowBeam",id:940,start:57,length:1,scale:1,offset:0,unit:"flag",confidence:"high",decimals:0},{name:"highBeam",id:940,start:58,length:1,scale:1,offset:0,unit:"flag",confidence:"high",decimals:0},{name:"daytimeRunningLights",id:940,start:61,length:1,scale:1,offset:0,unit:"flag",confidence:"high",decimals:0},{name:"oilTempC",id:837,start:24,length:8,scale:1,offset:-40,unit:"degC",confidence:"high",decimals:0},{name:"coolantTempC",id:837,start:32,length:8,scale:1,offset:-40,unit:"degC",confidence:"high",decimals:0},{name:"manifoldPressureKpa",id:837,start:40,length:8,scale:2,offset:0,unit:"kPa",confidence:"high",decimals:0},{name:"fuelLevelPct",id:915,start:32,length:10,scale:-100/1023,offset:100,unit:"percent",confidence:"high",decimals:3},{name:"odometerMi",id:1677,start:16,length:24,scale:.1,offset:0,unit:"mi",confidence:"high",decimals:1}],xl=new Set([64,65,280,312,313,314,315,316,326,552,577,801,802,803,805,808,811,816,818,826,837,912,915,922,940,1019,1600,1617,1618,1620,1635,1676,1677,1713,1723,1743]);function S0(s,e){if(e.length!==8)return!1;let t=(s>>8)+(s&255);for(let n=1;n<8;n++)t+=e[n];return e[0]===(t&255)}function N1(s,e,t,n=!1){if(e+t>s.length*8)return;let i=0;for(let r=0;r<t;r++){const a=e+r;s[a>>3]>>(a&7)&1&&(i+=2**r)}return n&&i>=2**(t-1)&&(i-=2**t),i}function F1(s,e){const t=10**e,n=Math.round(s*t)/t;return n===0?0:n}class O1{constructor(e=Gl){ie(this,"name","gr86-findings");ie(this,"reference","86DECODE/FINDINGS.md (signal map revision with steering sign corrected 2026-11-03)");ie(this,"signals");ie(this,"identifiers");ie(this,"byId",new Map);for(const t of e){const n=this.byId.get(t.id)??[];n.push(t),this.byId.set(t.id,n)}this.identifiers=new Set(this.byId.keys()),this.signals=e.map(t=>({name:t.name,identifier:t.id,unit:t.unit,confidence:t.confidence}))}isEnvelopeValid(e,t){return xl.has(e)?S0(e,t):!0}rollingCounter(e,t){return xl.has(e)&&t.length>=2?t[1]&15:void 0}decode(e,t,n){const i=this.byId.get(e);if(!i)return{};const r={};for(const a of i){const o=N1(t,a.start,a.length,a.signed);if(o!==void 0){if(a.maxRaw!==void 0&&o>a.maxRaw){n==null||n(a.name,o);continue}r[a.name]={value:F1(o*a.scale+a.offset,a.decimals),unit:a.unit,confidence:a.confidence}}}return r}}const b0="86sim.can-window",$d=1,B1=1464022584;class nr extends Error{constructor(){super(...arguments);ie(this,"name","CanWindowError")}}const ym=s=>s+3&-4;function k1(s){if(s.byteLength<12)throw new nr("CAN window: too short");const e=new DataView(s.buffer,s.byteOffset,s.byteLength);if(e.getUint32(0,!0)!==B1)throw new nr("CAN window: bad magic (not an 86CW file)");const t=e.getUint32(4,!0);if(t!==$d)throw new nr(`CAN window: version ${t}, expected ${$d}`);const n=e.getUint32(8,!0);if(12+n>s.byteLength)throw new nr("CAN window: truncated header");const i=JSON.parse(new TextDecoder().decode(s.subarray(12,12+n)));if(i.format!==b0||!Number.isSafeInteger(i.frames)||i.frames<0)throw new nr("CAN window: bad header");const r=i.frames,a=ym(12+n),o=a+4*r,l=ym(o+2*r),c=l+r,h=c+8*r;if(s.byteLength<h)throw new nr(`CAN window: ${s.byteLength} bytes, expected ${h}`);const u=new Uint32Array(r),d=new Uint16Array(r);for(let p=0;p<r;p++)u[p]=e.getUint32(a+4*p,!0),d[p]=e.getUint16(o+2*p,!0);return{header:i,count:r,offsetUs:u,identifier:d,dlc:s.slice(l,l+r),data:s.slice(c,c+8*r)}}class E0{constructor(e,t=new Set){ie(this,"header");ie(this,"startUs");ie(this,"endUs");ie(this,"count");ie(this,"timeUs");ie(this,"identifier");ie(this,"dlc");ie(this,"data");ie(this,"previousSameId");ie(this,"identifiers");this.header=e.header,this.startUs=e.header.interval.startUs,this.endUs=e.header.interval.endUs;const n=[];for(let a=0;a<e.count;a++)t.has(e.identifier[a])||n.push(a);const i=n.length;this.count=i,this.timeUs=new Float64Array(i),this.identifier=new Uint16Array(i),this.dlc=new Uint8Array(i),this.data=new Uint8Array(8*i),this.previousSameId=new Int32Array(i);const r=new Map;n.forEach((a,o)=>{const l=e.identifier[a];this.timeUs[o]=this.startUs+e.offsetUs[a],this.identifier[o]=l,this.dlc[o]=e.dlc[a],this.data.set(e.data.subarray(8*a,8*a+8),8*o),this.previousSameId[o]=r.get(l)??-1,r.set(l,o)}),this.identifiers=[...r.keys()].sort((a,o)=>a-o)}atOrBefore(e){let t=0,n=this.count-1,i=-1;for(;t<=n;){const r=t+n>>1;this.timeUs[r]<=e?(i=r,t=r+1):n=r-1}return i}byte(e,t){return this.data[e*8+t]}}const z1=6378137,hh=1/298.257223563,jd=hh*(2-hh),Sm=Math.sqrt(jd),Qi=hh/(2-hh),Lo=Qi*Qi,Cr=Lo*Qi,Ei=Cr*Qi,ii=Ei*Qi,In=ii*Qi,Ac=z1/(1+Qi)*(1+Lo/4+Ei/64+In/256),H1=[Qi/2-2*Lo/3+5*Cr/16+41*Ei/180-127*ii/288+7891*In/37800,13*Lo/48-3*Cr/5+557*Ei/1440+281*ii/630-1983433*In/1935360,61*Cr/240-103*Ei/140+15061*ii/26880+167603*In/181440,49561*Ei/161280-179*ii/168+6601661*In/7257600,34729*ii/80640-3418889*In/1995840,212378941*In/319334400],G1=[Qi/2-2*Lo/3+37*Cr/96-Ei/360-81*ii/512+96199*In/604800,Lo/48+Cr/15-437*Ei/1440+46*ii/105-1118711*In/3870720,17*Cr/480-37*Ei/840-209*ii/4480+5569*In/90720,4397*Ei/161280-11*ii/504-830251*In/7257600,4583*ii/161280-108847*In/3991680,20648693*In/638668800],uh=Math.PI/180,bm=45;class Rc extends Error{constructor(){super(...arguments);ie(this,"name","AltitudeReferenceError")}}function w0(s){const e=Math.sinh(Sm*Math.atanh(Sm*s/Math.hypot(1,s)));return s*Math.hypot(1,e)-e*Math.hypot(1,s)}function V1(s){let e=s;for(let t=0;t<8;t++){const n=w0(e),i=(s-n)/Math.hypot(1,n)*((1+(1-jd)*e*e)/((1-jd)*Math.hypot(1,e)));if(e+=i,Math.abs(i)<=1e-15*Math.max(1,Math.abs(e)))break}return e}function Em(s){return s>=-180&&s<180?s:((s+180)%360+360)%360-180}function ps(s,e){if(!Number.isFinite(s))throw new RangeError(`${e} must be a finite number (got ${s})`)}function wm(s){if(ps(s,"latitudeDeg"),Math.abs(s)>=90)throw new RangeError(`latitudeDeg must be inside (−90, 90) (got ${s})`)}function Tm(s,e){const t=w0(Math.tan(s*uh)),n=e*uh,i=Math.cos(n),r=Math.atan2(t,i),a=Math.asinh(Math.sin(n)/Math.hypot(t,i));let o=r,l=a;for(let c=1;c<=6;c++){const h=H1[c-1];o+=h*Math.sin(2*c*r)*Math.cosh(2*c*a),l+=h*Math.cos(2*c*r)*Math.sinh(2*c*a)}return{xi:o,eta:l}}function W1(s,e){let t=s,n=e;for(let o=1;o<=6;o++){const l=G1[o-1];t-=l*Math.sin(2*o*s)*Math.cosh(2*o*e),n-=l*Math.cos(2*o*s)*Math.sinh(2*o*e)}const i=Math.sinh(n),r=Math.cos(t),a=Math.sin(t)/Math.hypot(i,r);return{latitudeDeg:Math.atan(V1(a))/uh,dLonDeg:Math.atan2(i,r)/uh}}class X1{constructor(e){ie(this,"origin");ie(this,"originXi");ie(this,"originAltitude");if(wm(e.latitudeDeg),ps(e.longitudeDeg,"longitudeDeg"),e.altitudeMeters===void 0)throw new Rc("projection origin needs altitudeMeters: it defines where up = 0");if(ps(e.altitudeMeters,"altitudeMeters"),e.altitudeReference===void 0||e.altitudeReference==="unknown")throw new Rc("projection origin needs a known altitudeReference (mean-sea-level or ellipsoid)");this.origin=Object.freeze({...e}),this.originXi=Tm(e.latitudeDeg,0).xi,this.originAltitude=e.altitudeMeters}toLocalHorizontal(e,t){wm(e),ps(t,"longitudeDeg");const n=Em(t-this.origin.longitudeDeg);if(Math.abs(n)>bm)throw new RangeError(`longitude is ${n.toFixed(3)}° from the origin; the limit is ±${bm}°`);const{xi:i,eta:r}=Tm(e,n);return{east:Ac*r,north:Ac*(i-this.originXi)}}toLocal(e){const{east:t,north:n}=this.toLocalHorizontal(e.latitudeDeg,e.longitudeDeg);return{east:t,north:n,up:this.upFor(e)}}toGeo(e){ps(e.east,"east"),ps(e.north,"north"),ps(e.up,"up");const{latitudeDeg:t,dLonDeg:n}=W1(e.north/Ac+this.originXi,e.east/Ac);return{latitudeDeg:t,longitudeDeg:Em(this.origin.longitudeDeg+n),altitudeMeters:this.originAltitude+e.up,altitudeReference:this.origin.altitudeReference}}upFor(e){if(e.altitudeMeters===void 0)throw new Rc("position has no altitude; use toLocalHorizontal and take up from elsewhere");if(ps(e.altitudeMeters,"altitudeMeters"),e.altitudeReference!==this.origin.altitudeReference)throw new Rc(`altitude reference "${e.altitudeReference??"missing"}" does not match the projection's "${this.origin.altitudeReference}"; convert it explicitly first`);return e.altitudeMeters-this.originAltitude}}function $1(s){return new X1(s)}const j1=["footprint-corner","roof-corner","roof-edge","road-vertex","junction","bridge-edge","tree","lamp"];Object.fromEntries(j1.map((s,e)=>[s,e]));me.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ae(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};An.line={uniforms:Bh.merge([me.common,me.fog,me.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class Wh extends dn{constructor(e){super({type:"LineMaterial",uniforms:Bh.clone(An.line.uniforms),vertexShader:An.line.vertexShader,fragmentShader:An.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Am=new pn,Cc=new L;class T0 extends o0{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Ot(e,3)),this.setAttribute("uv",new Ot(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const n=new lh(t,6,1);return this.setAttribute("instanceStart",new Un(n,3,0)),this.setAttribute("instanceEnd",new Un(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const n=new lh(t,6,1);return this.setAttribute("instanceColorStart",new Un(n,3,0)),this.setAttribute("instanceColorEnd",new Un(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new kv(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Am.setFromBufferAttribute(t),this.boundingBox.union(Am))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Cc.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Cc)),Cc.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Cc));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}const Pu=new Qe,Rm=new L,Cm=new L,Qt=new Qe,en=new Qe,di=new Qe,Du=new L,Lu=new $e,sn=new xx,Pm=new L,Pc=new pn,Dc=new Nn,fi=new Qe;let Mi,Pr;function Dm(s,e,t){return fi.set(0,0,-e,1).applyMatrix4(s.projectionMatrix),fi.multiplyScalar(1/fi.w),fi.x=Pr/t.width,fi.y=Pr/t.height,fi.applyMatrix4(s.projectionMatrixInverse),fi.multiplyScalar(1/fi.w),Math.abs(Math.max(fi.x,fi.y))}function Y1(s,e){const t=s.matrixWorld,n=s.geometry,i=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,i.count);for(let o=0,l=a;o<l;o++){sn.start.fromBufferAttribute(i,o),sn.end.fromBufferAttribute(r,o),sn.applyMatrix4(t);const c=new L,h=new L;Mi.distanceSqToSegment(sn.start,sn.end,h,c),h.distanceTo(c)<Pr*.5&&e.push({point:h,pointOnLine:c,distance:Mi.origin.distanceTo(h),object:s,face:null,faceIndex:o,uv:null,uv1:null})}}function q1(s,e,t){const n=e.projectionMatrix,r=s.material.resolution,a=s.matrixWorld,o=s.geometry,l=o.attributes.instanceStart,c=o.attributes.instanceEnd,h=Math.min(o.instanceCount,l.count),u=-e.near;Mi.at(1,di),di.w=1,di.applyMatrix4(e.matrixWorldInverse),di.applyMatrix4(n),di.multiplyScalar(1/di.w),di.x*=r.x/2,di.y*=r.y/2,di.z=0,Du.copy(di),Lu.multiplyMatrices(e.matrixWorldInverse,a);for(let d=0,p=h;d<p;d++){if(Qt.fromBufferAttribute(l,d),en.fromBufferAttribute(c,d),Qt.w=1,en.w=1,Qt.applyMatrix4(Lu),en.applyMatrix4(Lu),Qt.z>u&&en.z>u)continue;if(Qt.z>u){const b=Qt.z-en.z,v=(Qt.z-u)/b;Qt.lerp(en,v)}else if(en.z>u){const b=en.z-Qt.z,v=(en.z-u)/b;en.lerp(Qt,v)}Qt.applyMatrix4(n),en.applyMatrix4(n),Qt.multiplyScalar(1/Qt.w),en.multiplyScalar(1/en.w),Qt.x*=r.x/2,Qt.y*=r.y/2,en.x*=r.x/2,en.y*=r.y/2,sn.start.copy(Qt),sn.start.z=0,sn.end.copy(en),sn.end.z=0;const _=sn.closestPointToPointParameter(Du,!0);sn.at(_,Pm);const f=Oh.lerp(Qt.z,en.z,_),m=f>=-1&&f<=1,y=Du.distanceTo(Pm)<Pr*.5;if(m&&y){sn.start.fromBufferAttribute(l,d),sn.end.fromBufferAttribute(c,d),sn.start.applyMatrix4(a),sn.end.applyMatrix4(a);const b=new L,v=new L;Mi.distanceSqToSegment(sn.start,sn.end,v,b),t.push({point:v,pointOnLine:b,distance:Mi.origin.distanceTo(v),object:s,face:null,faceIndex:d,uv:null,uv1:null})}}}class K1 extends St{constructor(e=new T0,t=new Wh({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let a=0,o=0,l=t.count;a<l;a++,o+=2)Rm.fromBufferAttribute(t,a),Cm.fromBufferAttribute(n,a),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+Rm.distanceTo(Cm);const r=new lh(i,2,1);return e.setAttribute("instanceDistanceStart",new Un(r,1,0)),e.setAttribute("instanceDistanceEnd",new Un(r,1,1)),this}raycast(e,t){const n=this.material.worldUnits,i=e.camera;i===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Mi=e.ray;const a=this.matrixWorld,o=this.geometry,l=this.material;Pr=l.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),Dc.copy(o.boundingSphere).applyMatrix4(a);let c;if(n)c=Pr*.5;else{const u=Math.max(i.near,Dc.distanceToPoint(Mi.origin));c=Dm(i,u,l.resolution)}if(Dc.radius+=c,Mi.intersectsSphere(Dc)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Pc.copy(o.boundingBox).applyMatrix4(a);let h;if(n)h=Pr*.5;else{const u=Math.max(i.near,Pc.distanceToPoint(Mi.origin));h=Dm(i,u,l.resolution)}Pc.expandByScalar(h),Mi.intersectsBox(Pc)!==!1&&(n?Y1(this,t):q1(this,i,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Pu),this.material.uniforms.resolution.value.set(Pu.z,Pu.w))}}const Z1=[[0,"#123c66"],[.35,"#1f7fa8"],[.7,"#3fc2c9"],[1,"#d8f4ee"]],J1="#74d08e";function Iu(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Q1(s){const e=parseInt(s.replace("#",""),16);return[Iu((e>>16&255)/255),Iu((e>>8&255)/255),Iu((e&255)/255)]}Z1.map(([s,e])=>[s,Q1(e)]);const il={background:"#05070a",fog:{near:2500,far:9e3}},dh=1280,pa=128,eE=dh/pa,kt=s=>`${s.level}/${s.x}/${s.y}`,Ur=s=>dh*2**s,tE=s=>eE*2**s;function Uu(s){const e=Ur(s.level);return{east:s.x*e,north:s.y*e}}function nE(s,e,t){const n=Ur(s);return{level:s,x:Math.floor(e/n),y:Math.floor(t/n)}}function iE(s){if(s.level===0)return[];const e=s.level-1;return[{level:e,x:2*s.x,y:2*s.y},{level:e,x:2*s.x+1,y:2*s.y},{level:e,x:2*s.x,y:2*s.y+1},{level:e,x:2*s.x+1,y:2*s.y+1}]}function A0(s,e){if(e<s.level)throw new RangeError(`no ancestor of ${kt(s)} at level ${e}`);const t=2**(e-s.level);return{level:e,x:Math.floor(s.x/t),y:Math.floor(s.y/t)}}function Lm(s,e,t){const n=Ur(s.level),i=s.x*n,r=s.y*n,a=Math.max(i-e,0,e-(i+n)),o=Math.max(r-t,0,t-(r+n));return Math.hypot(a,o)}const Im="86sim.world-tileset",Um=1,Nm="86sim.world-tile/1";class sE extends Error{constructor(){super(...arguments);ie(this,"name","TilesetError")}}const Xt=(s,e)=>{throw new sE(`${s}: ${e}`)},aa=s=>typeof s=="object"&&s!==null&&!Array.isArray(s),Lc=s=>typeof s=="number"&&Number.isFinite(s);function Yd(s,e){return Array.isArray(s)||Xt(e,"must be an array"),s.map((t,n)=>{(!Array.isArray(t)||t.length!==5||!t.every(r=>Number.isInteger(r)))&&Xt(`${e}[${n}]`,"must be [level, x, y, offset, length] integers");const i=t;return(i[0]<0||i[3]<0||i[4]<=0)&&Xt(`${e}[${n}]`,"level and offset must be ≥ 0 and length > 0"),i})}function rE(s){if(!aa(s))return Xt("$","must be an object");s.schema!==Im&&Xt("$.schema",`must be "${Im}"`),s.schemaVersion!==Um&&Xt("$.schemaVersion",`must be ${Um}`),(typeof s.id!="string"||!s.id)&&Xt("$.id","must be a non-empty string");const e=s.frame;(!aa(e)||!aa(e.origin)||!Lc(e.origin.latitudeDeg)||!Lc(e.origin.longitudeDeg))&&Xt("$.frame.origin","must have finite latitudeDeg and longitudeDeg");const t=e.origin;(!Lc(t.altitudeMeters)||typeof t.altitudeReference!="string")&&Xt("$.frame.origin","must have altitudeMeters and altitudeReference (they define up = 0)"),Lc(s.anchorHeightNavd88Meters)||Xt("$.anchorHeightNavd88Meters","must be a finite number");const n=s.grid;if(!aa(n))return Xt("$.grid","must be an object");(n.baseTileMeters!==dh||n.cellsPerTile!==pa)&&Xt("$.grid",`must be ${dh} m tiles of ${pa} cells`),(!Number.isInteger(n.maxLevel)||n.maxLevel<0)&&Xt("$.grid.maxLevel","must be an integer ≥ 0"),(!Number.isInteger(n.shardLevel)||n.shardLevel<0||n.shardLevel>n.maxLevel)&&Xt("$.grid.shardLevel","must be an integer in [0, maxLevel]");const i=s.archive;(!aa(i)||typeof i.path!="string"||!(/^[^/\\.:][^/\\:]*$/.test(i.path)||/^https:\/\/[^\s]+$/.test(i.path)))&&Xt("$.archive.path","must be a file name in the same directory or an https URL"),(!aa(i)||i.compression!=="gzip"||i.format!==Nm)&&Xt("$.archive",`must be gzip ${Nm}`);const r=Yd(s.tiles,"$.tiles"),a=Yd(s.shards,"$.shards");return r.forEach((o,l)=>{o[0]<n.shardLevel&&Xt(`$.tiles[${l}]`,"is below shardLevel; it belongs in a shard")}),a.forEach((o,l)=>{o[0]!==n.shardLevel&&Xt(`$.shards[${l}]`,"must be at shardLevel")}),s}function aE(s,e){const t=Yd(s,`shard ${kt(e)}`);for(const n of t){const i=A0({level:n[0],x:n[1],y:n[2]},e.level);(n[0]>=e.level||i.x!==e.x||i.y!==e.y)&&Xt(`shard ${kt(e)}`,`entry ${n[0]}/${n[1]}/${n[2]} is not below it`)}return t}const Nu=5,oE={refineFactor:2,maxInFlight:6,memoryBudgetBytes:384*1024*1024,uploadBytesPerFrame:6*1024*1024,abandonAfterFrames:90};var wa,Ta,zn,bl,vs,xs,El,Lt,wl,_h,Ms,Tl,Al,Rl,Aa,Ra,wi,R0,Jc,C0;class lE{constructor(e,t,n,i={}){W(this,wi);W(this,wa);W(this,Ta);W(this,zn);W(this,bl);W(this,vs,new Map);W(this,xs,new Map);W(this,El,new Map);W(this,Lt,new Map);W(this,wl);W(this,_h,0);W(this,Ms,0);W(this,Tl,0);W(this,Al,0);W(this,Rl,0);W(this,Aa,0);W(this,Ra,[]);H(this,wa,e),H(this,Ta,t),H(this,bl,n),H(this,zn,{...oE,...i});for(const r of e.tiles)x(this,vs).set(kt({level:r[0],x:r[1],y:r[2]}),r);for(const r of e.shards)x(this,El).set(kt({level:r[0],x:r[1],y:r[2]}),r);H(this,wl,e.tiles.filter(r=>r[0]===e.grid.maxLevel).map(r=>({level:r[0],x:r[1],y:r[2]})))}get options(){return x(this,zn)}setOptions(e){Object.assign(x(this,zn),e)}entry(e){const t=x(this,wa).grid.shardLevel;if(e.level>=t)return x(this,vs).get(kt(e))??null;const n=A0(e,t),i=kt(n),r=x(this,El).get(i);if(!r)return null;const a=x(this,xs).get(i);if(a==="ready")return x(this,vs).get(kt(e))??null;if(a==="failed")return null;a===void 0&&nt(this,wi,R0).call(this,i,n,r)}update(e){const t=++ss(this,_h)._,n=[],i=[...x(this,Lt).entries()].filter(_=>_[1].state==="pending").sort((_,f)=>_[1].priority-f[1].priority);let r=x(this,zn).uploadBytesPerFrame;for(const[_,f]of i){if(n.length>0&&f.bytes>r)break;r-=f.bytes,x(this,Lt).set(_,{state:"resident",data:f.data,bytes:f.bytes,lastDrawn:t}),H(this,Ms,x(this,Ms)+f.bytes),n.push({key:Fm(_),data:f.data})}const a=[],o=new Map,l=_=>Math.hypot(Lm(_,e.east,e.north),Math.max(0,e.up)),c=(_,f)=>{const m=kt(_);nt(this,wi,Jc).call(this,_)||o.has(m)||o.set(m,{key:_,entry:f,priority:l(_)/Ur(_.level)})},h=(_,f)=>{if(_.level>0&&l(_)<x(this,zn).refineFactor*Ur(_.level)){const y=[];let b=!0;for(const v of iE(_)){const R=this.entry(v);if(R===void 0){b=!1;continue}R!==null&&y.push([v,R])}if(b&&y.length>0&&y.every(([v])=>nt(this,wi,Jc).call(this,v))){for(const[v,R]of y)h(v,R);return}for(const[v,R]of y)c(v,R)}nt(this,wi,Jc).call(this,_)?a.push(_):c(_,f)},u=e.radiusMeters??1/0;for(const _ of x(this,wl)){if(u!==1/0&&Lm(_,e.east,e.north)>u)continue;const f=x(this,vs).get(kt(_));f&&h(_,f)}for(const _ of a){const f=x(this,Lt).get(kt(_));(f==null?void 0:f.state)==="resident"&&(f.lastDrawn=t)}for(const[_,f]of o){const m=x(this,Lt).get(_);(m==null?void 0:m.state)==="loading"&&(m.lastWanted=t,m.priority=f.priority),(m==null?void 0:m.state)==="pending"&&(m.priority=f.priority)}for(const[_,f]of x(this,Lt))f.state==="loading"&&t-f.lastWanted>x(this,zn).abandonAfterFrames&&(f.abort.abort(),x(this,Lt).delete(_));let d=0;for(const _ of x(this,Lt).values())_.state==="loading"&&d++;const p=[...o.values()].filter(_=>!x(this,Lt).has(kt(_.key))).sort((_,f)=>_.priority-f.priority||f.key.level-_.key.level);for(const _ of p){if(d>=x(this,zn).maxInFlight)break;nt(this,wi,C0).call(this,_.key,_.entry,_.priority,t),d++}const g=[];if(x(this,Ms)>x(this,zn).memoryBudgetBytes){const _=new Set(a.map(kt)),f=[...x(this,Lt).entries()].filter(m=>m[1].state==="resident"&&!_.has(m[0])).sort((m,y)=>m[1].lastDrawn-y[1].lastDrawn);for(const[m,y]of f){if(x(this,Ms)<=x(this,zn).memoryBudgetBytes)break;x(this,Lt).delete(m),H(this,Ms,x(this,Ms)-y.bytes),ss(this,Al)._++,g.push(Fm(m))}}return H(this,Ra,a),{draw:a,added:n,evicted:g}}residentData(e){const t=x(this,Lt).get(kt(e));return(t==null?void 0:t.state)==="resident"?t.data:null}get stats(){let e=0,t=0,n=0;for(const r of x(this,Lt).values())r.state==="resident"?e++:r.state==="pending"?t++:r.state==="loading"&&n++;const i=Array.from({length:x(this,wa).grid.maxLevel+1},()=>0);for(const r of x(this,Ra))i[r.level]++;return{resident:e,residentBytes:x(this,Ms),pending:t,inFlight:n,drawn:x(this,Ra).length,drawnByLevel:i,loaded:x(this,Tl),evicted:x(this,Al),failed:x(this,Rl),shards:[...x(this,xs).values()].filter(r=>r==="ready").length,fetchedBytes:x(this,Aa)}}dispose(){for(const e of x(this,Lt).values())e.state==="loading"&&e.abort.abort();x(this,Lt).clear()}}wa=new WeakMap,Ta=new WeakMap,zn=new WeakMap,bl=new WeakMap,vs=new WeakMap,xs=new WeakMap,El=new WeakMap,Lt=new WeakMap,wl=new WeakMap,_h=new WeakMap,Ms=new WeakMap,Tl=new WeakMap,Al=new WeakMap,Rl=new WeakMap,Aa=new WeakMap,Ra=new WeakMap,wi=new WeakSet,R0=function(e,t,n){x(this,xs).set(e,"loading"),H(this,Aa,x(this,Aa)+n[4]),x(this,Ta).loadShard(n,t).then(i=>{for(const r of i)x(this,vs).set(kt({level:r[0],x:r[1],y:r[2]}),r);x(this,xs).set(e,"ready")},i=>{console.error(`tile shard ${e}:`,i),x(this,xs).set(e,"failed")})},Jc=function(e){var t;return((t=x(this,Lt).get(kt(e)))==null?void 0:t.state)==="resident"},C0=function(e,t,n,i){const r=kt(e),a=new AbortController;x(this,Lt).set(r,{state:"loading",abort:a,lastWanted:i,priority:n}),H(this,Aa,x(this,Aa)+t[4]),x(this,Ta).loadTile(t,e,a.signal).then(o=>{const l=x(this,Lt).get(r);(l==null?void 0:l.state)!=="loading"||l.abort!==a||(ss(this,Tl)._++,x(this,Lt).set(r,{state:"pending",data:o,bytes:x(this,bl).call(this,o),priority:l.priority}))},o=>{const l=x(this,Lt).get(r);(l==null?void 0:l.state)!=="loading"||l.abort!==a||(o instanceof Error&&o.name==="AbortError"||(console.error(`tile ${r}:`,o),ss(this,Rl)._++),x(this,Lt).set(r,{state:"failed"}))})};function Fm(s){const[e,t,n]=s.split("/").map(Number);return{level:e,x:t,y:n}}let Ko=null,Om=!1;async function cE(s,e,t,n,i=fetch){const r=Ko==null?void 0:Ko.get(s);if(r)return new Uint8Array((await r).slice(e,e+t));const a=await i(s,{headers:{Range:`bytes=${e}-${e+t-1}`}});if(a.status===206){const o=new Uint8Array(await a.arrayBuffer());if(o.byteLength!==t)throw new Error(`range ${e}+${t} of ${s} returned ${o.byteLength} bytes`);return o}if(a.status===200){Om||(Om=!0,console.warn(`${s}: the server ignored the Range header; downloading the whole archive once`)),Ko??(Ko=new Map);const o=a.arrayBuffer();return Ko.set(s,o),new Uint8Array((await o).slice(e,e+t))}throw new Error(`HTTP ${a.status} for ${s} (bytes ${e}+${t})`)}async function hE(s){const e=new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(e).arrayBuffer())}var Ca,Cl,mi,ys,vh,xh,P0;class uE{constructor(e,t,n=dE()){W(this,xh);W(this,Ca);W(this,Cl);W(this,mi,[]);W(this,ys,new Map);W(this,vh,1);ie(this,"timings",[]);const i=e.endsWith("/")?e:`${e}/`;H(this,Ca,new URL(t.archive.path,new URL(i,location.href)).href),H(this,Cl,{heightRange:t.heightRange});for(let r=0;r<n;r++){const a=new Worker(new URL("/assets/tileWorker-CNLIvfxv.js",import.meta.url),{type:"module",name:`tiles-${r}`});a.onmessage=o=>nt(this,xh,P0).call(this,o.data),a.onerror=o=>console.error("tile worker error:",o.message),x(this,mi).push({worker:a,busy:0})}}get size(){return x(this,mi).length}async loadShard(e,t){const n=await cE(x(this,Ca),e[3],e[4]);return aE(JSON.parse(new TextDecoder().decode(await hE(n))),t)}loadTile(e,t,n){const i=ss(this,vh)._++;let r=0;x(this,mi).forEach((o,l)=>{o.busy<x(this,mi)[r].busy&&(r=l)});const a=x(this,mi)[r];return a.busy++,new Promise((o,l)=>{x(this,ys).set(i,{resolve:o,reject:l,worker:r}),n.addEventListener("abort",()=>a.worker.postMessage({type:"cancel",id:i}),{once:!0});const c={type:"load",id:i,url:x(this,Ca),offset:e[3],length:e[4],options:x(this,Cl)};a.worker.postMessage(c)})}dispose(){for(const e of x(this,mi))e.worker.terminate();for(const e of x(this,ys).values()){const t=new Error("tile pool disposed");t.name="AbortError",e.reject(t)}x(this,ys).clear()}}Ca=new WeakMap,Cl=new WeakMap,mi=new WeakMap,ys=new WeakMap,vh=new WeakMap,xh=new WeakSet,P0=function(e){const t=x(this,ys).get(e.id);if(t)if(x(this,ys).delete(e.id),x(this,mi)[t.worker].busy--,e.ok)this.timings.unshift(e.ms),this.timings.length>50&&(this.timings.length=50),t.resolve(e.data);else{const n=new Error(e.error);e.aborted&&(n.name="AbortError"),t.reject(n)}};function dE(){const s=typeof navigator<"u"?navigator.hardwareConcurrency??4:4;return Math.max(1,Math.min(4,s-1))}async function fE(s,e=fetch){const t=`${s.endsWith("/")?s:`${s}/`}tileset.json`,n=await e(t);if(!n.ok)throw new Error(`HTTP ${n.status} for ${t}`);return rE(await n.json())}const ll={saturation:1,gain:1},pE={id:"wireframe",background:il.background,terrainFill:"#04070a",buildingEdge:"#d2e6f2",buildingEdgeOpacity:.85,tree:J1,treeOpacity:.85,grid:ll,roads:ll,outlines:ll},mE=["#ffd23f","#ff8a3d","#ff4d8d","#b86bff","#4da3ff","#3dffc5","#9dff4d","#ffffff"];var gi,or,Pa,Da,Hn,Pl,La,oi,qd,D0,Qc;class gE{constructor(e,t,n={},i=pE){W(this,oi);ie(this,"object3d",new Jt);ie(this,"streamer");ie(this,"manifest");W(this,gi,new Map);W(this,or,new Set);W(this,Pa,{buildings:!0,roads:!0,outlines:!0,trees:!0,fillerTrees:!0,tileBounds:!1});W(this,Da,{value:1});W(this,Hn,null);W(this,Pl,0);W(this,La);ie(this,"look");this.manifest=e,this.look=i,this.object3d.name="TiledWorld",this.streamer=new lE(e,t,o=>o.stats.bytes,n);const r=x(this,Da),a=(o,l,c,h=ll)=>L0(o,l,c,r,h);H(this,La,{fill:new Rn({color:new we(i.terrainFill),toneMapped:!1,side:cn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),gridMinor:a(new Oi({vertexColors:!0,toneMapped:!1,transparent:!0,opacity:.55,depthWrite:!1}),400,1500,i.grid),gridMajor:a(new Oi({vertexColors:!0,toneMapped:!1,transparent:!0,opacity:1,depthWrite:!1}),2500,7e3,i.grid),buildingEdge:a(new Oi({color:new we(i.buildingEdge),toneMapped:!1,transparent:!0,opacity:i.buildingEdgeOpacity}),2500,7e3),roads:a(new Oi({vertexColors:!0,toneMapped:!1,transparent:!0,opacity:1}),3500,9e3,i.roads),outlines:a(new Oi({vertexColors:!0,toneMapped:!1,transparent:!0,opacity:.6,depthWrite:!1}),1500,5e3,i.outlines),trees:vE(new Oi({color:new we(i.tree),toneMapped:!1,transparent:!0,opacity:i.treeOpacity}),900,3e3,r),bounds:mE.map(o=>new Oi({color:new we(o),toneMapped:!1,depthTest:!1,transparent:!0,opacity:.8}))})}attach(e){H(this,Hn,e),e.add(this.object3d),e.background=new we(this.look.background),e.fog=new Ji(this.look.background,il.fog.near,il.fog.far)}update(e){var l,c;const t=e.position,n={east:t.x,north:-t.z,up:t.y},i=this.groundHeightAt(t.x,t.z)??0,r=Math.max(1,(t.y-i)/900);x(this,Da).value=r,((l=x(this,Hn))==null?void 0:l.fog)instanceof Ji&&(x(this,Hn).fog.near=il.fog.near*r,x(this,Hn).fog.far=il.fog.far*r);const a=((c=x(this,Hn))==null?void 0:c.fog)instanceof Ji?x(this,Hn).fog.far:void 0,o=this.streamer.update({east:n.east,north:n.north,up:n.up-i,...a!==void 0&&{radiusMeters:a}});for(const h of o.evicted)nt(this,oi,Qc).call(this,kt(h));for(const{key:h,data:u}of o.added)nt(this,oi,D0).call(this,h,u);H(this,Pl,o.added.length),x(this,or).clear();for(const h of o.draw)x(this,or).add(kt(h));for(const[h,u]of x(this,gi))u.visible=x(this,or).has(h)}setOverlay(e,t){x(this,Pa)[e]=t;for(const n of x(this,gi).values())for(const i of n.children)i.userData.layer===e&&(i.visible=t)}overlayVisible(e){return x(this,Pa)[e]}get stats(){return{...this.streamer.stats,residentMeshes:x(this,gi).size,uploadsThisFrame:x(this,Pl),fadeScale:x(this,Da).value}}groundHeightAt(e,t){if(!Number.isFinite(e)||!Number.isFinite(t))return null;const n=nt(this,oi,qd).call(this,e,t);if(!(n!=null&&n.heights))return null;const i=Uu(n.key),r=tE(n.key.level),a=Ur(n.key.level),o=pa+1,l=Math.min(pa,Math.max(0,(e-i.east)/r)),c=Math.min(pa,Math.max(0,(i.north+a- -t)/r)),h=Math.min(Math.floor(l),o-2),u=Math.min(Math.floor(c),o-2),d=l-h,p=c-u,g=n.heights,_=u*o+h,f=g[_]*(1-d)*(1-p)+g[_+1]*d*(1-p)+g[_+o]*(1-d)*p+g[_+o+1]*d*p;return Number.isNaN(f)?null:f}roadSurfacesAt(e,t){const n=nt(this,oi,qd).call(this,e,t);if(!(n!=null&&n.decks))return[];const i=Uu(n.key),r=e-i.east,a=-t-i.north,o=n.decks.segments,l=[];for(let c=0;c<n.decks.halfWidths.length;c++){const h=o[c*6],u=o[c*6+1],d=o[c*6+2],p=o[c*6+3],g=o[c*6+4],_=o[c*6+5],f=p-h,m=g-u,y=f*f+m*m,b=y===0?0:Math.max(0,Math.min(1,((r-h)*f+(a-u)*m)/y));Math.hypot(r-h-b*f,a-u-b*m)<=n.decks.halfWidths[c]&&l.push({up:d+(_-d)*b,surface:"deck"})}return l.sort((c,h)=>c.up-h.up)}dispose(){for(const t of[...x(this,gi).keys()])nt(this,oi,Qc).call(this,t);this.streamer.dispose(),Object.values(x(this,La)).flatMap(t=>Array.isArray(t)?t:[t]).forEach(t=>t.dispose()),this.object3d.removeFromParent(),x(this,Hn)&&(x(this,Hn).fog=null,x(this,Hn).background=null)}}gi=new WeakMap,or=new WeakMap,Pa=new WeakMap,Da=new WeakMap,Hn=new WeakMap,Pl=new WeakMap,La=new WeakMap,oi=new WeakSet,qd=function(e,t){const n=e,i=-t;let r=null;for(let a=0;a<=this.manifest.grid.maxLevel;a++){const o=nE(a,n,i),l=this.streamer.residentData(o);if(l!=null&&l.heights){if(x(this,or).has(kt(o)))return l;r??(r=l)}}return r},D0=function(e,t){const n=kt(e);nt(this,oi,Qc).call(this,n);const i=x(this,La),r=Uu(e),a=new Jt;a.name=`Tile ${n}`,a.position.set(r.east,0,-r.north),a.visible=!1;const o=(u,d,p=0)=>(u.userData.layer=d,u.renderOrder=p,u.matrixAutoUpdate=!1,u.updateMatrix(),d&&(u.visible=x(this,Pa)[d]),a.add(u),u);if(t.terrain){const u=_s(new pt(t.terrain.positions,3)),d=_s(new pt(t.terrain.colors,3,!0)),p=(m,y)=>{const b=new Ut;return b.setAttribute("position",u),y&&b.setAttribute("color",d),b.setIndex(_s(new pt(m,1))),b},g=p(t.terrain.fill,!1);g.computeBoundingSphere();const _=p(t.terrain.minor,!0),f=p(t.terrain.major,!0);_.boundingSphere=f.boundingSphere=g.boundingSphere,o(new St(g,i.fill),null),o(new pi(_,i.gridMinor),null),o(new pi(f,i.gridMajor),null)}if(t.buildings){const u=new Ut;u.setAttribute("position",_s(new pt(t.buildings.positions,3))),u.setIndex(_s(new pt(t.buildings.edges,1))),u.computeBoundingSphere(),o(new pi(u,i.buildingEdge),"buildings",3)}t.roads&&o(new pi(Bm(t.roads),i.roads),"roads",3),t.outlines&&o(new pi(Bm(t.outlines),i.outlines),"outlines",2),t.trees&&o(new pi(km(t.trees),i.trees),"trees",2),t.fillerTrees&&o(new pi(km(t.fillerTrees),i.trees),"fillerTrees",2);const l=Ur(e.level),h=(t.terrain?Math.max(...ME(t)):0)+2;o(new pi(xE(new Float32Array([0,h,0,l,h,0,l,h,0,l,h,-l,l,h,-l,0,h,-l,0,h,-l,0,h,0])),i.bounds[Math.min(e.level,i.bounds.length-1)]),"tileBounds",20),a.updateMatrix(),Object.assign(t,{terrain:null,buildings:null,roads:null,outlines:null,trees:null,fillerTrees:null}),x(this,gi).set(n,a),this.object3d.add(a)},Qc=function(e){const t=x(this,gi).get(e);t&&(t.traverse(n=>{var r;(r=n.geometry)==null||r.dispose()}),t.removeFromParent(),x(this,gi).delete(e))};function _s(s){return s.onUpload(function(){this.array=null}),s}function Bm(s){const e=new Ut;return e.setAttribute("position",_s(new pt(s.positions,3))),e.setAttribute("color",_s(new pt(s.colors,3,!0))),e.setIndex(_s(new pt(s.indices,1))),e.computeBoundingSphere(),e}const _E=(()=>{const s=[],n=i=>{const r=2*Math.PI*i/20,a=1+.12*Math.cos(5*r);return[a*Math.cos(r),.03,-a*Math.sin(r)]};for(let i=0;i<20;i++)s.push(...n(i),...n(i+1));return s.push(-.25,.03,0,.25,.03,0,0,.03,-.25,0,.03,.25),new Float32Array(s)})();function km(s){const e=new o0;e.setAttribute("position",new pt(_E.slice(),3));const t=new lh(s,Nu);e.setAttribute("aTreeBase",new Un(t,3,0)),e.setAttribute("aTreeSize",new Un(t,2,3)),e.instanceCount=s.length/Nu;const n={min:new L(1/0,1/0,1/0),max:new L(-1/0,-1/0,-1/0)};for(let r=0;r<s.length;r+=Nu)n.min.min(new L(s[r],s[r+1],s[r+2])),n.max.max(new L(s[r],s[r+1]+s[r+3],s[r+2]));const i=n.min.clone().add(n.max).multiplyScalar(.5);return e.boundingSphere=new Nn(i,i.distanceTo(n.max)+10),e}function vE(s,e,t,n){L0(s,e,t,n);const i=s.onBeforeCompile;return s.onBeforeCompile=(r,a)=>{i(r,a),r.vertexShader=`attribute vec3 aTreeBase;
attribute vec2 aTreeSize;
${r.vertexShader}`.replace("#include <begin_vertex>","vec3 transformed = aTreeBase + vec3(position.x * aTreeSize.y, position.y * aTreeSize.x, position.z * aTreeSize.y);")},s.customProgramCacheKey=()=>`tile-trees-${e}-${t}`,s}function xE(s,e){const t=new Ut;return t.setAttribute("position",new pt(s,3)),t.computeBoundingSphere(),t}function ME(s){const e=s.heights;if(!e)return[0];const t=[];for(let n=0;n<e.length;n+=97)Number.isNaN(e[n])||t.push(e[n]);return t.length?t:[0]}function L0(s,e,t,n,i=ll){const r=i.saturation!==1||i.gain!==1||i.tint!==void 0,a=new we(i.tint??"#ffffff");s.onBeforeCompile=l=>{l.uniforms.uFadeScale=n;let c=`uniform float uFadeScale;
${l.fragmentShader}`;r&&(l.uniforms.uGrade={value:[i.saturation,i.gain]},l.uniforms.uTint={value:a},c=`uniform vec2 uGrade;
uniform vec3 uTint;
${c}`.replace("#include <color_fragment>",`#include <color_fragment>
  diffuseColor.rgb = mix(vec3(dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722))), diffuseColor.rgb, uGrade.x) * uGrade.y * uTint;`)),l.fragmentShader=c.replace("#include <fog_fragment>",`#include <fog_fragment>
#ifdef USE_FOG
  gl_FragColor.a *= 1.0 - smoothstep(${e.toFixed(1)} * uFadeScale, ${t.toFixed(1)} * uFadeScale, vFogDepth);
#endif`)};const o=r?`-g${i.saturation}-${i.gain}-${i.tint??""}`:"";return s.customProgramCacheKey=()=>`tile-faded-${e}-${t}${o}`,s}class Nf extends T0{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){const t=e.length-3,n=new Float32Array(2*t);for(let i=0;i<t;i+=3)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5];return super.setPositions(n),this}setColors(e){const t=e.length-3,n=new Float32Array(2*t);for(let i=0;i<t;i+=3)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5];return super.setColors(n),this}setFromPoints(e){const t=e.length-1,n=new Float32Array(6*t);for(let i=0;i<t;i++)n[6*i]=e[i].x,n[6*i+1]=e[i].y,n[6*i+2]=e[i].z||0,n[6*i+3]=e[i+1].x,n[6*i+4]=e[i+1].y,n[6*i+5]=e[i+1].z||0;return super.setPositions(n),this}fromLine(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class I0 extends K1{constructor(e=new Nf,t=new Wh({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type="Line2"}}const zm=[.25,.5,1,2,4],us=4;function yE(s){const{startUs:e,endUs:t}=s;if(!Number.isSafeInteger(e)||!Number.isSafeInteger(t)||e<0||t<e)throw new RangeError(`invalid replay bounds [${e}, ${t}]`);let n="paused",i=1,r=e*us;const a=()=>({status:n,timeUs:Math.floor(r/us),rate:i}),o=l=>Math.min(Math.max(l,e),t)*us;return{bounds:{startUs:e,endUs:t},get state(){return a()},play(){n==="ended"&&(r=e*us),n=r>=t*us?"ended":"playing"},pause(){n==="playing"&&(n="paused")},seek(l){if(!Number.isSafeInteger(l))throw new RangeError(`seek time must be an integer µs, got ${l}`);r=o(l),n==="ended"&&(n="paused")},setRate(l){if(!zm.includes(l))throw new RangeError(`unsupported playback rate ${l}; use one of ${zm.join(", ")}`);i=l},advance(l){if(!Number.isSafeInteger(l)||l<0)throw new RangeError(`wall delta must be a non-negative integer µs, got ${l}`);return n==="playing"&&(r+=l*i*us,r>=t*us&&(r=t*us,n="ended")),a()}}}class SE{constructor(e){ie(this,"columns");const t=new Map,n=(e==null?void 0:e.count)??0;for(let i=0;i<n;i++){const r=e.get(i);for(const a in r.signals){const o=r.signals[a];if(!o)continue;let l=t.get(a);if(!l)l={unit:o.unit,confidence:o.confidence,t:[],v:[]},t.set(a,l);else if(l.unit!==o.unit||l.confidence!==o.confidence)throw new Error(`signal ${a} changes unit or confidence at event ${i} (${l.unit}/${l.confidence} → ${o.unit}/${o.confidence})`);l.t.push(r.timeUs),l.v.push(o.value)}}this.columns=new Map([...t.entries()].sort(([i],[r])=>i<r?-1:1).map(([i,r])=>[i,{unit:r.unit,confidence:r.confidence,timeUs:Float64Array.from(r.t),value:Float64Array.from(r.v)}]))}get names(){return[...this.columns.keys()]}get size(){let e=0;for(const t of this.columns.values())e+=t.timeUs.length;return e}at(e,t){const n=this.columns.get(e);if(!n)return;const i=bE(n.timeUs,t);if(!(i<0))return{value:n.value[i],unit:n.unit,confidence:n.confidence,updatedAtUs:n.timeUs[i]}}}function bE(s,e){let t=0,n=s.length;for(;t<n;){const i=t+n>>>1;s[i]<=e?t=i+1:n=i}return t-1}const EE={position:"hold-last",heading:"hold-last",signals:"hold-last",maxPositionGapUs:3e6,outOfRange:"empty"};function wE(s,e={}){const t=e.policy??EE;TE(t);const n=e.bounds??{startUs:0,endUs:s.durationUs};if(!Number.isSafeInteger(n.startUs)||!Number.isSafeInteger(n.endUs)||n.endUs<n.startUs)throw new RangeError(`invalid replay bounds [${n.startUs}, ${n.endUs}]`);const i=new SE(s.streams.vehicleStates),r=s.streams.gnssFixes,a=i.names,o=s.sessionId,l=c=>{if(!Number.isFinite(c))throw new RangeError(`sample time must be a number of µs, got ${c}`);let h=c;if(h<n.startUs||h>n.endUs){if(t.outOfRange==="empty")return{timeUs:c,withinBounds:!1,signals:{}};h=Math.min(Math.max(h,n.startUs),n.endUs)}const u={};for(const p of a){const g=i.at(p,h);g&&(u[p]=g)}let d;if(r&&r.count>0){const p=r.lowerBound(Math.floor(h)+1)-1;if(p>=0){const g=r.get(p);d={fix:g,ageUs:h-g.timeUs}}}return{timeUs:h,withinBounds:!0,signals:u,...d&&{gnss:d}}};return{sessionId:o,durationUs:n.endUs-n.startUs,bounds:{...n},availableSignals:a,hasGnss:((r==null?void 0:r.count)??0)>0,stateAt:l,sampleAt(c){const h=l(c),u=h.gnss&&h.gnss.ageUs<=t.maxPositionGapUs?h.gnss:void 0;return{timeUs:h.timeUs,signals:h.signals,...u&&{position:u.fix.position,positionAgeUs:u.ageUs},...(u==null?void 0:u.fix.speedMps)!==void 0&&{speedMps:u.fix.speedMps}}}}}function TE(s){const e=[s.position!=="hold-last"&&`position "${s.position}"`,s.heading!=="hold-last"&&`heading "${s.heading}"`,s.signals!=="hold-last"&&`signals "${s.signals}"`].filter(Boolean);if(e.length)throw new Error(`86REPLAY implements hold-last sampling only; unsupported: ${e.join(", ")}`);if(!(s.maxPositionGapUs>=0))throw new RangeError("maxPositionGapUs must be ≥ 0")}const Ff={position:{east:0,north:0,up:0},headingDegTrue:0},Ic=1/3.6,AE=Math.PI/180;function RE(s,e){const t=p=>{var g;return(g=s.signals[p])==null?void 0:g.value},n=p=>{const g=t(p);return g===void 0?void 0:g>=.5},i=t("wheelSpeedFlKph"),r=t("wheelSpeedFrKph"),a=t("wheelSpeedRlKph"),o=t("wheelSpeedRrKph"),l=i!==void 0&&r!==void 0&&a!==void 0&&o!==void 0?{frontLeft:i*Ic,frontRight:r*Ic,rearLeft:a*Ic,rearRight:o*Ic}:void 0,c=t("gear"),h=c!==void 0&&Number.isInteger(c)&&c>=0&&c<=6?c:void 0,u=n("lowBeam"),d=n("highBeam");return{pose:e,...Qn("steeringWheelAngleDeg",t("steeringWheelAngleDeg")),...Qn("wheelSpeedsMps",l),...Qn("brakeLampOn",n("brakeLamp")),...Qn("turnSignalLeftOn",n("turnSignalLeft")),...Qn("turnSignalRightOn",n("turnSignalRight")),...Qn("reverseOn",n("reverse")),...Qn("daytimeRunningLightsOn",n("daytimeRunningLights")),...Qn("parkingLightsOn",n("parkingLights")),...Qn("headlampsOn",u===void 0&&d===void 0?void 0:u===!0||d===!0),...Qn("gear",h),...Qn("engineSpeedRpm",t("engineSpeedRpm"))}}function CE(s,e){return s/e}function PE(s,e,t){if(!(e>0))throw new RangeError("radiusM must be > 0");return s*t/e}function DE(s){return-s*AE}function Qn(s,e){return e===void 0?{}:{[s]:e}}function Hm(s,e){if(e===A_)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Od||e===Hg){let t=s.getIndex();if(t===null){const a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Od)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class LE extends Or{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new OE(t)}),this.register(function(t){return new BE(t)}),this.register(function(t){return new jE(t)}),this.register(function(t){return new YE(t)}),this.register(function(t){return new qE(t)}),this.register(function(t){return new zE(t)}),this.register(function(t){return new HE(t)}),this.register(function(t){return new GE(t)}),this.register(function(t){return new VE(t)}),this.register(function(t){return new FE(t)}),this.register(function(t){return new WE(t)}),this.register(function(t){return new kE(t)}),this.register(function(t){return new $E(t)}),this.register(function(t){return new XE(t)}),this.register(function(t){return new UE(t)}),this.register(function(t){return new KE(t)}),this.register(function(t){return new ZE(t)})}load(e,t,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=ol.extractUrlBase(e);a=ol.resolveURL(c,this.path)}else a=ol.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Rf(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===U0){try{a[st.KHR_BINARY_GLTF]=new JE(e)}catch(u){i&&i(u);return}r=JSON.parse(a[st.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new uw(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case st.KHR_MATERIALS_UNLIT:a[u]=new NE;break;case st.KHR_DRACO_MESH_COMPRESSION:a[u]=new QE(r,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:a[u]=new ew;break;case st.KHR_MESH_QUANTIZATION:a[u]=new tw;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function IE(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class UE{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new we(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],un);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new a0(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new rx(h),c.distance=u;break;case"spot":c=new ix(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Bi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class NE{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return Rn}extendParams(e,t,n){const i=[];e.color=new we(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],un),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,It))}return Promise.all(i)}}class FE{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class OE{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ae(o,o)}return Promise.all(r)}}class BE{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class kE{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class zE{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new we(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],un)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,It)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class HE{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class GE{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new we().setRGB(o[0],o[1],o[2],un),Promise.all(r)}}class VE{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class WE{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new we().setRGB(o[0],o[1],o[2],un),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,It)),Promise.all(r)}}class XE{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class $E{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class jE{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class YE{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class qE{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class KE{constructor(e){this.name=st.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){const p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,d,i.mode,i.filter),p})})}else return null}}class ZE{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Bn.TRIANGLES&&c.mode!==Bn.TRIANGLE_STRIP&&c.mode!==Bn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,p=[];for(const g of u){const _=new $e,f=new L,m=new Ri,y=new L(1,1,1),b=new Nv(g.geometry,g.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&f.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,v),l.SCALE&&y.fromBufferAttribute(l.SCALE,v),b.setMatrixAt(v,_.compose(f,m,y));for(const v in l)if(v==="_COLOR_0"){const R=l[v];b.instanceColor=new kd(R.array,R.itemSize,R.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);Dt.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),p.push(b)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}}const U0="glTF",Zo=12,Gm={JSON:1313821514,BIN:5130562};class JE{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Zo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==U0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Zo,r=new DataView(e,Zo);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===Gm.JSON){const c=new Uint8Array(e,Zo+a,o);this.content=n.decode(c)}else if(l===Gm.BIN){const c=Zo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class QE{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=Kd[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=Kd[h]||h.toLowerCase();if(a[h]!==void 0){const d=n.accessors[e.attributes[h]],p=ma[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(p){for(const g in p.attributes){const _=p.attributes[g],f=l[g];f!==void 0&&(_.normalized=f)}u(p)},o,c,un,d)})})}}class ew{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class tw{constructor(){this.name=st.KHR_MESH_QUANTIZATION}}class N0 extends zl{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,p=d*u,g=e*c,_=g-c,f=-2*p+3*d,m=p-d,y=1-f,b=m-d+u;for(let v=0;v!==o;v++){const R=a[_+v+o],E=a[_+v+l]*h,A=a[g+v+o],C=a[g+v]*h;r[v]=y*R+b*E+f*A+m*C}return r}}const nw=new Ri;class iw extends N0{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return nw.fromArray(r).normalize().toArray(r),r}}const Bn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ma={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vm={9728:Mn,9729:Rt,9984:Ig,9985:Vc,9986:Qo,9987:bi},Wm={33071:Si,33648:ih,10497:Lr},Fu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Kd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ds={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},sw={CUBICSPLINE:void 0,LINEAR:gl,STEP:ml},Ou={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function rw(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new si({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ti})),s.DefaultMaterial}function Zs(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Bi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function aw(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function ow(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function lw(s){let e;const t=s.extensions&&s.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Bu(t.attributes):e=s.indices+":"+Bu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Bu(s.targets[n]);return e}function Bu(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Zd(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function cw(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const hw=new $e;class uw{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new IE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new Gh(this.options.manager):this.textureLoader=new ox(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Rf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Zs(r,o,i),Bi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(ol.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=Fu[i.type],o=ma[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new pt(c,a,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Fu[i.type],c=ma[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,f;if(p&&p!==u){const m=Math.floor(d/p),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let b=t.cache.get(y);b||(_=new c(o,m*p,i.count*p/h),b=new Sf(_,p/h),t.cache.add(y,b)),f=new Un(b,l,d%p/h,g)}else o===null?_=new c(i.count*l):_=new c(o,d,i.count*l),f=new pt(_,l,g);if(i.sparse!==void 0){const m=Fu.SCALAR,y=ma[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,R=new y(a[1],b,i.sparse.count*m),E=new c(a[2],v,i.sparse.count*l);o!==null&&(f=new pt(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let A=0,C=R.length;A<C;A++){const S=R[A];if(f.setX(S,E[A*l]),l>=2&&f.setY(S,E[A*l+1]),l>=3&&f.setZ(S,E[A*l+2]),l>=4&&f.setW(S,E[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=g}return f})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Vm[d.magFilter]||Rt,h.minFilter=Vm[d.minFilter]||bi,h.wrapS=Wm[d.wrapS]||Lr,h.wrapT=Wm[d.wrapT]||Lr,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Mn&&h.minFilter!==Rt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=i.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){const f=new $t(_);f.needsUpdate=!0,d(f)}),t.load(ol.resolveURL(u,r.path),g,void 0,p)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Bi(u,a),u.userData.mimeType=a.mimeType||cw(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[st.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new t0,Yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Oi,Yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return si}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[st.KHR_MATERIALS_UNLIT]){const u=i[st.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new we(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],un),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,It)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=cn);const h=r.alphaMode||Ou.OPAQUE;if(h===Ou.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Ou.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Rn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ae(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Rn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Rn){const u=r.emissiveFactor;o.emissive=new we().setRGB(u[0],u[1],u[2],un)}return r.emissiveTexture!==void 0&&a!==Rn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,It)),Promise.all(c).then(function(){const u=new a(o);return r.name&&(u.name=r.name),Bi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Zs(i,u,r),u})}createUniqueName(e){const t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Xm(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=lw(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[st.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Xm(new Ut,c,t),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?rw(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,g=h.length;p<g;p++){const _=h[p],f=a[p];let m;const y=c[p];if(f.mode===Bn.TRIANGLES||f.mode===Bn.TRIANGLE_STRIP||f.mode===Bn.TRIANGLE_FAN||f.mode===void 0)m=r.isSkinnedMesh===!0?new Lv(_,y):new St(_,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),f.mode===Bn.TRIANGLE_STRIP?m.geometry=Hm(m.geometry,Hg):f.mode===Bn.TRIANGLE_FAN&&(m.geometry=Hm(m.geometry,Od));else if(f.mode===Bn.LINES)m=new pi(_,y);else if(f.mode===Bn.LINE_STRIP)m=new wf(_,y);else if(f.mode===Bn.LINE_LOOP)m=new Bv(_,y);else if(f.mode===Bn.POINTS)m=new n0(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(m.geometry.morphAttributes).length>0&&ow(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Bi(m,r),f.extensions&&Zs(i,m,f),t.assignFinalMaterial(m),u.push(m)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&Zs(i,u[0],r),u[0];const d=new Jt;r.extensions&&Zs(i,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=u.length;p<g;p++)d.add(u[p]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ln(Oh.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Hl(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Bi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const d=new $e;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new bf(o,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const p=i.channels[u],g=i.samplers[p.sampler],_=p.target,f=_.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",f)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],p=u[1],g=u[2],_=u[3],f=u[4],m=[];for(let y=0,b=d.length;y<b;y++){const v=d[y],R=p[y],E=g[y],A=_[y],C=f[y];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const S=n._createAnimationTracks(v,R,E,A,C);if(S)for(let M=0;M<S.length;M++)m.push(S[M])}return new Yv(r,void 0,m)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,hw)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new e0:c.length>1?h=new Jt:c.length===1?h=c[0]:h=new Dt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Bi(h,r),r.extensions&&Zs(n,h,r),r.matrix!==void 0){const u=new $e;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new Jt;n.name&&(r.name=i.createUniqueName(n.name)),Bi(r,n),n.extensions&&Zs(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[d,p]of i.associations)(d instanceof Yn||d instanceof $t)&&u.set(d,p);return h.traverse(d=>{const p=i.associations.get(d);p!=null&&u.set(d,p)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const a=[],o=e.name?e.name:e.uuid,l=[];ds[r.path]===ds.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(ds[r.path]){case ds.weights:c=Co;break;case ds.rotation:c=Po;break;case ds.translation:case ds.scale:c=Do;break;default:switch(n.itemSize){case 1:c=Co;break;case 2:case 3:default:c=Do;break}break}const h=i.interpolation!==void 0?sw[i.interpolation]:gl,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){const g=new c(l[d]+"."+ds[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Zd(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Po?iw:N0;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function dw(s,e,t){const n=e.attributes,i=new pn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),o.normalized){const h=Zd(ma[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new L,l=new L;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){const _=Zd(ma[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new Nn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Xm(s,e,t){const n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(const a in n){const o=Kd[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){const a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return ht.workingColorSpace!==un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),Bi(s,e),dw(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?aw(s,e.targets,t):s})}function fw(){return new fn({name:"GR86_SilverPaint",color:new we(13488598),metalness:.85,roughness:.3,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.5})}function pw(){return new fn({name:"GR86_WindowGlass",color:new we(461067),metalness:0,roughness:.02,transparent:!0,opacity:.82,depthWrite:!1,side:cn,envMapIntensity:1.4})}function $m(s,e){return new fn({name:"GR86_LensGlass",color:new we(s),metalness:0,roughness:.03,transparent:!0,opacity:e,depthWrite:!1,side:cn,envMapIntensity:1.2})}const mw=new Set(["Cabin_1_Met","lether","engine","grile","logos","disk","Dashboard"]);function gw(s){const e=fw(),t=pw(),n=$m(16777215,.12),i=$m(9045510,.3),r=new Map,a=new Set;s.traverse(l=>{const c=l;if(!c.isMesh)return;c.castShadow=!0,c.receiveShadow=!1;const h=Of(c),u=d=>{switch(d.name){case"CAR_Paint":return e;case"glass":return h.startsWith("Light_")||h.startsWith("Bumper")?n:t;case"red_glass":return i;default:return o(d),d}};c.material=Array.isArray(c.material)?c.material.map(u):u(c.material)});function o(l){if(!(a.has(l)||!(l instanceof si)))switch(a.add(l),mw.has(l.name)&&(l.transparent=!1,l.alphaTest=.5,l.depthWrite=!0),(l.name.startsWith("Lamp_")||l.name==="Light_Map")&&(l.emissive.set(16777215),l.emissiveIntensity=0,l.name.startsWith("Lamp_")&&r.set(l.name,l)),l.name){case"Pastic_Ext":l.color.set(2763565),l.metalness=0,l.roughness=.62;break;case"Black_Color_CP":l.map=null,l.color.set(328966),l.metalness=0,l.roughness=.12,l.needsUpdate=!0;break;case"mirror":l.color.set(16777215),l.metalness=1,l.roughness=.02;break;case"tyre":l.metalness=0;break;case"Dashboard":l.emissive.set(16777215),l.emissiveIntensity=.6;break;case"glass_Ligt":l.transparent=!0,l.depthWrite=!1;break}}return{paint:e,lamps:r}}function Of(s){let e=s;for(;e!=null&&e.parent&&e.parent.name!=="GR86";)e=e.parent;return(e==null?void 0:e.name)??""}const jm="GR86",_w={frontLeft:"Wheel_FL",frontRight:"Wheel_FR",rearLeft:"Wheel_RL",rearRight:"Wheel_RR"},vw={frontLeft:"Caliper_FL",frontRight:"Caliper_FR",rearLeft:"Caliper_RL",rearRight:"Caliper_RR"},Jd={headlamps:["Lamp_Headlamp_L","Lamp_Headlamp_R"],brake:["Lamp_TailBrake_L","Lamp_TailBrake_R","Lamp_BrakeCentre_C"],turnLeft:["Lamp_TurnFront_L","Lamp_TurnRear_L"],turnRight:["Lamp_TurnFront_R","Lamp_TurnRear_R"],reverse:["Lamp_Reverse_L","Lamp_Reverse_R","Lamp_Reverse_C"]},Uc={lamps:["Lamp_TailBrake_L","Lamp_TailBrake_R"],guideMaxV:.25,intensity:14},Js={image:"plate.jpg",widthM:.305,heightM:.152,centre:[0,.49,2.117],tiltRad:.274,lit:.35},xw={headlamps:7.5,brake:10,turnLeft:7.5,turnRight:7.5,reverse:6.25},Mw=13.5,yw=Math.PI/180;class eh extends Error{constructor(){super(...arguments);ie(this,"name","VehicleAssetError")}}const Qd="glTF 2.0 binary (.glb) built by scripts/assets/convert_gr86.py: metres, forward −Z, up +Y, nodes GR86 > Body, Wheel_FL/FR/RL/RR, Caliper_FL/FR/RL/RR, … with Lamp_* materials";var lr,Ss,Ia,Dl,yi,F0,la;const Mh=class Mh{constructor(e,t){W(this,yi);ie(this,"object3d");ie(this,"materials");ie(this,"parts");W(this,lr);W(this,Ss,{pose:Ff});W(this,Ia,null);W(this,Dl,{value:0});this.object3d=e,e.updateMatrixWorld(!0),this.materials=gw(t),Sw(t);for(const n of Jd.reverse){const i=this.materials.lamps.get(n);i&&(i.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_EMISSIVEMAP
  totalEmissiveRadiance *= step(emissiveColor.r, 2.0 * emissiveColor.g);
#endif`)},i.customProgramCacheKey=()=>"gr86-reverse-white",i.needsUpdate=!0)}for(const n of Uc.lamps){const i=this.materials.lamps.get(n);i&&(i.onBeforeCompile=r=>{r.uniforms.uGuideOnly=x(this,Dl),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform float uGuideOnly;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_EMISSIVEMAP
  totalEmissiveRadiance *= mix(1.0, step(vEmissiveMapUv.y, ${Uc.guideMaxV.toFixed(3)}), uGuideOnly);
#endif`)},i.customProgramCacheKey=()=>"gr86-tail-guide",i.needsUpdate=!0)}this.parts=bw(t),H(this,lr,{frontLeft:Nc(t,"frontLeft",!0),frontRight:Nc(t,"frontRight",!0),rearLeft:Nc(t,"rearLeft",!1),rearRight:Nc(t,"rearRight",!1)}),this.apply(x(this,Ss))}static async load(e,t=new LE){var r;let n;try{n=(await t.loadAsync(e)).scene}catch(a){throw new eh(`GR86 model could not be loaded from "${e}". Expected ${Qd}. (${String(a)})`)}const i=Mh.fromScene(n);return await nt(r=i,yi,F0).call(r,new URL(Js.image,new URL(e,location.href)).href),i}static fromScene(e){const t=e.getObjectByName(jm)??e;return new Mh(e,t)}get state(){return x(this,Ss)}wheelRadiusM(e){return x(this,lr)[e].radiusM}apply(e){H(this,Ss,e);const{pose:t}=e;this.object3d.position.set(t.position.east,t.position.up,-t.position.north),this.object3d.rotation.set(0,DE(t.headingDegTrue),0);const n=CE(e.steeringWheelAngleDeg??0,Mw)*yw;for(const a of Object.values(x(this,lr)))a.steer.rotation.y=a.steers?n:0;nt(this,yi,la).call(this,"brake",e.brakeLampOn),nt(this,yi,la).call(this,"turnLeft",e.turnSignalLeftOn),nt(this,yi,la).call(this,"turnRight",e.turnSignalRightOn),nt(this,yi,la).call(this,"reverse",e.reverseOn),nt(this,yi,la).call(this,"headlamps",e.daytimeRunningLightsOn||e.headlampsOn);const i=e.daytimeRunningLightsOn===!0||e.parkingLightsOn===!0,r=e.brakeLampOn!==!0&&i;if(x(this,Dl).value=r?1:0,x(this,Ia)&&(x(this,Ia).emissiveIntensity=i?Js.lit:0),r)for(const a of Uc.lamps){const o=this.materials.lamps.get(a);o&&(o.emissiveIntensity=Uc.intensity)}}update(e){const t=x(this,Ss).wheelSpeedsMps;if(!t||!(e>0))return;const n=e/1e6;for(const[i,r]of Object.entries(x(this,lr))){const a=r.spin.rotation.x-PE(t[i],r.radiusM,n);r.spin.rotation.x=a%(2*Math.PI)}}dispose(){const e=new Set;this.object3d.traverse(t=>{const n=t;if(n.isMesh){n.geometry.dispose();for(const i of Array.isArray(n.material)?n.material:[n.material])if(!e.has(i)){e.add(i);for(const r of Object.values(i))r&&typeof r=="object"&&"isTexture"in r&&r.dispose();i.dispose()}}}),this.object3d.removeFromParent()}};lr=new WeakMap,Ss=new WeakMap,Ia=new WeakMap,Dl=new WeakMap,yi=new WeakSet,F0=async function(e){const t=await new Gh().loadAsync(e).catch(()=>null);if(!t)return;t.colorSpace=It,t.anisotropy=4;const n=new si({name:"Plate",map:t,emissiveMap:t,emissive:16777215,roughness:.45,metalness:.2}),i=new St(new ci(Js.widthM,Js.heightM),n);i.name="Plate";const r=new L(0,Math.sin(Js.tiltRad),Math.cos(Js.tiltRad));i.position.fromArray(Js.centre).addScaledVector(r,.003),i.rotation.x=-.274,(this.object3d.getObjectByName(jm)??this.object3d).add(i),H(this,Ia,n),this.apply(x(this,Ss))},la=function(e,t){const n=t?xw[e]:0;for(const i of Jd[e]){const r=this.materials.lamps.get(i);r&&(r.emissiveIntensity=n)}};let Ml=Mh;function Nc(s,e,t){const n=_w[e],i=s.getObjectByName(n),r=i==null?void 0:i.parent;if(!i||!r)throw new eh(`GR86 asset is missing wheel node "${n}". Expected ${Qd}.`);const a=new pn().setFromObject(i).getSize(new L),o=Math.max(a.y,a.z)/2;if(!(o>0))throw new eh(`Wheel node "${n}" has no geometry.`);const l=new Jt;l.name=`${n}_Steer`,l.position.copy(i.position),l.quaternion.copy(i.quaternion),r.add(l),l.add(i),i.position.set(0,0,0),i.quaternion.identity();const c=vw[e],h=s.getObjectByName(c);if(!h)throw new eh(`GR86 asset is missing caliper node "${c}". Expected ${Qd}.`);return l.updateMatrixWorld(!0),l.attach(h),{steer:l,spin:i,radiusM:o,steers:t}}function Sw(s){const e=new Map,t=n=>n.name.startsWith("Lamp_Reverse_")?(e.has(n)||e.set(n,Object.assign(n.clone(),{name:"Light_Map"})),e.get(n)):n;s.traverse(n=>{const i=n;!i.isMesh||Of(i)==="Diffuser_B"||(i.material=Array.isArray(i.material)?i.material.map(t):t(i.material))})}function bw(s){const e=new Map;return s.traverse(t=>{var o;const n=t;if(!n.isMesh)return;const i=Of(n),r=e.get(i)??{triangles:0,materials:new Set},a=n.geometry;r.triangles+=(a.index?a.index.count:((o=a.attributes.position)==null?void 0:o.count)??0)/3;for(const l of Array.isArray(n.material)?n.material:[n.material])r.materials.add(l.name);e.set(i,r)}),[...e].map(([t,n])=>({name:t,kind:Ew(t),triangles:n.triangles,materials:[...n.materials].sort()}))}function Ew(s){return s.startsWith("Wheel_")?"wheel":s.startsWith("Caliper_")?"brake":s.startsWith("Light_")?"lamp-unit":/^(Door_|Hood|Trunk|SideMirror_)/.test(s)?"movable":s==="Body_Bones"?"interior":s==="Engine"||s==="Exhaust"?"mechanical":"body"}const Qs={dotM:8,heightRatio:.15,haloM:24,beamM:20,capColor:"#a9bccf",pulseSeconds:2};function ww(){const s=(c,h)=>{const u=new zh(c);u.colorSpace=It,u.minFilter=Rt;const d=new St(new ci(1,1).rotateX(-Math.PI/2),new Rn({map:u,depthTest:!1,depthWrite:!1,transparent:!0,fog:!1,side:cn}));return d.renderOrder=1e3+h,d},e=s(Ym(128,(c,h)=>{const u=c.createRadialGradient(h,h,0,h,h,h);u.addColorStop(0,"rgba(10,132,255,0.45)"),u.addColorStop(.7,"rgba(10,132,255,0.18)"),u.addColorStop(1,"rgba(10,132,255,0)"),c.fillStyle=u,c.fillRect(0,0,2*h,2*h)}),0),t=s(Ym(128,(c,h)=>{const u=c.createRadialGradient(h,h,0,h,h,h);u.addColorStop(0,"rgba(169,188,207,0.75)"),u.addColorStop(1,"rgba(169,188,207,0)"),c.fillStyle=u,c.beginPath(),c.moveTo(h,h),c.arc(h,h,h,-Math.PI/2-.42,-Math.PI/2+.42),c.closePath(),c.fill()}),1),n=Qs.heightRatio,i=c=>new Rn({color:c,fog:!1,transparent:!0}),r=new St(new Tf(.5,.5,n,40).translate(0,n/2,0),[i("#c9ced6"),i("#ffffff"),i("#ffffff")]),a=new St(new Hh(.37,40).rotateX(-Math.PI/2).translate(0,n+.001,0),i(Qs.capColor));r.renderOrder=1002,a.renderOrder=1003,r.onBeforeRender=c=>c.clearDepth();const o=new Jt;o.add(r,a);const l=new Jt;return l.name="LocationDot",l.add(e,t,o),o.scale.setScalar(Qs.dotM),t.scale.setScalar(2*Qs.beamM),e.scale.setScalar(Qs.haloM),{object3d:l,set(c,h){l.position.copy(c),l.rotation.y=-(h*Math.PI)/180},update(c){const h=c/1e3/Qs.pulseSeconds%1;e.scale.setScalar(Qs.haloM*(.55+.45*h)),e.material.opacity=1-h*.85}}}function Ym(s,e){const t=document.createElement("canvas");t.width=t.height=s;const n=t.getContext("2d");if(!n)throw new Error("2D canvas unavailable");return e(n,s/2),t}const ku=3e6,qm=1;function Tw(s,e,t,n){const i=s.streams.gnssFixes;if(!i)return[];const r=[];for(let c=0;c<i.count;c++)r.push(i.get(c));let a=0,o=r.length-1;if(n){for(;a+1<r.length&&r[a+1].timeUs<=n.startUs;)a++;for(;o-1>=0&&r[o-1].timeUs>=n.endUs;)o--}const l=[];for(const c of r.slice(a,o+1)){const h=c.position;if(!Number.isFinite(h.latitudeDeg)||!Number.isFinite(h.longitudeDeg))continue;const u=e.toLocal({...h,altitudeMeters:0});l.push({timeUs:c.timeUs,east:u.east,north:u.north,...h.altitudeMeters!==void 0&&Number.isFinite(h.altitudeMeters)&&{upHint:h.altitudeMeters-t},...c.speedMps!==void 0&&{speedMps:c.speedMps},...c.courseDegTrue!==void 0&&{courseDegTrue:c.courseDegTrue}})}return l}function Aw(s){const e=[...s].sort((c,h)=>c.timeUs-h.timeUs);if(e.length===0)throw new Error("a drive path needs at least one GNSS fix");const t=e.length,n=new Float64Array(t),i=new Float64Array(t);for(let c=0;c<t;c++){const h=e[c];if(h.speedMps!==void 0&&h.speedMps<.3)continue;if(h.speedMps!==void 0&&h.courseDegTrue!==void 0){const g=h.courseDegTrue*Math.PI/180;n[c]=h.speedMps*Math.sin(g),i[c]=h.speedMps*Math.cos(g);continue}const u=e[c-1>=0&&h.timeUs-e[c-1].timeUs<=ku?c-1:c],d=e[c+1<t&&e[c+1].timeUs-h.timeUs<=ku?c+1:c],p=(d.timeUs-u.timeUs)/1e6;p>0&&(n[c]=(d.east-u.east)/p,i[c]=(d.north-u.north)/p)}const r=new Float64Array(t);let a=null;for(let c=0;c<t;c++)Math.hypot(n[c],i[c])>=qm&&(a=e[c].courseDegTrue??Zm(Math.atan2(n[c],i[c]))),r[c]=a??NaN;const o=r.findIndex(c=>!Number.isNaN(c));for(let c=0;c<t;c++)Number.isNaN(r[c])&&(r[c]=o<0?0:r[o]);const l=c=>{let h=0,u=t-1;for(;u-h>1;){const d=h+u>>1;e[d].timeUs<=c?h=d:u=d}return h};return{fixes:e,startUs:e[0].timeUs,endUs:e[t-1].timeUs,at(c){if(t===1||c<=e[0].timeUs)return Km(e[0],r[0]);if(c>=e[t-1].timeUs)return Km(e[t-1],r[t-1]);const h=l(c),u=e[h],d=e[h+1],p=(d.timeUs-u.timeUs)/1e6,g=(c-u.timeUs)/(d.timeUs-u.timeUs);let _,f,m,y;if(d.timeUs-u.timeUs>ku)_=u.east+g*(d.east-u.east),f=u.north+g*(d.north-u.north),m=(d.east-u.east)/p,y=(d.north-u.north)/p;else{const E=g*g,A=E*g,C=2*A-3*E+1,S=A-2*E+g,M=-2*A+3*E,P=A-E,U=6*E-6*g,I=3*E-4*g+1,N=-6*E+6*g,O=3*E-2*g;_=C*u.east+S*p*n[h]+M*d.east+P*p*n[h+1],f=C*u.north+S*p*i[h]+M*d.north+P*p*i[h+1],m=(U*u.east+I*p*n[h]+N*d.east+O*p*n[h+1])/p,y=(U*u.north+I*p*i[h]+N*d.north+O*p*i[h+1])/p}const b=Math.hypot(m,y),v=b>=qm?Zm(Math.atan2(m,y)):Pw(r[h],r[h+1],g),R=u.upHint!==void 0&&d.upHint!==void 0?u.upHint+g*(d.upHint-u.upHint):u.upHint??d.upHint;return{east:_,north:f,headingDegTrue:v,speedMps:b,...R!==void 0&&{upHint:R}}}}}function Rw(s,e,t){if(s.length===0)return e??t;if(t===null)return Math.max(...s);let n=s[0];for(const i of s)Math.abs(i-t)<Math.abs(n-t)&&(n=i);return e!==null&&Math.abs(e-t)+Cw<Math.abs(n-t)?e:n}const Cw=1;function Km(s,e){return{east:s.east,north:s.north,headingDegTrue:e,speedMps:0,...s.upHint!==void 0&&{upHint:s.upHint}}}function Zm(s){return(s*180/Math.PI%360+360)%360}function Pw(s,e,t){const n=(e-s+540)%360-180;return((s+t*n)%360+360)%360}function Dw(s,e){let t=e(),n=0,i=s.state.status==="playing",r=s.state.timeUs,a=!1;const o=()=>{t=e(),n=0},l=s.onChange(c=>{const{status:h,timeUs:u}=c.state,d=h==="playing";!a&&d&&(!i||u!==r)&&o(),i=d,r=u});return{tick(){const c=e(),h=Math.max(0,(c-t)*1e3)+n;if(t=c,s.state.status!=="playing"){n=0;return}const u=Math.floor(h);n=h-u,a=!0;try{s.tick(u)}finally{a=!1}},resync:o,dispose:l}}const Xh=1.609344;function ef(s,e,t=Ff){var l;const n=s.sampleAt(e),i=Lw(RE(n,t)),r=(l=n.signals.vehicleSpeedKph)==null?void 0:l.value,a=i.reverseOn?"R":i.gear===void 0?void 0:i.gear===0?"N":String(i.gear),o={timeUs:n.timeUs,elapsedUs:n.timeUs-s.bounds.startUs,...r!==void 0&&{speedMph:r/Xh},...i.engineSpeedRpm!==void 0&&{engineSpeedRpm:i.engineSpeedRpm},...a!==void 0&&{gear:a},...i.steeringWheelAngleDeg!==void 0&&{steeringWheelAngleDeg:i.steeringWheelAngleDeg},...i.brakeLampOn!==void 0&&{brakeLampOn:i.brakeLampOn}};return{render:i,telemetry:o}}function Lw(s){const e=s.wheelSpeedsMps;return!s.reverseOn||!e?s:{...s,wheelSpeedsMps:{frontLeft:-e.frontLeft,frontRight:-e.frontRight,rearLeft:-e.rearLeft,rearRight:-e.rearRight}}}function Iw(s,e,t,n){const i=new Set,r=c=>n?ef(s,c,n(c)):ef(s,c);let a=r(e.state.timeUs);t.apply(a.render);const o=()=>{const c=e.state.timeUs;c!==a.telemetry.timeUs&&(a=r(c),t.apply(a.render));for(const h of i)h(l)},l={bounds:e.bounds,get state(){return e.state},get frame(){return a},play(){e.play(),o()},pause(){e.pause(),o()},restart(){e.seek(e.bounds.startUs),e.play(),o()},seek(c){e.seek(Math.round(c)),o()},setRate(c){e.setRate(c),o()},tick(c){const h=e.state,u=e.advance(Math.max(0,Math.round(c)));u.timeUs===h.timeUs&&u.status===h.status||(o(),u.timeUs>h.timeUs&&t.update(u.timeUs-h.timeUs))},onChange(c){return i.add(c),()=>i.delete(c)}};return l}const Bf="/assets/vehicles/gr86/gr86.glb",O0="0580_627s-927s",Uw=s=>`/replays/${s}.replay.json`,Nw={driven:"#ffd23f",drivenWidth:5,ahead:"#ff4d1a",aheadWidth:3,aheadOpacity:.85};async function Fw(s,e,t,n,i,r,a={}){const o={studioInset:!0,panelControls:!0,follow:!0,insetOrbit:!0,...a},l=new URLSearchParams(location.search).get("replay")??O0,c=Uw(l),[h,u]=await Promise.all([o.studioInset?Ml.load(Bf).catch(z=>(console.error("GR86 model:",z),null)):Promise.resolve(null),fetch(c).then(z=>{if(!z.ok)throw new Error(`HTTP ${z.status} for ${c}`);return z.json()})]),d=U1(u);if(!d.ok)throw new Error(d.issues.map(z=>z.message).join(`
`));const p=Tw(d.session,i.projection,i.anchorHeightNavd88Meters,d.interval);if(p.length===0)throw new Error(`session ${d.session.sessionId} has no GNSS fixes in ${l}`);const g=Aw(p),_=fh(t),f=z=>{const ne=g.at(z);return{position:{east:ne.east,north:ne.north,up:_(z,ne)},headingDegTrue:ne.headingDegTrue}},m=kw(g,()=>fh(t),o.track??Nw);e.add(m.group);const y=o.marker?o.marker():ww();e.add(y.object3d);let b=null,v=null,R=null;const E=o.insetElement??document.createElement("div");if(h){o.insetElement||(E.className="car-view",E.innerHTML="<span>GR86</span>",s.appendChild(E));const z=B0(e,h,E,o.insetOrbit);R=z.scene,v=z.camera,b=z.orbit}const A=wE(d.session,{bounds:d.interval}),C=yE(d.interval),S=Iw(A,C,h??Ow),M=Dw(S,()=>performance.now());document.addEventListener("visibilitychange",()=>M.resync());const P=document.createElement("div");P.className="seg",P.innerHTML="<button data-car>Find car</button>";const U=(z,ne,pe="")=>{const se=document.createElement("label");return pe&&(se.title=pe),se.innerHTML=`<input type="checkbox" checked> ${z}`,{label:se,box:se.querySelector("input")}},I=U("Follow car",!0,"Move the camera with the car, keeping your angle and distance"),N=U("Drive track"),O=U("GR86 view",!0,"The car in the studio: wheels, steering and lamps from the recording");I.box.checked=o.follow,N.box.addEventListener("change",()=>{m.group.visible=N.box.checked}),O.box.addEventListener("change",()=>{E.hidden=!O.box.checked});let B=f(C.state.timeUs),K=C.state.timeUs;const X=new L,Z=new L,ee=()=>y.set(Z.set(B.position.east,B.position.up,-B.position.north),B.headingDegTrue);ee(),X.copy(Z);const ae=()=>{n.setView(Bw(Z),!1),X.copy(Z)};P.querySelector("[data-car]").addEventListener("click",()=>{ae(),I.box.checked=!0});const de={position:Z,get headingDegTrue(){return B.headingDegTrue}};e.onFrame(()=>{M.tick(),b==null||b.update();const z=C.state.timeUs;if(z!==K&&(B=f(z),K=z,ee()),m.driven(z),I.box.checked&&!n.transitioning){const ne=Z.clone().sub(X);n.controls.target.add(ne),e.camera.position.add(ne)}X.copy(Z),y.update(performance.now())}),ae();const Pe=()=>{m.refresh(),m.driven(C.state.timeUs),K=Number.NaN};return{player:S,replay:A,path:g,sessionId:d.session.sessionId,interval:d.interval,stem:l,vehicle:h,insetCamera:v,insetScene:R,dot:y,car:de,refreshSurfaces:Pe}}function B0(s,e,t,n){const i=new vl,r=_0(s.renderer,i);i.add(r.group,e.object3d);const a=new ln(32,1,.1,200);let o=new v1(a,t);return n||(o.dispose(),o=null),s.addInset({scene:i,camera:a,element:t}),{scene:i,camera:a,orbit:o}}const Ow={apply(){},update(){},dispose(){}};function Bw(s){return{position:{x:s.x-260,y:s.y+480,z:s.z+440},target:{x:s.x,y:s.y,z:s.z}}}function fh(s){let e=null,t=null;const n=[4,8].flatMap(i=>Array.from({length:8},(r,a)=>[i*Math.cos(a*Math.PI/4),i*Math.sin(a*Math.PI/4)]));return(i,r)=>{const a=r.east,o=-r.north,c=e!==null&&Math.abs(i-e)<=15e5?t:r.upHint??null;let h=s.roadSurfacesAt(a,o).map(p=>p.up);if(c!==null&&!h.some(p=>Math.abs(p-c)<2.5))for(const[p,g]of n)for(const _ of s.roadSurfacesAt(a+p,o+g))h=[...h,_.up];const u=s.groundHeightAt(a,o),d=Rw(h,u,c)??0;return e=i,t=d,d}}function kw(s,e,t){const i=[];for(let d=s.startUs;d<s.endUs;d+=25e4)i.push(d);i.push(s.endUs);const r=()=>{const d=e(),p=[];for(const g of i){const _=s.at(g);p.push(_.east,d(g,_)+.8,-_.north)}return p},a=(d,p,g,_)=>{const f=p.map((m,y)=>y%3===1?m+g:m);d.setPositions(_?Array.from({length:f.length},(m,y)=>f[f.length-3*(Math.floor(y/3)+1)+y%3]):f)},o=(d,p,g,_,f,m=!1)=>{const y=new Nf;a(y,d,f,m);const b=new Wh({color:p,linewidth:g,transparent:_<1,opacity:_,worldUnits:!1}),v=new I0(y,b);return v.renderOrder=2,v},l=r(),c=o(l,t.ahead,t.aheadWidth,t.aheadOpacity,0,!0),h=o(l,t.driven,t.drivenWidth,1,.3),u=new Jt;return u.name="DriveTrack",u.add(c,h),{group:u,refresh(){const d=r();a(c.geometry,d,0,!0),a(h.geometry,d,.3,!1)},driven(d){const p=Math.max(0,Math.min(i.length-1,Math.floor((d-s.startUs)/25e4)));h.geometry.instanceCount=p,c.geometry.instanceCount=i.length-1-p}}}const Jm="LIVE",zw=4096;class Hw{constructor(e=zw){ie(this,"decoder",new O1);ie(this,"signals",new Map);ie(this,"fixEvent");ie(this,"fixCount",0);ie(this,"epoch");ie(this,"cap");ie(this,"t");ie(this,"id");ie(this,"dlc");ie(this,"data");ie(this,"written",0);ie(this,"indexCache",null);ie(this,"canFrames",0);ie(this,"badChecksums",0);ie(this,"lastCanUs");ie(this,"lastNmeaUs");ie(this,"startUs");ie(this,"replay",{sessionId:Jm,durationUs:Number.MAX_SAFE_INTEGER,bounds:{startUs:0,endUs:Number.MAX_SAFE_INTEGER},get availableSignals(){return[]},get hasGnss(){return!0},stateAt:e=>this.stateAt(e),sampleAt:e=>{const t=this.stateAt(e),n=t.gnss&&t.gnss.ageUs<=3e6?t.gnss:void 0;return{timeUs:e,signals:t.signals,...n&&{position:n.fix.position,positionAgeUs:n.ageUs},...(n==null?void 0:n.fix.speedMps)!==void 0&&{speedMps:n.fix.speedMps}}}});this.cap=e,this.t=new Float64Array(e),this.id=new Uint16Array(e),this.dlc=new Uint8Array(e),this.data=new Uint8Array(e*8)}addCan(e,t,n){if(this.startUs??(this.startUs=e),this.lastCanUs=e,y0.has(t))return;this.canFrames++;const i=this.written%this.cap;if(this.t[i]=e,this.id[i]=t,this.dlc[i]=Math.min(8,n.length),this.data.fill(0,i*8,i*8+8),this.data.set(n.subarray(0,8),i*8),this.written++,!this.decoder.identifiers.has(t))return;if(!this.decoder.isEnvelopeValid(t,n)){this.badChecksums++;return}const r=this.decoder.decode(t,n);for(const a in r){const o=r[a];this.signals.set(a,{...o,updatedAtUs:e})}}addNmea(e,t){var r,a;this.startUs??(this.startUs=e),this.lastNmeaUs=e;const n=t.trim();if(!P1(n))return;const i=L1(n);i&&((!this.epoch||this.epoch.time!==i.timeOfDay)&&(this.epoch&&!this.epoch.emitted&&this.emitEpoch(),this.epoch={time:i.timeOfDay,t:e,emitted:!1}),i.type==="RMC"?(r=this.epoch).rmc??(r.rmc=i):(a=this.epoch).gga??(a.gga=i),!this.epoch.emitted&&this.epoch.rmc&&this.epoch.gga&&this.emitEpoch())}emitEpoch(){const e=this.epoch;e.emitted=!0;const{rmc:t,gga:n}=e,i=(t==null?void 0:t.valid)===!0&&t.latitudeDeg!==void 0&&t.longitudeDeg!==void 0,r=((n==null?void 0:n.fixQuality)??0)>0&&(n==null?void 0:n.latitudeDeg)!==void 0&&n.longitudeDeg!==void 0;if(!i&&!r)return;const a=i?t:n,o=r?n:void 0,l=i?t:void 0;this.fixEvent={kind:"gnss-fix",timeUs:e.t,sourceRecordIndex:this.fixCount++,position:{latitudeDeg:a.latitudeDeg,longitudeDeg:a.longitudeDeg,...(o==null?void 0:o.altitudeMslM)!==void 0&&{altitudeMeters:o.altitudeMslM,altitudeReference:"mean-sea-level"}},...(l==null?void 0:l.speedMps)!==void 0&&{speedMps:l.speedMps},...(l==null?void 0:l.courseDegTrue)!==void 0&&{courseDegTrue:l.courseDegTrue},...(o==null?void 0:o.fixQuality)!==void 0&&{fixQuality:o.fixQuality},...(o==null?void 0:o.satellites)!==void 0&&{satellites:o.satellites},...(o==null?void 0:o.hdop)!==void 0&&{hdop:o.hdop},...(l==null?void 0:l.receiverUtcUs)!==void 0&&{receiverUtcUs:l.receiverUtcUs}}}get fix(){return this.fixEvent}signal(e){return this.signals.get(e)}stateAt(e){const t={};for(const i of[...this.signals.keys()].sort())t[i]=this.signals.get(i);const n=this.fixEvent;return{timeUs:e,withinBounds:!0,signals:t,...n&&{gnss:{fix:n,ageUs:Math.max(0,e-n.timeUs)}}}}canSince(e,t){for(let n=Math.max(e,this.written-this.cap);n<this.written;n++){const i=n%this.cap;t(this.t[i],this.id[i],this.data.subarray(i*8,i*8+this.dlc[i]))}return this.written}canIndex(){var h;if(this.written===0)return null;if(((h=this.indexCache)==null?void 0:h.written)===this.written)return this.indexCache.index;const e=Math.min(this.written,this.cap),t=this.written-e,n=this.t[t%this.cap],i=new Uint32Array(e),r=new Uint16Array(e),a=new Uint8Array(e),o=new Uint8Array(e*8);for(let u=0;u<e;u++){const d=(t+u)%this.cap;i[u]=Math.max(0,Math.round(this.t[d]-n)),r[u]=this.id[d],a[u]=this.dlc[d],o.set(this.data.subarray(d*8,d*8+8),u*8)}const l={header:{format:b0,formatVersion:$d,sessionId:Jm,originHostUnixTimeUs:0,interval:{startUs:n,endUs:this.t[(this.written-1)%this.cap]+1},frames:e,loggerErrorFrames:0,malformedLines:0,identifiers:[]},count:e,offsetUs:i,identifier:r,dlc:a,data:o},c=new E0(l);return this.indexCache={written:this.written,index:c},c}}function Gw(s="/live",e){const t=new Hw;let n,i=-1/0,r="CONNECTING";const a=()=>performance.now()*1e3,o=new EventSource(s);return o.onopen=()=>{r=""},o.onerror=()=>{r="86DASH SERVER UNREACHABLE"},o.onmessage=l=>{i=performance.now(),r="";let c;try{c=JSON.parse(l.data)}catch{return}const h=a();let u=c.t??-1/0;for(const[d,p,g]of c.c??[]){const _=Vw(g);t.addCan(d,p,_),d>u&&(u=d)}for(const[d,p]of c.g??[])t.addNmea(d,p),d>u&&(u=d);Number.isFinite(u)&&(n=Math.max(n??-1/0,u-h))},{state:t,nowUs:()=>a()+(n??0),get connected(){return performance.now()-i<2500},get error(){return r}}}function Vw(s){const e=s.length>>1,t=new Uint8Array(e);for(let n=0;n<e;n++)t[n]=parseInt(s.slice(2*n,2*n+2),16);return t}const Ww=.5,Xw=100,$w=2,jw=s=>(s%360+540)%360-180,zu=s=>(s%360+360)%360;class Yw{constructor(){ie(this,"east",0);ie(this,"north",0);ie(this,"heading",0);ie(this,"known",!1);ie(this,"lastT");ie(this,"lastFixT");ie(this,"corrE",0);ie(this,"corrN",0);ie(this,"corrH",0);ie(this,"speed",0)}step(e,t,n,i){const r=this.lastT===void 0?0:Math.min(.25,Math.max(0,(e-this.lastT)/1e6));this.lastT=e;const a=t??(i==null?void 0:i.speedMps)??0;if(this.speed=a,i&&i.timeUs!==this.lastFixT){this.lastFixT=i.timeUs;const o=Math.min(2,Math.max(0,(e-i.timeUs)/1e6)),l=i.courseDegTrue!==void 0&&(i.speedMps??Math.abs(a))>=$w,c=l?zu(i.courseDegTrue-(n??0)*o):this.heading,h=c*Math.PI/180,u=i.east+Math.sin(h)*a*o,d=i.north+Math.cos(h)*a*o;!this.known||Math.hypot(u-this.east,d-this.north)>Xw?(this.east=u,this.north=d,this.heading=c,this.corrE=this.corrN=this.corrH=0,this.known=!0):(this.corrE=u-this.east,this.corrN=d-this.north,this.corrH=l?jw(c-this.heading):0)}if(this.known&&r>0){n!==void 0&&Math.abs(a)>.5&&(this.heading=zu(this.heading-n*r));const o=this.heading*Math.PI/180;this.east+=Math.sin(o)*a*r,this.north+=Math.cos(o)*a*r;const l=1-Math.exp(-r/Ww);this.east+=this.corrE*l,this.corrE-=this.corrE*l,this.north+=this.corrN*l,this.corrN-=this.corrN*l,this.heading=zu(this.heading+this.corrH*l),this.corrH-=this.corrH*l}return this.state}get state(){return{known:this.known,east:this.east,north:this.north,headingDegTrue:this.heading,speedMps:this.speed}}}const qw=1e6,Kw=3600;async function Zw(s,e,t,n){const i=Gw(),r=await Ml.load(Bf).catch(y=>(console.error("GR86 model:",y),null)),a=r?B0(s,r,n.insetElement,!1):null,o=n.marker();s.add(o.object3d),o.object3d.visible=!1;const l=Jw(n.trail);s.add(l.line);const c=new Yw;let h=fh(e);const u=new L;let d=0,p=!1,g=0,_=i.nowUs(),f=_;const m=y=>{const b=i.state.signal(y);return b&&_-b.updatedAtUs<=qw?b.value:void 0};return s.onFrame(()=>{_=i.nowUs();const y=Math.max(0,_-f);f=_;const b=m("vehicleSpeedKph"),v=b===void 0?void 0:b/3.6*(m("reverse")===1?-1:1),R=i.state.fix;let E;if(R){const C=t.projection.toLocal({latitudeDeg:R.position.latitudeDeg,longitudeDeg:R.position.longitudeDeg,altitudeMeters:0,altitudeReference:"mean-sea-level"});E={timeUs:R.timeUs,east:C.east,north:C.north,...R.speedMps!==void 0&&{speedMps:R.speedMps},...R.courseDegTrue!==void 0&&{courseDegTrue:R.courseDegTrue}}}const A=c.step(_,v,m("yawRateDegPerS"),E);if(g+=Math.abs(A.speedMps)*Math.min(.25,y/1e6),A.known){const C=R==null?void 0:R.position.altitudeMeters,S=h(_,{east:A.east,north:A.north,headingDegTrue:A.headingDegTrue,speedMps:A.speedMps,...C!==void 0&&{upHint:C-t.anchorHeightNavd88Meters}});u.set(A.east,S,-A.north),d=A.headingDegTrue,o.set(u,d),o.object3d.visible=!0,p=!0,l.add(u,_)}o.update(performance.now()),r&&(r.apply(ef(i.state.replay,_).render),r.update(Math.min(25e4,y)))}),{feed:i,replay:i.state.replay,get timeUs(){return _},vehicle:r,insetCamera:(a==null?void 0:a.camera)??null,insetScene:(a==null?void 0:a.scene)??null,car:{position:u,get headingDegTrue(){return d}},get placed(){return p},get tripM(){return g},refreshSurfaces(){h=fh(e)}}}function Jw(s){const e=[],t=new Nf,n=new I0(t,new Wh({color:s.color,linewidth:s.width,worldUnits:!1}));n.renderOrder=2,n.visible=!1;let i=-1/0;return{line:n,add(r,a){if(a-i<1e6)return;const o=e.length;o>=3&&Math.hypot(r.x-e[o-3],r.z-e[o-1])<2||(i=a,e.push(r.x,r.y+.8,r.z),e.length>3*Kw&&e.splice(0,3),e.length>=6&&(t.setPositions(e),n.computeLineDistances(),n.visible=!0))}}}const qi=["live","discover"];function Qw(s){return qi.includes(s??"")?s:"live"}const tf={targetY:.6,fovDeg:27},cl={spacingM:3,halfExtentM:36,color:"#D4D8DE",opacity:.75};function k0(s,e,t,n=cl.spacingM){const i=r=>(r%n+n)%n;return{rotationY:t*Math.PI/180,offsetX:-i(s),offsetZ:-i(e)}}function eT(s){return qi[(qi.indexOf(s)+1)%qi.length]}const jn={maxRpm:8e3,segmentRpm:200,cautionRpm:5e3,redlineRpm:7500,shiftRpm:7e3},th=jn.maxRpm/jn.segmentRpm;function tT(s){const e=s*jn.segmentRpm;return e>=jn.redlineRpm?"red":e>=jn.cautionRpm?"caution":"normal"}function z0(s){return s===void 0||!(s>0)?0:Math.max(0,Math.min(th,Math.round(s/jn.segmentRpm)))}const nT=15e5,iT=3e6;function sT(s){const e=s.gnss;if(!e)return{state:"none"};const t=e.fix;return{state:!(t.fixQuality===void 0||t.fixQuality>0)||e.ageUs>iT?"none":e.ageUs>nT?"estimated":"fix",ageS:e.ageUs/1e6,...t.satellites!==void 0&&{satellites:t.satellites},...t.hdop!==void 0&&{hdop:t.hdop},...t.fixQuality!==void 0&&{fixQuality:t.fixQuality},latitudeDeg:t.position.latitudeDeg,longitudeDeg:t.position.longitudeDeg,...t.position.altitudeMeters!==void 0&&{altitudeMslM:t.position.altitudeMeters},...t.speedMps!==void 0&&{speedMph:t.speedMps*3.6/Xh},...t.courseDegTrue!==void 0&&{courseDeg:t.courseDegTrue}}}function rT(s){return qi[(qi.indexOf(s)+qi.length-1)%qi.length]}const aT=1e6,oT=6e5,lT=1e6,cT=5,hT=2e6;function uT(){let s=null,e=null,t={},n=[],i=null,r=null;const a=o=>(i=n[0],n=[],r=null,o);return{get lastBurstStartUs(){return i},update(o,l){s!==null&&(o<s||o-s>lT)&&(t={},n=[],e=null,r=null),s=o,l.engaged===!0&&(e=o,n=[]);const c=g=>{const _=t[g],f=l[g];return f!==void 0&&(t[g]=f),_===!1&&f===!0},h=c("set"),u=c("resume"),d=c("cancel");if(d)r=o;else if(l.cancel!==!0)r=null;else if(r!==null&&o-r>=hT)return r=null,n=[],"simple";let p=null;if(n.length&&o-n[n.length-1]>oT&&(n.length>=3?p=a("triple"):n=[]),d){if(!(l.engaged===!1&&(e===null||o-e>=aT)))n=[];else if(n.push(o)===cT)return a("displayReset")}return p||(l.mainOn===!1&&u?"next":l.mainOn===!1&&h?"previous":null)}}}const ph=9.80665,dT={brake:"brakeLamp",clutch:"clutchPressed",abs:"absActive",tc:"tractionControlActive",vsc:"stabilityControlActive",track:"trackMode",turnLeft:"turnSignalLeft",turnRight:"turnSignalRight",drl:"daytimeRunningLights",reverse:"reverse",cruise:"cruiseMainOn",cruiseEngaged:"cruiseEngaged",cruiseCancel:"cruiseCancelButton",cruiseSet:"cruiseSetButton",cruiseResume:"cruiseResumeButton"};function fT(s){const e=h=>{var u;return(u=s.signals[h])==null?void 0:u.value},t=(h,u)=>u===void 0||!Number.isFinite(u)?{}:{[h]:u},n=e("vehicleSpeedKph"),i=e("gear"),a=e("reverse")===1?"R":i===void 0?void 0:i===0?"N":String(i),o=e("lateralAccelMps2"),l=e("longitudinalAccelMps2"),c={};for(const[h,u]of Object.entries(dT)){const d=e(u);d!==void 0&&(c[h]=d===1)}return{timeUs:s.timeUs,...t("speedMph",n===void 0?void 0:n/Xh),...t("rpm",e("engineSpeedRpm")),...a!==void 0&&{gear:a},...t("pedalPct",e("acceleratorPedalPct")),...t("throttlePct",e("throttlePositionPct")),...t("torqueNm",e("engineTorqueNm")),...t("oilC",e("oilTempC")),...t("coolantC",e("coolantTempC")),...t("intakeC",e("intakeAirTempC")),...t("manifoldKpa",e("manifoldPressureKpa")),...t("fuelPct",e("fuelLevelPct")),...t("odometerMi",e("odometerMi")),...t("steeringDeg",e("steeringWheelAngleDeg")),...t("yawDps",e("yawRateDegPerS")),...t("latG",o===void 0?void 0:o/ph),...t("lonG",l===void 0?void 0:l/ph),...t("brakePressureRaw",e("brakePressureRaw")),flags:c,gnss:sT(s)}}const En="--",Qm=s=>s*9/5+32;function Ki(s,e=0){return s===void 0||!Number.isFinite(s)?En:s.toFixed(e)}function pT(s){return["N","NE","E","SE","S","SW","W","NW"][Math.round((s%360+360)%360/45)%8]}function Hu(s){const e=Math.max(0,Math.floor(s/1e6));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}const H0=Array.from({length:256},(s,e)=>e.toString(16).toUpperCase().padStart(2,"0")),Dr=s=>s.toString(16).toUpperCase().padStart(3,"0");function G0(s,e){const t=s.previousSameId[e],n=s.dlc[e];if(t<0)return(1<<n)-1;let i=0;for(let r=0;r<n;r++)s.data[e*8+r]!==s.data[t*8+r]&&(i|=1<<r);return i}function mT(s,e,t=1e6){if(e-t<s.startUs){const n=e-s.startUs;return n>0?(s.atOrBefore(e)+1)*1e6/n:0}return(s.atOrBefore(e)-s.atOrBefore(e-t))*1e6/t}function gT(s,e,t=1e6){const n=new Map,i=s.atOrBefore(e),r=s.atOrBefore(e-t),a=Math.min(t,Math.max(1,e-s.startUs));for(let o=i;o>r;o--){const l=s.identifier[o],c=n.get(l);c?c.hz+=1e6/a:n.set(l,{hz:1e6/a,last:o})}return n}function _T(s){const e=new Map;for(const t of s){let n=e.get(t.id)??0;for(let i=Math.floor(t.start/8);i<=Math.floor((t.start+t.length-1)/8);i++)n|=1<<i;e.set(t.id,n)}return e}function eg(s,e){var n;if(!e||!Number.isFinite(e.lat)||!Number.isFinite(e.lon))return;const t=i=>(i.maxLatitudeDeg-i.minLatitudeDeg)*(i.maxLongitudeDeg-i.minLongitudeDeg);return(n=s.filter(i=>e.lat>=i.bounds.minLatitudeDeg&&e.lat<=i.bounds.maxLatitudeDeg&&e.lon>=i.bounds.minLongitudeDeg&&e.lon<=i.bounds.maxLongitudeDeg).sort((i,r)=>t(i.bounds)-t(r.bounds))[0])==null?void 0:n.id}const ft={background:"#08090B",text:"#F2F2F2",textDim:"#92969C",textFaint:"#5E6268",divider:"#34363B",red:"#D71920",redText:"#EE3A40",amber:"#E5A63C"},vT={id:"oem",background:ft.background,terrainFill:"#0A0B0D",buildingEdge:"#8C9097",buildingEdgeOpacity:.5,tree:"#5E6A62",treeOpacity:.45,grid:{saturation:.1,gain:.3},roads:{saturation:0,gain:1.18},outlines:{saturation:.3,gain:.62}},Gu={ahead:ft.red,aheadWidth:3,aheadOpacity:.9,driven:"#5C6068",drivenWidth:2},Fc={live:{label:"LIVE",chase:{back:120,up:560,lead:0,fov:40},markerM:26},discover:{label:"DISCOVER",chase:{back:160,up:88,lead:90,fov:46},markerM:14}},mh=_T(Gl),xT=[...mh.keys()].sort((s,e)=>s-e);function MT(s){const e=document.createElement("section");e.className="oem-can",e.innerHTML=`
    <header class="oem-head"><span>CAN / DATA MONITOR</span><em data-src>CAN0</em></header>
    <div class="oem-can-stats"><span><i>FR/S</i><b data-k="rate">--</b></span><span><i>ID</i><b data-k="ids">--</b></span><span><i>CHK</i><b data-k="chk">--</b></span><span class="eng"><i>WIN</i><b data-k="win">--</b></span></div>
    <div class="oem-can-cols" data-cols></div>
    <div class="oem-can-body"><canvas></canvas><p class="oem-can-msg" data-msg>LOADING RAW CAN…</p></div>
    <div class="oem-can-ids eng"><header class="oem-sub"><span>DECODED IDS</span><em>1 s</em></header><canvas></canvas></div>`,s.appendChild(e);const[t,n]=[...e.querySelectorAll("canvas")],i=e.querySelector("[data-msg]"),r=e.querySelector("[data-cols]"),a=v=>e.querySelector(`[data-k="${v}"]`),o=a("rate"),l=a("ids"),c=a("chk"),h=a("win");let u=null,d="live",p=Number.NaN,g=0,_=0,f=!0;const m=()=>d==="live"?20:15,y=new ResizeObserver(()=>{f=!0});y.observe(t),y.observe(n);const b=()=>{r.textContent=`${d==="live"?"   TIME s ":""}ID  D  0  1  2  3  4  5  6  7`};return b(),{element:e,setIndex(v){u=v,i.hidden=!0,h.textContent=`${(v.count/1e3).toFixed(0)}k`,f=!0},setUnavailable(v){u=null,i.hidden=!1,i.innerHTML=`<b>RAW CAN UNAVAILABLE</b>${v}`;for(const R of[o,l,c,h])R.textContent="--";ng(t),ng(n)},setMode(v){d=v,b(),f=!0},update(v,R){if(u&&!(!f&&(v===p||R<g))&&(g=R+1e3/m(),p=v,f=!1,ET(t,u,v,d),R>=_)){_=R+250;const E=gT(u,v);o.textContent=Ki(mT(u,v)),l.textContent=String(E.size);let A=0;for(let C=u.atOrBefore(v);C>u.atOrBefore(v-1e6);C--)W0(u,C)||A++;c.textContent=A===0?"OK":String(A),c.classList.toggle("warn",A>0),d==="live"&&wT(n,u,E)}}}}function V0(s){return xl.has(s)?3:0}function W0(s,e){const t=s.identifier[e];return!xl.has(t)||S0(t,s.data.subarray(e*8,e*8+s.dlc[e]))}const yT=10,tg=11,ST=`${yT}px "SF Mono", "SFMono-Regular", Menlo, "DejaVu Sans Mono", "Liberation Mono", monospace`;function kf(s){const e=s.clientWidth,t=s.clientHeight;if(e<2||t<2)return null;const n=Math.min(window.devicePixelRatio||1,2);(s.width!==Math.round(e*n)||s.height!==Math.round(t*n))&&(s.width=Math.round(e*n),s.height=Math.round(t*n));const i=s.getContext("2d");return i.setTransform(n,0,0,n,0,0),i.clearRect(0,0,e,t),i.font=ST,i.textBaseline="alphabetic",{g:i,w:e,h:t,cw:i.measureText("0").width}}function ng(s){kf(s)}const sl={id:ft.text,idDim:ft.textDim,warn:ft.amber,dim:ft.textFaint,byte:"#80848B",decoded:"#C9CCD1",changed:ft.redText};function bT(s,e,t,n,i,r,a){const o={};let l=0;const c=(f,m)=>{const y=o[f]??(o[f]=[]);y.push(" ".repeat(Math.max(0,l-y.join("").length))+m),l+=m.length},h=f=>{l+=f},u=e.identifier[t],d=e.dlc[t];a==="live"&&(c("dim",(e.timeUs[t]/1e6).toFixed(3).padStart(9)),h(1)),c(W0(e,t)?mh.has(u)?"id":"idDim":"warn",Dr(u)),h(1),c("dim",String(d)),h(2);const p=V0(u),g=G0(e,t)&~p,_=a==="live"?mh.get(u)??0:0;for(let f=0;f<d;f++){const m=1<<f;c(p&m?"dim":g&m?"changed":_&m?"decoded":"byte",H0[e.data[t*8+f]]),h(1)}for(const[f,m]of Object.entries(o))s.fillStyle=sl[f],s.fillText(m.join(""),n,i)}function ET(s,e,t,n){const i=kf(s);if(!i)return;const{g:r,h:a,cw:o}=i,l=Math.floor(a/tg),c=e.atOrBefore(t);for(let h=0;h<l;h++){const u=c-h;if(u<0)break;bT(r,e,u,0,a-3-h*tg,o,n)}}function wT(s,e,t){const n=kf(s);if(!n)return;const{g:i}=n;xT.forEach((r,a)=>{const o=9+a*10,l=t.get(r);if(i.fillStyle=l?ft.text:ft.textFaint,i.fillText(Dr(r),0,o),i.fillStyle=ft.textDim,i.fillText(l?l.hz.toFixed(0).padStart(3):" --",4*n.cw,o),!l)return;const c=l.last,h=e.dlc[c],u=V0(r),d=G0(e,c)&~u,p=mh.get(r)??0;for(let g=0;g<h;g++){const _=1<<g;i.fillStyle=u&_?sl.dim:d&_?sl.changed:p&_?sl.decoded:sl.byte,i.fillText(H0[e.data[c*8+g]],(8+3*g)*n.cw,o)}})}async function TT(s,e){try{const t=await fetch(s);if(t.status===404)return{error:`No raw CAN window for ${e}. Extract one with npm run session:can-window.`};if(!t.ok)return{error:`HTTP ${t.status} for ${e}.can.bin.gz.`};let n=new Uint8Array(await t.arrayBuffer());if(n[0]===31&&n[1]===139){const i=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"));n=new Uint8Array(await new Response(i).arrayBuffer())}return{window:k1(n)}}catch(t){return console.error(t),{error:t instanceof nr?t.message:`Could not read ${e}.can.bin.gz: ${String(t)}`}}}const ig={oil:{min:40,max:150,caution:130,red:140,coldF:180},coolant:{min:40,max:130,caution:105,red:112,coldF:180}},sg=[{flag:"turnLeft",label:"◀",on:"white"},{flag:"track",label:"TRACK",on:"white"},{flag:"tc",label:"TRC",on:"amber"},{flag:"vsc",label:"VSC",on:"amber"},{flag:"abs",label:"ABS",on:"amber"},{flag:"brake",label:"BRAKE",on:"red"},{flag:"clutch",label:"CLUTCH",on:"white"},{flag:"cruise",label:"CRUISE",on:"white"},{flag:"turnRight",label:"▶",on:"white"}],rg=[["engineSpeedRpm","ENG SPD",0],["acceleratorPedalPct","ACCEL",1],["throttlePositionPct","THROTTLE",1],["engineTorqueNm","TORQUE",1],["gear","GEAR",0],["clutchPressed","CLUTCH",0],["reverse","REVERSE",0],["cruiseMainOn","CRS MAIN",0],["cruiseEngaged","CRS ENGAGED",0],["cruiseThrottleControl","CRS THR CTL",0],["cruiseOnOffButton","BTN ON/OFF",0],["cruiseSetButton","BTN SET−",0],["cruiseResumeButton","BTN RES+",0],["cruiseCancelButton","BTN CANCEL",0],["vehicleSpeedKph","VEH SPD",1],["wheelSpeedFlKph","WHL FL",1],["wheelSpeedFrKph","WHL FR",1],["wheelSpeedRlKph","WHL RL",1],["wheelSpeedRrKph","WHL RR",1],["steeringWheelAngleDeg","STEER",1],["yawRateDegPerS","YAW",2],["lateralAccelMps2","ACC LAT",1],["longitudinalAccelMps2","ACC LON",1],["brakeLamp","BRK LAMP",0],["brakePressureRaw","BRK PRS",0],["absActive","ABS",0],["tractionControlActive","TRC",0],["stabilityControlActive","VSC",0],["trackMode","TRACK",0],["turnSignalLeft","TURN L",0],["turnSignalRight","TURN R",0],["daytimeRunningLights","DRL",0],["oilTempC","OIL T",0],["coolantTempC","CLNT T",0],["intakeAirTempC","IAT",1],["manifoldPressureKpa","MAP",0],["fuelLevelPct","FUEL",1],["odometerMi","ODO",1]],AT={rpm:"rpm",percent:"%",Nm:"Nm","km/h":"km/h",deg:"°","deg/s":"°/s","m/s^2":"m/s²",degC:"°C",kPa:"kPa",mi:"mi",flag:"",enum:"",raw:"raw"},RT=new Map(Gl.map(s=>[s.name,s.id]));function CT(s){const e=document.createElement("section");e.className="oem-tach",e.innerHTML="<canvas></canvas>";const t=document.createElement("section");t.className="oem-inst",t.innerHTML=`
    <div class="oem-primary">
      <div class="oem-speed"><b data-v="speed">${En}</b><span>MPH</span></div>
      <div class="oem-gear"><i>GEAR</i><b data-v="gear">${En}</b><em data-v="shift">SHIFT</em></div>
    </div>
    <div class="oem-rpm"><b data-v="rpm">${En}</b><span>r/min</span><b class="eng" data-v="tq">${En}</b><span class="eng">Nm</span></div>
    <div class="oem-rows">
      ${ag("pedal","ACCEL","%")}
      ${ag("thr","THROTTLE","%")}
      <div class="oem-temps">
        ${lg("oil","OIL")}
        ${lg("coolant","COOLANT")}
      </div>
      <div class="oem-signals eng" data-signals></div>
    </div>
    <div class="oem-lamps">${sg.map(f=>`<span data-lamp="${f.flag}" data-on="${f.on}">${f.label}</span>`).join("")}</div>`,s.append(e,t);const n=t.querySelector("[data-signals]");n.innerHTML=rg.map(([f,m])=>`<div data-sig="${f}" title="${f} · 0x${Dr(RT.get(f)??0)}"><i>${m}</i><b>${En}</b><small></small></div>`).join("");const i=new Map;t.querySelectorAll("[data-v]").forEach(f=>i.set(f.dataset.v,f));const r=(f,m)=>{const y=i.get(f);y.textContent!==m&&(y.textContent=m)},a=f=>t.querySelector(`[data-bar="${f}"] span`),o={pedal:a("pedal"),thr:a("thr")},l=(f,m)=>{const y=m===void 0?"0":String(Math.max(0,Math.min(1,m)));o[f].style.getPropertyValue("--f")!==y&&o[f].style.setProperty("--f",y),o[f].parentElement.parentElement.classList.toggle("na",m===void 0)},c=new Map;t.querySelectorAll("[data-lamp]").forEach(f=>c.set(f.dataset.lamp,f));const h=new Map;n.querySelectorAll("[data-sig]").forEach(f=>h.set(f.dataset.sig,{row:f,v:f.querySelector("b"),u:f.querySelector("small")}));const u=e.querySelector("canvas");let d="live",p="",g=0;return new ResizeObserver(()=>{p=""}).observe(u),{tach:e,column:t,setMode(f){d=f,p=""},update(f,m){r("speed",Ki(f.speedMph)),r("gear",f.gear??En),r("rpm",f.rpm===void 0?En:Math.round(f.rpm).toLocaleString("en-US")),r("tq",Ki(f.torqueNm,0)),i.get("shift").classList.toggle("on",f.rpm!==void 0&&f.rpm>=jn.shiftRpm),i.get("gear").parentElement.classList.toggle("na",f.gear===void 0),i.get("speed").parentElement.classList.toggle("na",f.speedMph===void 0),l("pedal",f.pedalPct===void 0?void 0:f.pedalPct/100),l("thr",f.throttlePct===void 0?void 0:f.throttlePct/100),og(t,"pedal",Ki(f.pedalPct)),og(t,"thr",Ki(f.throttlePct)),cg(t,"oil",f.oilC,ig.oil),cg(t,"coolant",f.coolantC,ig.coolant);for(const b of sg){const v=c.get(b.flag),R=f.flags[b.flag];v.classList.toggle("on",R===!0),v.classList.toggle("na",R===void 0)}c.get("cruise").classList.toggle("engaged",f.flags.cruiseEngaged===!0);const y=`${z0(f.rpm)}|${f.rpm===void 0}`;if(y!==p&&(p=y,LT(u,f.rpm)),d==="live"&&performance.now()>=g){g=performance.now()+100;for(const[b,,v]of rg){const R=m.signals[b],E=h.get(b),A=R===void 0?En:R.value.toFixed(v);E.v.textContent!==A&&(E.v.textContent=A);const C=R?AT[R.unit]??R.unit:"";E.u.textContent!==C&&(E.u.textContent=C),E.row.dataset.conf=(R==null?void 0:R.confidence)??"na"}}}}}function ag(s,e,t){return`<div class="oem-bar" data-bar="${s}"><i>${e}</i><div><span></span></div><b data-bv="${s}">${En}</b><small>${t}</small></div>`}function og(s,e,t){const n=s.querySelector(`[data-bv="${e}"]`);n.textContent!==t&&(n.textContent=t)}function lg(s,e){return`<div class="oem-temp" data-temp="${s}"><i>${e}</i><b>${En}</b><small>°F</small><div class="oem-scale"><span></span></div></div>`}function cg(s,e,t,n){const i=s.querySelector(`[data-temp="${e}"]`),r=i.querySelector("b"),a=i.querySelector(".oem-scale span"),o=t===void 0?En:Ki(Qm(t));r.textContent!==o&&(r.textContent=o);const l=t===void 0?0:Math.max(0,Math.min(1,(t-n.min)/(n.max-n.min)));a.style.setProperty("--f",l.toFixed(3)),i.dataset.zone=t===void 0?"na":t>=n.red?"red":t>=n.caution?"caution":Qm(t)<n.coldF?"cold":"normal"}function PT(s){const e=s.clientWidth,t=s.clientHeight;if(e<2||t<2)return null;const n=Math.min(window.devicePixelRatio||1,2);(s.width!==Math.round(e*n)||s.height!==Math.round(t*n))&&(s.width=Math.round(e*n),s.height=Math.round(t*n));const i=s.getContext("2d");return i.setTransform(n,0,0,n,0,0),i.clearRect(0,0,e,t),{g:i,w:e,h:t}}const DT='"DIN Alternate", "DIN Condensed", Bahnschrift, "D-DIN", "Roboto Condensed", "Arial Narrow", "Liberation Sans Narrow", "DejaVu Sans Condensed", "Helvetica Neue", sans-serif';function LT(s,e){const t=PT(s);if(!t)return;const{g:n,w:i,h:r}=t,a=10,o=2,c=Math.max(8,r-12-10),h=5,u=(i-2*a-o*(th-1))/th,d=z0(e);for(let g=0;g<th;g++){const _=tT(g),f=a+g*(u+o),m=c,y=g<d;n.fillStyle=y?_==="red"?ft.red:_==="caution"?ft.amber:ft.text:_==="red"?"#3A1215":"#1C1E22",n.fillRect(f,h+c-m,u,m)}const p=a+jn.redlineRpm/jn.segmentRpm*(u+o);n.fillStyle=ft.red,n.fillRect(p,h+c+2,i-a-p,2),n.fillStyle=ft.divider,n.fillRect(a,h+c+2,p-a-2,1),n.font=`10px ${DT}`,n.textBaseline="top",n.textAlign="center";for(let g=0;g<=jn.maxRpm/1e3;g++){const _=a+g*5*(u+o)-(g===0?0:o/2);n.fillStyle=g*1e3>=jn.redlineRpm?ft.redText:ft.textDim,n.fillText(String(g),Math.min(i-a,Math.max(a+3,_)),h+c+6)}}const IT={start:5.8,end:6},hg=.66,UT={from:3,to:5},NT={from:2.7,to:5.6},ug=.88,Oc=.15,dg=.4;function FT(s){const e=Math.min(1,Math.max(0,s)),t=(e<Oc?e*e/(2*Oc):e-Oc/2)/(1-Oc/2),n=Math.max(0,(e-ug)/(1-ug));return(t+dg*n*n*n)/(1+dg)}const OT=s=>Math.min(1,Math.max(0,s)),bn=(s,e,t)=>{const n=OT((s-e)/(t-e));return n*n*(3-2*n)},Bc=(s,e,t)=>s+(e-s)*t,BT=(s,e)=>s>=e&&(s-e)%hg<hg/2;function kT(s,e){const t=e>=IT[s];if(s==="start"){const{from:i,to:r}=UT,a=NT;return{cover:1-bn(e,r,r+.6),logo:bn(e,.4,1.2)*(1-bn(e,2.2,2.7)),rule:bn(e,.6,1.6),tracking:Bc(.7,.34,bn(e,.4,2.2)),car:bn(e,a.from,i)*(1-bn(e,r,r+.6)),shot:"headlamp",closeK:FT((e-a.from)/(a.to-a.from)),azimuthDeg:0,distanceM:0,heightM:0,headlamps:e>=a.from,hazards:BT(e,a.from),tailLamps:!1,done:t}}const n=bn(e,.6,4);return{cover:bn(e,0,.8),logo:bn(e,4.2,4.8)*(1-bn(e,5.4,6)),rule:bn(e,4.2,5),tracking:.34,car:bn(e,.6,1.4)*(1-bn(e,3.4,4)),shot:"wide",closeK:0,azimuthDeg:Bc(24,62,n),distanceM:Bc(5.4,8.4,n),heightM:Bc(1.05,1.25,n),headlamps:e<2.6,hazards:!1,tailLamps:!1,done:t}}function zT(s){return s.object3d.updateMatrixWorld(!0),["Lamp_Headlamp_L","Lamp_Headlamp_R"].map(t=>s.object3d.getObjectByName(t)).filter(t=>t!==void 0).map(t=>new pn().setFromObject(t)).filter(t=>!t.isEmpty()).map(t=>t.getCenter(new L)).sort((t,n)=>n.x-t.x)[0]??null}function HT(s){const e=document.createElement("section");e.className="oem-seq",e.innerHTML=`
    <div class="oem-seq-car"></div>
    <div class="oem-seq-logo"><b>GR</b><i></i><span>GAZOO RACING</span></div>
    <div class="oem-seq-hint">CANCEL ×3 · START</div>`,s.appendChild(e);const t=e.querySelector(".oem-seq-car"),n=e.querySelector(".oem-seq-logo");let i="on",r=0,a=null,o=null,l=null,c=new L(.62,.72,-1.95);const h=()=>{a??(a=Ml.load(Bf).catch(g=>(console.error("GR86 model for the start sequence:",g),null)))},u=g=>{if(o)return o;o=new f0(t),o.camera.fov=26,o.camera.near=.05,o.camera.updateProjectionMatrix();const _=_0(o.renderer,o.scene),f=_.group.getObjectByName("StudioFloor");return(f==null?void 0:f.material)instanceof si&&(f.material.roughness=.9,f.material.envMapIntensity=.12,f.material.color.set(328966)),o.scene.background=new we(0),o.scene.fog=new Ji(0,7,20),o.renderer.toneMappingExposure=.9,o.scene.add(_.group,g.object3d),l=g,c=zT(g)??c,o},d=(g,_)=>{const f=kT(g,_);if(r=f.cover,e.style.setProperty("--cover",f.cover.toFixed(3)),t.style.opacity=f.car.toFixed(3),n.style.opacity=f.logo.toFixed(3),n.style.setProperty("--rule",f.rule.toFixed(3)),n.style.setProperty("--tracking",`${f.tracking.toFixed(3)}em`),o&&l){if(f.shot==="headlamp"){const m=f.closeK,y=(64-46*m)*Math.PI/180,b=.9-.3*m;o.camera.position.set(c.x+Math.sin(y)*b,c.y+.32-.38*m,c.z-Math.cos(y)*b),o.camera.lookAt(c.x+.08-.18*m,c.y+.03-.04*m,c.z+.05-.07*m)}else{const m=f.azimuthDeg*Math.PI/180;o.camera.position.set(Math.sin(m)*f.distanceM,f.heightM,-Math.cos(m)*f.distanceM),o.camera.lookAt(0,.55,0)}l.apply({pose:Ff,daytimeRunningLightsOn:f.headlamps,brakeLampOn:f.tailLamps,turnSignalLeftOn:f.hazards,turnSignalRightOn:f.hazards})}return f},p=g=>{i=g,e.dataset.state=g};return{element:e,get state(){return i},get cover(){return r},preload:h,standby(){p("off"),r=1,e.style.setProperty("--cover","1"),t.style.opacity="0",n.style.opacity="0"},async play(g){if(i==="starting"||i==="ending"||g==="start"!=(i==="off"))return;p(g==="start"?"starting":"ending"),h();const _=await Promise.race([a,new Promise(y=>setTimeout(()=>y(null),4e3))]),f=_?u(_):null;f==null||f.start();const m=performance.now();await new Promise(y=>{const b=()=>{if(d(g,(performance.now()-m)/1e3).done){y();return}requestAnimationFrame(b)};b()}),f==null||f.stop(),g==="start"?(p("on"),r=0):this.standby()}}}const GT=.035,VT=`
#include <fog_pars_vertex>
uniform float uSpeed;   // car-frame forward speed (m/s, − reversing)
uniform float uYaw;     // yaw rate (rad/s, left +)
uniform float uShutter; // s
varying vec2 vLocal;    // grid coordinates (m)
varying vec2 vSmear;    // ground travel over the shutter, in grid coordinates (m)
varying vec3 vClip;
varying vec2 vCar;      // studio frame (m): the car at the origin facing −Z, +X right
void main() {
  vLocal = position.xz;
  vec4 world = modelMatrix * vec4(position, 1.0);
  // Studio frame: car at the origin facing −Z, +X right. Ground velocity relative to the car: −v − ω × r.
  vec2 r = world.xz;
  vCar = r;
  vec3 u = vec3(-uYaw * r.y, 0.0, uSpeed + uYaw * r.x) * uShutter;
  // Into grid axes (the model matrix is a rotation and a translation: its transpose undoes the rotation).
  vSmear = (transpose(mat3(modelMatrix)) * u).xz;
  vec4 mvPosition = viewMatrix * world;
  gl_Position = projectionMatrix * mvPosition;
  vClip = gl_Position.xyw;
  #include <fog_vertex>
}`,WT=`
#include <common>
#include <fog_pars_fragment>
uniform vec3 uColor;
uniform float uOpacity;
uniform float uSpacing;
uniform float uWidth;
uniform float uPeripheral;
uniform float uChroma;
uniform float uChromaGain;
uniform float uAsym;
uniform float uTrail;
uniform float uStreak;
uniform float uTravel;
uniform float uSpeed;
uniform float uYaw;
uniform float uShutter;
varying vec2 vLocal;
varying vec2 vSmear;
varying vec3 vClip;
varying vec2 vCar;

// The integral of a line pattern (width w every s, centred on multiples of s) from 0 to x.
float lineIntegral(float x, float s, float w) {
  x += 0.5 * w;
  return floor(x / s) * w + min(mod(x, s), w);
}
// Coverage of that pattern box-filtered over [x − L/2, x + L/2].
float smeared(float x, float L, float s, float w) {
  return (lineIntegral(x + 0.5 * L, s, w) - lineIntegral(x - 0.5 * L, s, w)) / L;
}
// Both line families at p, smeared by S (grid metres), filtered by the pixel footprint fw.
float grid(vec2 p, vec2 S, vec2 fw) {
  vec2 w = max(vec2(uWidth), fw);
  vec2 L = abs(S) + 0.5 * fw + 1e-4;
  // Keep smeared streaks readable: blur spreads a line's light, this gives a little of it back.
  vec2 gain = 1.0 + 1.5 * clamp(abs(S) / 0.6, 0.0, 1.0);
  float cx = min(1.0, smeared(p.x, L.x, uSpacing, w.x) * gain.x);
  float cz = min(1.0, smeared(p.y, L.y, uSpacing, w.y) * gain.y);
  return 1.0 - (1.0 - cx) * (1.0 - cz);
}
// Smear length with a soft ceiling: unchanged up to half the line spacing, then easing toward 0.65 of it, so a
// line never spreads into a flat band however hard Surge pushes the edges.
vec2 capSmear(vec2 S) {
  float len = length(S), knee = 0.5 * uSpacing, room = 0.15 * uSpacing;
  return len <= knee ? S : S * ((knee + room * tanh((len - knee) / room)) / len);
}
// The wake of each line: where it just was, fading (two windows behind its motion, each kept under the spacing).
float wake(vec2 p, vec2 S, vec2 w, float k) {
  vec2 L = min(k * abs(S), vec2(0.8 * uSpacing)) + 1e-4;
  vec2 c = p + 0.5 * sign(S) * L;
  return 1.0 - (1.0 - smeared(c.x, L.x, uSpacing, w.x)) * (1.0 - smeared(c.y, L.y, uSpacing, w.y));
}
float trail(vec2 p, vec2 S, vec2 fw) {
  vec2 w = max(vec2(uWidth), fw);
  return 0.6 * wake(p, S, w, 1.5) + 0.4 * wake(p, S, w, 3.0);
}
float hash(float n) { return fract(sin(n * 127.1 + 311.7) * 43758.5453); }
// Velocity streaks: lanes 0.5 m apart along the car's path, dashes placed on the distance travelled.
float streaks(vec2 q, float edge) {
  float v = abs(uSpeed);
  float k = v > 2.0 ? clamp(uYaw / v, -0.05, 0.05) : 0.0;  // path curvature (1/m)
  float x = q.x + 0.5 * k * q.y * q.y;                     // across the (curved) path
  float lane = floor(x / 0.5);
  float h1 = hash(lane), h2 = hash(lane + 17.0), h3 = hash(lane + 41.0), h4 = hash(lane + 73.0);
  if (h1 > 0.5 || abs(x) < 1.5) return 0.0;                // sparse, and never within the car's width
  float cx = (lane + 0.3 + 0.4 * h4) * 0.5;
  float fx = fwidth(x);
  // A thin core with a soft glow either side; never thinner than a pixel, fainter instead.
  float d = abs(x - cx), core = 0.03 + 0.03 * h3;
  float across = (1.0 - smoothstep(core, core + 1.5 * fx, d)) * clamp(core / max(fx, 1e-4), 0.35, 1.0) + 0.35 * (1.0 - smoothstep(0.0, 0.18, d));
  // Along: a ground-fixed position; periods divide 4096 m, so the travel wrap is seamless.
  float period = 4096.0 / floor(300.0 + 300.0 * h2);
  float len = 0.8 + 2.4 * h3;
  float g = q.y - uTravel + h4 * period;
  float L = v * uShutter * 4.0 + fwidth(q.y) + 1e-3;
  float along = (lineIntegral(g + 0.5 * L, period, len) - lineIntegral(g - 0.5 * L, period, len)) / L;
  return across * along * (0.55 + 0.45 * hash(lane + 5.0)) * edge;
}

void main() {
  vec2 ndc = vClip.xy / vClip.z;
  float edge = smoothstep(0.25, 1.05, length(ndc * vec2(1.0, 0.75)));
  float side = max(0.0, 1.0 + uAsym * ndc.x);
  vec2 S = capSmear(vSmear * (1.0 + uPeripheral * edge * side));
  vec2 fw = fwidth(vLocal);
  vec3 rgb;
  float g = grid(vLocal, S, fw);
  if (uChroma > 0.001) {
    // Separate red and blue along the smear (or outward when barely moving), at the edges only.
    float len = length(S);
    vec2 dir = len > 1e-3 ? S / len : vec2(0.0, 1.0);
    vec2 off = dir * (0.12 * uChroma * uChromaGain * edge * side);
    rgb = vec3(grid(vLocal + off, S, fw), g, grid(vLocal - off, S, fw));
  } else rgb = vec3(g);
  if (uTrail > 0.001) rgb = max(rgb, vec3(uTrail * (0.4 + 0.6 * edge) * trail(vLocal, S, fw)));
  float a = max(rgb.r, max(rgb.g, rgb.b));
  float st = uStreak > 0.001 ? uStreak * streaks(vCar, smoothstep(0.45, 1.0, length(ndc * vec2(1.0, 0.75))) * side) : 0.0;
  float A = min(1.0, a * uOpacity + st);
  if (A < 0.002) discard;
  // Grid and streaks over each other (straight alpha): the streaks blue-white.
  vec3 col = a > 0.0 ? uColor * rgb / a * (a * uOpacity) : vec3(0.0);
  gl_FragColor = vec4((col + vec3(0.78, 0.86, 1.0) * st) / A, A);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;function XT(){const{spacingM:s,halfExtentM:e}=cl,t=new Ut;t.setAttribute("position",new Ot([-e,0,-e,e,0,-e,e,0,e,-e,0,e],3)),t.setIndex([0,2,1,0,3,2]);const n=new dn({uniforms:Bh.merge([me.fog,{uColor:{value:new we(cl.color)},uOpacity:{value:cl.opacity},uSpacing:{value:s},uWidth:{value:GT},uSpeed:{value:0},uYaw:{value:0},uShutter:{value:0},uPeripheral:{value:0},uChroma:{value:0},uChromaGain:{value:1},uAsym:{value:0},uTrail:{value:0},uStreak:{value:0},uTravel:{value:0}}]),vertexShader:VT,fragmentShader:WT,transparent:!0,depthWrite:!1,fog:!0,side:cn}),i=n.uniforms,r=new St(t,n);r.renderOrder=2,r.frustumCulled=!1;const a=new Jt;return a.name="LiveGroundGrid",a.position.y=.004,a.add(r),{object3d:a,set(o,l,c){const h=k0(o,l,c);a.rotation.y=h.rotationY,r.position.set(h.offsetX,0,h.offsetZ)},optics(o){i.uSpeed.value=o.speedMps,i.uYaw.value=o.yawRadPs,i.uShutter.value=o.shutterS,i.uPeripheral.value=o.peripheral,i.uChroma.value=o.chroma,i.uChromaGain.value=o.chromaGain,i.uAsym.value=o.asym,i.uTrail.value=o.trail,i.uStreak.value=o.streak,i.uTravel.value=o.travelM}}}const Vu={background:329483,keyColor:15331067,keyDriveDim:.12,fogNearM:12,fogFarM:32,fogDriveInM:2.5,surgeBackgroundDim:.6,surgeFogInM:1.5,surgeKeyLift:.3,surgeEnvLift:.35,warmKeyColor:16763024,warmKeyShare:.3};function $T(s){const e=new we(Vu.background);s.background=e;const t=s.fog instanceof Ji?s.fog:null;t==null||t.color.copy(e);let n=null;s.traverse(p=>{!n&&p.isDirectionalLight&&p.name==="KeyLight"&&(n=p)});const i=n;i==null||i.color.setHex(Vu.keyColor);const r=(i==null?void 0:i.intensity)??0,a=s.environmentIntensity,o=Vu,l=new we(o.keyColor),c=new we(o.warmKeyColor);let h=-1,u=-1,d=-1;return{update(p,g=0,_=0){if(Math.abs(p-h)<.01&&Math.abs(g-u)<.01&&Math.abs(_-d)<.01)return;h=p,u=g,d=_,e.setHex(o.background).multiplyScalar(1-o.surgeBackgroundDim*g),t==null||t.color.copy(e),i&&(i.intensity=r*(1-o.keyDriveDim*p+o.surgeKeyLift*g),i.color.copy(l).lerp(c,o.warmKeyShare*_)),s.environmentIntensity=a*(1+o.surgeEnvLift*g);const f=o.fogDriveInM*p+o.surgeFogInM*g;t&&(t.near=o.fogNearM-f,t.far=o.fogFarM-f)}}}function jT(){const s={fix:Wu("fix"),estimated:Wu("estimated"),none:Wu("none")},e=new Rn({map:s.fix,depthTest:!1,depthWrite:!1,transparent:!0,fog:!1,side:cn,toneMapped:!1}),t=new St(new ci(1,1).rotateX(-Math.PI/2),e);t.renderOrder=1001;const n=new Jt;n.name="OemMarker",n.add(t);let i="fix";const r=a=>t.scale.set(a,1,a);return r(22),{object3d:n,set(a,o){n.position.copy(a).setY(a.y+.6),n.rotation.set(0,-o*Math.PI/180,0)},update(){},setState(a){a!==i&&(i=a,e.map=s[a],e.needsUpdate=!0)},setSize:r}}function Wu(s){const t=document.createElement("canvas");t.width=t.height=128;const n=t.getContext("2d"),i=()=>{n.beginPath(),n.moveTo(128*.5,128*.08),n.lineTo(128*.86,128*.9),n.lineTo(128*.5,128*.7),n.lineTo(128*.14,128*.9),n.closePath()};n.lineJoin="miter",i(),s==="fix"?(n.fillStyle=ft.text,n.fill(),n.lineWidth=9,n.strokeStyle=ft.red,n.stroke()):(n.fillStyle="rgba(8,9,11,0.75)",n.fill(),n.lineWidth=9,n.strokeStyle=s==="estimated"?ft.text:ft.amber,s==="estimated"&&n.setLineDash([14,9]),n.stroke());const r=new zh(t);return r.colorSpace=It,r.minFilter=Rt,r}const kn={restDistanceM:6,minDistanceM:5.2,speedForMaxMps:36,heightM:1.75,brakePullMPerMps2:.3,maxBrakePullM:1,accelDeadzoneMps2:.35,speedTauS:.35,accelTauS:.5,moveTauS:1.1,brakeTauS:.7},YT=(s,e,t)=>Math.max(e,Math.min(t,s));class qT{constructor(){ie(this,"x",0);ie(this,"z",0);ie(this,"headingDeg",0)}step(e,t,n){const i=YT(e,0,.25);if(!(i>0)||t===void 0||!Number.isFinite(t))return;n!==void 0&&Number.isFinite(n)&&Math.abs(t)>.5&&(this.headingDeg=((this.headingDeg-n*i)%360+360)%360);const r=this.headingDeg*Math.PI/180;this.x=(this.x+Math.sin(r)*t*i)%1e3,this.z=(this.z-Math.cos(r)*t*i)%1e3}}const Xu=[Number.NaN,4.71,2.85,2.01,1.58,1.3,1].map(s=>s*27.13),KT=["comfort","balanced","cinematic","arcade"],Nr={maxDtS:.1,speedTauS:kn.speedTauS,accelTauS:kn.accelTauS,measuredTauS:.15,biasTauS:3,latTauS:.2,rpmTauS:.1,throttleTauS:.05,yawTauS:.2,dropoutTauS:.35,snapMps:8,maxAccelMps2:14,lateralGateMps:[.5,3],wheelbaseM:2.575,steeringRatio:13.5,roughHpTauS:.25,roughTauS:.6,coastBrakeShare:.6,shiftPressS:[.12,3],shiftMinKph:10,shiftRoughMismatch:.15,shiftSmoothMismatch:.04,idleRpm:750,zoomFromRpm:1e3,redlineRpm:jn.redlineRpm},kc={restDistanceM:kn.restDistanceM,minDistanceM:kn.minDistanceM,maxDistanceM:11.5,revPullbackM:5,revExponent:1,revTauS:.5,speedForMaxMps:kn.speedForMaxMps,brakePullMPerMps2:kn.brakePullMPerMps2,maxBrakePullM:kn.maxBrakePullM,accelDeadzoneMps2:kn.accelDeadzoneMps2,heightM:kn.heightM,revRiseM:.9,brakePitchDegPerMps2:.22,accelPitchDegPerMps2:.1,maxPitchDeg:1.8,lagS:.9,swayGain:2,maxSwayDeg:30,lateralMPerMps2:.04,maxLateralM:.3,rollDegPerMps2:.14,maxRollDeg:1,revFovDeg:8,brakeFovDegPerMps2:.3,minFovDeltaDeg:-2,maxFovDeltaDeg:9,speedAheadM:.6,aimHeightM:tf.targetY,distanceOutS:kn.moveTauS,distanceInS:kn.brakeTauS,heightS:1,pitchS:.45,lateralS:.6,rollS:.6,fovS:.8,aheadS:1},zc={intensity:1,engineIdleM:.0012,engineMaxM:.005,engineHz:6.5,onsetMps2:1.2,accelMPerMps2:.0015,brakeMPerMps2:.002,maxDriveM:.008,brakeKickMps2:3.5,brakeKickM:.03,roadFloorMps2:.15,roadMPerMps2:.012,maxRoadM:.01,shiftSmoothM:.012,shiftRoughM:.04,impulseHz:5,impulseDecayS:.13,driveRumbleM:.006,driveRumbleHz:11,radPerM:.15},Hc={pitchDegPerMps2:.16,maxPitchDeg:1.4,rollDegPerMps2:.35,maxRollDeg:2.4,responseS:.22},nf={comfort:{camera:{...kc,maxDistanceM:9.5,revPullbackM:3,maxBrakePullM:.5,revRiseM:.5,brakePitchDegPerMps2:.1,accelPitchDegPerMps2:.05,maxPitchDeg:.8,swayGain:1.5,maxSwayDeg:20,lateralMPerMps2:.02,maxLateralM:.15,rollDegPerMps2:.06,maxRollDeg:.4,revFovDeg:4,brakeFovDegPerMps2:.12,minFovDeltaDeg:-1,maxFovDeltaDeg:4.5,distanceOutS:1.5,distanceInS:1.1,heightS:1.4,pitchS:.7,lateralS:.9,rollS:.9,fovS:1.2},shake:{...zc,intensity:.35},body:{...Hc,pitchDegPerMps2:.1,maxPitchDeg:.9,rollDegPerMps2:.2,maxRollDeg:1.4,responseS:.3}},balanced:{camera:kc,shake:zc,body:Hc},cinematic:{camera:{...kc,restDistanceM:6,minDistanceM:5.4,maxDistanceM:7.6,heightM:1.9,aimHeightM:.3,revPullbackM:1.6,revExponent:1.5,revRiseM:.8,revFovDeg:3,maxFovDeltaDeg:4.5,revTauS:.3,distanceOutS:.65,distanceInS:1.5,brakeInS:kn.brakeTauS},shake:zc,body:Hc},arcade:{camera:{...kc,maxDistanceM:13.5,revPullbackM:7,brakePullMPerMps2:.4,maxBrakePullM:1.4,minDistanceM:4.8,revRiseM:1.3,brakePitchDegPerMps2:.32,accelPitchDegPerMps2:.15,maxPitchDeg:2.6,lagS:1.1,swayGain:2.3,maxSwayDeg:34,lateralMPerMps2:.06,maxLateralM:.45,rollDegPerMps2:.22,maxRollDeg:1.6,revFovDeg:11,brakeFovDegPerMps2:.5,minFovDeltaDeg:-3,maxFovDeltaDeg:12,distanceOutS:1.3,distanceInS:.6},shake:{...zc,intensity:1.6},body:{...Hc,pitchDegPerMps2:.22,maxPitchDeg:2,rollDegPerMps2:.45,maxRollDeg:3.2,responseS:.2}}},ZT={preset:"cinematic",shake:!0,roll:!0,cinematic:!0,opticsGain:1,fxProfile:"dramatic"};function JT(s,e=!1){const t=s.get("cam"),n=KT.includes(t??"")?t:"cinematic",i=s.get("motion"),r=i==="reduced"||e&&i!=="full",a=s.get("fx");return{preset:n,shake:!r&&s.get("shake")!=="off",roll:!r&&s.get("camroll")!=="off",cinematic:!r&&s.get("fx")!=="off",opticsGain:1,fxProfile:aA.includes(a??"")?a:"dramatic",...s.get("swaycap")==="off"?{swayCap:!1}:{}}}const fg=s=>({...nf[s.preset].camera,...s.camera}),Le=(s,e,t)=>s<e?e:s>t?t:s,QT=(s,e,t=.6)=>{const n=t*e,i=Math.abs(s);return i<=n?s:Math.sign(s)*(n+(e-n)*Math.tanh((i-n)/(e-n)))},vt=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t/n)),Tn=(s,e,t)=>{const n=Le((t-s)/(e-s),0,1);return n*n*(3-2*n)},hl=Math.PI/180,ei=s=>s!==void 0&&Number.isFinite(s);class vn{constructor(e=0){ie(this,"x");ie(this,"v",0);this.x=e}step(e,t,n){if(!(n>0))return this.x;const i=2/Math.max(.001,t),r=this.x-e,a=Math.exp(-i*n),o=(this.v+i*r)*n;return this.v=(this.v-i*o)*a,this.x=e+(r+o)*a,this.x}reset(e){this.x=e,this.v=0}}function Zt(s,e,t){const n=2*Math.PI*e;return(Math.sin(n*s+t*1.7)+.6*Math.sin(n*1.73*s+t*3.1)+.3*Math.sin(n*2.41*s+t*5.3))/1.9}function ua(s,e,t){const n=1-Tn(.85,1,t),i=.6*(1-Tn(.85,1,1.73*t)),r=.3*(1-Tn(.85,1,2.41*t));return(n*Math.sin(s+e*1.7)+i*Math.sin(1.73*s+e*3.1)+r*Math.sin(2.41*s+e*5.3))/1.9}const $u=(s,e)=>{if(s<=0)return 0;const t=s/e;return t*t*Math.exp(2*(1-t))};function eA(){return{fresh:!1,speedMps:void 0,reverse:void 0,lonAccelMps2:void 0,latAccelMps2:void 0,yawDps:void 0,steeringDeg:void 0,rpm:void 0,throttlePct:void 0,brakeLamp:void 0,clutch:void 0}}var _n,bs,Es,cr,Ua,hr,Na,ws,Fa,Oa,Ll;class tA{constructor(){ie(this,"state",{speedMps:0,reverse:!1,lonAccelMps2:0,latAccelMps2:0,rpm:0,signedSpeedMps:0,yawRadPs:0,accelConfidence:0,throttle:0,roughMps2:0,freshness:0,braking:!1,clutch:!1});W(this,_n,0);W(this,bs,0);W(this,Es,0);W(this,cr,0);W(this,Ua,!1);W(this,hr,0);W(this,Na,0);W(this,ws,0);W(this,Fa,!1);W(this,Oa,!0);W(this,Ll,!1)}step(e,t){const n=this.state,i=Nr,r=Le(e,0,i.maxDtS);if(!(r>0))return n;const a=t.fresh;n.freshness=vt(n.freshness,a?1:0,r,a?i.dropoutTauS/2:i.dropoutTauS);let o=0;if(a&&ei(t.speedMps)){const d=t.reverse===!0,p=Math.abs(t.speedMps)*(d?-1:1);if(!x(this,Fa)||x(this,Oa)||d!==x(this,Ll)||Math.abs(p-x(this,_n))>i.snapMps)H(this,_n,p),H(this,Fa,!0);else{const g=x(this,_n);H(this,_n,vt(x(this,_n),p,r,i.speedTauS)),o=Le((x(this,_n)-g)/r,-14,i.maxAccelMps2)}H(this,Oa,!1),H(this,Ll,d),n.reverse=d}else a||H(this,Oa,!0);H(this,bs,vt(x(this,bs),o,r,i.accelTauS)),n.speedMps=Math.abs(x(this,_n)),n.signedSpeedMps=x(this,_n);let l=x(this,bs);if(n.accelConfidence=vt(n.accelConfidence,!a||!x(this,Fa)?0:ei(t.lonAccelMps2)?1:.6,r,i.dropoutTauS),a&&ei(t.lonAccelMps2)){const d=Le(t.lonAccelMps2,-14,i.maxAccelMps2);x(this,Ua)||(H(this,Es,d),H(this,hr,d),H(this,cr,d-x(this,bs)),H(this,Ua,!0)),H(this,Es,vt(x(this,Es),d,r,i.measuredTauS)),H(this,cr,vt(x(this,cr),x(this,Es)-x(this,bs),r,i.biasTauS)),l=x(this,Es)-x(this,cr);const p=d-x(this,hr);H(this,hr,vt(x(this,hr),d,r,i.roughHpTauS));let g=0;ei(t.latAccelMps2)&&(g=t.latAccelMps2-x(this,Na),H(this,Na,vt(x(this,Na),t.latAccelMps2,r,i.roughHpTauS))),H(this,ws,vt(x(this,ws),p*p+.5*g*g,r,i.roughTauS))}else a||H(this,Ua,!1),H(this,ws,vt(x(this,ws),0,r,i.roughTauS));n.roughMps2=Math.sqrt(x(this,ws)),n.lonAccelMps2=vt(n.lonAccelMps2,a?l:0,r,a?.05:i.dropoutTauS);let c=0;a&&(ei(t.latAccelMps2)?c=t.latAccelMps2:ei(t.yawDps)?c=t.yawDps*hl*x(this,_n):ei(t.steeringDeg)&&(c=x(this,_n)*x(this,_n)*Math.tan(t.steeringDeg/i.steeringRatio*hl)/i.wheelbaseM),c=Le(c,-14,i.maxAccelMps2)*Tn(i.lateralGateMps[0],i.lateralGateMps[1],n.speedMps)),n.latAccelMps2=vt(n.latAccelMps2,c,r,a?i.latTauS:i.dropoutTauS);let h=0;a&&(ei(t.yawDps)?h=t.yawDps*hl:n.speedMps>1&&(h=c/x(this,_n)),h=Le(h,-1.5,1.5)*Tn(i.lateralGateMps[0],i.lateralGateMps[1],n.speedMps)),n.yawRadPs=vt(n.yawRadPs,h,r,a?i.yawTauS:i.dropoutTauS),n.rpm=vt(n.rpm,a&&ei(t.rpm)?Le(t.rpm,0,9e3):0,r,a?i.rpmTauS:i.dropoutTauS);const u=a&&!n.reverse&&ei(t.throttlePct)?Le(t.throttlePct/100,0,1):0;return n.throttle=vt(n.throttle,u,r,a?i.throttleTauS:i.dropoutTauS),n.braking=a&&t.brakeLamp===!0,n.clutch=a&&t.clutch===!0,n}}_n=new WeakMap,bs=new WeakMap,Es=new WeakMap,cr=new WeakMap,Ua=new WeakMap,hr=new WeakMap,Na=new WeakMap,ws=new WeakMap,Fa=new WeakMap,Oa=new WeakMap,Ll=new WeakMap;var Ts,Ba,ka;class nA{constructor(){W(this,Ts,null);W(this,Ba);W(this,ka,0)}step(e,t){H(this,ka,x(this,ka)+Math.max(0,e));const n=t.fresh?t.clutch:void 0;let i=-1;if(n===!0&&x(this,Ba)===!1&&H(this,Ts,x(this,ka)),n===!1&&x(this,Ba)===!0&&x(this,Ts)!==null){const r=x(this,ka)-x(this,Ts),a=(t.speedMps??0)*3.6,o=Nr;if(r>=o.shiftPressS[0]&&r<=o.shiftPressS[1]&&a>=o.shiftMinKph&&t.reverse!==!0&&(i=.5,ei(t.rpm))){let l=1/0;for(let c=1;c<Xu.length;c++)l=Math.min(l,Math.abs(t.rpm-Xu[c]*a)/(Xu[c]*a));i=Tn(o.shiftSmoothMismatch,o.shiftRoughMismatch,l)}H(this,Ts,null)}return n===void 0&&H(this,Ts,null),H(this,Ba,n),i}}Ts=new WeakMap,Ba=new WeakMap,ka=new WeakMap;var ur,As,za,Ha,Il,yh,Sh,bh,Eh,wh;class iA{constructor(e){ie(this,"pose");W(this,ur);W(this,As,0);W(this,za,0);W(this,Ha);W(this,Il);W(this,yh,new vn);W(this,Sh,new vn);W(this,bh,new vn);W(this,Eh,new vn);W(this,wh,new vn);H(this,ur,e),H(this,Ha,new vn(e.restDistanceM)),H(this,Il,new vn(e.heightM)),this.pose={distanceM:e.restDistanceM,heightM:e.heightM,swayDeg:0,lateralM:0,pitchDeg:0,rollDeg:0,fovDeltaDeg:0,aheadM:0,zoom:0,aimHeightM:e.aimHeightM}}get tuning(){return x(this,ur)}set tuning(e){H(this,ur,e)}snapHeading(e){H(this,As,e)}step(e,t,n,i){const r=x(this,ur),a=this.pose,o=(n-x(this,As)+540)%360-180;H(this,As,(x(this,As)+o*(1-Math.exp(-e/r.lagS))+360)%360);const l=(n-x(this,As)+540)%360-180;if(a.swayDeg=i.swayCap===!1?l*r.swayGain:QT(l*r.swayGain,r.maxSwayDeg),!(e>0))return a;const c=Le(t.speedMps/r.speedForMaxMps,0,1),h=1-(1-c)*(1-c),u=t.reverse?0:t.lonAccelMps2*t.freshness,d=Math.abs(u)<r.accelDeadzoneMps2?0:u-Math.sign(u)*r.accelDeadzoneMps2,p=Math.max(0,d),g=Math.max(0,-d)*(t.braking?1:Nr.coastBrakeShare),_=Nr,f=t.reverse?0:Le((t.rpm-_.zoomFromRpm)/(_.redlineRpm-_.zoomFromRpm),0,1);H(this,za,vt(x(this,za),f,e,r.revTauS));const m=a.zoom=Math.pow(x(this,za),r.revExponent),y=Math.min(r.maxBrakePullM,g*r.brakePullMPerMps2),b=Le(r.restDistanceM+r.revPullbackM*m-y,r.minDistanceM,r.maxDistanceM),v=y>.05?r.brakeInS??r.distanceInS:r.distanceInS;a.distanceM=x(this,Ha).step(b,b<x(this,Ha).x?v:r.distanceOutS,e),a.heightM=x(this,Il).step(r.heightM+r.revRiseM*m,r.heightS,e),a.pitchDeg=x(this,yh).step(Le(g*r.brakePitchDegPerMps2-p*r.accelPitchDegPerMps2,-r.maxPitchDeg,r.maxPitchDeg),r.pitchS,e);const R=t.latAccelMps2*t.freshness;a.lateralM=x(this,Sh).step(Le(-R*r.lateralMPerMps2,-r.maxLateralM,r.maxLateralM),r.lateralS,e),a.rollDeg=x(this,bh).step(i.roll?Le(R*r.rollDegPerMps2,-r.maxRollDeg,r.maxRollDeg):0,r.rollS,e);const E=i.cinematic&&!t.reverse?r.revFovDeg*m-g*r.brakeFovDegPerMps2:0;return a.fovDeltaDeg=Le(x(this,Eh).step(Le(E,r.minFovDeltaDeg,r.maxFovDeltaDeg),r.fovS,e),r.minFovDeltaDeg,r.maxFovDeltaDeg),a.aheadM=x(this,wh).step(r.speedAheadM*h,r.aheadS,e),a.aimHeightM=r.aimHeightM,a}}ur=new WeakMap,As=new WeakMap,za=new WeakMap,Ha=new WeakMap,Il=new WeakMap,yh=new WeakMap,Sh=new WeakMap,bh=new WeakMap,Eh=new WeakMap,wh=new WeakMap;var dr,Ga,Th,Ah,Rh,Ch,Ph,zi,fr,Va,Wa,Xa;class sA{constructor(e){ie(this,"offset",{x:0,y:0,z:0,pitch:0,yaw:0,roll:0});ie(this,"kicks",!0);W(this,dr);W(this,Ga,0);W(this,Th,new vn);W(this,Ah,new vn);W(this,Rh,new vn);W(this,Ch,new vn);W(this,Ph,new vn);W(this,zi,0);W(this,fr,15);W(this,Va,[{t0:-1e9,amp:0},{t0:-1e9,amp:0},{t0:-1e9,amp:0}]);W(this,Wa,0);W(this,Xa,!0);H(this,dr,e)}set tuning(e){H(this,dr,e)}kick(e){const t=x(this,Va)[x(this,Wa)];t.t0=x(this,Ga),t.amp=e,H(this,Wa,(x(this,Wa)+1)%x(this,Va).length)}shift(e){const t=x(this,dr);this.kick(t.shiftSmoothM+(t.shiftRoughM-t.shiftSmoothM)*Le(e,0,1))}step(e,t,n,i=0,r=0,a=0){const o=x(this,dr),l=this.offset,c=Nr,h=zf;H(this,Ga,x(this,Ga)+e);const u=x(this,Ga);e>0&&H(this,fr,vt(x(this,fr),.5/e,e,.5));const d=Math.min(o.engineHz+(h.resonanceHz-o.engineHz)*r,h.resonanceNyquistShare*x(this,fr));H(this,zi,(x(this,zi)+2*Math.PI*d*e)%(2*Math.PI*4096));const p=d/x(this,fr),g=Le((t.rpm-c.idleRpm)/(c.redlineRpm-c.idleRpm),0,1),_=t.rpm>200?o.engineIdleM+(o.engineMaxM-o.engineIdleM)*g*Math.sqrt(g):0,f=t.lonAccelMps2*t.freshness,m=Math.max(0,Math.abs(f)-o.onsetMps2),y=Math.min(o.maxDriveM,m*(f>0?o.accelMPerMps2:o.brakeMPerMps2)),b=Tn(1,6,t.speedMps),v=Math.min(o.maxRoadM,Math.max(0,t.roughMps2-o.roadFloorMps2)*o.roadMPerMps2)*b,R=x(this,Th).step(_*t.freshness,.3,e),E=x(this,Ah).step(y,.25,e),A=x(this,Rh).step(v*t.freshness,.4,e),C=x(this,Ch).step(o.driveRumbleM*i*i,.2,e),S=x(this,Ph).step(a*r,h.resonanceS,e),M=Math.max(R,S);-f>o.brakeKickMps2&&x(this,Xa)&&!t.reverse?(this.kick(o.brakeKickM),H(this,Xa,!1)):-f<o.brakeKickMps2/2&&H(this,Xa,!0);let P=0;if(this.kicks)for(const z of x(this,Va)){const ne=u-z.t0;ne>=0&&ne<8*o.impulseDecayS&&(P+=z.amp*Math.exp(-ne/o.impulseDecayS)*Math.sin(2*Math.PI*o.impulseHz*ne))}const U=n?o.intensity:0,I=ua(x(this,zi),1,p)*M,N=ua(x(this,zi)*.9,2,p*.9)*M*.5,O=ua(x(this,zi)*1.07+1.3,10,p*1.07)*S*h.resonanceRadPerM,B=ua(x(this,zi)*.93+2.1,11,p*.93)*S*h.resonanceRadPerM,K=Zt(u,3.2,3)*E,X=Zt(u,2.6,4)*E,Z=Zt(u,2.2,5)*A,ee=Zt(u,1.7,6)*A*.6,ae=Zt(u,o.driveRumbleHz,8)*C,de=Zt(u,o.driveRumbleHz*1.13,9)*C;l.x=U*(N+ee+ae),l.y=U*(I+K+Z+de+P*.4),l.z=U*(X+P),l.pitch=U*(o.radPerM*(K+Z*.7+P)+O),l.yaw=U*o.radPerM*.5*(ee+N),l.roll=U*(o.radPerM*.6*(I+Zt(u,1.9,7)*A+ae)+B);const Pe=Math.hypot(l.x,l.y,l.z);if(Pe>h.maxShakeM){const z=h.maxShakeM/Pe;l.x*=z,l.y*=z,l.z*=z}return l.pitch=Le(l.pitch,-.012,h.maxShakeRad),l.yaw=Le(l.yaw,-.012,h.maxShakeRad),l.roll=Le(l.roll,-.012,h.maxShakeRad),l}}dr=new WeakMap,Ga=new WeakMap,Th=new WeakMap,Ah=new WeakMap,Rh=new WeakMap,Ch=new WeakMap,Ph=new WeakMap,zi=new WeakMap,fr=new WeakMap,Va=new WeakMap,Wa=new WeakMap,Xa=new WeakMap;var $a,Dh,Lh,Ih,pr,mr;class rA{constructor(e){ie(this,"pose",{pitchRad:0,rollRad:0});W(this,$a);W(this,Dh,new vn);W(this,Lh,new vn);W(this,Ih,new vn);W(this,pr,0);W(this,mr,15);H(this,$a,e)}set tuning(e){H(this,$a,e)}step(e,t,n=0){const i=x(this,$a),r=zf,a=Le(t.lonAccelMps2*t.freshness*i.pitchDegPerMps2,-i.maxPitchDeg,i.maxPitchDeg),o=Le(-t.latAccelMps2*t.freshness*i.rollDegPerMps2,-i.maxRollDeg,i.maxRollDeg);e>0&&H(this,mr,vt(x(this,mr),.5/e,e,.5));const l=Math.min(r.bodyBuzzHz,r.resonanceNyquistShare*x(this,mr)),c=l/x(this,mr);H(this,pr,(x(this,pr)+2*Math.PI*l*Math.max(0,e))%(2*Math.PI*4096));const h=x(this,Ih).step(r.bodyBuzzDeg*n,r.resonanceS,e),u=h*ua(x(this,pr),12,c),d=h*.8*ua(x(this,pr)*1.11+.7,13,c*1.11);return this.pose.pitchRad=Le(x(this,Dh).step(a,i.responseS,e)+u,-i.maxPitchDeg,i.maxPitchDeg)*hl,this.pose.rollRad=Le(x(this,Lh).step(o,i.responseS,e)+d,-i.maxRollDeg,i.maxRollDeg)*hl,this.pose}}$a=new WeakMap,Dh=new WeakMap,Lh=new WeakMap,Ih=new WeakMap,pr=new WeakMap,mr=new WeakMap;const zf={weights:{accel:.55,throttle:.3,rpm:.15},accelFloorMps2:.4,accelFullMps2:3.5,movingGateMps:[1.5,6],envelopeTauS:.25,shutterS:.016,driveShutterGain:1,peripheralGain:1.2,driveChroma:.45,shiftChromaSmooth:.1,shiftChromaRough:.8,chromaDecayS:.3,lateralFullMps2:4,onsetRatePerS:.6,onsetCalmLevel:.2,onsetCalmS:.8,onsetFovDeg:1.2,onsetPeakS:.18,brakeOnsetMps2:2.5,brakeRearmMps2:1.5,brakeFovDeg:-1.4,brakePeakS:.15,impulseMinFreshness:.95,edgeSpeed:.25,edgeDrive:.75,edgeCorner:.35,surgeThrottle:[.7,1],surgeHoldThrottle:.62,surgeHoldLevel:.3,surgeThrottleShare:.4,surgeAccelMps2:[.3,3],surgeAttackS:.2,surgeReleaseS:1,surgeShiftReleaseS:3,surgeShiftGraceS:.5,surgeShiftMaxS:1.5,surgeOnsetLevel:.35,surgeOnsetAccelMps2:1.2,surgeRearmLevel:.1,surgeRearmS:1,recoverS:1,recoilPeakS:.2,surgeOnsetChroma:.5,trailMax:.35,edgeSurge:.35,streakSpeedMps:[2,12],surgeAsymShare:.65,mechStartRpm:4e3,mechExponent:1.5,mechAttackS:.12,mechReleaseS:.15,mechStandstill:.5,mechChroma:.2,warmFrom:.15,resonanceHz:14,resonanceNyquistShare:.5,resonanceS:.12,resonanceRadPerM:.05*Math.PI/180/.012,bodyBuzzDeg:.05,bodyBuzzHz:11,maxShakeM:.05,maxShakeRad:.012},aA=["subtle","dramatic","arcade"],X0={subtle:{blur:1.25,chroma:1.4,vignette:1.2,recoilM:.1,fovPulseDeg:1.2,rumbleM:.003,streak:.15},dramatic:{blur:1.75,chroma:2.5,vignette:1.6,recoilM:.18,fovPulseDeg:2,rumbleM:.006,streak:.3},arcade:{blur:2.25,chroma:3.5,vignette:2,recoilM:.25,fovPulseDeg:3,rumbleM:.009,streak:.45}};var Gn,Hi,ja,Ya,qa,_i,Gi,Rs,Ka,Za,gr,Ja,Qa,vi,eo,Cs,Uh,$0;class oA{constructor(){W(this,Uh);ie(this,"optics",{drive:0,velocity:0,surge:0,mech:0,combined:0,mechMotion:0,speedMps:0,yawRadPs:0,shutterS:0,peripheral:0,chroma:0,chromaGain:1,asym:0,trail:0,streak:0,travelM:0,fovImpulseDeg:0,recoilM:0,onset:!1});ie(this,"cues",{speed:0,brake:0,drive:0,edgeL:0,edgeR:0,vignette:0,tunnel:0,warm:0});W(this,Gn,0);W(this,Hi,0);W(this,ja,-1e9);W(this,Ya,-1e9);W(this,qa,!0);W(this,_i,0);W(this,Gi,0);W(this,Rs,0);W(this,Ka,0);W(this,Za,1e9);W(this,gr,!0);W(this,Ja,0);W(this,Qa,0);W(this,vi,0);W(this,eo,-1e9);W(this,Cs,0)}step(e,t,n,i,r){const a=zf,o=this.optics,l=this.cues,c=X0[i.fxProfile];if(!i.cinematic)return nt(this,Uh,$0).call(this),o;if(o.onset=!1,!(e>0))return o;H(this,vi,x(this,vi)+e);const h=i.opticsGain,u=t.freshness,d=Nr,p=Tn(a.accelFloorMps2,a.accelFullMps2,t.lonAccelMps2)*t.accelConfidence,g=Le((t.rpm-d.idleRpm)/(d.redlineRpm-d.idleRpm),0,1),_=Tn(a.movingGateMps[0],a.movingGateMps[1],t.speedMps),f=t.reverse?0:_*u,m=f*(a.weights.accel*p+a.weights.throttle*t.throttle+a.weights.rpm*g),y=x(this,Gn);H(this,Gn,vt(x(this,Gn),m,e,a.envelopeTauS));const b=(x(this,Gn)-y)/e;o.drive=x(this,Gn)*h,H(this,Ka,t.clutch?x(this,Ka)+e:0),H(this,Za,t.clutch?0:x(this,Za)+e);const v=x(this,Gi)>a.surgeHoldLevel?a.surgeHoldThrottle:a.surgeThrottle[0],R=Tn(v,a.surgeThrottle[1],t.throttle),E=Tn(a.surgeAccelMps2[0],a.surgeAccelMps2[1],t.lonAccelMps2)*t.accelConfidence,A=t.reverse||t.clutch?0:R*f*(a.surgeThrottleShare+(1-a.surgeThrottleShare)*E),C=t.clutch&&x(this,Ka)<a.surgeShiftMaxS||x(this,Za)<a.surgeShiftGraceS;H(this,Gi,vt(x(this,Gi),A,e,A>x(this,Gi)?a.surgeAttackS:C&&_>.5?a.surgeShiftReleaseS:a.surgeReleaseS));const S=Le((t.rpm-a.mechStartRpm)/(d.redlineRpm-a.mechStartRpm),0,1),M=Math.pow(S,a.mechExponent)*u;H(this,Rs,vt(x(this,Rs),M,e,M>x(this,Rs)?a.mechAttackS:a.mechReleaseS));const P=x(this,Gi),U=x(this,Rs),I=a.mechStandstill+(1-a.mechStandstill)*_,N=Le(P*.55+U*.45+P*U*.25,0,1);o.surge=P*h,o.mech=U*h,o.combined=N*h,o.mechMotion=U*I*h;const O=u>=a.impulseMinFreshness;H(this,Qa,O?x(this,Qa)+e:0),H(this,Hi,O&&x(this,Gn)<a.onsetCalmLevel?x(this,Hi)+e:O?x(this,Hi):0),O&&b>a.onsetRatePerS&&x(this,Hi)>=a.onsetCalmS&&(H(this,ja,x(this,vi)),H(this,Hi,0)),x(this,Gn)>=a.onsetCalmLevel&&H(this,Hi,0),H(this,Ja,O&&P<a.surgeRearmLevel?x(this,Ja)+e:0),x(this,Ja)>=a.surgeRearmS&&H(this,gr,!0),O||H(this,gr,!1),x(this,gr)&&x(this,Qa)>=a.recoverS&&P>=a.surgeOnsetLevel&&t.lonAccelMps2>a.surgeOnsetAccelMps2&&t.accelConfidence>.5&&(H(this,gr,!1),H(this,eo,x(this,vi)),o.onset=!0,H(this,_i,Math.max(x(this,_i),a.surgeOnsetChroma)));const B=t.reverse?0:-t.lonAccelMps2;O&&t.braking&&B>a.brakeOnsetMps2&&x(this,qa)&&t.speedMps>3?(H(this,Ya,x(this,vi)),H(this,qa,!1)):B<a.brakeRearmMps2&&H(this,qa,!0),n>=0&&O&&H(this,_i,Math.max(x(this,_i),a.shiftChromaSmooth+(a.shiftChromaRough-a.shiftChromaSmooth)*n)),H(this,_i,x(this,_i)*Math.exp(-e/a.chromaDecayS));const K=$u(x(this,vi)-x(this,eo),a.recoilPeakS),X=a.onsetFovDeg*$u(x(this,vi)-x(this,ja),a.onsetPeakS),Z=c.fovPulseDeg*K;o.fovImpulseDeg=h*(Math.sqrt(X*X+Z*Z)+a.brakeFovDeg*$u(x(this,vi)-x(this,Ya),a.brakePeakS)),o.recoilM=h*c.recoilM*K,o.speedMps=t.signedSpeedMps*u,o.yawRadPs=t.yawRadPs*u,o.shutterS=a.shutterS*(1+a.driveShutterGain*o.drive),o.peripheral=a.peripheralGain*(.5+.5*Math.min(1,o.drive*1.5))*Math.min(1,h*1.25)*(1+(c.blur-1)*o.surge),o.chroma=Le(h*(a.driveChroma*x(this,Gn)+a.mechChroma*U*f+x(this,_i)),0,1),o.chromaGain=1+(c.chroma-1)*o.combined,o.asym=Le(t.latAccelMps2*u/(a.lateralFullMps2*(1-(1-a.surgeAsymShare)*P)),-1,1),o.trail=a.trailMax*o.surge,l.speed=vt(l.speed,Tn(6,r,t.speedMps)*u,e,.6),l.brake=vt(l.brake,Le((-t.lonAccelMps2-1.5)/5,0,1)*u,e,.25),l.drive=o.drive,o.velocity=l.speed*h,H(this,Cs,(x(this,Cs)+o.speedMps*e)%4096),o.travelM=x(this,Cs)<0?x(this,Cs)+4096:x(this,Cs),o.streak=c.streak*h*Tn(a.streakSpeedMps[0],a.streakSpeedMps[1],t.speedMps)*u*(.12+.88*P),l.vignette=Le(l.speed*.4+l.brake*.35+o.drive*.45,0,1),l.tunnel=Le((c.vignette-1)*o.surge/.6,0,1),l.warm=h*Tn(a.warmFrom,1,U)*I;const ee=1-.45*l.warm,ae=h*a.edgeSpeed*l.speed+a.edgeDrive*o.drive+a.edgeSurge*o.surge,de=h*a.edgeCorner*Math.abs(o.asym)*l.speed;return l.edgeL=Le((ae*(1-.6*o.asym)+(o.asym<0?de:0))*ee,0,1),l.edgeR=Le((ae*(1+.6*o.asym)+(o.asym>0?de:0))*ee,0,1),o}}Gn=new WeakMap,Hi=new WeakMap,ja=new WeakMap,Ya=new WeakMap,qa=new WeakMap,_i=new WeakMap,Gi=new WeakMap,Rs=new WeakMap,Ka=new WeakMap,Za=new WeakMap,gr=new WeakMap,Ja=new WeakMap,Qa=new WeakMap,vi=new WeakMap,eo=new WeakMap,Cs=new WeakMap,Uh=new WeakSet,$0=function(){const e=this.optics,t=this.cues;e.drive=0,e.velocity=0,e.surge=0,e.mech=0,e.combined=0,e.mechMotion=0,e.speedMps=0,e.yawRadPs=0,e.shutterS=0,e.peripheral=0,e.chroma=0,e.chromaGain=1,e.asym=0,e.trail=0,e.streak=0,e.fovImpulseDeg=0,e.recoilM=0,e.onset=!1,t.speed=0,t.brake=0,t.drive=0,t.edgeL=0,t.edgeR=0,t.vignette=0,t.tunnel=0,t.warm=0,H(this,Gn,0),H(this,ja,-1e9),H(this,Ya,-1e9),H(this,_i,0),H(this,Gi,0),H(this,Rs,0),H(this,eo,-1e9)};const lA=.1;var Nh,to,_r;class cA{constructor(e=ZT){ie(this,"estimator",new tA);ie(this,"rig");ie(this,"shaker");ie(this,"body");W(this,Nh,new nA);W(this,to,new oA);ie(this,"cues",x(this,to).cues);ie(this,"out");W(this,_r);H(this,_r,e);const t=nf[e.preset];this.rig=new iA(fg(e)),this.shaker=new sA(t.shake),this.body=new rA(t.body),this.out={motion:this.estimator.state,camera:this.rig.pose,shake:this.shaker.offset,body:this.body.pose,cues:this.cues,optics:x(this,to).optics}}get options(){return x(this,_r)}setOptions(e){H(this,_r,e);const t=nf[e.preset];this.rig.tuning=fg(e),this.shaker.tuning=t.shake,this.body.tuning=t.body}snapHeading(e){this.rig.snapHeading(e)}step(e,t,n){const i=Le(Number.isFinite(e)?e:0,0,Nr.maxDtS),r=x(this,_r),a=this.estimator.step(i,t),o=x(this,Nh).step(i,t);o>=0&&this.shaker.shift(o);const l=this.rig.tuning,c=x(this,to).step(i,a,o,r,l.speedForMaxMps),h=this.rig.step(i,a,n,r);h.fovDeltaDeg=Le(h.fovDeltaDeg+c.fovImpulseDeg,l.minFovDeltaDeg,l.maxFovDeltaDeg),h.distanceM=Math.min(l.maxDistanceM,h.distanceM+c.recoilM);const u=X0[r.fxProfile];return c.onset&&r.shake&&this.shaker.kick(u.recoilM*lA),this.shaker.step(i,a,r.shake,c.drive,c.mechMotion,u.rumbleM),this.body.step(i,a,r.shake?c.mechMotion:0),this.out}}Nh=new WeakMap,to=new WeakMap,_r=new WeakMap;const pg=.45;function hA(s){const e=s.object3d.getObjectByName("GR86");if(!e)return null;const t=new Jt,n=new Jt;t.name="BodyMotion",t.position.set(0,pg,0),n.position.set(0,-pg,0),t.add(n);for(const i of[...e.children])i.name.endsWith("_Steer")||n.add(i);return e.add(t),e.updateMatrixWorld(!0),{body:n,set(i,r){(t.rotation.x!==i||t.rotation.z!==r)&&t.rotation.set(i,0,r)}}}const uA=.02;function dA(s){const e=document.createElement("div");e.className="oem-live-fx",e.innerHTML='<i class="l"></i><i class="r"></i><i class="w"></i><b></b>',s.insertBefore(e,s.firstChild);const t={vignette:-1,tunnel:-1,edgeL:-1,edgeR:-1,warm:-1};let n=null,i=!0;const r=(a,o)=>{(Math.abs(o-t[a])>uA||o===0&&t[a]!==0)&&(t[a]=o,e.style.setProperty(`--fx-${a}`,o.toFixed(2)))};return{update(a){r("vignette",a.vignette),r("tunnel",a.tunnel),r("edgeL",a.edgeL),r("edgeR",a.edgeR),r("warm",a.warm);const o=i&&(a.vignette>.03||a.tunnel>.03||a.edgeL>.03||a.edgeR>.03||a.warm>.03);o!==n&&(n=o,e.dataset.on=o?"1":"0")},setVisible(a){i=a,!a&&n&&(n=!1,e.dataset.on="0")}}}const ze={chase:{revPullbackM:5.5,maxDistanceM:11.5,revRiseM:-.45},mountGain:{off:0,subtle:.5,physical:1},mountHz:.85,mountZeta:.72,aimHz:1.1,aimZeta:.78,rollHz:.6,rollZeta:.8,accelHpTauS:1.1,recoilMPerMps2:.032,surgeRecoilGain:1,maxRecoilM:.26,brakeForwardMPerMps2:.022,brakeDipMPerMps2:.004,maxVerticalM:.04,lateralMPerMps2:.012,maxLateralM:.06,rollDegPerMps2:.3,maxRollDeg:1.5,yawLagS:.03,maxYawErrDeg:.8,pitchDegPerMps2:.12,maxPitchDeg:.6,shiftKickMps:.09,shiftKickPitchRadPs:.006,shiftMinMps:3,swayFullMps:25,swayIdle:.12,swayLateralM:.03,swayVerticalM:.02,swayYawDeg:.6,swayPitchDeg:.4,swayRollDeg:.65,swayHz:[.13,.19,.27],roadMPerMps2:.012,roadHz:1.4,minFreshness:.95,resettleS:.5,shutterS:{60:1/60,90:1/90,120:1/120},defaultShutter:"60",hdris:["sunset","sunset02","overcast","garage","studio08","studio05","studio04"],defaultHdri:"sunset",defaultToneMap:"aces",hdriLook:{overcast:{intensity:1,rotationDeg:200,key:1.1,wb:.6},sunset02:{intensity:.9,rotationDeg:233,key:2.2,wb:.65},sunset:{intensity:.95,rotationDeg:233,key:1.8,wb:.65},garage:{intensity:.8,rotationDeg:70,key:1,wb:.75},studio08:{intensity:.55,rotationDeg:150,key:1,wb:.5},studio05:{intensity:.7,rotationDeg:200,key:1,wb:.5},studio04:{intensity:.5,rotationDeg:120,key:1,wb:.5}},keyMinElevationDeg:28,keyMaxElevationDeg:75,background:658189,keyColor:16775408,keyIntensity:1.6,exposure:1,floorPeriodM:24,floorDetailM:4,floorDetail2M:6,floorTint:9079432,floorRoughness:1,floorNormalScale:.8,floorEnv:.55,floorPoolM:7.5,floorPoolFloor:.1,floorGridOpacity:.16,fogNearM:8,fogFarM:26,aoTight:.82,aoBroad:.5,aoSizeM:[2.6,5.2],ground:{vehicleAo:.9,underAo:.92,tyreAo:.9,tyreCrease:.75,clearanceRefM:.25,lightAngleDeg:1.2,minPenumbraM:.004,maxPenumbraTexels:22,shadowBias:-25e-5,carNormalBias:.008,brakeGlow:.35,floorEnv:.45,floorAlbedoGain:2.4,groundSizeM:[3,5.6],tyreSizeM:[.6,.9]},lens:{subtle:{k:.07,vignette:.42,ca:2.6,soft:.9,grain:.024,chroma:.45,veil:.05,smudge:.6,breathe:.035,hunt:1.6,jello:.9},full:{k:.12,vignette:.55,ca:4,soft:1.3,grain:.036,chroma:.7,veil:.09,smudge:1,breathe:.06,hunt:2.6,jello:1.6}},lensSamples:4,glowSize:.45,glowOpacity:.4,rush:{throttle:[.75,.95],riseS:.25,fallS:.9,speedFullMps:35,speedFloor:.35,fovDeg:6,vibDeg:.07,vibM:.002,vibHz:[3,4.5],vibRpm:[3e3,7400],floorShutterGain:4.5,radialBlur:.14,wind:.002,caGain:3.5,caCentre:.3,shakeBlurPx:5,shakeBlurBasePx:1.2,grainGain:1,shutterDrag:.7,joltDeg:.5,joltHz:2.7,vignette:.55,streakOpacity:.1,dustOpacity:.25,flowGain:2.6,wobbleDeg:.55,wobbleRollDeg:.8,wobbleHz:[.9,1.45],uiDim:.6},smoke:{count:96,idleRate:4,workRate:45,idleAlpha:.035,workAlpha:.12,shiftPuff:5,shiftAlpha:.18,sizeM:.09,growMps:.8,lifeS:1.1,exitMps:[1.5,9],airShare:[.4,1],dragS:.45,riseMps2:.25,behindM:[1.6,4],pushS:.25,maxPx:160,stillMps:3,stillRiseMps2:.9,stillLifeS:.55,stillRate:18,stillSize:1.8,color:[.5,.51,.53]}},fs=(s,e,t)=>e.includes(s??"")?s:t;function fA(s,e){const t=fs(s.get("visual"),["bodycam","cinematic"],"bodycam"),n=fs(s.get("hdri"),[...ze.hdris,"off"],ze.defaultHdri),i=ze.hdriLook[n],r=(l,c)=>{const h=Number(s.get(l));return s.has(l)&&s.get(l)!==""&&Number.isFinite(h)?h:c},a=e||s.get("shake")==="off",o=s.get("mount")==="physical"?"subtle":s.get("mount");return{visual:t,hdri:n,mount:a?"off":fs(o,["off","subtle","operator","raw"],"operator"),subtleLevel:"physical",lens:e?"off":fs(s.get("lens"),["off","subtle","full"],"subtle"),lensSamples:[0,2,4].includes(r("lensmsaa",ze.lensSamples))?r("lensmsaa",ze.lensSamples):ze.lensSamples,grain:!e,shutterS:ze.shutterS[s.get("shutter")??""]??ze.shutterS[ze.defaultShutter],floor:fs(s.get("floor"),["concrete","grid","both"],"concrete"),toneMap:fs(s.get("tonemap"),["aces","neutral","agx"],ze.defaultToneMap),exposure:r("exposure",ze.exposure),envIntensity:r("envint",(i==null?void 0:i.intensity)??1),envRotationDeg:r("envrot",(i==null?void 0:i.rotationDeg)??0),keyIntensity:r("key",ze.keyIntensity*((i==null?void 0:i.key)??1)),whiteBalance:Le(r("wb",(i==null?void 0:i.wb)??0),0,1),materials:fs(s.get("bcmat"),["base","v1","v2"],"v2"),ground:fs(s.get("bcground"),["v2","all","vao","tyre","under","cast","none"],"all"),referenceSpheres:s.has("bcref"),ssao:s.has("bcssao"),roll:!e&&s.get("camroll")!=="off"}}var vr,Ps,Ul,xr;class wn{constructor(e,t){ie(this,"x",0);ie(this,"v",0);W(this,vr);W(this,Ps);W(this,Ul);W(this,xr);H(this,vr,2*Math.PI*e),H(this,Ps,Le(t,.05,.99)),H(this,Ul,x(this,vr)*Math.sqrt(1-x(this,Ps)*x(this,Ps)))}step(e,t){if(!(t>0))return this.x;const n=x(this,vr),i=x(this,Ps)*n,r=x(this,Ul),a=this.x-e,o=this.v,l=Math.exp(-i*t),c=Math.cos(r*t),h=Math.sin(r*t);return this.x=e+l*(a*c+(o+i*a)/r*h),this.v=l*(o*c-(i*o+n*n*a)/r*h),this.x}stepRamp(e,t,n){if(!(n>0))return this.x;const i=(t-e)/n,r=2*x(this,Ps)*i/x(this,vr),a=this.x,o=this.v;return this.x=a-(e-r),this.v=o-i,this.step(0,n),this.x+=t-r,this.v+=i,this.x}follow(e,t){const n=x(this,xr)??e;return H(this,xr,e),this.stepRamp(n,e,t)}kick(e){this.v+=e}snap(e){this.x=e,this.v=0,H(this,xr,e)}reset(){this.x=0,this.v=0,H(this,xr,void 0)}}vr=new WeakMap,Ps=new WeakMap,Ul=new WeakMap,xr=new WeakMap;const er=Math.PI/180;class pA{constructor(){ie(this,"level",0);ie(this,"speed",0);ie(this,"vib",0)}step(e,t){const n=ze.rush;if(e>0){const r=Le((t.throttle-n.throttle[0])/(n.throttle[1]-n.throttle[0]),0,1)*t.freshness;this.level=vt(this.level,r,e,r>this.level?n.riseS:n.fallS)}const i=Le(t.speedMps/n.speedFullMps,0,1);return this.speed=n.speedFloor+(1-n.speedFloor)*i,this.vib=this.level*i*Le((t.rpm-n.vibRpm[0])/(n.vibRpm[1]-n.vibRpm[0]),0,1),this}reset(){this.level=0,this.speed=0,this.vib=0}}var Nl,Fl,no,Ol,io,Bl,Ds,Ls,so,Mr,ro;class mA{constructor(e,t=!0){ie(this,"offset",{x:0,y:0,z:0,yaw:0,pitch:0,roll:0});ie(this,"gain");ie(this,"roll");W(this,Nl,new wn(ze.mountHz,ze.mountZeta));W(this,Fl,new wn(ze.mountHz*1.3,ze.mountZeta));W(this,no,new wn(ze.mountHz,ze.mountZeta));W(this,Ol,new wn(ze.aimHz,ze.aimZeta));W(this,io,new wn(ze.aimHz,ze.aimZeta));W(this,Bl,new wn(ze.rollHz,ze.rollZeta));W(this,Ds,0);W(this,Ls,0);W(this,so,!1);W(this,Mr,!1);W(this,ro,0);this.gain=ze.mountGain[e],this.roll=t}reset(){for(const e of[x(this,Nl),x(this,Fl),x(this,no),x(this,Ol),x(this,io),x(this,Bl)])e.reset();H(this,Mr,!1),H(this,ro,ze.resettleS),Object.assign(this.offset,{x:0,y:0,z:0,yaw:0,pitch:0,roll:0})}step(e,t,n,i){const r=ze,a=this.offset,o=this.gain;if(o<=0)return x(this,Mr)&&this.reset(),a;if(x(this,Mr)||(H(this,Ds,t.lonAccelMps2),H(this,Ls,t.latAccelMps2),H(this,so,t.clutch),H(this,Mr,!0)),!(e>0))return a;const l=t.freshness;x(this,ro)>0&&(H(this,ro,x(this,ro)-e),H(this,Ds,t.lonAccelMps2),H(this,Ls,t.latAccelMps2)),H(this,Ds,vt(x(this,Ds),t.lonAccelMps2,e,r.accelHpTauS)),H(this,Ls,vt(x(this,Ls),t.latAccelMps2,e,r.accelHpTauS));const c=(t.lonAccelMps2-x(this,Ds))*t.accelConfidence*l,h=(t.latAccelMps2-.5*x(this,Ls))*l,u=o*l*(r.swayIdle+(1-r.swayIdle)*Le(t.speedMps/r.swayFullMps,0,1)),[d,p,g]=r.swayHz,_=(S,M)=>Zt(i,S,M),f=c>=0?c*r.recoilMPerMps2*(1+r.surgeRecoilGain*n):c*r.brakeForwardMPerMps2,m=o*Le(f,-.26,r.maxRecoilM),y=o*Le(-h*r.lateralMPerMps2,-.06,r.maxLateralM)+u*r.swayLateralM*_(p,11),b=Le(t.roughMps2*r.roadMPerMps2,0,r.maxVerticalM)*_(r.roadHz,23)*o*l,v=c<0?c*r.brakeDipMPerMps2*o:0,R=Le(b+v+u*r.swayVerticalM*_(d,31),-.04,r.maxVerticalM),E=o*Le(t.yawRadPs*r.yawLagS,-.8*er,r.maxYawErrDeg*er)+u*r.swayYawDeg*er*_(d,41),A=o*Le(c*r.pitchDegPerMps2,-.6,r.maxPitchDeg)*er+u*r.swayPitchDeg*er*_(g,53),C=this.roll?o*Le(h*r.rollDegPerMps2,-1.5,r.maxRollDeg)*er+u*r.swayRollDeg*er*_(p,67):0;return x(this,so)&&!t.clutch&&t.speedMps>r.shiftMinMps&&l>=r.minFreshness&&(x(this,no).kick(o*r.shiftKickMps),x(this,io).kick(-o*r.shiftKickPitchRadPs)),H(this,so,t.clutch),a.x=x(this,Nl).step(y,e),a.y=x(this,Fl).step(R,e),a.z=x(this,no).step(m,e),a.yaw=x(this,Ol).step(E,e),a.pitch=x(this,io).step(A,e),a.roll=x(this,Bl).step(C,e),a}}Nl=new WeakMap,Fl=new WeakMap,no=new WeakMap,Ol=new WeakMap,io=new WeakMap,Bl=new WeakMap,Ds=new WeakMap,Ls=new WeakMap,so=new WeakMap,Mr=new WeakMap,ro=new WeakMap;const gA={operator:{posHz:.42,posZeta:.6,heaveHz:1.1,heaveZeta:.45,recoilMPerMps2:.11,closeMPerMps2:.07,maxForeAftM:.42,swingMPerMps2:.06,maxLateralM:.3,dipMPerMps2:.022,squatMPerMps2:.01,roadMPerMps2:.05,maxVerticalM:.12,driftM:[.22,.2,.08],driftHz:[.07,.19],aimHz:.8,aimZeta:.55,anticipateS:.08,maxYawErrDeg:5,maxPitchErrDeg:1.6,reframeSlotS:1.4,reframeChance:.32,reframeEaseS:.45,reframeYawDeg:2.6,reframePitchDeg:.6,wanderYawDeg:2,wanderPitchDeg:.5,wanderHz:[.09,.23],tremorDeg:.1,tremorHz:2.2,rollHz:.55,rollZeta:.5,rollDegPerMps2:.32,rollWanderDeg:.9,maxRollDeg:2.6,shiftKickMps:.16,shiftKickPitchRadPs:.012,simFullMps:22,simIdle:.08},raw:{posHz:.5,posZeta:.45,heaveHz:1.4,heaveZeta:.35,recoilMPerMps2:.14,closeMPerMps2:.09,maxForeAftM:.5,swingMPerMps2:.08,maxLateralM:.4,dipMPerMps2:.03,squatMPerMps2:.014,roadMPerMps2:.08,maxVerticalM:.16,driftM:[.2,.2,.07],driftHz:[.08,.21],aimHz:.62,aimZeta:.42,anticipateS:.04,maxYawErrDeg:6,maxPitchErrDeg:1.5,reframeSlotS:1.1,reframeChance:.42,reframeEaseS:.35,reframeYawDeg:3.6,reframePitchDeg:.6,wanderYawDeg:2.2,wanderPitchDeg:.5,wanderHz:[.11,.27],tremorDeg:.12,tremorHz:1.9,rollHz:.7,rollZeta:.38,rollDegPerMps2:.4,rollWanderDeg:1.4,maxRollDeg:3.2,shiftKickMps:.22,shiftKickPitchRadPs:.018,simFullMps:18,simIdle:.12}},ju=s=>{const e=Math.sin(s*127.1+311.7)*43758.5453;return e-Math.floor(e)},oa=(s,e)=>e*Math.tanh(s/e),_A=s=>s-2*Math.PI*Math.round(s/(2*Math.PI));function mg(s,e,t,n,i){const r=Math.floor(s/e);let a=0,o=0,l=-1/0,c=0;for(let u=r;u>r-40&&c<2;u--){if(ju(u*3.1+i)>=t)continue;const d=(u+.15+.7*ju(u*7.3+i+1))*e;if(d>s)continue;const p=2*ju(u*11.7+i+2)-1;c===0?(a=p,l=d):o=p,c++}const h=Le((s-l)/n,0,1);return o+(a-o)*h*h*(3-2*h)}const Yu=.12,gg=1.2,_g=.95;var yr,ao,oo,Is,Vi,lo,co,ho,Us,Ns,uo,fo,po,Sr,br,mo,Fs,Os,Er;class vA{constructor(e,t=!0){ie(this,"pose",{x:0,y:0,z:6,yaw:0,pitch:0,roll:0});ie(this,"offset",{x:0,y:0,z:0,yaw:0,pitch:0,roll:0});ie(this,"p");ie(this,"roll");W(this,yr);W(this,ao);W(this,oo);W(this,Is);W(this,Vi);W(this,lo);W(this,co,new wn(gg,_g));W(this,ho,new wn(gg,_g));W(this,Us,0);W(this,Ns,0);W(this,uo,!1);W(this,fo,!1);W(this,po,0);W(this,Sr,0);W(this,br,0);W(this,mo,0);W(this,Fs,1/0);W(this,Os,0);W(this,Er,0);const n=this.p=typeof e=="string"?gA[e]:e;this.roll=t,H(this,yr,new wn(n.posHz,n.posZeta)),H(this,ao,new wn(n.posHz*.9,n.posZeta)),H(this,oo,new wn(n.heaveHz,n.heaveZeta)),H(this,Is,new wn(n.aimHz,n.aimZeta)),H(this,Vi,new wn(n.aimHz*1.15,n.aimZeta)),H(this,lo,new wn(n.rollHz,n.rollZeta))}reset(){for(const e of[x(this,yr),x(this,ao),x(this,oo),x(this,Is),x(this,Vi),x(this,lo)])e.reset();H(this,fo,!1),H(this,po,ze.resettleS),H(this,Os,0),H(this,Er,0),H(this,Fs,1/0),Object.assign(this.offset,{x:0,y:0,z:0,yaw:0,pitch:0,roll:0})}step(e,t,n,i,r,a){const o=this.p,l=ze,c=t.freshness,h=Math.PI/180;e>0&&(H(this,Os,vt(x(this,Os),c,e,1)),H(this,Er,vt(x(this,Er),Le((t.speedMps-2)/3,0,1),e,.8)));const u=x(this,Os)*(o.simIdle+(1-o.simIdle)*Le(t.speedMps/o.simFullMps,0,1)),d=x(this,Er)*x(this,Os);x(this,fo)||(H(this,Us,t.lonAccelMps2),H(this,Ns,t.latAccelMps2),H(this,uo,t.clutch),H(this,mo,0),H(this,Sr,NaN),H(this,br,NaN),H(this,fo,!0),x(this,co).snap(Math.hypot(r.x,r.z)),x(this,ho).snap(r.y));const p=e>0?e:0;p>0&&(x(this,po)>0&&(H(this,po,x(this,po)-p),H(this,Us,t.lonAccelMps2),H(this,Ns,t.latAccelMps2)),H(this,Us,vt(x(this,Us),t.lonAccelMps2,p,l.accelHpTauS*1.4)),H(this,Ns,vt(x(this,Ns),t.latAccelMps2,p,l.accelHpTauS*2)));const g=(t.lonAccelMps2-x(this,Us))*t.accelConfidence*c,_=(t.latAccelMps2-.4*x(this,Ns))*c,f=(se,ue)=>Zt(i,se,ue),[m,y]=o.driftHz,b=(se,ue)=>u*se*.5*(f(m,ue)+f(y,ue+5)),v=this.offset;if(p>0){const se=g>=0?g*o.recoilMPerMps2*(1+1.2*n):g*o.closeMPerMps2;v.z=x(this,yr).follow(oa(se,o.maxForeAftM)+b(o.driftM[0],101),p),v.x=x(this,ao).follow(oa(-_*o.swingMPerMps2,o.maxLateralM)+b(o.driftM[1],113),p);const ue=(g<0?g*o.dipMPerMps2:-g*o.squatMPerMps2)+Le(t.roughMps2*o.roadMPerMps2,0,o.maxVerticalM)*f(1.3,127)*c;v.y=x(this,oo).follow(oa(ue,o.maxVerticalM)+b(o.driftM[2],131),p)}const R=Math.hypot(r.x,r.z);p>0&&(x(this,co).follow(R,p),x(this,ho).follow(r.y,p));const E=R>1e-6?x(this,co).x/R:1,A=r.x*E,C=r.z*E,S=Math.cos(r.yaw),M=Math.sin(r.yaw),P=A+S*v.x+M*v.z,U=x(this,ho).x+v.y,I=C-M*v.x+S*v.z,N=Math.cos(r.pitch),O=r.x-M*N*a,B=r.y+Math.sin(r.pitch)*a,K=r.z-S*N*a,X=O-P,Z=B-U,ee=K-I,ae=mg(i,o.reframeSlotS,o.reframeChance,o.reframeEaseS,17)*o.reframeYawDeg*d,de=mg(i,o.reframeSlotS*1.3,o.reframeChance,o.reframeEaseS,29)*o.reframePitchDeg*d,Pe=Math.atan2(-X,-ee)+(ae+u*o.wanderYawDeg*f(o.wanderHz[0],211))*h,z=Math.atan2(Z,Math.hypot(X,ee))+(de+u*o.wanderPitchDeg*f(o.wanderHz[1],223))*h;if(p>0){const se=Number.isNaN(x(this,Sr))?0:_A(Pe-x(this,Sr))+t.yawRadPs*c*p,ue=Number.isNaN(x(this,br))?0:z-x(this,br),We=o.anticipateS*t.yawRadPs*c;x(this,Is).stepRamp(x(this,mo),se+We,p),x(this,Is).x-=se,x(this,Vi).stepRamp(0,ue,p),x(this,Vi).x-=ue,H(this,mo,We),H(this,Sr,Pe),H(this,br,z),x(this,uo)&&!t.clutch&&t.speedMps>ze.shiftMinMps&&c>=ze.minFreshness&&H(this,Fs,0);const ge=(Math.min(x(this,Fs)+p,Yu)-Math.min(x(this,Fs),Yu))/Yu;ge>0&&(x(this,yr).kick(ge*o.shiftKickMps),x(this,Vi).kick(-ge*o.shiftKickPitchRadPs)),H(this,Fs,x(this,Fs)+p),H(this,uo,t.clutch);const gt=Le(_*o.rollDegPerMps2,-o.maxRollDeg,o.maxRollDeg)+u*o.rollWanderDeg*f(o.wanderHz[0]*1.37,239);v.roll=this.roll?x(this,lo).follow(oa(gt,o.maxRollDeg)*h,p):0}v.yaw=oa(x(this,Is).x,o.maxYawErrDeg*h),v.pitch=oa(x(this,Vi).x,o.maxPitchErrDeg*h);const ne=o.tremorDeg>0?u*o.tremorDeg*h:0,pe=this.pose;return pe.x=P,pe.y=U,pe.z=I,pe.yaw=Pe+v.yaw+(ne?ne*f(o.tremorHz,251):0),pe.pitch=z+v.pitch+(ne?.7*ne*f(o.tremorHz*1.21,263):0),pe.roll=r.roll+v.roll,pe}}yr=new WeakMap,ao=new WeakMap,oo=new WeakMap,Is=new WeakMap,Vi=new WeakMap,lo=new WeakMap,co=new WeakMap,ho=new WeakMap,Us=new WeakMap,Ns=new WeakMap,uo=new WeakMap,fo=new WeakMap,po=new WeakMap,Sr=new WeakMap,br=new WeakMap,mo=new WeakMap,Fs=new WeakMap,Os=new WeakMap,Er=new WeakMap;class xA extends tx{constructor(e){super(e),this.type=Xn}parse(e){const a=function(C,S){switch(C){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(S||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(S||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(S||""))}},u=function(C,S,M){S=S||1024;let U=C.pos,I=-1,N=0,O="",B=String.fromCharCode.apply(null,new Uint16Array(C.subarray(U,U+128)));for(;0>(I=B.indexOf(`
`))&&N<S&&U<C.byteLength;)O+=B,N+=B.length,U+=128,B+=String.fromCharCode.apply(null,new Uint16Array(C.subarray(U,U+128)));return-1<I?(C.pos+=N+I+1,O+B.slice(0,I)):!1},d=function(C){const S=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,U=/^\s*FORMAT=(\S+)\s*$/,I=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,N={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let O,B;for((C.pos>=C.byteLength||!(O=u(C)))&&a(1,"no header found"),(B=O.match(S))||a(3,"bad initial token"),N.valid|=1,N.programtype=B[1],N.string+=O+`
`;O=u(C),O!==!1;){if(N.string+=O+`
`,O.charAt(0)==="#"){N.comments+=O+`
`;continue}if((B=O.match(M))&&(N.gamma=parseFloat(B[1])),(B=O.match(P))&&(N.exposure=parseFloat(B[1])),(B=O.match(U))&&(N.valid|=2,N.format=B[1]),(B=O.match(I))&&(N.valid|=4,N.height=parseInt(B[1],10),N.width=parseInt(B[2],10)),N.valid&2&&N.valid&4)break}return N.valid&2||a(3,"missing format specifier"),N.valid&4||a(3,"missing image size specifier"),N},p=function(C,S,M){const P=S;if(P<8||P>32767||C[0]!==2||C[1]!==2||C[2]&128)return new Uint8Array(C);P!==(C[2]<<8|C[3])&&a(3,"wrong scanline width");const U=new Uint8Array(4*S*M);U.length||a(4,"unable to allocate buffer space");let I=0,N=0;const O=4*P,B=new Uint8Array(4),K=new Uint8Array(O);let X=M;for(;X>0&&N<C.byteLength;){N+4>C.byteLength&&a(1),B[0]=C[N++],B[1]=C[N++],B[2]=C[N++],B[3]=C[N++],(B[0]!=2||B[1]!=2||(B[2]<<8|B[3])!=P)&&a(3,"bad rgbe scanline format");let Z=0,ee;for(;Z<O&&N<C.byteLength;){ee=C[N++];const de=ee>128;if(de&&(ee-=128),(ee===0||Z+ee>O)&&a(3,"bad scanline data"),de){const Pe=C[N++];for(let z=0;z<ee;z++)K[Z++]=Pe}else K.set(C.subarray(N,N+ee),Z),Z+=ee,N+=ee}const ae=P;for(let de=0;de<ae;de++){let Pe=0;U[I]=K[de+Pe],Pe+=P,U[I+1]=K[de+Pe],Pe+=P,U[I+2]=K[de+Pe],Pe+=P,U[I+3]=K[de+Pe],I+=4}X--}return U},g=function(C,S,M,P){const U=C[S+3],I=Math.pow(2,U-128)/255;M[P+0]=C[S+0]*I,M[P+1]=C[S+1]*I,M[P+2]=C[S+2]*I,M[P+3]=1},_=function(C,S,M,P){const U=C[S+3],I=Math.pow(2,U-128)/255;M[P+0]=el.toHalfFloat(Math.min(C[S+0]*I,65504)),M[P+1]=el.toHalfFloat(Math.min(C[S+1]*I,65504)),M[P+2]=el.toHalfFloat(Math.min(C[S+2]*I,65504)),M[P+3]=el.toHalfFloat(1)},f=new Uint8Array(e);f.pos=0;const m=d(f),y=m.width,b=m.height,v=p(f.subarray(f.pos),y,b);let R,E,A;switch(this.type){case xn:A=v.length/4;const C=new Float32Array(A*4);for(let M=0;M<A;M++)g(v,M*4,C,M*4);R=C,E=xn;break;case Xn:A=v.length/4;const S=new Uint16Array(A*4);for(let M=0;M<A;M++)_(v,M*4,S,M*4);R=S,E=Xn;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:y,height:b,data:R,header:m.string,gamma:m.gamma,exposure:m.exposure,type:E}}setDataType(e){return this.type=e,this}load(e,t,n,i){function r(a,o){switch(a.type){case xn:case Xn:a.colorSpace=un,a.minFilter=Rt,a.magFilter=Rt,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,r,n,i)}}const MA={headlamps:{color:15397631,sizeM:.75,opacity:.6},brake:{color:16722463,sizeM:.85,opacity:1},turnLeft:{color:16753178,sizeM:.75,opacity:1},turnRight:{color:16753178,sizeM:.75,opacity:1},reverse:{color:16777215,sizeM:.65,opacity:.9}},j0={headlamps:7.5,brake:10,turnLeft:7.5,turnRight:7.5,reverse:6.25};function yA(s,e=s.object3d,t={size:1,opacity:1}){var l;const n=SA(),i=e;s.object3d.updateMatrixWorld(!0);const r=i.matrixWorld.clone().invert(),a=Y0(s.object3d),o=[];for(const[c,h]of Object.entries(Jd)){const u=MA[c];if(!((l=t.skip)!=null&&l.includes(c)))for(const d of h){const p=s.materials.lamps.get(d),g=a.get(d);if(!p||!g)continue;const _=new Pv(new Jg({map:n,color:u.color,opacity:u.opacity*t.opacity,blending:nh,depthWrite:!1,transparent:!0}));_.scale.setScalar(u.sizeM*t.size),_.position.copy(g.applyMatrix4(r)),_.position.z+=Math.sign(_.position.z||1)*.15,_.renderOrder=3,_.visible=!1,i.add(_),o.push({sprite:_,lamp:p,full:j0[c],opacity:u.opacity*t.opacity})}}return{update(){for(const c of o){const h=c.lamp.emissiveIntensity;c.sprite.visible=h>0,h>0&&(c.sprite.material.opacity=c.opacity*Math.min(1,h/c.full))}}}}function Y0(s){const e=new Map,t=new L;s.traverse(i=>{const r=i;if(!r.isMesh)return;const a=Array.isArray(r.material)?r.material:[r.material],o=r.geometry,l=o.getAttribute("position");if(!l)return;const c=o.getIndex(),h=Array.isArray(r.material)&&o.groups.length?o.groups:[{start:0,count:c?c.count:l.count,materialIndex:0}];for(const u of h){const d=a[u.materialIndex??0];if(!(d!=null&&d.name.startsWith("Lamp_")))continue;const p=e.get(d.name)??new pn;for(let g=u.start;g<u.start+u.count;g++)t.fromBufferAttribute(l,c?c.getX(g):g).applyMatrix4(r.matrixWorld),p.expandByPoint(t);e.set(d.name,p)}});const n=new Map;for(const[i,r]of e)r.isEmpty()||n.set(i,r.getCenter(new L));return n}function SA(){const s=document.createElement("canvas");s.width=s.height=64;const e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new zh(s)}const bA={all:["vao","tyre","under","cast"],vao:["vao"],tyre:["tyre"],under:["under"],cast:["cast"],none:[]},vg=["Wheel_FL","Wheel_FR","Wheel_RL","Wheel_RR"];function EA(s,e,t,n){const i=ze.ground,r=new Set(bA[t]),a=s.object3d,o=`${n}assets/vehicles/gr86/`,l=[];e&&(e.castShadow=r.has("cast"),e.shadow.bias=i.shadowBias,e.shadow.normalBias=i.carNormalBias),a.traverse(E=>{E.isMesh&&(E.receiveShadow=r.has("cast"))});const c={value:0},h=[];if(a.traverse(E=>{const A=E;if(!A.isMesh)return;const C=A.geometry,S=C.getAttribute("position").count;C.getAttribute("aoVert")||C.setAttribute("aoVert",new pt(new Uint8Array(S).fill(255),1,!0));let M=A;for(;M&&!/^(Body|Body_Bones|Bumper_[BF]|Caliper_\w\w|Diffuser_B|Door_F[LR]|Engine|Exhaust|Fender_[BF]|Hood|Light_[BF]|Roof|SideMirror_[LR]|SideSkirts|Trunk|Wheel_\w\w)$/.test(M.name);)M=M.parent;M&&h.push({geo:C,node:M.name})}),r.has("vao")){const E=new Set;a.traverse(A=>{const C=A;if(C.isMesh)for(const S of Array.isArray(C.material)?C.material:[C.material])E.has(S)||S.transparent||(E.add(S),wA(S,c))}),Promise.all([fetch(`${o}gr86_ao.json`).then(A=>A.json()),fetch(`${o}gr86_ao.bin`).then(A=>A.arrayBuffer())]).then(([A,C])=>{const S=new Uint8Array(C),M=new L;let P=0;for(const{geo:U,node:I}of h){const N=U.getAttribute("position");M.fromBufferAttribute(N,0);const O=A.primitives.find(K=>K.node===I&&K.count===N.count&&Math.abs(K.first[0]-M.x)<1e-4&&Math.abs(K.first[1]-M.y)<1e-4&&Math.abs(K.first[2]-M.z)<1e-4);if(!O)continue;const B=U.getAttribute("aoVert");B.array.set(S.subarray(O.offset,O.offset+O.count)),B.needsUpdate=!0,P++}c.value=i.vehicleAo,console.info(`Bodycam: vehicle AO on ${P} / ${h.length} meshes`)}).catch(A=>console.warn("Bodycam: vehicle AO unavailable",A))}const u=new Gh,d=E=>{const A=u.load(`${o}${E}`,void 0,void 0,()=>console.warn(`Bodycam: ${E} unavailable`));return l.push(A),A},p=e==null?void 0:e.shadow.camera,g={uGroundMap:{value:r.has("under")?d("gr86_ground.png"):null},uTyreMap:{value:r.has("tyre")?d("gr86_tyre.png"):null},uGroundSize:{value:new Ae(...i.groundSizeM)},uTyreSize:{value:new Ae(...i.tyreSizeM)},uCar:{value:new Qe(0,0,1,0)},uBody:{value:new Ae},uWheel:{value:vg.map(()=>new Qe(0,0,1,0))},uLayer:{value:new Qe(r.has("under")?i.underAo:0,r.has("tyre")?i.tyreAo:0,r.has("tyre")?i.tyreCrease:0,0)},uPcss:{value:new Qe(Math.tan(i.lightAngleDeg*Oh.DEG2RAD),i.minPenumbraM,p?(p.right-p.left)/e.shadow.mapSize.x:.0034,p?p.far-p.near:19)},uBrake:{value:new Qe},uBrakeAt:{value:new L(.65,.85,2.05)}};a.updateMatrixWorld(!0);const _=vg.map(E=>a.getObjectByName(`${E}_Steer`)??null),f=a.matrixWorld.clone().invert(),m=new L;_.forEach((E,A)=>{E&&(m.setFromMatrixPosition(E.matrixWorld).applyMatrix4(f),g.uWheel.value[A].set(m.x,m.z,1,0))});const y=a.getObjectByName("BodyMotion"),b=Y0(a).get("Lamp_TailBrake_L");b&&(b.applyMatrix4(f),g.uBrakeAt.value.set(Math.abs(b.x),b.y,b.z));const v=["Lamp_TailBrake_L","Lamp_TailBrake_R"].map(E=>s.materials.lamps.get(E)).filter(E=>!!E),R=new L(1,.06,.03);return{state:{car:g.uCar.value,body:g.uBody.value,wheel:g.uWheel.value,brake:g.uBrake.value,brakeAt:g.uBrakeAt.value},update(){var S;const E=a.matrixWorld.elements;g.uCar.value.set(E[12],E[14],E[0],E[8]),y&&g.uBody.value.set(y.rotation.x,y.rotation.z);for(let M=0;M<4;M++){const P=((S=_[M])==null?void 0:S.rotation.y)??0,U=g.uWheel.value[M];U.z=Math.cos(P),U.w=Math.sin(P)}let A=0;for(const M of v)A=Math.max(A,M.emissiveIntensity/j0.brake);const C=Math.min(1,A)*i.brakeGlow;g.uBrake.value.set(R.x*C,R.y*C,R.z*C,0)},patchFloor(E){TA(E,g,r)},dispose(){for(const E of l)E.dispose()}}}function wA(s,e){const t=s.onBeforeCompile.bind(s),n=s.customProgramCacheKey.bind(s);s.onBeforeCompile=(i,r)=>{t(i,r),i.uniforms.uVAo=e,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float aoVert;
varying float vAoVert;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAoVert = aoVert;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform float uVAo;
varying float vAoVert;`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
{
  float aoV = mix(1.0, vAoVert, uVAo);
  reflectedLight.indirectDiffuse *= aoV;
  #if defined( USE_CLEARCOAT )
    clearcoatSpecularIndirect *= aoV;
  #endif
  #if defined( USE_ENVMAP ) && defined( STANDARD )
    reflectedLight.indirectSpecular *= computeSpecularOcclusion(saturate(dot(geometryNormal, geometryViewDir)), aoV, material.roughness);
  #endif
}`)},s.customProgramCacheKey=()=>`${n()}|bodycam-vao`,s.needsUpdate=!0}function TA(s,e,t){const n=ze.ground,i=s.onBeforeCompile.bind(s),r=s.customProgramCacheKey.bind(s),o=`${t.size===1&&!t.has("cast")?`#define BC_SOLO
`:""}${t.has("under")?`#define BC_UNDER
`:""}${t.has("tyre")?`#define BC_TYRE
`:""}${t.has("cast")?`#define BC_PCSS
`:""}`;s.onBeforeCompile=(l,c)=>{i(l,c),Object.assign(l.uniforms,e),l.vertexShader=l.vertexShader.replace("#include <shadowmap_vertex>",Ye.shadowmap_vertex.replace("directionalLightShadows[ i ].shadowNormalBias","0.0")),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
${o}uniform sampler2D uGroundMap, uTyreMap;
uniform vec2 uGroundSize, uTyreSize, uBody;
uniform vec4 uCar, uWheel[4], uLayer, uPcss, uBrake;
uniform vec3 uBrakeAt;`).replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
#if defined( USE_SHADOWMAP ) && defined( BC_PCSS ) && NUM_DIR_LIGHT_SHADOWS > 0
vec2 bcVogel(int k, int n, float rot) {
  float r = sqrt((float(k) + 0.5) / float(n)), a = float(k) * 2.39996323 + rot;
  return r * vec2(cos(a), sin(a));
}
// Percentage-closer soft shadows on the ortho key: blocker distance (m) × the sun's angular size = penumbra.
float bcShadow(sampler2D map, vec2 size, float intensity, float bias, float radius, vec4 c) {
  c.xyz /= c.w; c.z += bias;
  if (c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0 || c.z > 1.0) return 1.0;
  float rot = 6.2831853 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float texelM = uPcss.z, searchT = ${n.maxPenumbraTexels.toFixed(1)};
  float sum = 0.0, n = 0.0;
  for (int k = 0; k < 8; k++) {
    float d = unpackRGBAToDepth(texture2D(map, c.xy + bcVogel(k, 8, rot) * searchT / size));
    if (d < c.z) { sum += d; n += 1.0; }
  }
  if (n < 0.5) return 1.0;
  float blockerM = (c.z - sum / n) * uPcss.w;
  float penT = clamp((uPcss.y + blockerM * uPcss.x) / texelM, 1.0, searchT);
  float lit = 0.0;
  for (int k = 0; k < 16; k++) lit += texture2DCompare(map, c.xy + bcVogel(k, 16, rot + 1.3) * penT / size, c.z);
  return mix(1.0 - intensity, 1.0, lit / 16.0);
}
#endif`).replace("#include <lights_fragment_begin>",t.has("cast")?Ye.lights_fragment_begin.replace("getShadow( directionalShadowMap[ i ]","bcShadow( directionalShadowMap[ i ]"):"#include <lights_fragment_begin>").replace("#include <aomap_fragment>",`#include <aomap_fragment>
{
  // The floor point in the car's frame (x right, z back), from the studio frame.
  vec2 d = vCarXZ - uCar.xy;
  vec2 cp = vec2(d.x * uCar.z - d.y * uCar.w, d.x * uCar.w + d.y * uCar.z);
  float visInd = 1.0, visDir = 1.0;
#ifdef BC_UNDER
  vec2 gu = vec2(cp.x / uGroundSize.x + 0.5, 0.5 - cp.y / uGroundSize.y);
  if (all(greaterThan(gu, vec2(0.0))) && all(lessThan(gu, vec2(1.0)))) {
    float occ = 1.0 - texture2D(uGroundMap, gu).r;
    // Body pitch (+ nose up) and roll (+ right up) move the underside: a lowered corner occludes more.
    float dh = -cp.y * sin(uBody.x) + cp.x * sin(uBody.y);
    occ = clamp(occ * clamp(1.0 - dh / ${n.clearanceRefM.toFixed(2)}, 0.6, 1.4), 0.0, 1.0);
    visInd *= 1.0 - uLayer.x * occ;
  }
#endif
#ifdef BC_TYRE
  for (int i = 0; i < 4; i++) {
    vec4 w = uWheel[i];
    vec2 t = cp - w.xy;
    vec2 l = vec2(t.x * w.z - t.y * w.w, t.x * w.w + t.y * w.z);
    l.x *= (w.x > 0.0) ? -1.0 : 1.0;                    // baked on the left tyre: mirror for the right
    vec2 tu = vec2(l.x / uTyreSize.x + 0.5, 0.5 - l.y / uTyreSize.y);
    vec2 e = abs(tu * 2.0 - 1.0);
    if (max(e.x, e.y) >= 1.0) continue;
    float occ = (1.0 - texture2D(uTyreMap, tu).r) * (1.0 - smoothstep(0.75, 1.0, max(e.x, e.y)));
    visInd *= 1.0 - uLayer.y * occ;
    visDir *= 1.0 - uLayer.z * occ * occ * occ * occ;  // the crease only
  }
#endif
#ifdef BC_SOLO
  visDir *= visInd;
#endif
  reflectedLight.indirectDiffuse *= visInd;
  reflectedLight.indirectSpecular *= visInd;
  reflectedLight.directDiffuse *= visDir;
  reflectedLight.directSpecular *= visDir;
  // Brake lamps (only when 86TWIN lights them): a little red on the floor behind the car, cosine and distance falloff.
  if (uBrake.r > 0.0) {
    for (int s = 0; s < 2; s++) {
      vec3 lp = vec3(s == 0 ? -uBrakeAt.x : uBrakeAt.x, uBrakeAt.y, uBrakeAt.z);
      vec3 v = vec3(cp.x, 0.0, cp.y) - lp;
      float dist2 = dot(v, v), back = max(0.0, v.z) / sqrt(dist2);
      reflectedLight.directDiffuse += uBrake.rgb * diffuseColor.rgb * back * lp.y / (dist2 * sqrt(dist2) + 0.02);
    }
  }
}`)},s.customProgramCacheKey=()=>`${r()}|bodycam-ground-${[...t].join("-")}`,s.needsUpdate=!0}const Jo=[-45,18],xg=48,AA=160,RA=.018,CA=.06;function PA(s){const e=xg+AA,t=new Float32Array(e*2*4),n=new Float32Array(e*2);let i=49722273;const r=()=>(i=i*1664525+1013904223>>>0)/4294967296;for(let g=0;g<e;g++){const _=g<xg,m=(r()<.5?-1:1)*(_?2.4+5*r():1.1+5*r()),y=_?.4+3.2*r():.02+.35*r()*r(),b=r();for(const v of[0,1])t.set([m,y,b,_?1:0],(g*2+v)*4),n[g*2+v]=v}const a=new Ut;a.setAttribute("position",new pt(new Float32Array(e*2*3),3)),a.setAttribute("aSeed",new pt(t,4)),a.setAttribute("aEnd",new pt(n,1));const o=ze.rush,l={uTravel:{value:0},uSpeed:{value:0},uStreak:{value:0},uDust:{value:0}},c=new dn({uniforms:l,vertexShader:`
attribute vec4 aSeed;
attribute float aEnd;
uniform float uTravel, uSpeed, uStreak, uDust;
varying float vA;
const float Z0 = ${Jo[0].toFixed(1)}, ZL = ${(Jo[1]-Jo[0]).toFixed(1)};
void main() {
  float streak = aSeed.w;
  float u = fract(aSeed.z + uTravel / ZL);                    // 0 → 1 as the world streams past toward +Z
  vec3 p = vec3(aSeed.x, aSeed.y, Z0 + u * ZL);
  p.z -= aEnd * uSpeed * mix(${RA.toFixed(3)}, ${CA.toFixed(3)}, streak); // the tail, upstream
  float edge = smoothstep(0.0, 0.12, u) * (1.0 - smoothstep(0.82, 1.0, u));
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float near = smoothstep(0.6, 2.5, -mv.z) * (1.0 - smoothstep(25.0, 45.0, -mv.z));
  vA = edge * near * mix(uDust, uStreak, streak) * mix(1.0, 0.35, aEnd); // brighter head, fading tail
  gl_Position = projectionMatrix * mv;
}`,fragmentShader:`
varying float vA;
void main() { gl_FragColor = vec4(vec3(0.85, 0.87, 0.9) * vA, 1.0); }`,transparent:!0,depthWrite:!1,blending:nh}),h=new pi(a,c);h.name="BodycamSpeedParticles",h.frustumCulled=!1,h.visible=!1,h.renderOrder=2,s.add(h);const u=Jo[1]-Jo[0];let d=NaN,p=0;return{update(g,_,f){const m=Number.isNaN(d)?0:g-d;d=g,Math.abs(m)<200&&(p=(p+m*o.flowGain)%u),h.visible=f>.01&&_>1,h.visible&&(l.uTravel.value=p,l.uSpeed.value=_*o.flowGain,l.uStreak.value=f*o.streakOpacity,l.uDust.value=f*o.dustOpacity)},dispose(){h.removeFromParent(),a.dispose(),c.dispose()}}}const DA={aces:uf,neutral:Dg,agx:Pg},gh=Math.PI/180;function LA(s,e,t,n,i){var S;const r=ze,a=s.renderer,o="/",l=[],c=new we(r.background);e.background=c,e.fog instanceof Ji&&(e.fog.color.copy(c),e.fog.near=r.fogNearM,e.fog.far=r.fogFarM);let h=null;e.traverse(M=>{M.isDirectionalLight&&M.name==="KeyLight"&&(h=M)});const u=h;u==null||u.color.setHex(r.keyColor),u&&(u.intensity=i.keyIntensity);let d=null;if(e.environmentIntensity=i.envIntensity,e.environmentRotation.set(0,i.envRotationDeg*gh,0),i.hdri!=="off"){const M=performance.now();new xA().setDataType(xn).loadAsync(`${o}assets/bodycam/hdri/${i.hdri}.hdr`).then(P=>{const U=UA(P,i.whiteBalance);u&&FA(u,U,i.envRotationDeg*gh),NA(P);const I=new ch(a),N=I.fromEquirectangular(P).texture;P.dispose(),I.dispose();const O=e.environment;e.environment=N,d&&(d.envMap=N,d.needsUpdate=!0),O&&O!==N&&O.dispose(),l.push(N),console.info(`Bodycam: HDRI ${i.hdri} ready in ${(performance.now()-M).toFixed(0)} ms (key at ${U.elevationDeg.toFixed(0)}° elevation)`)}).catch(P=>console.warn(`Bodycam: HDRI "${i.hdri}" unavailable, keeping the procedural studio`,P))}t&&OA(t.object3d,i.materials);const p=t&&i.ground!=="v2"?EA(t,u,i.ground,o):null,g=p!==null&&i.floor!=="grid"&&n!==null,_=e.getObjectByName("ContactShadow");if(_&&g)_.visible=!1;else if(t&&_&&i.materials!=="base"){const M=performance.now(),P=VA(a,e,t.object3d);if(P&&console.info(`Bodycam: contact shadow baked in ${(performance.now()-M).toFixed(0)} ms`),P){const U=_.material;U.map=P,U.opacity=1,U.needsUpdate=!0;const I=_.geometry.parameters;_.scale.set(r.aoSizeM[0]/I.width,r.aoSizeM[1]/I.height,1),l.push(P)}}let f=null;const m={uSpeed:{value:0},uYaw:{value:0},uShutter:{value:i.shutterS}};if(i.floor!=="grid"&&n){const M=new Gh,P=2*cl.halfExtentM+2*r.floorPeriodM,U=P/r.floorDetailM,I=Math.min(8,a.capabilities.getMaxAnisotropy()),N=(K,X)=>{const Z=M.load(`${o}assets/bodycam/floor/${K}`,void 0,void 0,()=>console.warn(`Bodycam: floor texture ${K} unavailable`));return Z.wrapS=Z.wrapT=Lr,Z.repeat.set(U,U),Z.anisotropy=I,X&&(Z.colorSpace=It),l.push(Z),Z},O=new si({color:r.floorTint,map:N("diff.jpg",!0),normalMap:N("nor.png",!1),roughnessMap:N("rough.png",!1),roughness:r.floorRoughness,metalness:0,envMapIntensity:r.floorEnv,normalScale:new Ae(r.floorNormalScale,r.floorNormalScale)});GA(O,m),g&&(p.patchFloor(O),O.envMap=e.environment,O.envMapRotation.copy(e.environmentRotation),O.envMapIntensity=r.ground.floorEnv*i.envIntensity,O.color.multiplyScalar(r.ground.floorAlbedoGain),d=O);const B=new ci(P,P);f=new St(B,O),f.name="BodycamConcrete",f.rotation.x=-Math.PI/2,f.position.y=-n.position.y+5e-4,f.receiveShadow=!0,n.add(f),l.push(B,O),(S=e.getObjectByName("StudioFloor"))==null||S.traverse(K=>{K.visible=!1}),n.traverse(K=>{var Z,ee;const X=(ee=(Z=K.material)==null?void 0:Z.uniforms)==null?void 0:ee.uOpacity;X&&(i.floor==="both"?X.value=r.floorGridOpacity:K.visible=!1)})}if(i.referenceSpheres){const M=new Af(.3,64,32),P=(t==null?void 0:t.materials.paint)??new fn;[new si({color:16777215,metalness:1,roughness:.02}),P,new si({color:13421772,metalness:0,roughness:.9}),new fn({color:328966,metalness:0,roughness:.3,clearcoat:.6,clearcoatRoughness:.05}),new si({color:11184810,metalness:1,roughness:.45})].forEach((I,N)=>{const O=new St(M,I);O.name="BodycamReference",O.position.set(1.7+.7*N,.3,.6),O.castShadow=!0,e.add(O),I!==P&&l.push(I)}),l.push(M)}const y=i.lens==="off"?null:r.lens[i.lens],b=a.capabilities.isWebGL2&&(a.extensions.has("EXT_color_buffer_float")||a.extensions.has("EXT_color_buffer_half_float"));y&&!b&&console.warn("Bodycam: no float render targets, lens pass off");const v=y&&b?jA({...y,samples:i.lensSamples},i.grain):null;v&&l.push(v);const R=DA[i.toneMap],E=i.ssao?IA(e,l):null,A=(M,P,U,I)=>{const N=M.toneMapping,O=M.toneMappingExposure;M.toneMapping=R,M.toneMappingExposure=i.exposure,E!=null&&E.ready?E.draw(M,U,I):v?v.draw(M,P,U,I):M.render(P,U),M.toneMapping=N,M.toneMappingExposure=O};s.setInsetDraw(e,A);const C=PA(e);return l.push(C),{fovTanScale:v?1+y.k:1,lensActive:v!==null,frame(M,P,U,I,N=0,O=0,B){const K=B?B.level*B.speed:0;if(m.uShutter.value=i.shutterS*(1+r.rush.floorShutterGain*K),C.update((B==null?void 0:B.travelM)??0,N,(B==null?void 0:B.level)??0),v==null||v.rush(K,(B==null?void 0:B.vpX)??.5,(B==null?void 0:B.vpY)??.5,I),f){const X=k0(M,P,U,r.floorPeriodM);f.position.x=X.offsetX,f.position.z=X.offsetZ,m.uSpeed.value=N,m.uYaw.value=O}p==null||p.update(),v==null||v.seed(I)},dispose(){s.setInsetDraw(e,null),f==null||f.removeFromParent(),p==null||p.dispose();for(const M of l)M.dispose()}}}function IA(s,e){const t={ready:!1,draw:()=>{}};return Promise.all([jl(()=>import("./EffectComposer-DmINUfsh.js"),__vite__mapDeps([0,1,2,3])),jl(()=>import("./RenderPass-CdvDyQf9.js"),__vite__mapDeps([4,2,3])),jl(()=>import("./GTAOPass-OHmj2MYv.js"),__vite__mapDeps([5,2,1,3])),jl(()=>import("./OutputPass-CC3cXSQo.js"),__vite__mapDeps([6,2,3]))]).then(([{EffectComposer:n},{RenderPass:i},{GTAOPass:r},{OutputPass:a}])=>{let o=null,l=null,c=0,h=0;t.draw=(u,d,p)=>{o||(o=new n(u),o.addPass(new i(s,d)),l=new r(s,d,p.w,p.h),l.updateGtaoMaterial({radius:.5,distanceExponent:1,thickness:1,scale:1,samples:16}),o.addPass(l),o.addPass(new a),e.push(o,l)),(p.w!==c||p.h!==h)&&(c=p.w,h=p.h,o.setPixelRatio(u.getPixelRatio()),o.setSize(c,h)),o.render()},t.ready=!0,console.info("Bodycam: GTAO comparison on (development only)")}).catch(n=>console.warn("Bodycam: GTAO unavailable",n)),t}function UA(s,e){const t=s.image,{width:n,height:i,data:r}=t;let a=0,o=0,l=0;for(let E=0;E<i;E++){const A=Math.cos(((E+.5)/i-.5)*Math.PI);for(let C=0;C<n;C++){const S=(E*n+C)*4;a+=r[S]*A,o+=r[S+1]*A,l+=r[S+2]*A}}const c=.2126*a+.7152*o+.0722*l,h=[a,o,l].map(E=>Math.pow(c/Math.max(E,1e-9),e)),u=1/(.2126*h[0]+.7152*h[1]+.0722*h[2]);for(let E=0;E<r.length;E+=4)r[E]*=h[0]*u,r[E+1]*=h[1]*u,r[E+2]*=h[2]*u;s.needsUpdate=!0;const d=E=>.2126*r[E]+.7152*r[E+1]+.0722*r[E+2],p=new Uint32Array(256),g=-10,_=14;for(let E=0;E<r.length;E+=4)p[Math.max(0,Math.min(255,Math.floor((Math.log2(d(E)+1e-9)-g)/(_-g)*256)))]++;let f=0,m=255;for(;m>0&&f<n*i*.002;m--)f+=p[m];const y=Math.pow(2,g+(m+1)/256*(_-g)),b=new L,v=new we(0,0,0);for(let E=0;E<i;E++){const A=(.5-(E+.5)/i)*Math.PI,C=Math.cos(A);for(let S=0;S<n;S++){const M=(E*n+S)*4,P=d(M);if(P<y)continue;const U=((S+.5)/n-.5)*2*Math.PI,I=P*C;b.x+=Math.cos(U)*C*I,b.y+=Math.sin(A)*I,b.z+=Math.sin(U)*C*I,v.r+=r[M]*C,v.g+=r[M+1]*C,v.b+=r[M+2]*C}}b.normalize();const R=Math.max(v.r,v.g,v.b,1e-9);return v.setRGB(v.r/R,v.g/R,v.b/R),{dir:b,color:v,elevationDeg:Math.asin(Math.max(-1,Math.min(1,b.y)))/gh}}function NA(s){const e=s.image;e.data=Uint16Array.from(e.data,t=>el.toHalfFloat(Math.min(t,65504))),s.type=Xn,s.needsUpdate=!0}function FA(s,e,t){const n=ze,i=e.dir.clone().applyAxisAngle(new L(0,1,0),t),r=Math.max(n.keyMinElevationDeg,Math.min(n.keyMaxElevationDeg,e.elevationDeg))*gh,a=Math.atan2(i.z,i.x);s.position.set(Math.cos(a)*Math.cos(r),Math.sin(r),Math.sin(a)*Math.cos(r)).multiplyScalar(10),s.target.position.set(0,0,0),s.target.updateMatrixWorld(),s.color.setHex(n.keyColor).lerp(e.color,.4)}function OA(s,e){if(e==="base")return;const t=new Set;let n=null;s.traverse(i=>{var a;const r=i;if(r.isMesh){if(e==="v2"&&(r.name.startsWith("Exhaust")||((a=r.parent)==null?void 0:a.name)==="Exhaust")){n??(n=new fn({name:"Bodycam_Exhaust",color:9209729,metalness:1,roughness:.32,envMapIntensity:1})),r.material=n;return}for(const o of Array.isArray(r.material)?r.material:[r.material])t.has(o)||(t.add(o),e==="v1"?kA(o):zA(o))}}),e==="v2"&&BA(s)}function BA(s){const e=d=>(d==null?void 0:d.name)==="GR86_WindowGlass",t=new L,n=new L,i=new L,r=new L,a=new L,o=new L,l=[];if(s.updateMatrixWorld(!0),s.traverse(d=>{const p=d;if(!p.isMesh)return;const g=Array.isArray(p.material)?p.material:[p.material],_=p.geometry,f=_.index?_.index.count:_.getAttribute("position").count,m=Array.isArray(p.material)&&_.groups.length?_.groups:[{start:0,count:f,materialIndex:0}];for(const y of m)e(g[y.materialIndex??0])&&l.push({mesh:p,start:y.start,count:Math.min(y.count,f-y.start)})}),!l.length)return;const c=(d,p,g)=>{const _=d.mesh.geometry,f=_.index?_.index.getX(p):p;return g.fromBufferAttribute(_.getAttribute("position"),f).applyMatrix4(d.mesh.matrixWorld)},h=new pn;for(const d of l)for(let p=d.start;p+2<d.start+d.count;p+=3)h.expandByPoint(c(d,p,t).add(c(d,p+1,n)).add(c(d,p+2,i)).divideScalar(3));h.getCenter(o);let u=0;for(const d of l){const p=d.mesh.geometry,g=p.index,_=p.getAttribute("position");for(let f=d.start;f+2<d.start+d.count;f+=3)if(c(d,f,t),c(d,f+1,n),c(d,f+2,i),r.subVectors(n,t).cross(a.subVectors(i,t)),a.copy(t).add(n).add(i).divideScalar(3).sub(o),!(r.dot(a)>=0))if(u++,g){const m=g.getX(f);g.setX(f+1,m),g.setX(f+2,m)}else t.fromBufferAttribute(_,f),_.setXYZ(f+1,t.x,t.y,t.z),_.setXYZ(f+2,t.x,t.y,t.z);g?g.needsUpdate=!0:_.needsUpdate=!0}console.info(`Bodycam: window glass drawn from its outer skin (${u} inner triangles dropped)`)}function kA(s){const e=s,t=s;switch(s.name){case"GR86_SilverPaint":t.color.setHex(12830668),t.metalness=.92,t.roughness=.38,t.clearcoat=1,t.clearcoatRoughness=.035,t.envMapIntensity=1;break;case"GR86_WindowGlass":t.color.setHex(329223),t.roughness=0,t.opacity=.9,t.envMapIntensity=1.15,t.specularIntensity=1;break;case"GR86_LensGlass":t.roughness=.015,t.envMapIntensity=1.25;break;case"tyre":e.metalness=0,e.roughness=.92,e.envMapIntensity=.35,e.color.setHex(11579568);break;case"rim":e.metalness=1,e.roughness=.3,e.envMapIntensity=1.1;break;case"disk":e.metalness=.9,e.roughness=.5,e.envMapIntensity=.8;break;case"Black_Color_CP":e.roughness=.08,e.envMapIntensity=1.1;break;case"Pastic_Ext":e.roughness=.72,e.envMapIntensity=.5;break;case"glass_Ligt":case"Light_Map":e.metalness=.55,e.roughness=.22,e.envMapIntensity=1.1;break}}function zA(s){const e=s,t=s;switch(t.isMeshPhysicalMaterial&&t.specularColor&&t.specularColor.setScalar(1),s.name){case"GR86_SilverPaint":t.color.setHex(12962254),t.metalness=.85,t.roughness=.2,t.clearcoat=1,t.clearcoatRoughness=.06,t.ior=1.5,t.envMapIntensity=1,t.specularIntensity=1,HA(t,.42);break;case"GR86_WindowGlass":t.color.setHex(197637),t.roughness=0,t.metalness=0,t.ior=1.52,t.opacity=.84,t.envMapIntensity=1,t.specularIntensity=1,t.side=Ti,Mg(t);break;case"GR86_LensGlass":t.roughness=.02,t.ior=1.58,t.envMapIntensity=1,t.specularIntensity=1,Mg(t);break;case"tyre":e.color.setScalar(2.6),e.metalness=0,e.roughness=1.15,e.envMapIntensity=1;break;case"rim":e.roughnessMap=null,e.roughness=.34,e.metalness=1,e.envMapIntensity=1,e.needsUpdate=!0;break;case"disk":e.roughness=1.7,e.metalness=1,e.envMapIntensity=1;break;case"Black_Color_CP":e.color.setHex(263173),e.roughness=.35,e.metalness=0,e.envMapIntensity=1,t.isMeshPhysicalMaterial&&(t.clearcoat=.8,t.clearcoatRoughness=.04);break;case"Pastic_Ext":e.color.setHex(2763565),e.roughness=.78,e.metalness=0,e.envMapIntensity=1;break;case"logos":e.roughness=1,e.envMapIntensity=1;break;case"mirror":e.roughness=.03;break;case"glass_Ligt":case"Light_Map":e.roughness=2.4,e.envMapIntensity=1;break;default:s.name.startsWith("Lamp_")&&(e.roughness=2.4,e.envMapIntensity=1)}}function HA(s,e){s.onBeforeCompile=t=>{t.uniforms.uFlop={value:e},t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float uFlop;`).replace("#include <lights_physical_fragment>",`{
  float nv = saturate(dot(normal, normalize(vViewPosition)));
  diffuseColor.rgb *= 1.0 - uFlop * (1.0 - pow(nv, 0.55));
}
#include <lights_physical_fragment>`)},s.customProgramCacheKey=()=>"bodycam-paint-flop",s.needsUpdate=!0}function Mg(s){s.premultipliedAlpha=!0,s.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>","gl_FragColor = vec4(totalSpecular / max(diffuseColor.a, 0.02) + totalDiffuse + totalEmissiveRadiance, diffuseColor.a);")},s.customProgramCacheKey=()=>"bodycam-glass",s.needsUpdate=!0}function GA(s,e){const t=ze,n=t.floorDetailM;s.onBeforeCompile=i=>{Object.assign(i.uniforms,e,{uPoolM:{value:t.floorPoolM},uPoolFloor:{value:t.floorPoolFloor}}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uSpeed, uYaw, uShutter;
varying vec2 vSmear;
varying vec2 vCarXZ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{
  vec4 w = modelMatrix * vec4(position, 1.0);
  vCarXZ = w.xz; // studio frame: the car at the origin facing −Z
  vec3 g = vec3(-uYaw * w.z, 0.0, uSpeed + uYaw * w.x) * uShutter; // ground motion relative to the car over the shutter
  vSmear = (transpose(mat3(modelMatrix)) * g).xy / ${n.toFixed(3)};  // into the plane's own uv units
}`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform float uPoolM, uPoolFloor;
varying vec2 vSmear;
varying vec2 vCarXZ;`).replace("#include <map_fragment>",`{
  vec2 uvA = vMapUv, sA = vSmear;
  vec2 uvB = vec2(-vMapUv.y, vMapUv.x) * ${(n/t.floorDetail2M).toFixed(4)}, sB = vec2(-sA.y, sA.x) * ${(n/t.floorDetail2M).toFixed(4)};
  vec3 ca = vec3(0.0), cb = vec3(0.0);
  for (int k = 0; k < 4; k++) {
    float f = (float(k) - 1.5) / 4.0;
    ca += texture2D(map, uvA + f * sA).rgb; cb += texture2D(map, uvB + f * sB).rgb;
  }
  float m = texture2D(roughnessMap, vMapUv * ${(n/t.floorPeriodM).toFixed(4)}).g;
  vec3 c = mix(ca, cb, smoothstep(0.64, 0.72, m)) * 0.25 * (0.8 + 0.4 * smoothstep(0.6, 0.76, m));
  c = mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, 0.22);
  float r = length(vCarXZ) / uPoolM;
  diffuseColor.rgb *= c * mix(uPoolFloor, 1.0, exp(-r * r));
}`)},s.customProgramCacheKey=()=>"bodycam-concrete"}function VA(s,e,t){const n=ze,[i,r]=n.aoSizeM,a=128,o=Math.round(a*r/i),l=new Hl(-i/2,i/2,r/2,-r/2,.001,2);l.up.set(0,0,-1),l.position.set(0,-.005,0),l.lookAt(0,1,0),l.updateMatrixWorld();const c=new dn({vertexShader:"varying float vY; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vY = w.y; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"varying float vY; void main() { if (vY < 0.012) discard; float o = 1.0 - smoothstep(0.0, 0.5, vY); gl_FragColor = vec4(o, o, o, 1.0); }",side:2}),h=new ai(a,o),u={target:s.getRenderTarget(),override:e.overrideMaterial,bg:e.background,fog:e.fog,tm:s.toneMapping},d=[];e.traverse(v=>{v.visible&&!WA(v,t)&&(v.isMesh||v.isSprite)&&(v.visible=!1,d.push(v))});const p=new Uint8Array(a*o*4);t.updateMatrixWorld(!0);try{e.overrideMaterial=c,e.background=new we(0),e.fog=null,s.setRenderTarget(h),s.clear(),s.render(e,l),s.readRenderTargetPixels(h,0,0,a,o,p)}catch(v){return console.warn("Bodycam: contact shadow bake failed, keeping the default",v),null}finally{s.setRenderTarget(u.target),e.overrideMaterial=u.override,e.background=u.bg,e.fog=u.fog;for(const v of d)v.visible=!0;h.dispose(),c.dispose()}const g=new Float32Array(a*o);for(let v=0;v<o;v++)for(let R=0;R<a;R++)g[v*a+R]=p[(v*a+(a-1-R))*4]/255;const _=(v,R)=>{let E=Float32Array.from(v),A=new Float32Array(a*o);for(let C=0;C<3;C++)for(const S of[!0,!1]){const M=S?a:o,P=S?o:a;for(let U=0;U<P;U++){const I=O=>E[S?U*a+Math.min(M-1,Math.max(0,O)):Math.min(M-1,Math.max(0,O))*a+U];let N=0;for(let O=-R;O<=R;O++)N+=I(O);for(let O=0;O<M;O++)A[S?U*a+O:O*a+U]=N/(2*R+1),N+=I(O+R+1)-I(O-R)}[E,A]=[A,E]}return E},f=_(g,1),m=_(g,7),y=new Uint8Array(a*o*4);for(let v=0;v<a*o;v++){const R=Math.min(1,f[v]*1.3),E=Math.min(1,m[v]*1.6);y[v*4+3]=Math.round(255*(1-(1-n.aoTight*R*R)*(1-n.aoBroad*E)))}const b=new kh(y,a,o);return b.magFilter=Rt,b.minFilter=Rt,b.needsUpdate=!0,b}const WA=(s,e)=>{for(let t=s;t;t=t.parent)if(t===e)return!0;return!1},XA=(s,e)=>1+e*(.6*Math.sin(s*.71+1.3)+.3*Math.sin(s*1.93+.4)+.1*Math.sin(s*5.3));function $A(s,e){const n=Math.floor(s/11),i=Math.sin(n*127.1+311.7)*43758.5453%1,r=Math.abs(i),a=1+r*8,o=s-n*11-a,l=.9;return o<0||o>l?0:e*(.5+.5*r)*Math.sin(Math.PI*o/l)}function jA(s,e){const t=new ai(2,2,{type:Xn,samples:s.samples??4,minFilter:Rt,magFilter:Rt,depthBuffer:!0}),n=new dn({uniforms:{tScene:{value:t.texture},uRes:{value:new Ae(2,2)},uK:{value:s.k},uVig:{value:s.vignette},uCa:{value:s.ca},uSoft:{value:s.soft},uGrain:{value:e?s.grain:0},uSeed:{value:0},uChroma:{value:s.chroma},uVeil:{value:s.veil},uSmudge:{value:s.smudge},uJello:{value:e?s.jello:0},uExpo:{value:1},uDefocus:{value:0},uRush:{value:0},uVp:{value:new Ae(.5,.5)},uTime:{value:0},uRadial:{value:ze.rush.radialBlur},uWind:{value:ze.rush.wind},uCaRush:{value:ze.rush.caGain},uShake:{value:ze.rush.shakeBlurPx},uShakeBase:{value:ze.rush.shakeBlurBasePx},uGrainRush:{value:ze.rush.grainGain},uCaCentre:{value:ze.rush.caCentre}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
uniform sampler2D tScene;
uniform vec2 uRes;
uniform float uK, uVig, uCa, uSoft, uGrain, uSeed, uRush, uTime, uRadial, uWind, uCaRush, uShake, uShakeBase, uGrainRush, uCaCentre;
uniform float uChroma, uVeil, uSmudge, uJello, uExpo, uDefocus;
uniform vec2 uVp;
varying vec2 vUv;
float hash(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float vnoise(vec2 x) {                                  // value noise for the static smudge (fixed to the glass)
  vec2 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(vec3(i, 7.0)), hash(vec3(i + vec2(1, 0), 7.0)), f.x),
             mix(hash(vec3(i + vec2(0, 1), 7.0)), hash(vec3(i + 1.0, 7.0)), f.x), f.y);
}
vec3 tap(vec2 uv) { return texture2D(tScene, clamp(uv, 0.5 / uRes, 1.0 - 0.5 / uRes)).rgb; }
void main() {
  float aspect = uRes.x / uRes.y;
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);            // square units, y half-height 0.5
  float R2 = 0.25 * (aspect * aspect + 1.0);            // squared half-diagonal: r2 = 1 at the corners
  float r2 = dot(p, p) / R2;
  vec2 q = p * (1.0 + uK * r2) / (1.0 + uK);            // barrel; the corners map to the corners (no black edge)
  vec2 uv = q / vec2(aspect, 1.0) + 0.5;
  if (uRush > 0.002) {                                  // full throttle: wind turbulence, strongest at the edges
    uv += uRush * uWind * r2 * vec2(sin(uv.y * 37.0 + uTime * 9.0) + 0.5 * sin(uv.y * 83.0 - uTime * 14.0),
                                    sin(uv.x * 29.0 + uTime * 7.0));
  }
  if (uJello > 0.0) {                                   // rolling shutter: rows read out in turn, so vibration bends verticals
    float ph = uTime * 6.2831 * 3.5 + vUv.y * 0.7;
    uv.x += uJello * (0.2 + uRush) * (sin(ph) + 0.4 * sin(ph * 2.3 + 1.7)) / uRes.x;
  }
  // A fingerprint on the front element: two octaves of value noise, off-centre, mostly in the lower left and the edges.
  vec2 sp = vUv * vec2(aspect, 1.0);
  float smudge = uSmudge * smoothstep(0.55, 0.85, 0.65 * vnoise(sp * 3.0 + 4.1) + 0.35 * vnoise(sp * 7.0 - 2.3))
               * (0.35 + 0.65 * smoothstep(0.1, 0.9, r2 + 0.4 * (1.0 - vUv.x) * (1.0 - vUv.y)));
  vec2 dirPx = normalize(p + 1e-6) / uRes;              // one pixel, radially
  vec2 ca = dirPx * uCa * (r2 + uCaCentre * uRush) * (1.0 + uCaRush * uRush); // full throttle widens them, toward the centre too
  vec3 col = vec3(tap(uv + ca).r, tap(uv).g, tap(uv - ca).b);
  if (uSoft > 0.0) {                                    // softness: a 4-tap blur growing with r2, focus hunting and the smudge
    vec2 o = (uSoft * r2 * 1.5 + uDefocus + 2.5 * smudge) / uRes;
    vec3 blur = 0.25 * (tap(uv + o) + tap(uv - o) + tap(uv + vec2(o.x, -o.y)) + tap(uv + vec2(-o.x, o.y)));
    col = mix(col, blur, clamp(r2 * 0.9 + 0.5 * uDefocus + 0.8 * smudge, 0.0, 0.85));
    col += blur * (uVeil + 0.25 * smudge);              // veiling glare: scattered light lifts the blacks and haloes the highlights
  }
  if (uRush > 0.002) {                                  // full throttle: radial blur from the vanishing point, edges only (5 taps)
    vec2 d = (uv - uVp) * uRush * uRadial * smoothstep(0.12, 1.0, r2);
    vec3 acc = col;
    for (int k = 1; k <= 5; k++) acc += tap(uv - d * float(k) / 5.0);
    col = acc / 6.0;
  }
  {                                                     // shake blur everywhere, the car included: the handheld lens moving
    float a = uTime * 23.0 + 2.0 * sin(uTime * 7.3);    // during the exposure, along a direction that wanders; more floored
    vec2 o = vec2(cos(a), sin(a)) * (uShakeBase + uRush * uShake) / uRes;
    vec3 sb = 0.25 * (tap(uv + o) + tap(uv - o) + tap(uv + 0.5 * o) + tap(uv - 0.5 * o));
    col = mix(col, sb, 0.45 + 0.4 * uRush);
  }
  col *= (1.0 - uVig * pow(r2, 1.6)) * uExpo;           // optical falloff toward the corners; auto-exposure hunting
  if (uGrain > 0.0) {                                   // sensor noise, relative, so it shows more in the shadows once tone mapped
    float n = hash(vec3(gl_FragCoord.xy, uSeed)) + hash(vec3(gl_FragCoord.yx + 17.0, uSeed + 3.0)) - 1.0;
    vec3 nc = vec3(hash(vec3(gl_FragCoord.xy, uSeed + 5.0)), hash(vec3(gl_FragCoord.xy + 31.0, uSeed + 9.0)), 0.0);
    nc.z = 1.0 - 0.5 * (nc.x + nc.y);                   // colour noise that roughly keeps the luminance
    vec3 nv = n + uChroma * 1.4 * (nc - 0.5);
    float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col *= 1.0 + nv * uGrain * (1.0 + uGrainRush * uRush) * (1.0 + 1.5 * (1.0 - smoothstep(0.0, 0.25, lum)));
  }
  gl_FragColor = vec4(max(col, 0.0), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,depthTest:!1,depthWrite:!1}),i=new St(new ci(2,2),n);i.frustumCulled=!1;const r=new vl,a=new Hl(-1,1,1,-1,0,1);r.add(i);const o=n.uniforms,l=e,c={type:Xn,minFilter:Rt,magFilter:Rt,depthBuffer:!1},h={a:new ai(2,2,c),b:new ai(2,2,c)},u={tCur:{value:t.texture},tPrev:{value:h.a.texture},uKeep:{value:0}},d=new dn({uniforms:u,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
uniform sampler2D tCur, tPrev;
uniform float uKeep;
varying vec2 vUv;
void main() { gl_FragColor = vec4(mix(texture2D(tCur, vUv).rgb, texture2D(tPrev, vUv).rgb, uKeep), 1.0); }`,depthTest:!1,depthWrite:!1}),p=new vl,g=new St(i.geometry,d);g.frustumCulled=!1,p.add(g);let _=!1,f=performance.now();return{rush(m,y,b,v){o.uRush.value=m,o.uVp.value.set(y,b),o.uTime.value=v%1e3},seed(m){o.uSeed.value=Math.floor(m*30)%4096,l&&(o.uExpo.value=XA(m,s.breathe),o.uDefocus.value=$A(m,s.hunt))},draw(m,y,b,v){const R=m.getPixelRatio(),E=Math.max(2,Math.round(v.w*R)),A=Math.max(2,Math.round(v.h*R));(t.width!==E||t.height!==A)&&(t.setSize(E,A),h.a.setSize(E,A),h.b.setSize(E,A),o.uRes.value.set(E,A),_=!1),m.setRenderTarget(t),m.render(y,b);const C=performance.now(),S=Math.min(.1,(C-f)/1e3),M=o.uRush.value*ze.rush.shutterDrag;f=C,M>.01?(u.tCur.value=t.texture,u.tPrev.value=h.a.texture,u.uKeep.value=_?Math.pow(M,S*60):0,m.setRenderTarget(h.b),m.render(p,a),[h.a,h.b]=[h.b,h.a],n.uniforms.tScene.value=h.a.texture,_=!0):_&&(n.uniforms.tScene.value=t.texture,_=!1),m.setRenderTarget(null),m.render(r,a)},dispose(){t.dispose(),h.a.dispose(),h.b.dispose(),d.dispose(),n.dispose(),i.geometry.dispose()}}}function YA(s){s.updateWorldMatrix(!0,!0);const e=new $e().copy(s.matrixWorld).invert(),t=new L,n=[];if(s.traverse(a=>{const o=a.isMesh?a.geometry:null,l=o==null?void 0:o.attributes.position;if(l)for(let c=0;c<l.count;c++)n.push(t.fromBufferAttribute(l,c).applyMatrix4(a.matrixWorld).clone())}),!n.length)return[];const i=Math.max(...n.map(a=>a.z)),r=n.filter(a=>a.z>i-.03);return[-1,1].flatMap(a=>{const o=r.filter(c=>Math.sign(c.x)===a);return o.length?[o.reduce((c,h)=>c.add(h),new L).divideScalar(o.length).applyMatrix4(e)]:[]})}function qA(s,e){const t=YA(e);if(!t.length)return null;const n=ze.smoke,i=n.count,r=new Float32Array(i*3),a=new Float32Array(i*3),o=new Float32Array(i),l=new Float32Array(i),c=new Float32Array(i),h=new Float32Array(i),u=new Float32Array(i),d=new Float32Array(i),p=new Ut,g=new pt(r,3),_=new pt(u,1),f=new pt(d,1);p.setAttribute("position",g),p.setAttribute("aSize",_),p.setAttribute("aAlpha",f);const m=new dn({uniforms:{uColor:{value:new L(...n.color)},uMaxPx:{value:n.maxPx},uHalfPx:{value:200*(globalThis.devicePixelRatio||1)}},vertexShader:`
attribute float aSize, aAlpha;
uniform float uMaxPx, uHalfPx;
varying float vA;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = min(uMaxPx, aSize * projectionMatrix[1][1] * uHalfPx / -mv.z);
  vA = aAlpha;
  gl_Position = projectionMatrix * mv;
}`,fragmentShader:`
uniform vec3 uColor;
varying float vA;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r2 = dot(c, c) * 4.0;
  float a = vA * exp(-r2 * 2.5) * (1.0 - r2);  // a soft Gaussian puff, nothing at the sprite's edge
  if (a < 0.004) discard;
  gl_FragColor = vec4(uColor, a);
}`,transparent:!0,depthWrite:!1,blending:Rr}),y=new n0(p,m);y.name="BodycamExhaustSmoke",y.frustumCulled=!1,y.renderOrder=1,s.add(y);let b=0,v=0,R=!1,E=5369127,A=0,C=0;const S=()=>(E=E*1664525+1013904223>>>0)/4294967296,M=t.map(()=>new L),P=(N,O,B,K,X=0)=>{const Z=b;b=(b+1)%i,r[Z*3]=N.x+(S()-.5)*(.02+X),r[Z*3+1]=N.y+(S()-.5)*(.02+.5*X),r[Z*3+2]=N.z+S()*X,a[Z*3]=(S()-.5)*(.4+2*X),a[Z*3+1]=.15+S()*.25,a[Z*3+2]=O*(.8+.4*S()),o[Z]=0,l[Z]=(n.lifeS+(n.stillLifeS-n.lifeS)*A)*(.7+.6*S()),c[Z]=K*(.8+.4*S()),h[Z]=B};let U=0;return{get live(){return U},update(N,O){if(!(N>0))return;const B=Math.min(N,.1);A=1-Math.min(1,O.speedMps/n.stillMps),e.updateWorldMatrix(!0,!1),t.forEach((ue,We)=>M[We].copy(ue).applyMatrix4(e.matrixWorld));const K=Math.min(1,Math.max(0,O.rpm/7e3)),X=Math.min(1,O.throttle*(.4+.6*K)+.25*Math.max(0,O.lonAccelMps2)/4)*O.freshness;C+=(Math.min(1,Math.max(0,O.throttle))-C)*(1-Math.exp(-B/n.pushS));const Z=([ue,We])=>ue+(We-ue)*C,ee=Z(n.exitMps),ae=O.rpm>=50;ae||(v=0),v+=B*(n.idleRate+(n.stillRate-n.idleRate)*A+n.workRate*X)*O.freshness*(ae?1:0);const de=n.idleAlpha+(n.workAlpha-n.idleAlpha)*Math.min(1,Math.max(0,O.throttle)),Pe=de+(n.shiftAlpha-de)*A;for(;v>=1;){v-=1;for(const ue of M)P(ue,ee,Pe,n.sizeM*(1+(n.stillSize-1)*A))}if(ae&&R&&!O.clutch&&O.speedMps>2&&O.freshness>.5)for(let ue=0;ue<n.shiftPuff;ue++)for(const We of M)P(We,ee*(.8+.8*S()),n.shiftAlpha,n.sizeM*1.6,.25);R=O.clutch;const z=O.speedMps*Z(n.airShare),ne=1-Math.exp(-B/n.dragS),pe=n.riseMps2+(n.stillRiseMps2-n.riseMps2)*A,se=Math.max(...M.map(ue=>ue.z))+Z(n.behindM);U=0;for(let ue=0;ue<i;ue++){if(h[ue]===0){d[ue]=0;continue}const We=o[ue]+B,ge=ue*3;o[ue]=We;const gt=a[ge]*(1-ne),ot=a[ge+1]+pe*B-a[ge+1]*ne*.3,Xe=a[ge+2]+(z-a[ge+2])*ne;a[ge]=gt,a[ge+1]=ot,a[ge+2]=Xe;const F=r[ge+2]+Xe*B;r[ge]=r[ge]+gt*B,r[ge+1]=r[ge+1]+ot*B,r[ge+2]=F;const Ct=We/l[ue],qe=1-Math.min(1,Math.max(0,(F-(se-1.5))/1.5));if(Ct>=1||qe<=0){h[ue]=0,d[ue]=0;continue}d[ue]=h[ue]*Math.min(1,We/.06)*(1-Ct)*(1-Ct)*qe,u[ue]=c[ue]+n.growMps*We,U++}g.needsUpdate=!0,_.needsUpdate=!0,f.needsUpdate=!0,y.visible=U>0},reset(){h.fill(0),d.fill(0),v=0,C=0,U=0,f.needsUpdate=!0,y.visible=!1},dispose(){y.removeFromParent(),p.dispose(),m.dispose()}}}const Ft={displacementL:2.387,ve:.85,afr:14.7,gPerGal:2819,cutPedalPct:1,cutRpm:1300,cutMph:5,maxMpg:99,usdPerGal:5,tame:{pedalPct:45,rpm:3500,accelG:.2},streakStepS:20,maxMult:5,smoothS:2,breakShowS:2.5},KA=.287;function ZA(s){if(s.rpm===void 0||s.manifoldKpa===void 0)return;if(s.pedalPct!==void 0&&s.pedalPct<Ft.cutPedalPct&&s.rpm>Ft.cutRpm&&(s.speedMph??0)>Ft.cutMph)return 0;const e=(s.intakeC??25)+273.15;return s.manifoldKpa*Ft.displacementL*(s.rpm/120)*Ft.ve/(KA*e)/Ft.afr}function yg(s,e){return s<=0?0:e<=0?Ft.maxMpg:Math.min(Ft.maxMpg,s/(e*3600/Ft.gPerGal))}function JA(s){const e=Ft.tame;if(s.lonG!==void 0&&s.lonG<-.3)return"HARD STOP";if((s.pedalPct??0)>e.pedalPct||(s.lonG??0)>e.accelG)return"HARD LAUNCH";if((s.rpm??0)>e.rpm)return"HIGH RPM"}var Wi,Xi;class qu{constructor(){ie(this,"miles",0);ie(this,"gallons",0);ie(this,"points",0);ie(this,"streakS",0);ie(this,"bestStreakS",0);ie(this,"breaks",0);ie(this,"coasting",!1);ie(this,"lastBreak");W(this,Wi);W(this,Xi)}get mult(){return Math.min(Ft.maxMult,1+Math.floor(this.streakS/Ft.streakStepS))}get instMpg(){return x(this,Wi)===void 0||x(this,Xi)===void 0?void 0:yg(x(this,Xi),x(this,Wi))}get avgMpg(){return this.miles<.1||this.gallons<=0?void 0:Math.min(Ft.maxMpg,this.miles/this.gallons)}get costUsd(){return this.gallons*Ft.usdPerGal}get progress(){return this.mult>=Ft.maxMult?1:this.streakS%Ft.streakStepS/Ft.streakStepS}step(e,t){const n=ZA(t),i=t.speedMph;if(!(e>0)||n===void 0||i===void 0)return;this.coasting=n===0;const r=1-Math.exp(-e/Ft.smoothS);H(this,Wi,x(this,Wi)===void 0?n:x(this,Wi)+(n-x(this,Wi))*r),H(this,Xi,x(this,Xi)===void 0?i:x(this,Xi)+(i-x(this,Xi))*r);const a=i*e/3600;this.miles+=a,this.gallons+=n*e/Ft.gPerGal,this.lastBreak&&(this.lastBreak.ageS+=e,this.lastBreak.ageS>Ft.breakShowS&&(this.lastBreak=void 0));const o=JA(t);if(o){this.streakS>=Ft.streakStepS&&(this.breaks++,this.lastBreak={reason:o,ageS:0}),this.streakS=0;return}i>3&&(this.streakS+=e),this.bestStreakS=Math.max(this.bestStreakS,this.streakS),this.points+=a*yg(i,n)*this.mult}}Wi=new WeakMap,Xi=new WeakMap;function QA(s,e){return{session:e,miles:s.miles,gallons:s.gallons,points:s.points}}function eR(s,e,t){const n=e,i=r=>typeof r=="number"&&Number.isFinite(r)&&r>=0;return!n||n.session!==t||!i(n.miles)||!i(n.gallons)||!i(n.points)?!1:(s.miles+=n.miles,s.gallons+=n.gallons,s.points+=n.points,!0)}function tR(s){const e=document.createElement("span");return e.className="oem-live-can",e.dataset.state="none",e.textContent="CAN --",s.appendChild(e),{update(t){e.textContent!==t.label&&(e.textContent=t.label),e.dataset.state!==t.state&&(e.dataset.state=t.state)}}}function nR(s){const e=document.createElement("div");e.className="oem-eco",e.innerHTML=`
    <span class="oem-eco-mult"><i>ECO</i><b data-e="mult">×1</b><span class="oem-eco-streak"><span data-e="streak"></span></span></span>
    <span class="oem-eco-live"><i>LIVE</i><b data-e="inst">--</b><small data-e="unit">mpg</small><span class="oem-eco-bar"><span data-e="bar"></span></span></span>
    <span><i>SESSION AVG</i><b data-e="avg">--</b><small>mpg</small></span>
    <span><i>COST</i><b data-e="cost">$0.00</b></span>
    <span><b data-e="pts">0</b><small>PTS</small></span>
    <em data-e="lost"></em>`,s.appendChild(e);const t=r=>e.querySelector(`[data-e="${r}"]`),n=(r,a)=>{const o=t(r);o.textContent!==a&&(o.textContent=a)},i=(r,a)=>{const o=t(r);o.style.getPropertyValue("--f")!==a&&o.style.setProperty("--f",a)};return{update(r,a){const o=r.instMpg,l=r.avgMpg;n("inst",r.coasting?"COAST":o===void 0?"--":o>=Ft.maxMpg?"99+":o.toFixed(1));const c=r.coasting?"hidden":"";t("unit").style.visibility!==c&&(t("unit").style.visibility=c),i("bar",o===void 0?"0":Math.min(1,o/50).toFixed(3));const h=r.coasting?"high":o===void 0?"none":o<20?"low":o<30?"mid":"high";e.dataset.tier!==h&&(e.dataset.tier=h),n("mult",`×${r.mult}`),i("streak",r.progress.toFixed(3)),n("avg",l===void 0?"--":l.toFixed(1)),n("cost","$"+r.costUsd.toFixed(2)),n("pts",Math.floor(r.points).toLocaleString("en-US")),n("lost",r.lastBreak?`STREAK LOST · ${r.lastBreak.reason}`:""),e.toggleAttribute("data-stale",!a)}}}function iR(s){const e=document.createElement("div");e.className="oem-eco oem-simple",e.innerHTML=`
    <span><b></b><small>miles</small></span>
    <span><b></b><small>mpg</small></span>
    <span><b></b></span>
    <span><b></b></span>`,s.appendChild(e);const t=[...e.querySelectorAll("b")];return{update(n,i,r){[n.miles.toFixed(1),Ki(n.avgMpg,1),i.gear??En,i.rpm===void 0?En:String(Math.round(i.rpm))].forEach((o,l)=>{t[l].textContent!==o&&(t[l].textContent=o)});const a=(i.rpm??0)>7e3?"red":(i.rpm??0)>5e3?"caution":"";e.dataset.rpm!==a&&(e.dataset.rpm=a),e.toggleAttribute("data-stale",!r)}}}var wr;class sR{constructor(){W(this,wr)}get id(){return x(this,wr)}observe(e){if(typeof e!="string"||!/^[A-Za-z0-9_-]{1,32}$/.test(e))return!1;const t=x(this,wr)!==void 0&&x(this,wr)!==e;return H(this,wr,e),t}}wr=new WeakMap;const sf=3e7,Ku=2e6,rR=4e6,rf=25e5,aR=2e7,oR=1e7,Sg=25e4,lR=8e4,cR=5e6,hR=15e4,uR=.6,bg=Gl.find(s=>s.name==="cruiseCancelButton");function Eg(s,e){return xl.has(s)&&e<16||s===bg.id&&e===bg.start}function dR(s,e){var t;return(t=Gl.find(n=>n.id===s&&e>=n.start&&e<n.start+n.length))==null?void 0:t.name}const Zu=s=>`B${s>>3}.${s&7}`;var Vn,go,ti,Tr,nn,$i,_o,vo,xo,Ar,Mo,yo,So,bo,xi,Bs,qn,af,q0,K0,of;class fR{constructor(){W(this,qn);W(this,Vn,"idle");W(this,go,new Map);W(this,ti,[]);W(this,Tr);W(this,nn,0);W(this,$i,0);W(this,_o,new Map);W(this,vo,new Set);W(this,xo,0);W(this,Ar,new Map);W(this,Mo,new Set);W(this,yo,0);W(this,So,0);W(this,bo,0);W(this,xi);W(this,Bs,null)}get phase(){return x(this,Vn)}get result(){return x(this,Bs)}get baselineUs(){return x(this,Tr)===void 0?0:Math.min(sf,x(this,nn)-x(this,Tr))}get recording(){return{elapsedUs:x(this,Vn)==="recording"?x(this,nn)-x(this,$i):0,novelChanges:x(this,So),quietForUs:x(this,xi)===void 0?void 0:x(this,nn)-x(this,xi)}}reset(){H(this,Vn,"idle"),x(this,go).clear(),H(this,ti,[]),H(this,Tr,void 0),H(this,Bs,null)}start(){if(x(this,Vn)==="recording")return!1;H(this,Vn,"recording"),H(this,Bs,null),H(this,$i,x(this,nn)),H(this,xo,this.baselineUs);const e=Math.max(1,x(this,xo)/1e6),t=new Map;H(this,vo,new Set);for(const n of x(this,ti)){for(const[i,r]of n.counts)t.set(i,(t.get(i)??0)+r);for(const i of n.ids)x(this,vo).add(i)}return H(this,_o,new Map([...t].map(([n,i])=>[n,i/e]))),H(this,Ar,new Map),H(this,Mo,new Set),H(this,yo,0),H(this,So,0),H(this,xi,void 0),H(this,bo,x(this,$i)+Sg),!0}cancel(){H(this,Vn,"idle"),H(this,Bs,null)}addFrame(e,t,n){H(this,nn,Math.max(x(this,nn),e)),x(this,Tr)??H(this,Tr,e);const i=x(this,go).get(t),r=Math.min(8,n.length),a=new Uint8Array(8);a.set(n.subarray(0,r)),x(this,go).set(t,a);const o=x(this,Vn)==="recording";o&&(ss(this,yo)._++,x(this,Mo).add(t));const l=o?null:nt(this,qn,q0).call(this,e);if(l==null||l.ids.add(t),!i){if(o)for(let c=0;c<64;c++)Eg(t,c)||nt(this,qn,af).call(this,t,c,a[c>>3]>>(c&7)&1);return}for(let c=0;c<8;c++){const h=i[c]^a[c];if(h)for(let u=0;u<8;u++){if(!(h>>u&1))continue;const d=c*8+u;if(Eg(t,d))continue;const p=t*64+d;if(l){l.counts.set(p,(l.counts.get(p)??0)+1);continue}nt(this,qn,af).call(this,t,d,i[c]>>u&1).toggles.push(e),x(this,_o).has(p)||ss(this,So)._++}}}tick(e){if(H(this,nn,Math.max(x(this,nn),e)),x(this,Vn)!=="recording")return!1;const t=x(this,nn)-x(this,$i);if(x(this,nn)>=x(this,bo)){H(this,bo,x(this,nn)+Sg);const i=nt(this,qn,of).call(this).candidates[0];H(this,xi,i&&i.presses>=2&&i.score>=.25?i.edges[i.edges.length-1].timeUs:void 0)}return x(this,xi)!==void 0&&t>=rR&&x(this,nn)-x(this,xi)>=rf||t>=aR||x(this,xi)===void 0&&t>=oR?(nt(this,qn,K0).call(this),!0):!1}}Vn=new WeakMap,go=new WeakMap,ti=new WeakMap,Tr=new WeakMap,nn=new WeakMap,$i=new WeakMap,_o=new WeakMap,vo=new WeakMap,xo=new WeakMap,Ar=new WeakMap,Mo=new WeakMap,yo=new WeakMap,So=new WeakMap,bo=new WeakMap,xi=new WeakMap,Bs=new WeakMap,qn=new WeakSet,af=function(e,t,n){const i=e*64+t;let r=x(this,Ar).get(i);return r||(r={initial:n,toggles:[]},x(this,Ar).set(i,r)),r},q0=function(e){const t=Math.floor(e/1e6);let n=x(this,ti)[x(this,ti).length-1];if(!n||n.second!==t){n={second:t,counts:new Map,ids:new Set},x(this,ti).push(n);const i=sf/1e6;for(;x(this,ti).length&&x(this,ti)[0].second<=t-i;)x(this,ti).shift()}return n},K0=function(){const{candidates:e,verdict:t}=nt(this,qn,of).call(this);H(this,Bs,{startUs:x(this,$i),endUs:x(this,nn),baselineUs:x(this,xo),frames:x(this,yo),candidates:e,newIds:[...x(this,Mo)].filter(n=>!x(this,vo).has(n)).sort((n,i)=>n-i),verdict:t}),H(this,Vn,"done")},of=function(){const e=x(this,nn),t=Math.max(.001,(e-x(this,$i))/1e6),n=new Map;for(const[h,u]of x(this,Ar)){if(!u.toggles.length)continue;const d=Math.floor(h/64),p=h%64,g=`${d}|${u.toggles.join(",")}`,_=n.get(g)??{id:d,bits:[],tracks:[]};_.bits.push(p),_.tracks.push(u),n.set(g,_)}const i=[...n.values()].map(h=>{const u=h.bits.map((I,N)=>[I,h.tracks[N]]).sort((I,N)=>I[0]-N[0]),d=u.map(([I])=>I),p=I=>u.reduce((N,[,O],B)=>N|(O.initial+I&1)<<B,0),g=p(0),f=u[0][1].toggles.map((I,N)=>({timeUs:I,value:p(N+1)}));let m=0,y=g,b=0,v=0,R=0;for(const I of f){if(y===g&&I.value!==g)m++,b=I.timeUs;else if(y!==g&&I.value===g){const N=I.timeUs-b;v++,N>=lR&&N<=cR&&R++}y=I.value}const E=Math.max(...d.map(I=>x(this,_o).get(h.id*64+I)??0)),A=y===g,C=1/(1+3*E*t),S=m>30?.3:m>=4?1:m===3?.9:m===2?.75:m===1?.5:.1,M=v?.3+.7*(R/v):1,P=C*S*M*(A?1:.7),U=d.map(I=>dR(h.id,I)).find(I=>I!==void 0);return{id:h.id,bits:d,rest:g,presses:m,edges:f,baselineRate:E,backToRest:A,score:P,...U&&{known:U}}});i.sort((h,u)=>u.score-h.score||h.bits.length-u.bits.length||h.id-u.id||h.bits[0]-u.bits[0]);const r=i[0],a=h=>!!r&&h!==r&&h.presses===r.presses&&h.presses>0&&h.edges.length===r.edges.length&&h.edges.every((u,d)=>Math.abs(u.timeUs-r.edges[d].timeUs)<=hR),o=i.map(h=>({...h,sameAsTop:a(h)})),l=r&&o.slice(1).find(h=>!h.sameAsTop&&h.score>=r.score*.8),c=!r||r.score<.25?"none":r.score>=uR&&!l?"found":"unsure";return{candidates:o,verdict:c}};function pR(s=6e5,e=1e6){let t=null,n=null,i,r=[];return{update(a,o,l){t!==null&&a<t&&(i=void 0,r=[],n=null),t=a,l===!0&&(n=a,r=[]);const c=i===!1&&o===!0;return o!==void 0&&(i=o),r.length&&a-r[r.length-1]>s&&(r=[]),c?l!==!1||n!==null&&a-n<e?(r=[],!1):r.push(a)===2?(r=[],!0):!1:!1}}}const wg=6;function mR(s,e,t){const n=document.createElement("section");n.className="cd-view",n.innerHTML=`
    <div class="cd-state" data-phase="idle">
      <i data-s="phase">READY</i>
      <b data-s="big">CANCEL × 2</b>
      <p data-s="hint"></p>
      <div class="cd-meter"><span data-s="meter"></span></div>
      <dl class="cd-kv">
        <dt>BASELINE</dt><dd data-s="base">--</dd>
        <dt>ELAPSED</dt><dd data-s="elapsed">--</dd>
        <dt>NEW CHANGES</dt><dd data-s="novel">--</dd>
        <dt>ENDS IN</dt><dd data-s="ends">--</dd>
      </dl>
      <small class="cd-keys">${t}</small>
    </div>
    <div class="cd-result" data-verdict="empty">
      <div class="cd-empty">No recording yet.</div>
      <div class="cd-top">
        <div class="cd-verdict"><i data-r="verdict">--</i><small data-r="meta">--</small></div>
        <div class="cd-answer">
          <div class="cd-id"><i>ID</i><b data-r="id">--</b></div>
          <div class="cd-bits"><i>BITS</i><b data-r="bits">--</b></div>
          <div class="cd-presses"><i>PRESSES</i><b data-r="presses">--</b></div>
          <div class="cd-sense"><i>AT REST</i><b data-r="rest">--</b></div>
        </div>
        <p class="cd-note" data-r="note"></p>
      </div>
      <div class="cd-list"><canvas></canvas></div>
    </div>`,s.appendChild(n);const i=f=>n.querySelector(f),r=f=>i(`[data-s="${f}"]`),a=f=>i(`[data-r="${f}"]`),o=(f,m)=>{f.textContent!==m&&(f.textContent=m)},l=i(".cd-state"),c=i(".cd-result"),h=i(".cd-list canvas");let u=null;const d=()=>o(r("hint"),e.baselineUs<Ku?"Learning the bus. Leave the controls alone for a few seconds, then tap CANCEL twice.":"Tap CANCEL twice on the cruise stalk to start recording, then press the control you want to find 4 or more times.");function p(){const f=e.baselineUs;o(r("base"),`${(f/1e6).toFixed(0)} / ${sf/1e6} s`),r("base").classList.toggle("warn",f<Ku);const m=e.recording;if(e.phase!=="recording"){d();return}o(r("elapsed"),`${(m.elapsedUs/1e6).toFixed(1)} s`),o(r("novel"),String(m.novelChanges));const y=m.quietForUs===void 0?void 0:Math.max(0,rf-m.quietForUs);o(r("ends"),y===void 0?"AFTER 2+ PRESSES":`${(y/1e6).toFixed(1)} s`),r("meter").style.setProperty("--f",y===void 0?"1":(y/rf).toFixed(3));const b=m.quietForUs!==void 0&&m.quietForUs<4e5;o(r("big"),b?"CHANGE":"PRESS NOW"),r("big").classList.toggle("flash",b)}function g(){const f=e.phase;if(l.dataset.phase=f,f==="recording")o(r("phase"),"● RECORDING"),o(r("hint"),"Press the control 4 or more times, about a second apart. Recording ends by itself when you stop.");else{o(r("phase"),"READY"),o(r("big"),"CANCEL × 2"),r("big").classList.remove("flash"),d();for(const m of["elapsed","novel","ends"])o(r(m),"--");r("meter").style.setProperty("--f","0")}f==="done"&&e.result&&(u=e.result),_(u),p()}function _(f){if(c.dataset.verdict=f?f.verdict:"empty",!f)return;const m=f.candidates[0];o(a("verdict"),f.verdict==="found"?"LIKELY SIGNAL":f.verdict==="unsure"?"BEST GUESS · UNSURE":"NOTHING FOUND"),o(a("meta"),`${((f.endUs-f.startUs)/1e6).toFixed(1)} s recorded · ${f.frames.toLocaleString("en-US")} frames · ${f.candidates.length} changed`),o(a("id"),m?`0x${Dr(m.id)}`:"--"),o(a("bits"),m?lf(m):"--"),o(a("presses"),m?String(m.presses):"--"),o(a("rest"),m?_R(m):"--");const y=f.candidates.filter(v=>v.sameAsTop).map(v=>`0x${Dr(v.id)} ${lf(v)}`),b=[m!=null&&m.known?`Already decoded as ${m.known}.`:"",y.length?`Also on ${y.join(", ")}.`:"",f.newIds.length===0?"":f.newIds.length<=3?`First seen during recording: ${f.newIds.map(v=>`0x${Dr(v)}`).join(", ")}.`:`${f.newIds.length} messages first seen during recording (rare or polled).`,f.baselineUs<Ku?"Short baseline: noise may rank high.":"",f.verdict==="unsure"?"Two controls changed: press only the one you want, then try again.":"",f.verdict==="none"?"No bit changed that was quiet before. Press the control harder, longer, or with ignition on.":""].filter(Boolean);o(a("note"),b.join(" ")),xR(h,f)}return new ResizeObserver(()=>_(u)).observe(h),g(),{element:n,render:g,frame:p}}const lf=s=>s.bits.length===1?Zu(s.bits[0]):`${Zu(s.bits[0])}–${Zu(s.bits[s.bits.length-1])}${gR(s.bits)?"":" (split)"}`,gR=s=>s.every((e,t)=>t===0||e===s[t-1]+1),_R=s=>s.bits.length===1?s.rest?"1 · ACTIVE LOW":"0 · ACTIVE HIGH":`0x${s.rest.toString(16).toUpperCase()}`,Gc='"DIN Alternate", "DIN Condensed", Bahnschrift, "D-DIN", "Roboto Condensed", "Arial Narrow", "Liberation Sans Narrow", "DejaVu Sans Condensed", "Helvetica Neue", sans-serif',vR='"SF Mono", "SFMono-Regular", Menlo, "DejaVu Sans Mono", "Liberation Mono", monospace';function xR(s,e){const t=s.clientWidth,n=s.clientHeight;if(t<2||n<2)return;const i=Math.min(window.devicePixelRatio||1,2);s.width=Math.round(t*i),s.height=Math.round(n*i);const r=s.getContext("2d");r.setTransform(i,0,0,i,0,0),r.clearRect(0,0,t,n);const a=e.candidates.slice(0,wg),o=16,l=(n-o)/wg,c=168,h=74,u=c,d=t-h-10,p=Math.max(1,e.endUs-e.startUs),g=_=>u+(_-e.startUs)/p*(d-u);r.font=`9px ${Gc}`,r.textBaseline="middle",r.fillStyle=ft.textDim,r.fillText("CANDIDATES",12,o/2),r.textAlign="right",r.fillText("SCORE",t-10,o/2),r.textAlign="left";for(let _=0;_<=p/1e6;_++){const f=g(e.startUs+_*1e6);r.fillStyle=ft.divider,r.fillRect(Math.round(f),o-3,1,3),_%2===0&&(r.fillStyle=ft.textDim,r.fillText(`${_}s`,f+2,o/2))}a.length||(r.fillStyle=ft.textDim,r.font=`12px ${Gc}`,r.fillText("No bits changed during the recording.",12,o+l)),a.forEach((_,f)=>{const m=o+f*l,y=m+l/2;r.fillStyle=ft.divider,r.fillRect(0,Math.round(m),t,1);const b=f===0&&e.verdict!=="none",v=b?ft.red:_.sameAsTop?ft.text:ft.textDim;r.font=`${b?13:12}px ${vR}`,r.fillStyle=b||_.sameAsTop?ft.text:ft.textDim,r.fillText(`${Dr(_.id)} ${lf(_)}`,12,y-6),r.font=`9px ${Gc}`,r.fillStyle=ft.textDim;const R=[`${_.presses}×`,_.sameAsTop?"SAME PRESSES":"",_.baselineRate>0?"NOISY":"",_.known?_.known.toUpperCase():""].filter(Boolean);r.fillText(R.join(" · ").slice(0,34),12,y+8);const E=m+l*.22,A=m+l*.78;r.strokeStyle=v,r.lineWidth=b?2:1.25,r.beginPath();let C=!1;r.moveTo(u,A);for(const M of _.edges){const P=g(M.timeUs);r.lineTo(P,C?E:A),C=M.value!==_.rest,r.lineTo(P,C?E:A)}r.lineTo(d,C?E:A),r.stroke();const S=h-24;r.fillStyle="#1C1E22",r.fillRect(t-10-S,y-2,S,4),r.fillStyle=v,r.fillRect(t-10-S,y-2,S*_.score,4),r.textAlign="right",r.font=`11px ${Gc}`,r.fillStyle=v,r.fillText(_.score.toFixed(2),t-10-S-6,y),r.textAlign="left"})}const MR=[[-71.3813,42.0189],[-71.3815,41.8935],[-71.3388,41.8986],[-71.3409,41.8818],[-71.334,41.8626],[-71.3426,41.8447],[-71.3354,41.8356],[-71.3475,41.8232],[-71.3393,41.8085],[-71.3405,41.797],[-71.3294,41.7884],[-71.33,41.7822],[-71.2611,41.7521],[-71.1955,41.6751],[-71.1758,41.6715],[-71.1761,41.6682],[-71.1326,41.6604],[-71.1353,41.6285],[-71.1402,41.6239],[-71.142,41.6125],[-71.1403,41.6048],[-71.1316,41.5937],[-71.1205,41.4974],[-71.1145,41.4789],[-71.0886,41.4313],[-71.0647,41.4186],[-71.044,41.4136],[-71.0349,41.4063],[-71.035,41.3918],[-71.0306,41.3796],[-71.0216,41.368],[-71.0074,41.3579],[-70.9762,41.349],[-70.947,41.3516],[-70.8992,41.3258],[-70.8735,41.2987],[-70.8868,41.2879],[-70.8958,41.2749],[-70.8994,41.2607],[-70.8974,41.2462],[-70.8846,41.2268],[-70.8604,41.209],[-70.8164,41.1993],[-70.7959,41.1994],[-70.7756,41.204],[-70.7609,41.2111],[-70.7476,41.2223],[-70.7382,41.2385],[-70.7342,41.2603],[-70.7156,41.2722],[-70.7021,41.29],[-70.6852,41.2943],[-70.5916,41.2996],[-70.5148,41.2982],[-70.5065,41.2855],[-70.4939,41.275],[-70.4778,41.2676],[-70.4595,41.2639],[-70.4367,41.2647],[-70.4085,41.2725],[-70.3903,41.2684],[-70.3711,41.2683],[-70.3439,41.276],[-70.3288,41.2716],[-70.3119,41.2567],[-70.2854,41.2412],[-70.1802,41.2053],[-70.1175,41.1916],[-70.069,41.1942],[-70.0082,41.1889],[-69.969,41.1947],[-69.9252,41.2123],[-69.9051,41.2329],[-69.8937,41.2656],[-69.895,41.2853],[-69.9005,41.2996],[-69.9647,41.3957],[-69.9929,41.4228],[-70.0157,41.4363],[-70.0355,41.4422],[-70.0567,41.4431],[-70.0773,41.4389],[-70.095,41.43],[-70.1097,41.415],[-70.1162,41.3966],[-70.114,41.3764],[-70.1032,41.3582],[-70.1281,41.3538],[-70.1479,41.3442],[-70.1746,41.3558],[-70.2126,41.3592],[-70.2209,41.3719],[-70.2333,41.3822],[-70.249,41.3896],[-70.267,41.3934],[-70.3322,41.3926],[-70.3559,41.3833],[-70.3727,41.3681],[-70.3831,41.3684],[-70.3809,41.4096],[-70.3859,41.432],[-70.3947,41.4472],[-70.4204,41.4651],[-70.4541,41.4708],[-70.4778,41.4804],[-70.4477,41.5127],[-70.4191,41.531],[-70.3951,41.5556],[-70.3432,41.5694],[-70.3155,41.5694],[-70.3105,41.5515],[-70.3005,41.5377],[-70.2845,41.5265],[-70.2649,41.5198],[-70.2441,41.5182],[-70.2237,41.5215],[-70.2056,41.5294],[-70.1916,41.5412],[-70.1265,41.5256],[-70.1268,41.5051],[-70.1179,41.4881],[-70.0992,41.4731],[-70.0773,41.4654],[-70.0567,41.4638],[-70.0351,41.4673],[-70.0151,41.4766],[-69.9997,41.4918],[-69.982,41.4943],[-69.962,41.5014],[-69.9402,41.5172],[-69.9277,41.5332],[-69.9214,41.5496],[-69.9204,41.575],[-69.8974,41.5981],[-69.8686,41.6503],[-69.8606,41.6985],[-69.8658,41.7979],[-69.8784,41.8518],[-69.8983,41.9141],[-69.9166,41.9551],[-69.9409,41.9983],[-69.9678,42.0352],[-69.9975,42.0668],[-70.0234,42.0854],[-70.0602,42.1048],[-70.0903,42.1168],[-70.1666,42.1331],[-70.2366,42.1298],[-70.2752,42.1154],[-70.6096,42.1398],[-70.6244,42.1552],[-70.6457,42.1884],[-70.646,42.212],[-70.6507,42.226],[-70.6603,42.2382],[-70.6798,42.2532],[-70.6838,42.266],[-70.6922,42.2776],[-70.6011,42.5493],[-70.5736,42.5773],[-70.5455,42.5872],[-70.5148,42.6116],[-70.5066,42.6285],[-70.5061,42.6492],[-70.4999,42.6635],[-70.4995,42.6788],[-70.508,42.6981],[-70.5258,42.7133],[-70.544,42.7206],[-70.5757,42.7265],[-70.6055,42.74],[-70.626,42.7432],[-70.6453,42.742],[-70.6772,42.7343],[-70.6965,42.724],[-70.7053,42.7307],[-70.7211,42.7512],[-70.7377,42.7931],[-70.7358,42.8246],[-70.7476,42.8541],[-70.733,42.8754],[-70.8202,42.8718],[-70.8477,42.8609],[-70.8856,42.8828],[-70.9146,42.8866],[-70.9294,42.8851],[-70.967,42.8688],[-71.0312,42.8593],[-71.0449,42.8487],[-71.0644,42.8063],[-71.1328,42.8215],[-71.1666,42.8089],[-71.1861,42.7909],[-71.1818,42.7373],[-71.2238,42.7465],[-71.2454,42.7425],[-71.2681,42.7261],[-71.279,42.7113],[-71.2949,42.6972],[-73.2649,42.7459],[-73.5082,42.0861],[-73.497,42.0496],[-73.4329,42.0506],[-73.0368,42.0393],[-72.8138,42.0367],[-72.817,41.9977],[-72.7667,42.0033],[-72.7663,42.0078],[-72.7614,42.0095],[-72.7629,42.0134],[-72.7589,42.0154],[-72.7659,42.0195],[-72.7651,42.0224],[-72.7575,42.0209],[-72.752,42.0289],[-72.7574,42.0334],[-72.7559,42.0363],[-72.6993,42.037],[-72.608,42.0311],[-72.6069,42.025],[-72.5822,42.0247],[-72.5728,42.0302],[-72.5316,42.0346],[-71.8007,42.0235],[-71.7992,42.0081],[-71.3813,42.0189]],yR=[[-72.458,42.727],[-71.294,42.697],[-71.18,42.808],[-70.98,42.87],[-70.82,42.87],[-70.7,43.06],[-70.82,43.23],[-70.97,43.37],[-70.98,43.53],[-71.08,45.3],[-71.4,45.24],[-71.5,45.01],[-71.63,44.75],[-72.03,44.32],[-72.12,43.95],[-72.3,43.7],[-72.4,43.15],[-72.45,42.9],[-72.458,42.727]],SR=[{name:"MASSACHUSETTS",ring:MR},{name:"NEW HAMPSHIRE",ring:yR}],bR={richmond:"VIRGINIA"};function ER(s,e,t){let n=!1;for(let i=0,r=t.length-1;i<t.length;r=i++){const[a,o]=t[i],[l,c]=t[r];o>e!=c>e&&s<(l-a)*(e-o)/(c-o)+a&&(n=!n)}return n}function wR(s,e,t){if(s!==void 0&&e!==void 0&&Number.isFinite(s)&&Number.isFinite(e)){for(const n of SR)if(ER(e,s,n.ring))return n.name}return t===void 0?void 0:bR[t]}const TR="richmond",Tg=s=>`/tiles/${s}/`,AR=s=>`/replays/${s}.can.bin.gz`,Ju=1609.344,RR=3.28084,cf={width:1280,height:400};async function CR(s){var Oo,$l;const e=new URLSearchParams(location.search);let t=Qw(e.get("oem"));const n=document.createElement("div");n.className="oem",n.dataset.mode=t,n.innerHTML=`
    <header class="oem-status">
      <span class="brand">GR86</span>
      <span class="modes">${qi.map(fe=>`<span data-mode="${fe}">${Fc[fe].label}</span>`).join("")}</span>
      <span class="session"><span data-s="session">86SIM · LOADING</span><span class="progress"><span data-s="progress"></span></span><b data-s="clock">--:-- / --:--</b></span>
      <span class="play" data-s="play">--</span>
      <span class="gnss" data-s="gnss">GNSS --</span>
    </header>
    <section class="oem-map">
      <div class="oem-map-gl"></div>
      <div class="oem-map-view">
      <div class="oem-ov tl">
        <div class="oem-hdg"><b data-o="hdg">---°</b><em data-o="card">--</em></div>
        <div class="oem-north"><svg viewBox="0 0 14 14" data-o="north"><path d="M7 1 L11 12 L7 9.5 L3 12 Z" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>N · HEADING UP</div>
      </div>
      <div class="oem-ov bl">
        <dl class="oem-kv eng" data-o="eng"></dl>
        <span class="oem-coords" data-o="coords">--</span>
        <span class="oem-coords" data-o="place">--</span>
      </div>
      <div class="oem-ov br">
        <div class="oem-route"><i>ROUTE</i><b data-o="route">--</b><small>mi</small></div>
        <div class="oem-route-bar"><span data-o="routebar"></span></div>
      </div>
      <div class="oem-map-msg" data-o="msg">LOADING MAP</div>
      </div>
      <div class="oem-car live">
        <div class="oem-car-msg" data-o="carmsg">LOADING GR86</div>
      </div>
    </section>`,s.appendChild(n),s.style.background="#000";const i=()=>n.style.setProperty("--fit",String(Math.min(innerWidth/cf.width,innerHeight/cf.height)));i(),addEventListener("resize",i);const r=MT(n),a=CT(n),o=tR(n.querySelector(".oem-car")),l=matchMedia("(prefers-reduced-motion: reduce)").matches,c=nR(n.querySelector(".oem-car")),h=iR(n.querySelector(".oem-car")),u=new fR,d=mR(n,u,"ENTER start / stop · ESC cancel · CANCEL × 3 ends the dash"),p=HT(n);p.element.dataset.state="on",e.has("standby")&&p.standby();const g=fe=>n.querySelector(fe),_=fe=>g(`[data-s="${fe}"]`),f=fe=>g(`[data-o="${fe}"]`),m=(fe,et)=>{fe.textContent!==et&&(fe.textContent=et)},y=f("msg");let b=!1;const v=(fe,et=!1)=>{t=fe,b=et&&fe==="live",n.dataset.mode=fe,n.toggleAttribute("data-simple",b),n.querySelectorAll(".modes [data-mode]").forEach(dt=>dt.classList.toggle("on",dt.dataset.mode===fe)),r.setMode(fe),fe==="discover"&&d.render(),a.setMode(fe),A.setSize(Fc[fe].markerM),R.camera.fov=Fc[fe].chase.fov,R.camera.updateProjectionMatrix();const rt=new URL(location.href);rt.searchParams.set("oem",fe),b?rt.searchParams.set("simple",""):rt.searchParams.delete("simple"),history.replaceState(null,"",rt)};let R;try{R=new f0(g(".oem-map-gl"))}catch(fe){console.error(fe),y.classList.add("error"),y.textContent=`MAP UNAVAILABLE · NO WEBGL
${fe instanceof Error?fe.message:String(fe)}`;return}R.setMainViewport(g(".oem-map-view"));const E=g(".oem-car"),A=jT();v(t,e.has("simple"));const C=e.has("live"),S=C&&!e.get("tiles")?await Qu("/tiles/index.json"):null,M=S?(Oo=await Qu("/state"))==null?void 0:Oo.fix:null,P=e.get("tiles")||S&&eg(S,M)||TR;let U;try{U=await fE(Tg(P))}catch(fe){console.error(fe),y.classList.add("error"),y.textContent=`MAP UNAVAILABLE
Tileset "${P}": ${fe instanceof Error?fe.message:String(fe)}`;return}const I=new uE(Tg(P),U),N=new gE(U,I,{refineFactor:.75},vT);N.attach(R.scene);const O=$1(U.frame.origin),B=new E1(R.camera,R.renderer.domElement,{groundHeightAt:(fe,et)=>N.groundHeightAt(fe,et),surfaceBelow:(fe,et,rt)=>{let dt=null;for(const Bt of N.roadSurfacesAt(fe,et))Bt.up<=rt&&(dt===null||Bt.up>dt)&&(dt=Bt.up);return dt},maxDistanceMeters:6e5});B.controls.enabled=!1;let K=!1;R.onFrame(()=>{K||(B.update(),N.update(R.camera))}),R.start();const X=e.get("replay")??O0,Z=C?null:TT(AR(X),X);y.textContent=C?"CONNECTING TO CAR":"LOADING SESSION";let ee=null,ae=null;try{C?ae=await Zw(R,N,{projection:O,anchorHeightNavd88Meters:U.anchorHeightNavd88Meters},{insetElement:E,marker:()=>A,trail:{color:Gu.driven,width:Gu.drivenWidth}}):ee=await Fw(s,R,N,B,{projection:O,anchorHeightNavd88Meters:U.anchorHeightNavd88Meters,placeName:U.name},null,{studioInset:!0,insetElement:E,insetOrbit:!1,panelControls:!1,follow:!1,marker:()=>A,track:Gu})}catch(fe){console.error(fe),y.classList.add("error"),y.textContent=`SESSION UNAVAILABLE
${fe instanceof Error?fe.message:String(fe)}`,r.setUnavailable("No replay is loaded.");return}K=!0;const de=ae??ee,Pe=()=>ae?ae.timeUs:ee.player.state.timeUs;ae||y.remove(),de.vehicle?f("carmsg").remove():(f("carmsg").classList.add("error"),f("carmsg").textContent="GR86 MODEL UNAVAILABLE");const z=de.insetCamera;z&&(z.fov=tf.fovDeg,z.updateProjectionMatrix());const ne=de.vehicle?hA(de.vehicle):null,pe=fA(e,l),se=pe.visual==="bodycam",ue=de.vehicle?yA(de.vehicle,ne==null?void 0:ne.body,se?{size:ze.glowSize,opacity:ze.glowOpacity,skip:["headlamps","reverse"]}:void 0):null,We=dA(E),ge=de.insetScene?XT():null;ge&&de.insetScene.add(ge.object3d);const gt=de.insetScene?$T(de.insetScene):null,ot=se&&de.insetScene?LA(R,de.insetScene,de.vehicle,(ge==null?void 0:ge.object3d)??null,pe):null,Xe=se&&(pe.mount==="operator"||pe.mount==="raw")?new vA(pe.mount,pe.roll):null,F=new mA(se&&pe.mount==="subtle"?pe.subtleLevel:"off",pe.roll),Ct={x:0,y:0,z:0,yaw:0,pitch:0,roll:0},qe=new li(0,0,0,"YXZ");ee==null||ee.player.play(),p.preload();const it=U.name.replace(/\s*\(.*\)$/,"").toUpperCase(),{startUs:Te,endUs:mt}=ee?ee.interval:{startUs:Pe(),endUs:Pe()};m(_("session"),ee?`SESSION ${ee.sessionId} · ${it} · ${Te/1e6}–${mt/1e6} s`:`LIVE · CAN0 · ${it}`),ae&&(r.setUnavailable("Waiting for frames from can0."),g(".oem-route i").textContent="TRIP",_("progress").style.setProperty("--p","0"));let Ce=null;Z==null||Z.then(fe=>{if("error"in fe){r.setUnavailable(fe.error);return}const et=fe.window,rt=et.header;if(rt.sessionId!==ee.sessionId||rt.interval.startUs!==Te||rt.interval.endUs!==mt){r.setUnavailable(`${X}.can.bin.gz is session ${rt.sessionId} ${rt.interval.startUs/1e6}–${rt.interval.endUs/1e6} s, not this replay.`);return}Ce=new E0(et,y0),r.setIndex(Ce)});let D=N.stats.loaded,w=0;const $=ee?DR(ee):null;let Q=de.car.headingDegTrue,re=Pe(),J=performance.now(),Re=0,_e=0,Be=0,He=!1;const le=new L,Se=new L,ke=new L;let Ie=null;const Me=new qT,je=new cA({...JT(e,l),...se?{camera:ze.chase}:{}}),Fe=eA();Xe&&(je.shaker.kicks=!1);const lt=se&&je.options.cinematic?new pA:null,k=ze.rush,ve={edgeL:0,edgeR:0,vignette:0,tunnel:0,warm:0},q={level:0,speed:0,vpX:.5,vpY:.5,travelM:0},te=new L;let ye=0;const xe=($l=de.vehicle)==null?void 0:$l.object3d.getObjectByName("Exhaust"),Ge=lt&&de.insetScene&&xe?qA(de.insetScene,xe):null,_t=e.has("bcdebug")?{camOverride:null}:null;_t&&Object.assign(window,{__bodycam:Object.assign(_t,{host:R,scene:de.insetScene,camera:z,vehicle:de.vehicle,renderer:R.renderer,dyn:je,mount:F,op:Xe,look:ot,smoke:Ge,player:ee==null?void 0:ee.player})});let Pt=new qu,ut=Pe(),yn=Pe();if(ae){const fe=new sR,et="86sim.eco",rt=()=>fetch("/state").then(dt=>dt.json()).then(dt=>{const Bt=fe.id===void 0;fe.observe(dt.session)&&(Pt=new qu);const T=fe.id;if(T)try{Bt?eR(Pt,JSON.parse(localStorage.getItem(et)??"null"),T):localStorage.setItem(et,JSON.stringify(QA(Pt,T)))}catch{}}).catch(()=>{});rt(),setInterval(rt,5e3),S&&setInterval(()=>{Qu("/state").then(dt=>{const Bt=dt==null?void 0:dt.fix,T=U.bounds;if(!Bt||Bt.lat>=T.minLatitudeDeg&&Bt.lat<=T.maxLatitudeDeg&&Bt.lon>=T.minLongitudeDeg&&Bt.lon<=T.maxLongitudeDeg)return;const G=eg(S,Bt);G&&G!==P&&location.reload()})},3e4)}const Cn=uT(),Vl=pR();let Br=null,ui=0,Gs=-1,Vs=-1/0;const Wl=fe=>{if(ae){ui=ae.feed.state.canSince(ui,(rt,dt,Bt)=>u.addFrame(rt,dt,Bt));return}const et=Ce;if(et){(fe<Vs||fe-Vs>2e6)&&(Vs!==-1/0&&(u.reset(),d.render()),Gs=et.atOrBefore(fe));for(let rt=Gs+1;rt<et.count&&et.timeUs[rt]<=fe;rt++)u.addFrame(et.timeUs[rt],et.identifier[rt],et.data.subarray(8*rt,8*rt+et.dlc[rt])),Gs=rt;Vs=fe}},Ws=fe=>{u.start()&&(Br=fe,d.render())},Xl=()=>{u.tick(Number.MAX_SAFE_INTEGER),d.render()},kr=()=>{if(!ae){console.info("86DASH: display reset (CANCEL × 5) — only the live cockpit can reset the screen");return}fetch("/display/reset",{method:"POST"}).then(fe=>{fe.ok||console.warn(`86DASH: display reset refused (${fe.status})`)}).catch(fe=>console.warn("86DASH: display reset failed",fe))},ts=fe=>{if(fe==="displayReset"){kr();return}if(fe==="triple")p.play(p.state==="off"?"start":"end");else{if(p.state!=="on")return;fe==="simple"?v("live",!b):v(fe==="next"?eT(t):rT(t))}};R.onFrame(()=>{var ns;const fe=performance.now(),et=Math.min(.25,(fe-J)/1e3);J=fe;const rt=N.stats.loaded;rt!==D&&fe>=w&&(D=rt,w=fe+1e3,de.refreshSurfaces());const dt=Pe(),Bt=t==="live"&&!b,T=ae?ae.placed:!0,G=Math.abs(dt-re)>1e6;(G||T&&!He)&&(Q=de.car.headingDegTrue),G&&(je.snapHeading(Me.headingDeg),F.reset(),Xe==null||Xe.reset(),lt==null||lt.reset(),Ge==null||Ge.reset()),re=dt,He=T;const j=(de.car.headingDegTrue-Q+540)%360-180;Q=(Q+j*(1-Math.exp(-et/.45))+360)%360;const Y=Fc[t].chase,V=Q*Math.PI/180;le.set(Math.sin(V),0,-Math.cos(V));const ce=de.car.position;Se.copy(ce).addScaledVector(le,Y.lead),ke.copy(ce).addScaledVector(le,-Y.back).setY(ce.y+Y.up),Bt&&(B.setView({position:{x:ke.x,y:ke.y,z:ke.z},target:{x:Se.x,y:Se.y,z:Se.z}},!1),B.update(),N.update(R.camera));const oe=Pe(),be=de.replay.stateAt(oe),he=fT(be),Ve=ae==null?void 0:ae.feed.state.lastCanUs,Ue=!ae||Ve!==void 0&&oe-Ve<1e6,De=Ue&&he.speedMph!==void 0?he.speedMph*Xh/3.6*(he.flags.reverse?-1:1):void 0,tt=Math.min(.25,Math.max(0,(oe-yn)/1e6));yn=oe,Me.step(tt,De,Ue?he.yawDps:void 0),Fe.fresh=Ue,Fe.speedMps=De===void 0?void 0:Math.abs(De),Fe.reverse=he.flags.reverse,Fe.lonAccelMps2=he.lonG===void 0?void 0:he.lonG*ph,Fe.latAccelMps2=he.latG===void 0?void 0:he.latG*ph,Fe.yawDps=he.yawDps,Fe.steeringDeg=he.steeringDeg,Fe.rpm=he.rpm,Fe.throttlePct=he.throttlePct,Fe.brakeLamp=he.flags.brake,Fe.clutch=he.flags.clutch;const Oe=je.step(tt,Fe,Me.headingDeg),Ke=(lt==null?void 0:lt.step(tt,Oe.motion))??null;Ge==null||Ge.update(tt,Oe.motion),ne==null||ne.set(Oe.body.pitchRad,Oe.body.rollRad);const At=t==="live"&&p.cover<1;if(z&&t==="live"){const Ee=Oe.camera,bt=Oe.shake,Gt=Ee.swayDeg*Math.PI/180,Et=Math.PI/180,Vt=Ee.distanceM-(se?Oe.optics.recoilM:0),is=Math.sin(Gt)*Vt+Math.cos(Gt)*Ee.lateralM,Fn=Math.cos(Gt)*Vt-Math.sin(Gt)*Ee.lateralM;if(Xe){z.position.set(is,Ee.heightM,Fn),z.lookAt(0,Ee.aimHeightM,-Ee.aheadM),z.rotateX(-Ee.pitchDeg*Et),z.rotateZ(Ee.rollDeg*Et),qe.setFromQuaternion(z.quaternion,"YXZ"),Ct.x=is,Ct.y=Ee.heightM,Ct.z=Fn,Ct.yaw=qe.y,Ct.pitch=qe.x,Ct.roll=qe.z;const zt=Math.hypot(is,Ee.heightM-Ee.aimHeightM,Fn+Ee.aheadM),qt=Xe.step(tt,Oe.motion,Oe.optics.surge,oe/1e6,Ct,zt);z.position.set(qt.x+bt.x,qt.y+bt.y,qt.z+bt.z),z.rotation.set(qt.pitch,qt.yaw,qt.roll,"YXZ"),z.rotateX(bt.pitch),z.rotateY(bt.yaw),z.rotateZ(bt.roll)}else z.position.set(is+bt.x,Ee.heightM+bt.y,Fn+bt.z),z.lookAt(0,Ee.aimHeightM,-Ee.aheadM),z.rotateX(-Ee.pitchDeg*Et+bt.pitch),z.rotateY(bt.yaw),z.rotateZ(Ee.rollDeg*Et+bt.roll);if(se){if(!Xe){const zt=F.step(tt,Oe.motion,Oe.optics.surge,oe/1e6);z.translateX(zt.x),z.translateY(zt.y),z.translateZ(zt.z),z.rotateY(zt.yaw),z.rotateX(zt.pitch),z.rotateZ(zt.roll)}if(Ke&&Ke.vib>0&&je.options.shake){const zt=oe/1e6,qt=Ke.vib;z.rotateX(qt*k.vibDeg*Et*Zt(zt,k.vibHz[0],301)),z.rotateY(qt*k.vibDeg*Et*Zt(zt,k.vibHz[1],307)),z.translateY(qt*k.vibM*Zt(zt,k.vibHz[1]*1.13,311))}if(je.options.shake){const zt=oe/1e6,qt=k.joltDeg*Et*(Ke?.35+.65*Ke.level:.35),$h=Bo=>Bo*Bo*Bo*Bo*Bo;z.rotateX(qt*$h(Zt(zt,k.joltHz,503))),z.rotateY(qt*$h(Zt(zt,k.joltHz*1.31,509))),z.rotateZ(.6*qt*$h(Zt(zt,k.joltHz*.87,521)))}if(Ke&&Ke.level>0&&je.options.shake){const zt=oe/1e6,qt=Ke.level*Et;z.rotateX(qt*k.wobbleDeg*Zt(zt,k.wobbleHz[0],401)),z.rotateY(qt*k.wobbleDeg*Zt(zt,k.wobbleHz[1],409)),z.rotateZ(qt*k.wobbleRollDeg*Zt(zt,k.wobbleHz[0]*1.21,419))}Ie=Object.assign(Ie??{...Oe.optics},Oe.optics),Ie.shutterS=pe.shutterS,Ie.peripheral=0,Ie.chroma=0,Ie.trail=0,Ie.streak=0,Ke&&(te.set(z.position.x,z.position.y,z.position.z-1e4).project(z),Object.assign(q,{level:Ke.level,speed:Ke.speed,vpX:.5+.5*te.x,vpY:.5+.5*te.y,travelM:Oe.optics.travelM})),ot==null||ot.frame(Me.x,Me.z,Me.headingDeg,oe/1e6,Oe.optics.speedMps,Oe.optics.yawRadPs,Ke?q:void 0)}ge==null||ge.set(Me.x,Me.z,Me.headingDeg),ge==null||ge.optics(se?Ie:Oe.optics),se||gt==null||gt.update(Oe.optics.drive,Oe.optics.surge,Oe.optics.mech);const Hf=tf.fovDeg+(Xe?0:Ee.fovDeltaDeg-(se?Oe.optics.fovImpulseDeg:0))+(Ke?k.fovDeg*Ee.zoom*Ke.speed:0),Gf=(ot==null?void 0:ot.fovTanScale)??1,Vf=Gf===1?Hf:2*Math.atan(Math.tan(Hf*Et/2)*Gf)/Et;Math.abs(z.fov-Vf)>.01&&(z.fov=Vf,z.updateProjectionMatrix()),(ns=_t==null?void 0:_t.camOverride)==null||ns.call(_t,z)}We.setVisible(At&&(!se||Ke!==null)),Ke&&(ve.vignette=k.vignette*Ke.level*Ke.speed),At&&We.update(se?ve:Oe.cues),ue==null||ue.update();const at=Ke&&At?Math.round(Ke.level*k.uiDim*20)/20:0;at!==ye&&(ye=at,n.style.setProperty("--rush-dim",String(at))),oe<ut&&(Pt=new qu);const Ne=(oe-ut)/1e6;ut=oe,Ue&&Ne<=1&&Pt.step(Ne,he),Wl(oe),Vl.update(oe,he.flags.cruiseCancel,he.flags.cruiseEngaged)&&t==="discover"&&p.state==="on"&&u.phase!=="recording"&&Ws(oe),u.tick(oe)&&d.render();const Nt=Cn.update(oe,{set:he.flags.cruiseSet,resume:he.flags.cruiseResume,cancel:he.flags.cruiseCancel,mainOn:he.flags.cruise,engaged:he.flags.cruiseEngaged});(Nt==="triple"||Nt==="displayReset")&&u.phase==="recording"&&Br!==null&&Cn.lastBurstStartUs!==null&&Br>=Cn.lastBurstStartUs&&(u.cancel(),d.render()),Nt&&ts(Nt);const ct=he.gnss.state==="none";if(ct!==n.hasAttribute("data-nognss")&&n.toggleAttribute("data-nognss",ct),R.scene.visible=p.cover<1&&Bt&&!ct,p.cover>=1!==E.hasAttribute("data-covered")&&E.toggleAttribute("data-covered",p.cover>=1),Bt&&a.update(he,be),Bt){if(ae&&fe>=Be){Be=fe+66;const Ee=ae.feed.state.canIndex();Ee&&r.setIndex(Ee)}r.update(oe,fe)}A.setState(he.gnss.state),ee&&ee.player.state.status==="ended"?(_e||(_e=fe),fe-_e>3e3&&(_e=0,ee.player.restart())):_e=0;const Pn=ae?ae.feed.connected?Ve===void 0?{state:"none",label:"NO CAN"}:Ue?{state:"ok",label:"CAN OK"}:{state:"stale",label:"CAN STALE"}:{state:"none",label:"NO FEED"}:{state:"replay",label:"CAN · REPLAY"};if(t==="live"&&o.update(Pn),t==="live"&&c.update(Pt,Ue),b&&h.update(Pt,he,Ue),fe<Re)return;if(Re=fe+200,t==="discover"&&d.frame(),ee){m(_("clock"),`${Hu(oe-Te)} / ${Hu(mt-Te)}`),_("progress").style.setProperty("--p",((oe-Te)/(mt-Te)).toFixed(4));const Ee=ee.player.state;m(_("play"),Ee.status==="playing"?`▶ ${Ee.rate}×`:Ee.status==="ended"?"END":"PAUSE"),_("play").classList.toggle("paused",Ee.status!=="playing")}else if(ae){const Ee=ae.feed;m(_("clock"),Hu(oe-Te)),m(_("play"),Ee.connected?"● LIVE":"NO FEED"),_("play").classList.toggle("paused",!Ee.connected),y.style.display=ae.placed?"none":"",ae.placed||m(y,Ee.connected?Ee.state.lastNmeaUs===void 0?`WAITING FOR GNSS
No NMEA from the logger's gnss.log yet.`:"WAITING FOR GNSS FIX":`NO CONNECTION TO 86DASH
${Ee.error}`),Ee.state.lastCanUs===void 0&&r.setUnavailable(Ee.connected?"Waiting for frames from can0.":"No connection to 86DASH.")}m(_("gnss"),PR(he.gnss)),_("gnss").dataset.state=he.gnss.state;const Ci=Math.round(de.car.headingDegTrue)%360;m(f("hdg"),`${String(Ci).padStart(3,"0")}°`),m(f("card"),pT(Ci)),g('[data-o="north"]').style.setProperty("--r",`${-Q}deg`);const xt=he.gnss;if(m(f("coords"),xt.latitudeDeg===void 0||xt.longitudeDeg===void 0?"--":`${Math.abs(xt.latitudeDeg).toFixed(5)}°${xt.latitudeDeg>=0?"N":"S"}  ${Math.abs(xt.longitudeDeg).toFixed(5)}°${xt.longitudeDeg>=0?"E":"W"}`),m(f("place"),`${wR(xt.latitudeDeg,xt.longitudeDeg,P)??U.name.toUpperCase()} · ELEV ${xt.altitudeMslM===void 0?"--":Ki(xt.altitudeMslM*RR)} ft MSL (GNSS)`),$){const Ee=$.at(oe);m(f("route"),`${(Ee/Ju).toFixed(1)} / ${($.total/Ju).toFixed(1)}`),f("routebar").style.setProperty("--p",(Ee/$.total||0).toFixed(4))}else ae&&m(f("route"),(ae.tripM/Ju).toFixed(1));if(t==="live"){const Ee=N.stats,bt=R.renderer.info.render,Gt=[["FIX",xt.state==="none"?"NONE":`${xt.state==="fix"?"VALID":"EST"} Q${xt.fixQuality??"-"}`],["SAT/HDOP",`${xt.satellites??"--"} / ${Ki(xt.hdop,1)}`],["TILES",`${Ee.drawn} · ${Ee.resident} · ${Ee.inFlight}`],["GPU",`${bt.calls} · ${(bt.triangles/1e3).toFixed(0)}k`]];g('[data-o="eng"]').innerHTML=Gt.map(([Et,Vt])=>`<dt>${Et}</dt><dd>${Vt}</dd>`).join("")}}),addEventListener("keydown",fe=>{const et=fe.key.toLowerCase(),rt={1:"live",l:"live",e:"live",2:"discover",d:"discover"}[et];if(rt){v(rt);return}if(t==="discover"&&et==="enter"){u.phase==="recording"?Xl():Ws(Pe());return}if(t==="discover"&&et==="escape"){u.cancel(),d.render();return}if(et==="m"||et==="]"){ts("next");return}if(et==="["){ts("previous");return}if(et==="g"){ts("triple");return}if(et==="s"){ts("simple");return}if(!ee)return;const dt=ee.player;et===" "?(fe.preventDefault(),dt.state.status==="playing"?dt.pause():dt.state.status==="ended"?dt.restart():dt.play()):et==="arrowright"?dt.seek(Math.min(mt,dt.state.timeUs+1e7)):et==="arrowleft"?dt.seek(Math.max(Te,dt.state.timeUs-1e7)):et==="r"&&dt.restart()})}async function Qu(s){try{const e=await fetch(s,{signal:AbortSignal.timeout(2500),cache:"no-store"});return e.ok?await e.json():null}catch{return null}}function PR(s){return s.state==="fix"?"GNSS FIX":s.state==="estimated"?"GNSS EST":"NO GNSS"}function DR(s){const t=s.path,n=[0];let i=t.at(t.startUs);for(let a=t.startUs+25e4;a<=t.endUs;a+=25e4){const o=t.at(a);n.push(n[n.length-1]+Math.hypot(o.east-i.east,o.north-i.north)),i=o}const r=n[n.length-1]||1;return{total:r,at(a){const o=(a-t.startUs)/25e4;if(o<=0)return 0;const l=Math.floor(o);return l>=n.length-1?r:n[l]+(n[l+1]-n[l])*(o-l)}}}const FR=Object.freeze(Object.defineProperty({__proto__:null,OEM_STAGE:cf,composeOemDashboard:CR},Symbol.toStringTag,{value:"Module"}));export{ir as A,Ut as B,cx as C,kh as D,Ot as F,Xn as H,y_ as L,$e as M,zs as N,Hl as O,Lr as R,dn as S,Bh as U,Ae as V,ai as W,a_ as Z,we as a,L as b,NR as c,h_ as d,d_ as e,t_ as f,i0 as g,pl as h,dl as i,Mn as j,$n as k,Ai as l,UR as m,ht as n,wt as o,S_ as p,b_ as q,uf as r,Pg as s,Dg as t,E_ as u,St as v,FR as w};
