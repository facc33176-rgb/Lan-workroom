(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Ko="180",Dc=0,ga=1,Ic=2,Ol=1,zl=2,Rn=3,Vn=0,Be=1,Ce=2,Hn=0,Di=1,Me=2,_a=3,xa=4,Uc=5,ei=100,Nc=101,Fc=102,Oc=103,zc=104,Bc=200,kc=201,Hc=202,Gc=203,so=204,ro=205,Vc=206,Wc=207,Xc=208,qc=209,Yc=210,$c=211,Kc=212,Zc=213,jc=214,oo=0,ao=1,lo=2,Ni=3,co=4,ho=5,uo=6,fo=7,Bl=0,Jc=1,Qc=2,Gn=0,th=1,eh=2,nh=3,kl=4,ih=5,sh=6,rh=7,Hl=300,Fi=301,Oi=302,po=303,mo=304,hr=306,ls=1e3,ii=1001,go=1002,ke=1003,oh=1004,xs=1005,xn=1006,_r=1007,si=1008,Mn=1009,Gl=1010,Vl=1011,cs=1012,Zo=1013,oi=1014,hn=1015,ms=1016,jo=1017,Jo=1018,hs=1020,Wl=35902,Xl=35899,ql=1021,Yl=1022,un=1023,us=1026,ds=1027,ur=1028,Qo=1029,$l=1030,ta=1031,ea=1033,Ks=33776,Zs=33777,js=33778,Js=33779,_o=35840,xo=35841,vo=35842,Mo=35843,So=36196,yo=37492,wo=37496,bo=37808,To=37809,Eo=37810,Ao=37811,Ro=37812,Co=37813,Po=37814,Lo=37815,Do=37816,Io=37817,Uo=37818,No=37819,Fo=37820,Oo=37821,zo=36492,Bo=36494,ko=36495,Ho=36283,Go=36284,Vo=36285,Wo=36286,ah=3200,Kl=3201,Zl=0,lh=1,Bn="",Ge="srgb",zi="srgb-linear",sr="linear",re="srgb",ui=7680,va=519,ch=512,hh=513,uh=514,jl=515,dh=516,fh=517,ph=518,mh=519,Xo=35044,gh=35048,Ma="300 es",vn=2e3,rr=2001;class Hi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sa=1234567;const os=Math.PI/180,fs=180/Math.PI;function Ln(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[s&255]+Pe[s>>8&255]+Pe[s>>16&255]+Pe[s>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function $t(s,t,e){return Math.max(t,Math.min(e,s))}function na(s,t){return(s%t+t)%t}function _h(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function xh(s,t,e){return s!==t?(e-s)/(t-s):0}function as(s,t,e){return(1-e)*s+e*t}function vh(s,t,e,n){return as(s,t,1-Math.exp(-e*n))}function Mh(s,t=1){return t-Math.abs(na(s,t*2)-t)}function Sh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function yh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function wh(s,t){return s+Math.floor(Math.random()*(t-s+1))}function bh(s,t){return s+Math.random()*(t-s)}function Th(s){return s*(.5-Math.random())}function Eh(s){s!==void 0&&(Sa=s);let t=Sa+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ah(s){return s*os}function Rh(s){return s*fs}function Ch(s){return(s&s-1)===0&&s!==0}function Ph(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Lh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Dh(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*p,a*c);break;case"YXY":s.set(l*p,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function cn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function te(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const xr={DEG2RAD:os,RAD2DEG:fs,generateUUID:Ln,clamp:$t,euclideanModulo:na,mapLinear:_h,inverseLerp:xh,lerp:as,damp:vh,pingpong:Mh,smoothstep:Sh,smootherstep:yh,randInt:wh,randFloat:bh,randFloatSpread:Th,seededRandom:Eh,degToRad:Ah,radToDeg:Rh,isPowerOfTwo:Ch,ceilPowerOfTwo:Ph,floorPowerOfTwo:Lh,setQuaternionFromProperEuler:Dh,normalize:te,denormalize:cn};class Bt{constructor(t=0,e=0){Bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==p||h!==g){let m=1-a;const d=l*f+c*p+h*g+u*x,v=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){const A=Math.sqrt(y),E=Math.atan2(A,d*v);m=Math.sin(m*E)/A,a=Math.sin(a*E)/A}const M=a*v;if(l=l*m+f*M,c=c*m+p*M,h=h*m+g*M,u=u*m+x*M,m===1-a){const A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*p-c*f,t[e+1]=l*g+h*f+c*u-a*p,t[e+2]=c*g+h*p+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),p=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ya.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ya.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vr.copy(this).projectOnVector(t),this.sub(vr)}reflect(t){return this.sub(vr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vr=new U,ya=new Gi;class Wt{constructor(t,e,n,i,r,o,a,l,c){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=i[0],m=i[3],d=i[6],v=i[1],y=i[4],M=i[7],A=i[2],E=i[5],R=i[8];return r[0]=o*x+a*v+l*A,r[3]=o*m+a*y+l*E,r[6]=o*d+a*M+l*R,r[1]=c*x+h*v+u*A,r[4]=c*m+h*y+u*E,r[7]=c*d+h*M+u*R,r[2]=f*x+p*v+g*A,r[5]=f*m+p*y+g*E,r[8]=f*d+p*M+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=e*u+n*f+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Mr.makeScale(t,e)),this}rotate(t){return this.premultiply(Mr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Mr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Mr=new Wt;function Jl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function or(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ih(){const s=or("canvas");return s.style.display="block",s}const wa={};function ps(s){s in wa||(wa[s]=!0,console.warn(s))}function Uh(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const ba=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ta=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nh(){const s={enabled:!0,workingColorSpace:zi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===re&&(i.r=Dn(i.r),i.g=Dn(i.g),i.b=Dn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===re&&(i.r=Ii(i.r),i.g=Ii(i.g),i.b=Ii(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Bn?sr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return ps("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return ps("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[zi]:{primaries:t,whitePoint:n,transfer:sr,toXYZ:ba,fromXYZ:Ta,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:re,toXYZ:ba,fromXYZ:Ta,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),s}const jt=Nh();function Dn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ii(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let di;class Fh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{di===void 0&&(di=or("canvas")),di.width=t.width,di.height=t.height;const i=di.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=di}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=or("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Dn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Dn(e[n]/255)*255):e[n]=Dn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Oh=0;class ia{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=Ln(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Sr(i[o].image)):r.push(Sr(i[o]))}else r=Sr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Sr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Fh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zh=0;const yr=new U;class De extends Hi{constructor(t=De.DEFAULT_IMAGE,e=De.DEFAULT_MAPPING,n=ii,i=ii,r=xn,o=si,a=un,l=Mn,c=De.DEFAULT_ANISOTROPY,h=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=Ln(),this.name="",this.source=new ia(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yr).x}get height(){return this.source.getSize(yr).y}get depth(){return this.source.getSize(yr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ls:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ls:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=Hl;De.DEFAULT_ANISOTROPY=1;class oe{constructor(t=0,e=0,n=0,i=1){oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(p+1)/2,A=(d+1)/2,E=(h+f)/4,R=(u+x)/4,D=(g+m)/4;return y>M&&y>A?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=E/n,r=R/n):M>A?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=E/i,r=D/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=R/r,i=D/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bh extends Hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new De(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new ia(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ai extends Bh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ql extends De{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class kh extends De{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class li{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,rn):rn.fromBufferAttribute(r,o),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vs.copy(n.boundingBox)),vs.applyMatrix4(t.matrixWorld),this.union(vs)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qi),Ms.subVectors(this.max,qi),fi.subVectors(t.a,qi),pi.subVectors(t.b,qi),mi.subVectors(t.c,qi),In.subVectors(pi,fi),Un.subVectors(mi,pi),qn.subVectors(fi,mi);let e=[0,-In.z,In.y,0,-Un.z,Un.y,0,-qn.z,qn.y,In.z,0,-In.x,Un.z,0,-Un.x,qn.z,0,-qn.x,-In.y,In.x,0,-Un.y,Un.x,0,-qn.y,qn.x,0];return!wr(e,fi,pi,mi,Ms)||(e=[1,0,0,0,1,0,0,0,1],!wr(e,fi,pi,mi,Ms))?!1:(Ss.crossVectors(In,Un),e=[Ss.x,Ss.y,Ss.z],wr(e,fi,pi,mi,Ms))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const wn=[new U,new U,new U,new U,new U,new U,new U,new U],rn=new U,vs=new li,fi=new U,pi=new U,mi=new U,In=new U,Un=new U,qn=new U,qi=new U,Ms=new U,Ss=new U,Yn=new U;function wr(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Yn.fromArray(s,r);const a=i.x*Math.abs(Yn.x)+i.y*Math.abs(Yn.y)+i.z*Math.abs(Yn.z),l=t.dot(Yn),c=e.dot(Yn),h=n.dot(Yn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Hh=new li,Yi=new U,br=new U;class Vi{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Hh.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yi.subVectors(t,this.center);const e=Yi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Yi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(br.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yi.copy(t.center).add(br)),this.expandByPoint(Yi.copy(t.center).sub(br))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const bn=new U,Tr=new U,ys=new U,Nn=new U,Er=new U,ws=new U,Ar=new U;class tc{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bn.copy(this.origin).addScaledVector(this.direction,e),bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Tr.copy(t).add(e).multiplyScalar(.5),ys.copy(e).sub(t).normalize(),Nn.copy(this.origin).sub(Tr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ys),a=Nn.dot(this.direction),l=-Nn.dot(ys),c=Nn.lengthSq(),h=Math.abs(1-o*o);let u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Tr).addScaledVector(ys,f),p}intersectSphere(t,e){bn.subVectors(t.center,this.origin);const n=bn.dot(this.direction),i=bn.dot(bn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,bn)!==null}intersectTriangle(t,e,n,i,r){Er.subVectors(e,t),ws.subVectors(n,t),Ar.crossVectors(Er,ws);let o=this.direction.dot(Ar),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Nn.subVectors(this.origin,t);const l=a*this.direction.dot(ws.crossVectors(Nn,ws));if(l<0)return null;const c=a*this.direction.dot(Er.cross(Nn));if(c<0||l+c>o)return null;const h=-a*Nn.dot(Ar);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qt{constructor(t,e,n,i,r,o,a,l,c,h,u,f,p,g,x,m){Qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,f,p,g,x,m)}set(t,e,n,i,r,o,a,l,c,h,u,f,p,g,x,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/gi.setFromMatrixColumn(t,0).length(),r=1/gi.setFromMatrixColumn(t,1).length(),o=1/gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,p=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,p=l*u,g=c*h,x=c*u;e[0]=f+x*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,p=l*u,g=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,p=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-x*u}else if(t.order==="XZY"){const f=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gh,t,Vh)}lookAt(t,e,n){const i=this.elements;return Xe.subVectors(t,e),Xe.lengthSq()===0&&(Xe.z=1),Xe.normalize(),Fn.crossVectors(n,Xe),Fn.lengthSq()===0&&(Math.abs(n.z)===1?Xe.x+=1e-4:Xe.z+=1e-4,Xe.normalize(),Fn.crossVectors(n,Xe)),Fn.normalize(),bs.crossVectors(Xe,Fn),i[0]=Fn.x,i[4]=bs.x,i[8]=Xe.x,i[1]=Fn.y,i[5]=bs.y,i[9]=Xe.y,i[2]=Fn.z,i[6]=bs.z,i[10]=Xe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],v=n[3],y=n[7],M=n[11],A=n[15],E=i[0],R=i[4],D=i[8],b=i[12],S=i[1],P=i[5],N=i[9],B=i[13],Y=i[2],W=i[6],V=i[10],K=i[14],G=i[3],Q=i[7],it=i[11],nt=i[15];return r[0]=o*E+a*S+l*Y+c*G,r[4]=o*R+a*P+l*W+c*Q,r[8]=o*D+a*N+l*V+c*it,r[12]=o*b+a*B+l*K+c*nt,r[1]=h*E+u*S+f*Y+p*G,r[5]=h*R+u*P+f*W+p*Q,r[9]=h*D+u*N+f*V+p*it,r[13]=h*b+u*B+f*K+p*nt,r[2]=g*E+x*S+m*Y+d*G,r[6]=g*R+x*P+m*W+d*Q,r[10]=g*D+x*N+m*V+d*it,r[14]=g*b+x*B+m*K+d*nt,r[3]=v*E+y*S+M*Y+A*G,r[7]=v*R+y*P+M*W+A*Q,r[11]=v*D+y*N+M*V+A*it,r[15]=v*b+y*B+M*K+A*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*p-n*l*p)+x*(+e*l*p-e*c*f+r*o*f-i*o*p+i*c*h-r*l*h)+m*(+e*c*u-e*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+d*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],x=t[13],m=t[14],d=t[15],v=u*m*c-x*f*c+x*l*p-a*m*p-u*l*d+a*f*d,y=g*f*c-h*m*c-g*l*p+o*m*p+h*l*d-o*f*d,M=h*x*c-g*u*c+g*a*p-o*x*p-h*a*d+o*u*d,A=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,E=e*v+n*y+i*M+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/E;return t[0]=v*R,t[1]=(x*f*r-u*m*r-x*i*p+n*m*p+u*i*d-n*f*d)*R,t[2]=(a*m*r-x*l*r+x*i*c-n*m*c-a*i*d+n*l*d)*R,t[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*p-n*l*p)*R,t[4]=y*R,t[5]=(h*m*r-g*f*r+g*i*p-e*m*p-h*i*d+e*f*d)*R,t[6]=(g*l*r-o*m*r-g*i*c+e*m*c+o*i*d-e*l*d)*R,t[7]=(o*f*r-h*l*r+h*i*c-e*f*c-o*i*p+e*l*p)*R,t[8]=M*R,t[9]=(g*u*r-h*x*r-g*n*p+e*x*p+h*n*d-e*u*d)*R,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*d+e*a*d)*R,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*p-e*a*p)*R,t[12]=A*R,t[13]=(h*x*i-g*u*i+g*n*f-e*x*f-h*n*m+e*u*m)*R,t[14]=(g*a*i-o*x*i-g*n*l+e*x*l+o*n*m-e*a*m)*R,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*R,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,g=r*u,x=o*h,m=o*u,d=a*u,v=l*c,y=l*h,M=l*u,A=n.x,E=n.y,R=n.z;return i[0]=(1-(x+d))*A,i[1]=(p+M)*A,i[2]=(g-y)*A,i[3]=0,i[4]=(p-M)*E,i[5]=(1-(f+d))*E,i[6]=(m+v)*E,i[7]=0,i[8]=(g+y)*R,i[9]=(m-v)*R,i[10]=(1-(f+x))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=gi.set(i[0],i[1],i[2]).length();const o=gi.set(i[4],i[5],i[6]).length(),a=gi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],on.copy(this);const c=1/r,h=1/o,u=1/a;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,e.setFromRotationMatrix(on),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=vn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),p=(n+i)/(n-i);let g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===vn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===rr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=vn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),p=-(n+i)/(n-i);let g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===vn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===rr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const gi=new U,on=new Qt,Gh=new U(0,0,0),Vh=new U(1,1,1),Fn=new U,bs=new U,Xe=new U,Ea=new Qt,Aa=new Gi;class dn{constructor(t=0,e=0,n=0,i=dn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ea.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ea,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Aa.setFromEuler(this),this.setFromQuaternion(Aa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}dn.DEFAULT_ORDER="XYZ";class ec{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Wh=0;const Ra=new U,_i=new Gi,Tn=new Qt,Ts=new U,$i=new U,Xh=new U,qh=new Gi,Ca=new U(1,0,0),Pa=new U(0,1,0),La=new U(0,0,1),Da={type:"added"},Yh={type:"removed"},xi={type:"childadded",child:null},Rr={type:"childremoved",child:null};class ve extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ve.DEFAULT_UP.clone();const t=new U,e=new dn,n=new Gi,i=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Wt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ec,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _i.setFromAxisAngle(t,e),this.quaternion.multiply(_i),this}rotateOnWorldAxis(t,e){return _i.setFromAxisAngle(t,e),this.quaternion.premultiply(_i),this}rotateX(t){return this.rotateOnAxis(Ca,t)}rotateY(t){return this.rotateOnAxis(Pa,t)}rotateZ(t){return this.rotateOnAxis(La,t)}translateOnAxis(t,e){return Ra.copy(t).applyQuaternion(this.quaternion),this.position.add(Ra.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ca,t)}translateY(t){return this.translateOnAxis(Pa,t)}translateZ(t){return this.translateOnAxis(La,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ts.copy(t):Ts.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),$i.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt($i,Ts,this.up):Tn.lookAt(Ts,$i,this.up),this.quaternion.setFromRotationMatrix(Tn),i&&(Tn.extractRotation(i.matrixWorld),_i.setFromRotationMatrix(Tn),this.quaternion.premultiply(_i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Da),xi.child=t,this.dispatchEvent(xi),xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yh),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Da),xi.child=t,this.dispatchEvent(xi),xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,t,Xh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,qh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ve.DEFAULT_UP=new U(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const an=new U,En=new U,Cr=new U,An=new U,vi=new U,Mi=new U,Ia=new U,Pr=new U,Lr=new U,Dr=new U,Ir=new oe,Ur=new oe,Nr=new oe;class nn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),an.subVectors(t,e),i.cross(an);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){an.subVectors(i,e),En.subVectors(n,e),Cr.subVectors(t,e);const o=an.dot(an),a=an.dot(En),l=an.dot(Cr),c=En.dot(En),h=En.dot(Cr),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(o,An.y),l.addScaledVector(a,An.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Ir.setScalar(0),Ur.setScalar(0),Nr.setScalar(0),Ir.fromBufferAttribute(t,e),Ur.fromBufferAttribute(t,n),Nr.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ir,r.x),o.addScaledVector(Ur,r.y),o.addScaledVector(Nr,r.z),o}static isFrontFacing(t,e,n,i){return an.subVectors(n,e),En.subVectors(t,e),an.cross(En).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),En.subVectors(this.a,this.b),an.cross(En).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return nn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;vi.subVectors(i,n),Mi.subVectors(r,n),Pr.subVectors(t,n);const l=vi.dot(Pr),c=Mi.dot(Pr);if(l<=0&&c<=0)return e.copy(n);Lr.subVectors(t,i);const h=vi.dot(Lr),u=Mi.dot(Lr);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(vi,o);Dr.subVectors(t,r);const p=vi.dot(Dr),g=Mi.dot(Dr);if(g>=0&&p<=g)return e.copy(r);const x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Mi,a);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Ia.subVectors(r,i),a=(u-h)/(u-h+(p-g)),e.copy(i).addScaledVector(Ia,a);const d=1/(m+x+f);return o=x*d,a=f*d,e.copy(n).addScaledVector(vi,o).addScaledVector(Mi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const nc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Es={h:0,s:0,l:0};function Fr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Nt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=jt.workingColorSpace){if(t=na(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Fr(o,r,t+1/3),this.g=Fr(o,r,t),this.b=Fr(o,r,t-1/3)}return jt.colorSpaceToWorking(this,i),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){const n=nc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Dn(t.r),this.g=Dn(t.g),this.b=Dn(t.b),this}copyLinearToSRGB(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return jt.workingToColorSpace(Le.copy(this),t),Math.round($t(Le.r*255,0,255))*65536+Math.round($t(Le.g*255,0,255))*256+Math.round($t(Le.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(Le.copy(this),e);const n=Le.r,i=Le.g,r=Le.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=Ge){jt.workingToColorSpace(Le.copy(this),t);const e=Le.r,n=Le.g,i=Le.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(On),this.setHSL(On.h+t,On.s+e,On.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(On),t.getHSL(Es);const n=as(On.h,Es.h,e),i=as(On.s,Es.s,e),r=as(On.l,Es.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Le=new Nt;Nt.NAMES=nc;let $h=0;class ci extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=Ln(),this.name="",this.type="Material",this.blending=Di,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=so,this.blendDst=ro,this.blendEquation=ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Ni,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=va,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ui,this.stencilZFail=ui,this.stencilZPass=ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Di&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==so&&(n.blendSrc=this.blendSrc),this.blendDst!==ro&&(n.blendDst=this.blendDst),this.blendEquation!==ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ni&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==va&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ze extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const xe=new U,As=new Bt;let Kh=0;class Re{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xo,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)As.fromBufferAttribute(this,e),As.applyMatrix3(t),this.setXY(e,As.x,As.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=te(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=te(e,this.array),n=te(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=te(e,this.array),n=te(n,this.array),i=te(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=te(e,this.array),n=te(n,this.array),i=te(i,this.array),r=te(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xo&&(t.usage=this.usage),t}}class ic extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class sc extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ue extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Zh=0;const tn=new Qt,Or=new ve,Si=new U,qe=new li,Ki=new li,be=new U;class Se extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jl(t)?sc:ic)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return Or.lookAt(t),Or.updateMatrix(),this.applyMatrix4(Or.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Si).negate(),this.translate(Si.x,Si.y,Si.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ki.setFromBufferAttribute(a),this.morphTargetsRelative?(be.addVectors(qe.min,Ki.min),qe.expandByPoint(be),be.addVectors(qe.max,Ki.max),qe.expandByPoint(be)):(qe.expandByPoint(Ki.min),qe.expandByPoint(Ki.max))}qe.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)be.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(be));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)be.fromBufferAttribute(a,c),l&&(Si.fromBufferAttribute(t,c),be.add(Si)),i=Math.max(i,n.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new U,l[D]=new U;const c=new U,h=new U,u=new U,f=new Bt,p=new Bt,g=new Bt,x=new U,m=new U;function d(D,b,S){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),p.sub(f),g.sub(f);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),a[D].add(x),a[b].add(x),a[S].add(x),l[D].add(m),l[b].add(m),l[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let D=0,b=v.length;D<b;++D){const S=v[D],P=S.start,N=S.count;for(let B=P,Y=P+N;B<Y;B+=3)d(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const y=new U,M=new U,A=new U,E=new U;function R(D){A.fromBufferAttribute(i,D),E.copy(A);const b=a[D];y.copy(b),y.sub(A.multiplyScalar(A.dot(b))).normalize(),M.crossVectors(E,b);const P=M.dot(l[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,P)}for(let D=0,b=v.length;D<b;++D){const S=v[D],P=S.start,N=S.count;for(let B=P,Y=P+N;B<Y;B+=3)R(t.getX(B+0)),R(t.getX(B+1)),R(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const i=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new Re(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Se,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ua=new Qt,$n=new tc,Rs=new Vi,Na=new U,Cs=new U,Ps=new U,Ls=new U,zr=new U,Ds=new U,Fa=new U,Is=new U;class Tt extends ve{constructor(t=new Se,e=new ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Ds.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(zr.fromBufferAttribute(u,t),o?Ds.addScaledVector(zr,h):Ds.addScaledVector(zr.sub(e),h))}e.add(Ds)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rs.copy(n.boundingSphere),Rs.applyMatrix4(r),$n.copy(t.ray).recast(t.near),!(Rs.containsPoint($n.origin)===!1&&($n.intersectSphere(Rs,Na)===null||$n.origin.distanceToSquared(Na)>(t.far-t.near)**2))&&(Ua.copy(r).invert(),$n.copy(t.ray).applyMatrix4(Ua),!(n.boundingBox!==null&&$n.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$n)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],d=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,A=y;M<A;M+=3){const E=a.getX(M),R=a.getX(M+1),D=a.getX(M+2);i=Us(this,d,t,n,c,h,u,E,R,D),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){const v=a.getX(m),y=a.getX(m+1),M=a.getX(m+2);i=Us(this,o,t,n,c,h,u,v,y,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],d=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,A=y;M<A;M+=3){const E=M,R=M+1,D=M+2;i=Us(this,d,t,n,c,h,u,E,R,D),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){const v=m,y=m+1,M=m+2;i=Us(this,o,t,n,c,h,u,v,y,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function jh(s,t,e,n,i,r,o,a){let l;if(t.side===Be?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Vn,a),l===null)return null;Is.copy(a),Is.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Is);return c<e.near||c>e.far?null:{distance:c,point:Is.clone(),object:s}}function Us(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Cs),s.getVertexPosition(l,Ps),s.getVertexPosition(c,Ls);const h=jh(s,t,e,n,Cs,Ps,Ls,Fa);if(h){const u=new U;nn.getBarycoord(Fa,Cs,Ps,Ls,u),i&&(h.uv=nn.getInterpolatedAttribute(i,a,l,c,u,new Bt)),r&&(h.uv1=nn.getInterpolatedAttribute(r,a,l,c,u,new Bt)),o&&(h.normal=nn.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new U,materialIndex:0};nn.getNormal(Cs,Ps,Ls,f.normal),h.face=f,h.barycoord=u}return h}class Ee extends Se{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function g(x,m,d,v,y,M,A,E,R,D,b){const S=M/R,P=A/D,N=M/2,B=A/2,Y=E/2,W=R+1,V=D+1;let K=0,G=0;const Q=new U;for(let it=0;it<V;it++){const nt=it*P-B;for(let ct=0;ct<W;ct++){const Pt=ct*S-N;Q[x]=Pt*v,Q[m]=nt*y,Q[d]=Y,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[m]=0,Q[d]=E>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(ct/R),u.push(1-it/D),K+=1}}for(let it=0;it<D;it++)for(let nt=0;nt<R;nt++){const ct=f+nt+W*it,Pt=f+nt+W*(it+1),kt=f+(nt+1)+W*(it+1),Et=f+(nt+1)+W*it;l.push(ct,Pt,Et),l.push(Pt,kt,Et),G+=6}a.addGroup(p,G,b),p+=G,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Bi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Oe(s){const t={};for(let e=0;e<s.length;e++){const n=Bi(s[e]);for(const i in n)t[i]=n[i]}return t}function Jh(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function rc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const Qh={clone:Bi,merge:Oe};var tu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Sn extends ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tu,this.fragmentShader=eu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bi(t.uniforms),this.uniformsGroups=Jh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class oc extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zn=new U,Oa=new Bt,za=new Bt;class je extends oc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=fs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(os*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fs*2*Math.atan(Math.tan(os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zn.x,zn.y).multiplyScalar(-t/zn.z),zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zn.x,zn.y).multiplyScalar(-t/zn.z)}getViewSize(t,e){return this.getViewBounds(t,Oa,za),e.subVectors(za,Oa)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(os*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const yi=-90,wi=1;class nu extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new je(yi,wi,t,e);i.layers=this.layers,this.add(i);const r=new je(yi,wi,t,e);r.layers=this.layers,this.add(r);const o=new je(yi,wi,t,e);o.layers=this.layers,this.add(o);const a=new je(yi,wi,t,e);a.layers=this.layers,this.add(a);const l=new je(yi,wi,t,e);l.layers=this.layers,this.add(l);const c=new je(yi,wi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ac extends De{constructor(t=[],e=Fi,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class iu extends ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ac(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ee(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:Bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:Hn});r.uniforms.tEquirect.value=e;const o=new Tt(i,r),a=e.minFilter;return e.minFilter===si&&(e.minFilter=xn),new nu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class ce extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const su={type:"move"};class Br{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(su)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class sa{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new sa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ru extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ou{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xo,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Fe=new U;class ar{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=te(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=cn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=cn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=cn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=cn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=te(e,this.array),n=te(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=te(e,this.array),n=te(n,this.array),i=te(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=te(e,this.array),n=te(n,this.array),i=te(i,this.array),r=te(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ar(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ln extends ci{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let bi;const Zi=new U,Ti=new U,Ei=new U,Ai=new Bt,ji=new Bt,lc=new Qt,Ns=new U,Ji=new U,Fs=new U,Ba=new Bt,kr=new Bt,ka=new Bt;class gn extends ve{constructor(t=new ln){if(super(),this.isSprite=!0,this.type="Sprite",bi===void 0){bi=new Se;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ou(e,5);bi.setIndex([0,1,2,0,2,3]),bi.setAttribute("position",new ar(n,3,0,!1)),bi.setAttribute("uv",new ar(n,2,3,!1))}this.geometry=bi,this.material=t,this.center=new Bt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ti.setFromMatrixScale(this.matrixWorld),lc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ei.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ti.multiplyScalar(-Ei.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Os(Ns.set(-.5,-.5,0),Ei,o,Ti,i,r),Os(Ji.set(.5,-.5,0),Ei,o,Ti,i,r),Os(Fs.set(.5,.5,0),Ei,o,Ti,i,r),Ba.set(0,0),kr.set(1,0),ka.set(1,1);let a=t.ray.intersectTriangle(Ns,Ji,Fs,!1,Zi);if(a===null&&(Os(Ji.set(-.5,.5,0),Ei,o,Ti,i,r),kr.set(0,1),a=t.ray.intersectTriangle(Ns,Fs,Ji,!1,Zi),a===null))return;const l=t.ray.origin.distanceTo(Zi);l<t.near||l>t.far||e.push({distance:l,point:Zi.clone(),uv:nn.getInterpolation(Zi,Ns,Ji,Fs,Ba,kr,ka,new Bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Os(s,t,e,n,i,r){Ai.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ji.x=r*Ai.x-i*Ai.y,ji.y=i*Ai.x+r*Ai.y):ji.copy(Ai),s.copy(t),s.x+=ji.x,s.y+=ji.y,s.applyMatrix4(lc)}class cc extends De{constructor(t=null,e=1,n=1,i,r,o,a,l,c=ke,h=ke,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ha extends Re{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ri=new Qt,Ga=new Qt,zs=[],Va=new li,au=new Qt,Qi=new Tt,ts=new Vi;class lu extends Tt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ha(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,au)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ri),Va.copy(t.boundingBox).applyMatrix4(Ri),this.boundingBox.union(Va)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ri),ts.copy(t.boundingSphere).applyMatrix4(Ri),this.boundingSphere.union(ts)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Qi.geometry=this.geometry,Qi.material=this.material,Qi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ts.copy(this.boundingSphere),ts.applyMatrix4(n),t.ray.intersectsSphere(ts)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ri),Ga.multiplyMatrices(n,Ri),Qi.matrixWorld=Ga,Qi.raycast(t,zs);for(let o=0,a=zs.length;o<a;o++){const l=zs[o];l.instanceId=r,l.object=this,e.push(l)}zs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ha(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new cc(new Float32Array(i*this.count),i,this.count,ur,hn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Hr=new U,cu=new U,hu=new Wt;class Jn{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Hr.subVectors(n,e).cross(cu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Hr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||hu.getNormalMatrix(t),i=this.coplanarPoint(Hr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Kn=new Vi,uu=new Bt(.5,.5),Bs=new U;class ra{constructor(t=new Jn,e=new Jn,n=new Jn,i=new Jn,r=new Jn,o=new Jn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vn,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],x=r[9],m=r[10],d=r[11],v=r[12],y=r[13],M=r[14],A=r[15];if(i[0].setComponents(c-o,p-h,d-g,A-v).normalize(),i[1].setComponents(c+o,p+h,d+g,A+v).normalize(),i[2].setComponents(c+a,p+u,d+x,A+y).normalize(),i[3].setComponents(c-a,p-u,d-x,A-y).normalize(),n)i[4].setComponents(l,f,m,M).normalize(),i[5].setComponents(c-l,p-f,d-m,A-M).normalize();else if(i[4].setComponents(c-l,p-f,d-m,A-M).normalize(),e===vn)i[5].setComponents(c+l,p+f,d+m,A+M).normalize();else if(e===rr)i[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(t){Kn.center.set(0,0,0);const e=uu.distanceTo(t.center);return Kn.radius=.7071067811865476+e,Kn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Bs.x=i.normal.x>0?t.max.x:t.min.x,Bs.y=i.normal.y>0?t.max.y:t.min.y,Bs.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Bs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Qs extends ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Wa=new Qt,qo=new tc,ks=new Vi,Hs=new U;class Gr extends ve{constructor(t=new Se,e=new Qs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ks.copy(n.boundingSphere),ks.applyMatrix4(i),ks.radius+=r,t.ray.intersectsSphere(ks)===!1)return;Wa.copy(i).invert(),qo.copy(t.ray).applyMatrix4(Wa);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,x=p;g<x;g++){const m=c.getX(g);Hs.fromBufferAttribute(u,m),Xa(Hs,m,l,i,t,e,this)}}else{const f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,x=p;g<x;g++)Hs.fromBufferAttribute(u,g),Xa(Hs,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Xa(s,t,e,n,i,r,o){const a=qo.distanceSqToPoint(s);if(a<e){const l=new U;qo.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class du extends De{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class hc extends De{constructor(t,e,n=oi,i,r,o,a=ke,l=ke,c,h=us,u=1){if(h!==us&&h!==ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ia(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class uc extends De{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class dr extends Se{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new U,h=new Bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const p=n+u/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(a,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ge extends Se{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],p=[];let g=0;const x=[],m=n/2;let d=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(f,3)),this.setAttribute("uv",new ue(p,2));function v(){const M=new U,A=new U;let E=0;const R=(e-t)/n;for(let D=0;D<=r;D++){const b=[],S=D/r,P=S*(e-t)+t;for(let N=0;N<=i;N++){const B=N/i,Y=B*l+a,W=Math.sin(Y),V=Math.cos(Y);A.x=P*W,A.y=-S*n+m,A.z=P*V,u.push(A.x,A.y,A.z),M.set(W,R,V).normalize(),f.push(M.x,M.y,M.z),p.push(B,1-S),b.push(g++)}x.push(b)}for(let D=0;D<i;D++)for(let b=0;b<r;b++){const S=x[b][D],P=x[b+1][D],N=x[b+1][D+1],B=x[b][D+1];(t>0||b!==0)&&(h.push(S,P,B),E+=3),(e>0||b!==r-1)&&(h.push(P,N,B),E+=3)}c.addGroup(d,E,0),d+=E}function y(M){const A=g,E=new Bt,R=new U;let D=0;const b=M===!0?t:e,S=M===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,m*S,0),f.push(0,S,0),p.push(.5,.5),g++;const P=g;for(let N=0;N<=i;N++){const Y=N/i*l+a,W=Math.cos(Y),V=Math.sin(Y);R.x=b*V,R.y=m*S,R.z=b*W,u.push(R.x,R.y,R.z),f.push(0,S,0),E.x=W*.5+.5,E.y=V*.5*S+.5,p.push(E.x,E.y),g++}for(let N=0;N<i;N++){const B=A+N,Y=P+N;M===!0?h.push(Y,Y+1,B):h.push(Y+1,Y,B),D+=3}c.addGroup(d,D,M===!0?1:2),d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Pn extends ge{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Pn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class oa extends Se{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new U,M=new U,A=new U;for(let E=0;E<e.length;E+=3)p(e[E+0],y),p(e[E+1],M),p(e[E+2],A),l(y,M,A,v)}function l(v,y,M,A){const E=A+1,R=[];for(let D=0;D<=E;D++){R[D]=[];const b=v.clone().lerp(M,D/E),S=y.clone().lerp(M,D/E),P=E-D;for(let N=0;N<=P;N++)N===0&&D===E?R[D][N]=b:R[D][N]=b.clone().lerp(S,N/P)}for(let D=0;D<E;D++)for(let b=0;b<2*(E-D)-1;b++){const S=Math.floor(b/2);b%2===0?(f(R[D][S+1]),f(R[D+1][S]),f(R[D][S])):(f(R[D][S+1]),f(R[D+1][S+1]),f(R[D+1][S]))}}function c(v){const y=new U;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(v),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){const v=new U;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const M=m(v)/2/Math.PI+.5,A=d(v)/Math.PI+.5;o.push(M,1-A)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){const y=o[v+0],M=o[v+2],A=o[v+4],E=Math.max(y,M,A),R=Math.min(y,M,A);E>.9&&R<.1&&(y<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function p(v,y){const M=v*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function g(){const v=new U,y=new U,M=new U,A=new U,E=new Bt,R=new Bt,D=new Bt;for(let b=0,S=0;b<r.length;b+=9,S+=6){v.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),M.set(r[b+6],r[b+7],r[b+8]),E.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),D.set(o[S+4],o[S+5]),A.copy(v).add(y).add(M).divideScalar(3);const P=m(A);x(E,S+0,v,P),x(R,S+2,y,P),x(D,S+4,M,P)}}function x(v,y,M,A){A<0&&v.x===1&&(o[y]=v.x-1),M.x===0&&M.z===0&&(o[y]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oa(t.vertices,t.indices,t.radius,t.details)}}class aa extends oa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new aa(t.radius,t.detail)}}class Ze extends Se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){const v=d*f-o;for(let y=0;y<c;y++){const M=y*u-r;g.push(M,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){const y=v+c*d,M=v+c*(d+1),A=v+1+c*(d+1),E=v+1+c*d;p.push(y,M,E),p.push(M,A,E)}this.setIndex(p),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ze(t.width,t.height,t.widthSegments,t.heightSegments)}}class la extends Se{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/i,p=new U,g=new Bt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){const d=r+m/n*o;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<i;x++){const m=x*(n+1);for(let d=0;d<n;d++){const v=d+m,y=v,M=v+n+1,A=v+n+2,E=v+1;a.push(y,M,E),a.push(M,A,E)}}this.setIndex(a),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(c,3)),this.setAttribute("uv",new ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new la(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ui extends Se{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new U,f=new U,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){const v=[],y=d/n;let M=0;d===0&&o===0?M=.5/e:d===n&&l===Math.PI&&(M=-.5/e);for(let A=0;A<=e;A++){const E=A/e;u.x=-t*Math.cos(i+E*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+E*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(E+M,1-y),v.push(c++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<e;v++){const y=h[d][v+1],M=h[d][v],A=h[d+1][v],E=h[d+1][v+1];(d!==0||o>0)&&p.push(y,M,E),(d!==n-1||l<Math.PI)&&p.push(M,A,E)}this.setIndex(p),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ui(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class dc extends ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class fc extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ah,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class fu extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class fr extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class pu extends fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Vr=new Qt,qa=new U,Ya=new U;class pc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ra,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;qa.setFromMatrixPosition(t.matrixWorld),e.position.copy(qa),Ya.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ya),e.updateMatrixWorld(),Vr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vr,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const $a=new Qt,es=new U,Wr=new U;class mu extends pc{constructor(){super(new je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Bt(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),es.setFromMatrixPosition(t.matrixWorld),n.position.copy(es),Wr.copy(n.position),Wr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Wr),n.updateMatrixWorld(),i.makeTranslation(-es.x,-es.y,-es.z),$a.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($a,n.coordinateSystem,n.reversedDepth)}}class gu extends fr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new mu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class mc extends oc{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class _u extends pc{constructor(){super(new mc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xu extends fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new _u}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class vu extends fr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Mu extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Ka(s,t,e,n){const i=Su(n);switch(e){case ql:return s*t;case ur:return s*t/i.components*i.byteLength;case Qo:return s*t/i.components*i.byteLength;case $l:return s*t*2/i.components*i.byteLength;case ta:return s*t*2/i.components*i.byteLength;case Yl:return s*t*3/i.components*i.byteLength;case un:return s*t*4/i.components*i.byteLength;case ea:return s*t*4/i.components*i.byteLength;case Ks:case Zs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case js:case Js:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xo:case Mo:return Math.max(s,16)*Math.max(t,8)/4;case _o:case vo:return Math.max(s,8)*Math.max(t,8)/2;case So:case yo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case wo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case bo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case To:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Co:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Po:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Do:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Io:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case No:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Fo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case zo:case Bo:case ko:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ho:case Go:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Vo:case Wo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Su(s){switch(s){case Mn:case Gl:return{byteLength:1,components:1};case cs:case Vl:case ms:return{byteLength:2,components:1};case jo:case Jo:return{byteLength:2,components:4};case oi:case Zo:case hn:return{byteLength:4,components:1};case Wl:case Xl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ko}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ko);function gc(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function yu(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const x=u[p];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var wu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bu=`#ifdef USE_ALPHAHASH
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
#endif`,Tu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Eu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Au=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ru=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cu=`#ifdef USE_AOMAP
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
#endif`,Pu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lu=`#ifdef USE_BATCHING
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
#endif`,Du=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Iu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fu=`#ifdef USE_IRIDESCENCE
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
#endif`,Ou=`#ifdef USE_BUMPMAP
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
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qu=`#define PI 3.141592653589793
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
} // validated`,Yu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$u=`vec3 transformedNormal = objectNormal;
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
#endif`,Ku=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ju=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ju=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qu="gl_FragColor = linearToOutputTexel( gl_FragColor );",td=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ed=`#ifdef USE_ENVMAP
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
#endif`,nd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,id=`#ifdef USE_ENVMAP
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
#endif`,sd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rd=`#ifdef USE_ENVMAP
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
#endif`,od=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ad=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ld=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hd=`#ifdef USE_GRADIENTMAP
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
}`,ud=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pd=`uniform bool receiveShadow;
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
#endif`,md=`#ifdef USE_ENVMAP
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
#endif`,gd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Md=`PhysicalMaterial material;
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
#endif`,Sd=`struct PhysicalMaterial {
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
}`,yd=`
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
#endif`,wd=`#if defined( RE_IndirectDiffuse )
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
#endif`,bd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Td=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ed=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ad=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ld=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dd=`#if defined( USE_POINTS_UV )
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
#endif`,Id=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ud=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Od=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zd=`#ifdef USE_MORPHTARGETS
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
#endif`,Bd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xd=`#ifdef USE_NORMALMAP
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
#endif`,qd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$d=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ef=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,of=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,af=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lf=`float getShadowMask() {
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
}`,cf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hf=`#ifdef USE_SKINNING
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
#endif`,uf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,df=`#ifdef USE_SKINNING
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
#endif`,ff=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_f=`#ifdef USE_TRANSMISSION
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
#endif`,xf=`#ifdef USE_TRANSMISSION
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
#endif`,vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bf=`uniform sampler2D t2D;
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
}`,Tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ef=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Af=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cf=`#include <common>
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
}`,Pf=`#if DEPTH_PACKING == 3200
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
}`,Lf=`#define DISTANCE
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
}`,Df=`#define DISTANCE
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
}`,If=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nf=`uniform float scale;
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
}`,Ff=`uniform vec3 diffuse;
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
}`,Of=`#include <common>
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
}`,zf=`uniform vec3 diffuse;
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
}`,Bf=`#define LAMBERT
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
}`,kf=`#define LAMBERT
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
}`,Hf=`#define MATCAP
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
}`,Gf=`#define MATCAP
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
}`,Vf=`#define NORMAL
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
}`,Wf=`#define NORMAL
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
}`,Xf=`#define PHONG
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
}`,qf=`#define PHONG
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
}`,Yf=`#define STANDARD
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
}`,$f=`#define STANDARD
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
}`,Kf=`#define TOON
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
}`,Zf=`#define TOON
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
}`,jf=`uniform float size;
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
}`,Jf=`uniform vec3 diffuse;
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
}`,Qf=`#include <common>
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
}`,tp=`uniform vec3 color;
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
}`,ep=`uniform float rotation;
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
}`,np=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:wu,alphahash_pars_fragment:bu,alphamap_fragment:Tu,alphamap_pars_fragment:Eu,alphatest_fragment:Au,alphatest_pars_fragment:Ru,aomap_fragment:Cu,aomap_pars_fragment:Pu,batching_pars_vertex:Lu,batching_vertex:Du,begin_vertex:Iu,beginnormal_vertex:Uu,bsdfs:Nu,iridescence_fragment:Fu,bumpmap_pars_fragment:Ou,clipping_planes_fragment:zu,clipping_planes_pars_fragment:Bu,clipping_planes_pars_vertex:ku,clipping_planes_vertex:Hu,color_fragment:Gu,color_pars_fragment:Vu,color_pars_vertex:Wu,color_vertex:Xu,common:qu,cube_uv_reflection_fragment:Yu,defaultnormal_vertex:$u,displacementmap_pars_vertex:Ku,displacementmap_vertex:Zu,emissivemap_fragment:ju,emissivemap_pars_fragment:Ju,colorspace_fragment:Qu,colorspace_pars_fragment:td,envmap_fragment:ed,envmap_common_pars_fragment:nd,envmap_pars_fragment:id,envmap_pars_vertex:sd,envmap_physical_pars_fragment:md,envmap_vertex:rd,fog_vertex:od,fog_pars_vertex:ad,fog_fragment:ld,fog_pars_fragment:cd,gradientmap_pars_fragment:hd,lightmap_pars_fragment:ud,lights_lambert_fragment:dd,lights_lambert_pars_fragment:fd,lights_pars_begin:pd,lights_toon_fragment:gd,lights_toon_pars_fragment:_d,lights_phong_fragment:xd,lights_phong_pars_fragment:vd,lights_physical_fragment:Md,lights_physical_pars_fragment:Sd,lights_fragment_begin:yd,lights_fragment_maps:wd,lights_fragment_end:bd,logdepthbuf_fragment:Td,logdepthbuf_pars_fragment:Ed,logdepthbuf_pars_vertex:Ad,logdepthbuf_vertex:Rd,map_fragment:Cd,map_pars_fragment:Pd,map_particle_fragment:Ld,map_particle_pars_fragment:Dd,metalnessmap_fragment:Id,metalnessmap_pars_fragment:Ud,morphinstance_vertex:Nd,morphcolor_vertex:Fd,morphnormal_vertex:Od,morphtarget_pars_vertex:zd,morphtarget_vertex:Bd,normal_fragment_begin:kd,normal_fragment_maps:Hd,normal_pars_fragment:Gd,normal_pars_vertex:Vd,normal_vertex:Wd,normalmap_pars_fragment:Xd,clearcoat_normal_fragment_begin:qd,clearcoat_normal_fragment_maps:Yd,clearcoat_pars_fragment:$d,iridescence_pars_fragment:Kd,opaque_fragment:Zd,packing:jd,premultiplied_alpha_fragment:Jd,project_vertex:Qd,dithering_fragment:tf,dithering_pars_fragment:ef,roughnessmap_fragment:nf,roughnessmap_pars_fragment:sf,shadowmap_pars_fragment:rf,shadowmap_pars_vertex:of,shadowmap_vertex:af,shadowmask_pars_fragment:lf,skinbase_vertex:cf,skinning_pars_vertex:hf,skinning_vertex:uf,skinnormal_vertex:df,specularmap_fragment:ff,specularmap_pars_fragment:pf,tonemapping_fragment:mf,tonemapping_pars_fragment:gf,transmission_fragment:_f,transmission_pars_fragment:xf,uv_pars_fragment:vf,uv_pars_vertex:Mf,uv_vertex:Sf,worldpos_vertex:yf,background_vert:wf,background_frag:bf,backgroundCube_vert:Tf,backgroundCube_frag:Ef,cube_vert:Af,cube_frag:Rf,depth_vert:Cf,depth_frag:Pf,distanceRGBA_vert:Lf,distanceRGBA_frag:Df,equirect_vert:If,equirect_frag:Uf,linedashed_vert:Nf,linedashed_frag:Ff,meshbasic_vert:Of,meshbasic_frag:zf,meshlambert_vert:Bf,meshlambert_frag:kf,meshmatcap_vert:Hf,meshmatcap_frag:Gf,meshnormal_vert:Vf,meshnormal_frag:Wf,meshphong_vert:Xf,meshphong_frag:qf,meshphysical_vert:Yf,meshphysical_frag:$f,meshtoon_vert:Kf,meshtoon_frag:Zf,points_vert:jf,points_frag:Jf,shadow_vert:Qf,shadow_frag:tp,sprite_vert:ep,sprite_frag:np},mt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},_n={basic:{uniforms:Oe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Oe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Oe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Oe([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Oe([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Oe([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Oe([mt.points,mt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Oe([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Oe([mt.common,mt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Oe([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Oe([mt.sprite,mt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Oe([mt.common,mt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Oe([mt.lights,mt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};_n.physical={uniforms:Oe([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const Gs={r:0,b:0,g:0},Zn=new dn,ip=new Qt;function sp(s,t,e,n,i,r,o){const a=new Nt(0);let l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function x(y){let M=!1;const A=g(y);A===null?d(a,l):A&&A.isColor&&(d(A,1),M=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,M){const A=g(M);A&&(A.isCubeTexture||A.mapping===hr)?(h===void 0&&(h=new Tt(new Ee(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:Bi(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Zn.copy(M.backgroundRotation),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ip.makeRotationFromEuler(Zn)),h.material.toneMapped=jt.getTransfer(A.colorSpace)!==re,(u!==A||f!==A.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,p=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Tt(new Ze(2,2),new Sn({name:"BackgroundMaterial",uniforms:Bi(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=jt.getTransfer(A.colorSpace)!==re,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,p=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,M){y.getRGB(Gs,rc(s)),n.buffers.color.setClear(Gs.r,Gs.g,Gs.b,M,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),l=M,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(a,l)},render:x,addToRenderList:m,dispose:v}}function rp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(S,P,N,B,Y){let W=!1;const V=u(B,N,P);r!==V&&(r=V,c(r.object)),W=p(S,B,N,Y),W&&g(S,B,N,Y),Y!==null&&t.update(Y,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,M(S,P,N,B),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,P,N){const B=N.wireframe===!0;let Y=n[S.id];Y===void 0&&(Y={},n[S.id]=Y);let W=Y[P.id];W===void 0&&(W={},Y[P.id]=W);let V=W[B];return V===void 0&&(V=f(l()),W[B]=V),V}function f(S){const P=[],N=[],B=[];for(let Y=0;Y<e;Y++)P[Y]=0,N[Y]=0,B[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:B,object:S,attributes:{},index:null}}function p(S,P,N,B){const Y=r.attributes,W=P.attributes;let V=0;const K=N.getAttributes();for(const G in K)if(K[G].location>=0){const it=Y[G];let nt=W[G];if(nt===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor)),it===void 0||it.attribute!==nt||nt&&it.data!==nt.data)return!0;V++}return r.attributesNum!==V||r.index!==B}function g(S,P,N,B){const Y={},W=P.attributes;let V=0;const K=N.getAttributes();for(const G in K)if(K[G].location>=0){let it=W[G];it===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(it=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(it=S.instanceColor));const nt={};nt.attribute=it,it&&it.data&&(nt.data=it.data),Y[G]=nt,V++}r.attributes=Y,r.attributesNum=V,r.index=B}function x(){const S=r.newAttributes;for(let P=0,N=S.length;P<N;P++)S[P]=0}function m(S){d(S,0)}function d(S,P){const N=r.newAttributes,B=r.enabledAttributes,Y=r.attributeDivisors;N[S]=1,B[S]===0&&(s.enableVertexAttribArray(S),B[S]=1),Y[S]!==P&&(s.vertexAttribDivisor(S,P),Y[S]=P)}function v(){const S=r.newAttributes,P=r.enabledAttributes;for(let N=0,B=P.length;N<B;N++)P[N]!==S[N]&&(s.disableVertexAttribArray(N),P[N]=0)}function y(S,P,N,B,Y,W,V){V===!0?s.vertexAttribIPointer(S,P,N,Y,W):s.vertexAttribPointer(S,P,N,B,Y,W)}function M(S,P,N,B){x();const Y=B.attributes,W=N.getAttributes(),V=P.defaultAttributeValues;for(const K in W){const G=W[K];if(G.location>=0){let Q=Y[K];if(Q===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor)),Q!==void 0){const it=Q.normalized,nt=Q.itemSize,ct=t.get(Q);if(ct===void 0)continue;const Pt=ct.buffer,kt=ct.type,Et=ct.bytesPerElement,$=kt===s.INT||kt===s.UNSIGNED_INT||Q.gpuType===Zo;if(Q.isInterleavedBufferAttribute){const Z=Q.data,pt=Z.stride,vt=Q.offset;if(Z.isInstancedInterleavedBuffer){for(let ut=0;ut<G.locationSize;ut++)d(G.location+ut,Z.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ut=0;ut<G.locationSize;ut++)m(G.location+ut);s.bindBuffer(s.ARRAY_BUFFER,Pt);for(let ut=0;ut<G.locationSize;ut++)y(G.location+ut,nt/G.locationSize,kt,it,pt*Et,(vt+nt/G.locationSize*ut)*Et,$)}else{if(Q.isInstancedBufferAttribute){for(let Z=0;Z<G.locationSize;Z++)d(G.location+Z,Q.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Z=0;Z<G.locationSize;Z++)m(G.location+Z);s.bindBuffer(s.ARRAY_BUFFER,Pt);for(let Z=0;Z<G.locationSize;Z++)y(G.location+Z,nt/G.locationSize,kt,it,nt*Et,nt/G.locationSize*Z*Et,$)}}else if(V!==void 0){const it=V[K];if(it!==void 0)switch(it.length){case 2:s.vertexAttrib2fv(G.location,it);break;case 3:s.vertexAttrib3fv(G.location,it);break;case 4:s.vertexAttrib4fv(G.location,it);break;default:s.vertexAttrib1fv(G.location,it)}}}}v()}function A(){D();for(const S in n){const P=n[S];for(const N in P){const B=P[N];for(const Y in B)h(B[Y].object),delete B[Y];delete P[N]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;const P=n[S.id];for(const N in P){const B=P[N];for(const Y in B)h(B[Y].object),delete B[Y];delete P[N]}delete n[S.id]}function R(S){for(const P in n){const N=n[P];if(N[S.id]===void 0)continue;const B=N[S.id];for(const Y in B)h(B[Y].object),delete B[Y];delete N[S.id]}}function D(){b(),o=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:D,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function op(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,f){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ap(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==un&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const D=R===ms&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Mn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==hn&&!D)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:A,maxSamples:E}}function lp(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Jn,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||n!==0||i;return i=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const v=r?0:n,y=v*4;let M=d.clippingState||null;l.value=M,M=h(g,f,y,p);for(let A=0;A!==y;++A)M[A]=e[A];d.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const d=p+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,M=p;y!==x;++y,M+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function cp(s){let t=new WeakMap;function e(o,a){return a===po?o.mapping=Fi:a===mo&&(o.mapping=Oi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===po||a===mo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new iu(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Li=4,Za=[.125,.215,.35,.446,.526,.582],ni=20,Xr=new mc,ja=new Nt;let qr=null,Yr=0,$r=0,Kr=!1;const Qn=(1+Math.sqrt(5))/2,Ci=1/Qn,Ja=[new U(-Qn,Ci,0),new U(Qn,Ci,0),new U(-Ci,0,Qn),new U(Ci,0,Qn),new U(0,Qn,-Ci),new U(0,Qn,Ci),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],hp=new U;class Qa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=hp}=r;qr=this._renderer.getRenderTarget(),Yr=this._renderer.getActiveCubeFace(),$r=this._renderer.getActiveMipmapLevel(),Kr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=el(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(qr,Yr,$r),this._renderer.xr.enabled=Kr,t.scissorTest=!1,Vs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fi||t.mapping===Oi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),qr=this._renderer.getRenderTarget(),Yr=this._renderer.getActiveCubeFace(),$r=this._renderer.getActiveMipmapLevel(),Kr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:ms,format:un,colorSpace:zi,depthBuffer:!1},i=tl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=up(r)),this._blurMaterial=dp(r,t,e)}return i}_compileMaterial(t){const e=new Tt(this._lodPlanes[0],t);this._renderer.compile(e,Xr)}_sceneToCubeUV(t,e,n,i,r){const l=new je(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(ja),u.toneMapping=Gn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const x=new ze({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),m=new Tt(new Ee,x);let d=!1;const v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,d=!0):(x.color.copy(ja),d=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):M===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const A=this._cubeSize;Vs(i,M*A,y>2?A:0,A,A),u.setRenderTarget(i),d&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Fi||t.mapping===Oi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=nl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=el());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Vs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Xr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ja[(i-r-1)%Ja.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Tt(this._lodPlanes[i],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ni-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):ni;m>ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ni}`);const d=[];let v=0;for(let R=0;R<ni;++R){const D=R/x,b=Math.exp(-D*D/2);d.push(b),R===0?v+=b:R<m&&(v+=2*b)}for(let R=0;R<d.length;R++)d[R]=d[R]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;const M=this._sizeLods[i],A=3*M*(i>y-Li?i-y+Li:0),E=4*(this._cubeSize-M);Vs(e,A,E,3*M,2*M),l.setRenderTarget(e),l.render(u,Xr)}}function up(s){const t=[],e=[],n=[];let i=s;const r=s-Li+1+Za.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Li?l=Za[o-s+Li-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,v=new Float32Array(x*g*p),y=new Float32Array(m*g*p),M=new Float32Array(d*g*p);for(let E=0;E<p;E++){const R=E%3*2/3-1,D=E>2?0:-1,b=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];v.set(b,x*g*E),y.set(f,m*g*E);const S=[E,E,E,E,E,E];M.set(S,d*g*E)}const A=new Se;A.setAttribute("position",new Re(v,x)),A.setAttribute("uv",new Re(y,m)),A.setAttribute("faceIndex",new Re(M,d)),t.push(A),i>Li&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function tl(s,t,e){const n=new ai(s,t,e);return n.texture.mapping=hr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vs(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function dp(s,t,e){const n=new Float32Array(ni),i=new U(0,1,0);return new Sn({name:"SphericalGaussianBlur",defines:{n:ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ca(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function el(){return new Sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ca(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function nl(){return new Sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ca(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function ca(){return`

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
	`}function fp(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===po||l===mo,h=l===Fi||l===Oi;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Qa(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new Qa(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function pp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ps("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function mp(s,t,e,n){const i={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const p in f)t.update(f[p],s.ARRAY_BUFFER)}function c(u){const f=[],p=u.index,g=u.attributes.position;let x=0;if(p!==null){const v=p.array;x=p.version;for(let y=0,M=v.length;y<M;y+=3){const A=v[y+0],E=v[y+1],R=v[y+2];f.push(A,E,E,R,R,A)}}else if(g!==void 0){const v=g.array;x=g.version;for(let y=0,M=v.length/3-1;y<M;y+=3){const A=y+0,E=y+1,R=y+2;f.push(A,E,E,R,R,A)}}else return;const m=new(Jl(f)?sc:ic)(f,1);m.version=x;const d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function gp(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){s.drawElements(n,p,r,f*o),e.update(p,n,1)}function c(f,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,f*o,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function u(f,p,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,g);let d=0;for(let v=0;v<g;v++)d+=p[v]*x[v];e.update(d,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function _p(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function xp(s,t,e){const n=new WeakMap,i=new oe;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let S=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var p=S;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),x===!0&&(M=2),m===!0&&(M=3);let A=a.attributes.position.count*M,E=1;A>t.maxTextureSize&&(E=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const R=new Float32Array(A*E*4*u),D=new Ql(R,A,E,u);D.type=hn,D.needsUpdate=!0;const b=M*4;for(let P=0;P<u;P++){const N=d[P],B=v[P],Y=y[P],W=A*E*4*P;for(let V=0;V<N.count;V++){const K=V*b;g===!0&&(i.fromBufferAttribute(N,V),R[W+K+0]=i.x,R[W+K+1]=i.y,R[W+K+2]=i.z,R[W+K+3]=0),x===!0&&(i.fromBufferAttribute(B,V),R[W+K+4]=i.x,R[W+K+5]=i.y,R[W+K+6]=i.z,R[W+K+7]=0),m===!0&&(i.fromBufferAttribute(Y,V),R[W+K+8]=i.x,R[W+K+9]=i.y,R[W+K+10]=i.z,R[W+K+11]=Y.itemSize===4?i.w:1)}}f={count:u,texture:D,size:new Bt(A,E)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function vp(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const _c=new De,il=new hc(1,1),xc=new Ql,vc=new kh,Mc=new ac,sl=[],rl=[],ol=new Float32Array(16),al=new Float32Array(9),ll=new Float32Array(4);function Wi(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=sl[i];if(r===void 0&&(r=new Float32Array(i),sl[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ye(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function we(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function pr(s,t){let e=rl[t];e===void 0&&(e=new Int32Array(t),rl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Mp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Sp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;s.uniform2fv(this.addr,t),we(e,t)}}function yp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;s.uniform3fv(this.addr,t),we(e,t)}}function wp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;s.uniform4fv(this.addr,t),we(e,t)}}function bp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(ye(e,n))return;ll.set(n),s.uniformMatrix2fv(this.addr,!1,ll),we(e,n)}}function Tp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(ye(e,n))return;al.set(n),s.uniformMatrix3fv(this.addr,!1,al),we(e,n)}}function Ep(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(ye(e,n))return;ol.set(n),s.uniformMatrix4fv(this.addr,!1,ol),we(e,n)}}function Ap(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Rp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;s.uniform2iv(this.addr,t),we(e,t)}}function Cp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;s.uniform3iv(this.addr,t),we(e,t)}}function Pp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;s.uniform4iv(this.addr,t),we(e,t)}}function Lp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Dp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;s.uniform2uiv(this.addr,t),we(e,t)}}function Ip(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;s.uniform3uiv(this.addr,t),we(e,t)}}function Up(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;s.uniform4uiv(this.addr,t),we(e,t)}}function Np(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(il.compareFunction=jl,r=il):r=_c,e.setTexture2D(t||r,i)}function Fp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||vc,i)}function Op(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Mc,i)}function zp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||xc,i)}function Bp(s){switch(s){case 5126:return Mp;case 35664:return Sp;case 35665:return yp;case 35666:return wp;case 35674:return bp;case 35675:return Tp;case 35676:return Ep;case 5124:case 35670:return Ap;case 35667:case 35671:return Rp;case 35668:case 35672:return Cp;case 35669:case 35673:return Pp;case 5125:return Lp;case 36294:return Dp;case 36295:return Ip;case 36296:return Up;case 35678:case 36198:case 36298:case 36306:case 35682:return Np;case 35679:case 36299:case 36307:return Fp;case 35680:case 36300:case 36308:case 36293:return Op;case 36289:case 36303:case 36311:case 36292:return zp}}function kp(s,t){s.uniform1fv(this.addr,t)}function Hp(s,t){const e=Wi(t,this.size,2);s.uniform2fv(this.addr,e)}function Gp(s,t){const e=Wi(t,this.size,3);s.uniform3fv(this.addr,e)}function Vp(s,t){const e=Wi(t,this.size,4);s.uniform4fv(this.addr,e)}function Wp(s,t){const e=Wi(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Xp(s,t){const e=Wi(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function qp(s,t){const e=Wi(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Yp(s,t){s.uniform1iv(this.addr,t)}function $p(s,t){s.uniform2iv(this.addr,t)}function Kp(s,t){s.uniform3iv(this.addr,t)}function Zp(s,t){s.uniform4iv(this.addr,t)}function jp(s,t){s.uniform1uiv(this.addr,t)}function Jp(s,t){s.uniform2uiv(this.addr,t)}function Qp(s,t){s.uniform3uiv(this.addr,t)}function tm(s,t){s.uniform4uiv(this.addr,t)}function em(s,t,e){const n=this.cache,i=t.length,r=pr(e,i);ye(n,r)||(s.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||_c,r[o])}function nm(s,t,e){const n=this.cache,i=t.length,r=pr(e,i);ye(n,r)||(s.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||vc,r[o])}function im(s,t,e){const n=this.cache,i=t.length,r=pr(e,i);ye(n,r)||(s.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Mc,r[o])}function sm(s,t,e){const n=this.cache,i=t.length,r=pr(e,i);ye(n,r)||(s.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||xc,r[o])}function rm(s){switch(s){case 5126:return kp;case 35664:return Hp;case 35665:return Gp;case 35666:return Vp;case 35674:return Wp;case 35675:return Xp;case 35676:return qp;case 5124:case 35670:return Yp;case 35667:case 35671:return $p;case 35668:case 35672:return Kp;case 35669:case 35673:return Zp;case 5125:return jp;case 36294:return Jp;case 36295:return Qp;case 36296:return tm;case 35678:case 36198:case 36298:case 36306:case 35682:return em;case 35679:case 36299:case 36307:return nm;case 35680:case 36300:case 36308:case 36293:return im;case 36289:case 36303:case 36311:case 36292:return sm}}class om{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bp(e.type)}}class am{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rm(e.type)}}class lm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Zr=/(\w+)(\])?(\[|\.)?/g;function cl(s,t){s.seq.push(t),s.map[t.id]=t}function cm(s,t,e){const n=s.name,i=n.length;for(Zr.lastIndex=0;;){const r=Zr.exec(n),o=Zr.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){cl(e,c===void 0?new om(a,s,t):new am(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new lm(a),cl(e,u)),e=u}}}class tr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);cm(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function hl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const hm=37297;let um=0;function dm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ul=new Wt;function fm(s){jt._getMatrix(ul,jt.workingColorSpace,s);const t=`mat3( ${ul.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(s)){case sr:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function dl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+dm(s.getShaderSource(t),a)}else return r}function pm(s,t){const e=fm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function mm(s,t){let e;switch(t){case th:e="Linear";break;case eh:e="Reinhard";break;case nh:e="Cineon";break;case kl:e="ACESFilmic";break;case sh:e="AgX";break;case rh:e="Neutral";break;case ih:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ws=new U;function gm(){jt.getLuminanceCoefficients(Ws);const s=Ws.x.toFixed(4),t=Ws.y.toFixed(4),e=Ws.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _m(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(is).join(`
`)}function xm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function is(s){return s!==""}function fl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Mm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yo(s){return s.replace(Mm,ym)}const Sm=new Map;function ym(s,t){let e=Xt[t];if(e===void 0){const n=Sm.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yo(e)}const wm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ml(s){return s.replace(wm,bm)}function bm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function gl(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Tm(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ol?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===zl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Rn&&(t="SHADOWMAP_TYPE_VSM"),t}function Em(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Fi:case Oi:t="ENVMAP_TYPE_CUBE";break;case hr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Am(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Oi&&(t="ENVMAP_MODE_REFRACTION"),t}function Rm(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Bl:t="ENVMAP_BLENDING_MULTIPLY";break;case Jc:t="ENVMAP_BLENDING_MIX";break;case Qc:t="ENVMAP_BLENDING_ADD";break}return t}function Cm(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Pm(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Tm(e),c=Em(e),h=Am(e),u=Rm(e),f=Cm(e),p=_m(e),g=xm(r),x=i.createProgram();let m,d,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(is).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(is).join(`
`),d.length>0&&(d+=`
`)):(m=[gl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(is).join(`
`),d=[gl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gn?"#define TONE_MAPPING":"",e.toneMapping!==Gn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Gn?mm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,pm("linearToOutputTexel",e.outputColorSpace),gm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(is).join(`
`)),o=Yo(o),o=fl(o,e),o=pl(o,e),a=Yo(a),a=fl(a,e),a=pl(a,e),o=ml(o),a=ml(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Ma?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ma?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const y=v+m+o,M=v+d+a,A=hl(i,i.VERTEX_SHADER,y),E=hl(i,i.FRAGMENT_SHADER,M);i.attachShader(x,A),i.attachShader(x,E),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function R(P){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(x)||"",B=i.getShaderInfoLog(A)||"",Y=i.getShaderInfoLog(E)||"",W=N.trim(),V=B.trim(),K=Y.trim();let G=!0,Q=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,A,E);else{const it=dl(i,A,"vertex"),nt=dl(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+it+`
`+nt)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(V===""||K==="")&&(Q=!1);Q&&(P.diagnostics={runnable:G,programLog:W,vertexShader:{log:V,prefix:m},fragmentShader:{log:K,prefix:d}})}i.deleteShader(A),i.deleteShader(E),D=new tr(i,x),b=vm(i,x)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,hm)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=um++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=E,this}let Lm=0;class Dm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Im(t),e.set(t,n)),n}}class Im{constructor(t){this.id=Lm++,this.code=t,this.usedTimes=0}}function Um(s,t,e,n,i,r,o){const a=new ec,l=new Dm,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,P,N,B){const Y=N.fog,W=B.geometry,V=b.isMeshStandardMaterial?N.environment:null,K=(b.isMeshStandardMaterial?e:t).get(b.envMap||V),G=K&&K.mapping===hr?K.image.height:null,Q=g[b.type];b.precision!==null&&(p=i.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const it=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,nt=it!==void 0?it.length:0;let ct=0;W.morphAttributes.position!==void 0&&(ct=1),W.morphAttributes.normal!==void 0&&(ct=2),W.morphAttributes.color!==void 0&&(ct=3);let Pt,kt,Et,$;if(Q){const Jt=_n[Q];Pt=Jt.vertexShader,kt=Jt.fragmentShader}else Pt=b.vertexShader,kt=b.fragmentShader,l.update(b),Et=l.getVertexShaderID(b),$=l.getFragmentShaderID(b);const Z=s.getRenderTarget(),pt=s.state.buffers.depth.getReversed(),vt=B.isInstancedMesh===!0,ut=B.isBatchedMesh===!0,Ot=!!b.map,ee=!!b.matcap,L=!!K,zt=!!b.aoMap,Rt=!!b.lightMap,Lt=!!b.bumpMap,Mt=!!b.normalMap,Kt=!!b.displacementMap,St=!!b.emissiveMap,Vt=!!b.metalnessMap,_e=!!b.roughnessMap,de=b.anisotropy>0,C=b.clearcoat>0,w=b.dispersion>0,_=b.iridescence>0,I=b.sheen>0,F=b.transmission>0,z=de&&!!b.anisotropyMap,j=C&&!!b.clearcoatMap,J=C&&!!b.clearcoatNormalMap,at=C&&!!b.clearcoatRoughnessMap,dt=_&&!!b.iridescenceMap,et=_&&!!b.iridescenceThicknessMap,ht=I&&!!b.sheenColorMap,At=I&&!!b.sheenRoughnessMap,gt=!!b.specularMap,lt=!!b.specularColorMap,Ht=!!b.specularIntensityMap,O=F&&!!b.transmissionMap,rt=F&&!!b.thicknessMap,ft=!!b.gradientMap,yt=!!b.alphaMap,st=b.alphaTest>0,tt=!!b.alphaHash,bt=!!b.extensions;let Gt=Gn;b.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Gt=s.toneMapping);const le={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:Pt,fragmentShader:kt,defines:b.defines,customVertexShaderID:Et,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:ut,batchingColor:ut&&B._colorsTexture!==null,instancing:vt,instancingColor:vt&&B.instanceColor!==null,instancingMorph:vt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:zi,alphaToCoverage:!!b.alphaToCoverage,map:Ot,matcap:ee,envMap:L,envMapMode:L&&K.mapping,envMapCubeUVHeight:G,aoMap:zt,lightMap:Rt,bumpMap:Lt,normalMap:Mt,displacementMap:f&&Kt,emissiveMap:St,normalMapObjectSpace:Mt&&b.normalMapType===lh,normalMapTangentSpace:Mt&&b.normalMapType===Zl,metalnessMap:Vt,roughnessMap:_e,anisotropy:de,anisotropyMap:z,clearcoat:C,clearcoatMap:j,clearcoatNormalMap:J,clearcoatRoughnessMap:at,dispersion:w,iridescence:_,iridescenceMap:dt,iridescenceThicknessMap:et,sheen:I,sheenColorMap:ht,sheenRoughnessMap:At,specularMap:gt,specularColorMap:lt,specularIntensityMap:Ht,transmission:F,transmissionMap:O,thicknessMap:rt,gradientMap:ft,opaque:b.transparent===!1&&b.blending===Di&&b.alphaToCoverage===!1,alphaMap:yt,alphaTest:st,alphaHash:tt,combine:b.combine,mapUv:Ot&&x(b.map.channel),aoMapUv:zt&&x(b.aoMap.channel),lightMapUv:Rt&&x(b.lightMap.channel),bumpMapUv:Lt&&x(b.bumpMap.channel),normalMapUv:Mt&&x(b.normalMap.channel),displacementMapUv:Kt&&x(b.displacementMap.channel),emissiveMapUv:St&&x(b.emissiveMap.channel),metalnessMapUv:Vt&&x(b.metalnessMap.channel),roughnessMapUv:_e&&x(b.roughnessMap.channel),anisotropyMapUv:z&&x(b.anisotropyMap.channel),clearcoatMapUv:j&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:J&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:et&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:At&&x(b.sheenRoughnessMap.channel),specularMapUv:gt&&x(b.specularMap.channel),specularColorMapUv:lt&&x(b.specularColorMap.channel),specularIntensityMapUv:Ht&&x(b.specularIntensityMap.channel),transmissionMapUv:O&&x(b.transmissionMap.channel),thicknessMapUv:rt&&x(b.thicknessMap.channel),alphaMapUv:yt&&x(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Mt||de),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!W.attributes.uv&&(Ot||yt),fog:!!Y,useFog:b.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:B.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:ct,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Gt,decodeVideoTexture:Ot&&b.map.isVideoTexture===!0&&jt.getTransfer(b.map.colorSpace)===re,decodeVideoTextureEmissive:St&&b.emissiveMap.isVideoTexture===!0&&jt.getTransfer(b.emissiveMap.colorSpace)===re,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ce,flipSided:b.side===Be,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:bt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&b.extensions.multiDraw===!0||ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return le.vertexUv1s=c.has(1),le.vertexUv2s=c.has(2),le.vertexUv3s=c.has(3),c.clear(),le}function d(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)S.push(P),S.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(v(S,b),y(S,b),S.push(s.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function v(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){const S=g[b.type];let P;if(S){const N=_n[S];P=Qh.clone(N.uniforms)}else P=b.uniforms;return P}function A(b,S){let P;for(let N=0,B=h.length;N<B;N++){const Y=h[N];if(Y.cacheKey===S){P=Y,++P.usedTimes;break}}return P===void 0&&(P=new Pm(s,S,b,r),h.push(P)),P}function E(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:A,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:D}}function Nm(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Fm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function _l(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function xl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,p,g,x,m){let d=s[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),t++,d}function a(u,f,p,g,x,m){const d=o(u,f,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?i.push(d):e.push(d)}function l(u,f,p,g,x,m){const d=o(u,f,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?i.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||Fm),n.length>1&&n.sort(f||_l),i.length>1&&i.sort(f||_l)}function h(){for(let u=t,f=s.length;u<f;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Om(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new xl,s.set(n,[o])):i>=r.length?(o=new xl,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function zm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Nt};break;case"SpotLight":e={position:new U,direction:new U,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function Bm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let km=0;function Hm(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Gm(s){const t=new zm,e=Bm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const i=new U,r=new Qt,o=new Qt;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,v=0,y=0,M=0,A=0,E=0,R=0;c.sort(Hm);for(let b=0,S=c.length;b<S;b++){const P=c[b],N=P.color,B=P.intensity,Y=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*B,u+=N.g*B,f+=N.b*B;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],B);R++}else if(P.isDirectionalLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,G=e.get(P);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=P.shadow.matrix,v++}n.directional[p]=V,p++}else if(P.isSpotLight){const V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(N).multiplyScalar(B),V.distance=Y,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[x]=V;const K=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,K.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[x]=K.matrix,P.castShadow){const G=e.get(P);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=W,M++}x++}else if(P.isRectAreaLight){const V=t.get(P);V.color.copy(N).multiplyScalar(B),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=V,m++}else if(P.isPointLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){const K=P.shadow,G=e.get(P);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,G.shadowCameraNear=K.camera.near,G.shadowCameraFar=K.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=V,g++}else if(P.isHemisphereLight){const V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(B),V.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[d]=V,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==d||D.numDirectionalShadows!==v||D.numPointShadows!==y||D.numSpotShadows!==M||D.numSpotMaps!==A||D.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,D.directionalLength=p,D.pointLength=g,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=d,D.numDirectionalShadows=v,D.numPointShadows=y,D.numSpotShadows=M,D.numSpotMaps=A,D.numLightProbes=R,n.version=km++)}function l(c,h){let u=0,f=0,p=0,g=0,x=0;const m=h.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){const y=c[d];if(y.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),u++}else if(y.isSpotLight){const M=n.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const M=n.hemi[x];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function vl(s){const t=new Gm(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Vm(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new vl(s),t.set(i,[a])):r>=o.length?(a=new vl(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Wm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xm=`uniform sampler2D shadow_pass;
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
}`;function qm(s,t,e){let n=new ra;const i=new Bt,r=new Bt,o=new oe,a=new fc({depthPacking:Kl}),l=new fu,c={},h=e.maxTextureSize,u={[Vn]:Be,[Be]:Vn,[Ce]:Ce},f=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Wm,fragmentShader:Xm}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Se;g.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Tt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ol;let d=this.type;this.render=function(E,R,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const b=s.getRenderTarget(),S=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Hn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const B=d!==Rn&&this.type===Rn,Y=d===Rn&&this.type!==Rn;for(let W=0,V=E.length;W<V;W++){const K=E[W],G=K.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const Q=G.getFrameExtents();if(i.multiply(Q),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Q.x),i.x=r.x*Q.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Q.y),i.y=r.y*Q.y,G.mapSize.y=r.y)),G.map===null||B===!0||Y===!0){const nt=this.type!==Rn?{minFilter:ke,magFilter:ke}:{};G.map!==null&&G.map.dispose(),G.map=new ai(i.x,i.y,nt),G.map.texture.name=K.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const it=G.getViewportCount();for(let nt=0;nt<it;nt++){const ct=G.getViewport(nt);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),N.viewport(o),G.updateMatrices(K,nt),n=G.getFrustum(),M(R,D,G.camera,K,this.type)}G.isPointLightShadow!==!0&&this.type===Rn&&v(G,D),G.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(b,S,P)};function v(E,R){const D=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ai(i.x,i.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(R,null,D,f,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(R,null,D,p,x,null)}function y(E,R,D,b){let S=null;const P=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)S=P;else if(S=D.isPointLight===!0?l:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const N=S.uuid,B=R.uuid;let Y=c[N];Y===void 0&&(Y={},c[N]=Y);let W=Y[B];W===void 0&&(W=S.clone(),Y[B]=W,R.addEventListener("dispose",A)),S=W}if(S.visible=R.visible,S.wireframe=R.wireframe,b===Rn?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const N=s.properties.get(S);N.light=D}return S}function M(E,R,D,b,S){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Rn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);const B=t.update(E),Y=E.material;if(Array.isArray(Y)){const W=B.groups;for(let V=0,K=W.length;V<K;V++){const G=W[V],Q=Y[G.materialIndex];if(Q&&Q.visible){const it=y(E,Q,b,S);E.onBeforeShadow(s,E,R,D,B,it,G),s.renderBufferDirect(D,null,B,it,E,G),E.onAfterShadow(s,E,R,D,B,it,G)}}}else if(Y.visible){const W=y(E,Y,b,S);E.onBeforeShadow(s,E,R,D,B,W,null),s.renderBufferDirect(D,null,B,W,E,null),E.onAfterShadow(s,E,R,D,B,W,null)}}const N=E.children;for(let B=0,Y=N.length;B<Y;B++)M(N[B],R,D,b,S)}function A(E){E.target.removeEventListener("dispose",A);for(const D in c){const b=c[D],S=E.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const Ym={[oo]:ao,[lo]:uo,[co]:fo,[Ni]:ho,[ao]:oo,[uo]:lo,[fo]:co,[ho]:Ni};function $m(s,t){function e(){let O=!1;const rt=new oe;let ft=null;const yt=new oe(0,0,0,0);return{setMask:function(st){ft!==st&&!O&&(s.colorMask(st,st,st,st),ft=st)},setLocked:function(st){O=st},setClear:function(st,tt,bt,Gt,le){le===!0&&(st*=Gt,tt*=Gt,bt*=Gt),rt.set(st,tt,bt,Gt),yt.equals(rt)===!1&&(s.clearColor(st,tt,bt,Gt),yt.copy(rt))},reset:function(){O=!1,ft=null,yt.set(-1,0,0,0)}}}function n(){let O=!1,rt=!1,ft=null,yt=null,st=null;return{setReversed:function(tt){if(rt!==tt){const bt=t.get("EXT_clip_control");tt?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),rt=tt;const Gt=st;st=null,this.setClear(Gt)}},getReversed:function(){return rt},setTest:function(tt){tt?Z(s.DEPTH_TEST):pt(s.DEPTH_TEST)},setMask:function(tt){ft!==tt&&!O&&(s.depthMask(tt),ft=tt)},setFunc:function(tt){if(rt&&(tt=Ym[tt]),yt!==tt){switch(tt){case oo:s.depthFunc(s.NEVER);break;case ao:s.depthFunc(s.ALWAYS);break;case lo:s.depthFunc(s.LESS);break;case Ni:s.depthFunc(s.LEQUAL);break;case co:s.depthFunc(s.EQUAL);break;case ho:s.depthFunc(s.GEQUAL);break;case uo:s.depthFunc(s.GREATER);break;case fo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}yt=tt}},setLocked:function(tt){O=tt},setClear:function(tt){st!==tt&&(rt&&(tt=1-tt),s.clearDepth(tt),st=tt)},reset:function(){O=!1,ft=null,yt=null,st=null,rt=!1}}}function i(){let O=!1,rt=null,ft=null,yt=null,st=null,tt=null,bt=null,Gt=null,le=null;return{setTest:function(Jt){O||(Jt?Z(s.STENCIL_TEST):pt(s.STENCIL_TEST))},setMask:function(Jt){rt!==Jt&&!O&&(s.stencilMask(Jt),rt=Jt)},setFunc:function(Jt,yn,fn){(ft!==Jt||yt!==yn||st!==fn)&&(s.stencilFunc(Jt,yn,fn),ft=Jt,yt=yn,st=fn)},setOp:function(Jt,yn,fn){(tt!==Jt||bt!==yn||Gt!==fn)&&(s.stencilOp(Jt,yn,fn),tt=Jt,bt=yn,Gt=fn)},setLocked:function(Jt){O=Jt},setClear:function(Jt){le!==Jt&&(s.clearStencil(Jt),le=Jt)},reset:function(){O=!1,rt=null,ft=null,yt=null,st=null,tt=null,bt=null,Gt=null,le=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,v=null,y=null,M=null,A=null,E=null,R=new Nt(0,0,0),D=0,b=!1,S=null,P=null,N=null,B=null,Y=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,K=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=K>=2);let Q=null,it={};const nt=s.getParameter(s.SCISSOR_BOX),ct=s.getParameter(s.VIEWPORT),Pt=new oe().fromArray(nt),kt=new oe().fromArray(ct);function Et(O,rt,ft,yt){const st=new Uint8Array(4),tt=s.createTexture();s.bindTexture(O,tt),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let bt=0;bt<ft;bt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(rt,0,s.RGBA,1,1,yt,0,s.RGBA,s.UNSIGNED_BYTE,st):s.texImage2D(rt+bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,st);return tt}const $={};$[s.TEXTURE_2D]=Et(s.TEXTURE_2D,s.TEXTURE_2D,1),$[s.TEXTURE_CUBE_MAP]=Et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[s.TEXTURE_2D_ARRAY]=Et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),$[s.TEXTURE_3D]=Et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(s.DEPTH_TEST),o.setFunc(Ni),Lt(!1),Mt(ga),Z(s.CULL_FACE),zt(Hn);function Z(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function pt(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function vt(O,rt){return u[O]!==rt?(s.bindFramebuffer(O,rt),u[O]=rt,O===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=rt),O===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=rt),!0):!1}function ut(O,rt){let ft=p,yt=!1;if(O){ft=f.get(rt),ft===void 0&&(ft=[],f.set(rt,ft));const st=O.textures;if(ft.length!==st.length||ft[0]!==s.COLOR_ATTACHMENT0){for(let tt=0,bt=st.length;tt<bt;tt++)ft[tt]=s.COLOR_ATTACHMENT0+tt;ft.length=st.length,yt=!0}}else ft[0]!==s.BACK&&(ft[0]=s.BACK,yt=!0);yt&&s.drawBuffers(ft)}function Ot(O){return g!==O?(s.useProgram(O),g=O,!0):!1}const ee={[ei]:s.FUNC_ADD,[Nc]:s.FUNC_SUBTRACT,[Fc]:s.FUNC_REVERSE_SUBTRACT};ee[Oc]=s.MIN,ee[zc]=s.MAX;const L={[Bc]:s.ZERO,[kc]:s.ONE,[Hc]:s.SRC_COLOR,[so]:s.SRC_ALPHA,[Yc]:s.SRC_ALPHA_SATURATE,[Xc]:s.DST_COLOR,[Vc]:s.DST_ALPHA,[Gc]:s.ONE_MINUS_SRC_COLOR,[ro]:s.ONE_MINUS_SRC_ALPHA,[qc]:s.ONE_MINUS_DST_COLOR,[Wc]:s.ONE_MINUS_DST_ALPHA,[$c]:s.CONSTANT_COLOR,[Kc]:s.ONE_MINUS_CONSTANT_COLOR,[Zc]:s.CONSTANT_ALPHA,[jc]:s.ONE_MINUS_CONSTANT_ALPHA};function zt(O,rt,ft,yt,st,tt,bt,Gt,le,Jt){if(O===Hn){x===!0&&(pt(s.BLEND),x=!1);return}if(x===!1&&(Z(s.BLEND),x=!0),O!==Uc){if(O!==m||Jt!==b){if((d!==ei||M!==ei)&&(s.blendEquation(s.FUNC_ADD),d=ei,M=ei),Jt)switch(O){case Di:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Me:s.blendFunc(s.ONE,s.ONE);break;case _a:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xa:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Di:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Me:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case _a:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xa:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}v=null,y=null,A=null,E=null,R.set(0,0,0),D=0,m=O,b=Jt}return}st=st||rt,tt=tt||ft,bt=bt||yt,(rt!==d||st!==M)&&(s.blendEquationSeparate(ee[rt],ee[st]),d=rt,M=st),(ft!==v||yt!==y||tt!==A||bt!==E)&&(s.blendFuncSeparate(L[ft],L[yt],L[tt],L[bt]),v=ft,y=yt,A=tt,E=bt),(Gt.equals(R)===!1||le!==D)&&(s.blendColor(Gt.r,Gt.g,Gt.b,le),R.copy(Gt),D=le),m=O,b=!1}function Rt(O,rt){O.side===Ce?pt(s.CULL_FACE):Z(s.CULL_FACE);let ft=O.side===Be;rt&&(ft=!ft),Lt(ft),O.blending===Di&&O.transparent===!1?zt(Hn):zt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const yt=O.stencilWrite;a.setTest(yt),yt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),St(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):pt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(O){S!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),S=O)}function Mt(O){O!==Dc?(Z(s.CULL_FACE),O!==P&&(O===ga?s.cullFace(s.BACK):O===Ic?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):pt(s.CULL_FACE),P=O}function Kt(O){O!==N&&(V&&s.lineWidth(O),N=O)}function St(O,rt,ft){O?(Z(s.POLYGON_OFFSET_FILL),(B!==rt||Y!==ft)&&(s.polygonOffset(rt,ft),B=rt,Y=ft)):pt(s.POLYGON_OFFSET_FILL)}function Vt(O){O?Z(s.SCISSOR_TEST):pt(s.SCISSOR_TEST)}function _e(O){O===void 0&&(O=s.TEXTURE0+W-1),Q!==O&&(s.activeTexture(O),Q=O)}function de(O,rt,ft){ft===void 0&&(Q===null?ft=s.TEXTURE0+W-1:ft=Q);let yt=it[ft];yt===void 0&&(yt={type:void 0,texture:void 0},it[ft]=yt),(yt.type!==O||yt.texture!==rt)&&(Q!==ft&&(s.activeTexture(ft),Q=ft),s.bindTexture(O,rt||$[O]),yt.type=O,yt.texture=rt)}function C(){const O=it[Q];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function w(){try{s.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _(){try{s.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function I(){try{s.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function F(){try{s.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function z(){try{s.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{s.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{s.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function at(){try{s.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function dt(){try{s.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{s.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ht(O){Pt.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),Pt.copy(O))}function At(O){kt.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),kt.copy(O))}function gt(O,rt){let ft=c.get(rt);ft===void 0&&(ft=new WeakMap,c.set(rt,ft));let yt=ft.get(O);yt===void 0&&(yt=s.getUniformBlockIndex(rt,O.name),ft.set(O,yt))}function lt(O,rt){const yt=c.get(rt).get(O);l.get(rt)!==yt&&(s.uniformBlockBinding(rt,yt,O.__bindingPointIndex),l.set(rt,yt))}function Ht(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Q=null,it={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,v=null,y=null,M=null,A=null,E=null,R=new Nt(0,0,0),D=0,b=!1,S=null,P=null,N=null,B=null,Y=null,Pt.set(0,0,s.canvas.width,s.canvas.height),kt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:pt,bindFramebuffer:vt,drawBuffers:ut,useProgram:Ot,setBlending:zt,setMaterial:Rt,setFlipSided:Lt,setCullFace:Mt,setLineWidth:Kt,setPolygonOffset:St,setScissorTest:Vt,activeTexture:_e,bindTexture:de,unbindTexture:C,compressedTexImage2D:w,compressedTexImage3D:_,texImage2D:dt,texImage3D:et,updateUBOMapping:gt,uniformBlockBinding:lt,texStorage2D:J,texStorage3D:at,texSubImage2D:I,texSubImage3D:F,compressedTexSubImage2D:z,compressedTexSubImage3D:j,scissor:ht,viewport:At,reset:Ht}}function Km(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return p?new OffscreenCanvas(C,w):or("canvas")}function x(C,w,_){let I=1;const F=de(C);if((F.width>_||F.height>_)&&(I=_/Math.max(F.width,F.height)),I<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const z=Math.floor(I*F.width),j=Math.floor(I*F.height);u===void 0&&(u=g(z,j));const J=w?g(z,j):u;return J.width=z,J.height=j,J.getContext("2d").drawImage(C,0,0,z,j),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+z+"x"+j+")."),J}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),C;return C}function m(C){return C.generateMipmaps}function d(C){s.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(C,w,_,I,F=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let z=w;if(w===s.RED&&(_===s.FLOAT&&(z=s.R32F),_===s.HALF_FLOAT&&(z=s.R16F),_===s.UNSIGNED_BYTE&&(z=s.R8)),w===s.RED_INTEGER&&(_===s.UNSIGNED_BYTE&&(z=s.R8UI),_===s.UNSIGNED_SHORT&&(z=s.R16UI),_===s.UNSIGNED_INT&&(z=s.R32UI),_===s.BYTE&&(z=s.R8I),_===s.SHORT&&(z=s.R16I),_===s.INT&&(z=s.R32I)),w===s.RG&&(_===s.FLOAT&&(z=s.RG32F),_===s.HALF_FLOAT&&(z=s.RG16F),_===s.UNSIGNED_BYTE&&(z=s.RG8)),w===s.RG_INTEGER&&(_===s.UNSIGNED_BYTE&&(z=s.RG8UI),_===s.UNSIGNED_SHORT&&(z=s.RG16UI),_===s.UNSIGNED_INT&&(z=s.RG32UI),_===s.BYTE&&(z=s.RG8I),_===s.SHORT&&(z=s.RG16I),_===s.INT&&(z=s.RG32I)),w===s.RGB_INTEGER&&(_===s.UNSIGNED_BYTE&&(z=s.RGB8UI),_===s.UNSIGNED_SHORT&&(z=s.RGB16UI),_===s.UNSIGNED_INT&&(z=s.RGB32UI),_===s.BYTE&&(z=s.RGB8I),_===s.SHORT&&(z=s.RGB16I),_===s.INT&&(z=s.RGB32I)),w===s.RGBA_INTEGER&&(_===s.UNSIGNED_BYTE&&(z=s.RGBA8UI),_===s.UNSIGNED_SHORT&&(z=s.RGBA16UI),_===s.UNSIGNED_INT&&(z=s.RGBA32UI),_===s.BYTE&&(z=s.RGBA8I),_===s.SHORT&&(z=s.RGBA16I),_===s.INT&&(z=s.RGBA32I)),w===s.RGB&&(_===s.UNSIGNED_INT_5_9_9_9_REV&&(z=s.RGB9_E5),_===s.UNSIGNED_INT_10F_11F_11F_REV&&(z=s.R11F_G11F_B10F)),w===s.RGBA){const j=F?sr:jt.getTransfer(I);_===s.FLOAT&&(z=s.RGBA32F),_===s.HALF_FLOAT&&(z=s.RGBA16F),_===s.UNSIGNED_BYTE&&(z=j===re?s.SRGB8_ALPHA8:s.RGBA8),_===s.UNSIGNED_SHORT_4_4_4_4&&(z=s.RGBA4),_===s.UNSIGNED_SHORT_5_5_5_1&&(z=s.RGB5_A1)}return(z===s.R16F||z===s.R32F||z===s.RG16F||z===s.RG32F||z===s.RGBA16F||z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function M(C,w){let _;return C?w===null||w===oi||w===hs?_=s.DEPTH24_STENCIL8:w===hn?_=s.DEPTH32F_STENCIL8:w===cs&&(_=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===oi||w===hs?_=s.DEPTH_COMPONENT24:w===hn?_=s.DEPTH_COMPONENT32F:w===cs&&(_=s.DEPTH_COMPONENT16),_}function A(C,w){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==ke&&C.minFilter!==xn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function E(C){const w=C.target;w.removeEventListener("dispose",E),D(w),w.isVideoTexture&&h.delete(w)}function R(C){const w=C.target;w.removeEventListener("dispose",R),S(w)}function D(C){const w=n.get(C);if(w.__webglInit===void 0)return;const _=C.source,I=f.get(_);if(I){const F=I[w.__cacheKey];F.usedTimes--,F.usedTimes===0&&b(C),Object.keys(I).length===0&&f.delete(_)}n.remove(C)}function b(C){const w=n.get(C);s.deleteTexture(w.__webglTexture);const _=C.source,I=f.get(_);delete I[w.__cacheKey],o.memory.textures--}function S(C){const w=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let I=0;I<6;I++){if(Array.isArray(w.__webglFramebuffer[I]))for(let F=0;F<w.__webglFramebuffer[I].length;F++)s.deleteFramebuffer(w.__webglFramebuffer[I][F]);else s.deleteFramebuffer(w.__webglFramebuffer[I]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[I])}else{if(Array.isArray(w.__webglFramebuffer))for(let I=0;I<w.__webglFramebuffer.length;I++)s.deleteFramebuffer(w.__webglFramebuffer[I]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let I=0;I<w.__webglColorRenderbuffer.length;I++)w.__webglColorRenderbuffer[I]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[I]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const _=C.textures;for(let I=0,F=_.length;I<F;I++){const z=n.get(_[I]);z.__webglTexture&&(s.deleteTexture(z.__webglTexture),o.memory.textures--),n.remove(_[I])}n.remove(C)}let P=0;function N(){P=0}function B(){const C=P;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),P+=1,C}function Y(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function W(C,w){const _=n.get(C);if(C.isVideoTexture&&Vt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&_.__version!==C.version){const I=C.image;if(I===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(I.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(_,C,w);return}}else C.isExternalTexture&&(_.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,_.__webglTexture,s.TEXTURE0+w)}function V(C,w){const _=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&_.__version!==C.version){$(_,C,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,_.__webglTexture,s.TEXTURE0+w)}function K(C,w){const _=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&_.__version!==C.version){$(_,C,w);return}e.bindTexture(s.TEXTURE_3D,_.__webglTexture,s.TEXTURE0+w)}function G(C,w){const _=n.get(C);if(C.version>0&&_.__version!==C.version){Z(_,C,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,_.__webglTexture,s.TEXTURE0+w)}const Q={[ls]:s.REPEAT,[ii]:s.CLAMP_TO_EDGE,[go]:s.MIRRORED_REPEAT},it={[ke]:s.NEAREST,[oh]:s.NEAREST_MIPMAP_NEAREST,[xs]:s.NEAREST_MIPMAP_LINEAR,[xn]:s.LINEAR,[_r]:s.LINEAR_MIPMAP_NEAREST,[si]:s.LINEAR_MIPMAP_LINEAR},nt={[ch]:s.NEVER,[mh]:s.ALWAYS,[hh]:s.LESS,[jl]:s.LEQUAL,[uh]:s.EQUAL,[ph]:s.GEQUAL,[dh]:s.GREATER,[fh]:s.NOTEQUAL};function ct(C,w){if(w.type===hn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===xn||w.magFilter===_r||w.magFilter===xs||w.magFilter===si||w.minFilter===xn||w.minFilter===_r||w.minFilter===xs||w.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,Q[w.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Q[w.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Q[w.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,it[w.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,it[w.minFilter]),w.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,nt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ke||w.minFilter!==xs&&w.minFilter!==si||w.type===hn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const _=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,_.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Pt(C,w){let _=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",E));const I=w.source;let F=f.get(I);F===void 0&&(F={},f.set(I,F));const z=Y(w);if(z!==C.__cacheKey){F[z]===void 0&&(F[z]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,_=!0),F[z].usedTimes++;const j=F[C.__cacheKey];j!==void 0&&(F[C.__cacheKey].usedTimes--,j.usedTimes===0&&b(w)),C.__cacheKey=z,C.__webglTexture=F[z].texture}return _}function kt(C,w,_){return Math.floor(Math.floor(C/_)/w)}function Et(C,w,_,I){const z=C.updateRanges;if(z.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,_,I,w.data);else{z.sort((et,ht)=>et.start-ht.start);let j=0;for(let et=1;et<z.length;et++){const ht=z[j],At=z[et],gt=ht.start+ht.count,lt=kt(At.start,w.width,4),Ht=kt(ht.start,w.width,4);At.start<=gt+1&&lt===Ht&&kt(At.start+At.count-1,w.width,4)===lt?ht.count=Math.max(ht.count,At.start+At.count-ht.start):(++j,z[j]=At)}z.length=j+1;const J=s.getParameter(s.UNPACK_ROW_LENGTH),at=s.getParameter(s.UNPACK_SKIP_PIXELS),dt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let et=0,ht=z.length;et<ht;et++){const At=z[et],gt=Math.floor(At.start/4),lt=Math.ceil(At.count/4),Ht=gt%w.width,O=Math.floor(gt/w.width),rt=lt,ft=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ht),s.pixelStorei(s.UNPACK_SKIP_ROWS,O),e.texSubImage2D(s.TEXTURE_2D,0,Ht,O,rt,ft,_,I,w.data)}C.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,J),s.pixelStorei(s.UNPACK_SKIP_PIXELS,at),s.pixelStorei(s.UNPACK_SKIP_ROWS,dt)}}function $(C,w,_){let I=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(I=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(I=s.TEXTURE_3D);const F=Pt(C,w),z=w.source;e.bindTexture(I,C.__webglTexture,s.TEXTURE0+_);const j=n.get(z);if(z.version!==j.__version||F===!0){e.activeTexture(s.TEXTURE0+_);const J=jt.getPrimaries(jt.workingColorSpace),at=w.colorSpace===Bn?null:jt.getPrimaries(w.colorSpace),dt=w.colorSpace===Bn||J===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let et=x(w.image,!1,i.maxTextureSize);et=_e(w,et);const ht=r.convert(w.format,w.colorSpace),At=r.convert(w.type);let gt=y(w.internalFormat,ht,At,w.colorSpace,w.isVideoTexture);ct(I,w);let lt;const Ht=w.mipmaps,O=w.isVideoTexture!==!0,rt=j.__version===void 0||F===!0,ft=z.dataReady,yt=A(w,et);if(w.isDepthTexture)gt=M(w.format===ds,w.type),rt&&(O?e.texStorage2D(s.TEXTURE_2D,1,gt,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,gt,et.width,et.height,0,ht,At,null));else if(w.isDataTexture)if(Ht.length>0){O&&rt&&e.texStorage2D(s.TEXTURE_2D,yt,gt,Ht[0].width,Ht[0].height);for(let st=0,tt=Ht.length;st<tt;st++)lt=Ht[st],O?ft&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,lt.width,lt.height,ht,At,lt.data):e.texImage2D(s.TEXTURE_2D,st,gt,lt.width,lt.height,0,ht,At,lt.data);w.generateMipmaps=!1}else O?(rt&&e.texStorage2D(s.TEXTURE_2D,yt,gt,et.width,et.height),ft&&Et(w,et,ht,At)):e.texImage2D(s.TEXTURE_2D,0,gt,et.width,et.height,0,ht,At,et.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){O&&rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,gt,Ht[0].width,Ht[0].height,et.depth);for(let st=0,tt=Ht.length;st<tt;st++)if(lt=Ht[st],w.format!==un)if(ht!==null)if(O){if(ft)if(w.layerUpdates.size>0){const bt=Ka(lt.width,lt.height,w.format,w.type);for(const Gt of w.layerUpdates){const le=lt.data.subarray(Gt*bt/lt.data.BYTES_PER_ELEMENT,(Gt+1)*bt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,Gt,lt.width,lt.height,1,ht,le)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,lt.width,lt.height,et.depth,ht,lt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,gt,lt.width,lt.height,et.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ft&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,lt.width,lt.height,et.depth,ht,At,lt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,gt,lt.width,lt.height,et.depth,0,ht,At,lt.data)}else{O&&rt&&e.texStorage2D(s.TEXTURE_2D,yt,gt,Ht[0].width,Ht[0].height);for(let st=0,tt=Ht.length;st<tt;st++)lt=Ht[st],w.format!==un?ht!==null?O?ft&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,lt.width,lt.height,ht,lt.data):e.compressedTexImage2D(s.TEXTURE_2D,st,gt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ft&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,lt.width,lt.height,ht,At,lt.data):e.texImage2D(s.TEXTURE_2D,st,gt,lt.width,lt.height,0,ht,At,lt.data)}else if(w.isDataArrayTexture)if(O){if(rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,gt,et.width,et.height,et.depth),ft)if(w.layerUpdates.size>0){const st=Ka(et.width,et.height,w.format,w.type);for(const tt of w.layerUpdates){const bt=et.data.subarray(tt*st/et.data.BYTES_PER_ELEMENT,(tt+1)*st/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,tt,et.width,et.height,1,ht,At,bt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ht,At,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,gt,et.width,et.height,et.depth,0,ht,At,et.data);else if(w.isData3DTexture)O?(rt&&e.texStorage3D(s.TEXTURE_3D,yt,gt,et.width,et.height,et.depth),ft&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ht,At,et.data)):e.texImage3D(s.TEXTURE_3D,0,gt,et.width,et.height,et.depth,0,ht,At,et.data);else if(w.isFramebufferTexture){if(rt)if(O)e.texStorage2D(s.TEXTURE_2D,yt,gt,et.width,et.height);else{let st=et.width,tt=et.height;for(let bt=0;bt<yt;bt++)e.texImage2D(s.TEXTURE_2D,bt,gt,st,tt,0,ht,At,null),st>>=1,tt>>=1}}else if(Ht.length>0){if(O&&rt){const st=de(Ht[0]);e.texStorage2D(s.TEXTURE_2D,yt,gt,st.width,st.height)}for(let st=0,tt=Ht.length;st<tt;st++)lt=Ht[st],O?ft&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,ht,At,lt):e.texImage2D(s.TEXTURE_2D,st,gt,ht,At,lt);w.generateMipmaps=!1}else if(O){if(rt){const st=de(et);e.texStorage2D(s.TEXTURE_2D,yt,gt,st.width,st.height)}ft&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht,At,et)}else e.texImage2D(s.TEXTURE_2D,0,gt,ht,At,et);m(w)&&d(I),j.__version=z.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Z(C,w,_){if(w.image.length!==6)return;const I=Pt(C,w),F=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+_);const z=n.get(F);if(F.version!==z.__version||I===!0){e.activeTexture(s.TEXTURE0+_);const j=jt.getPrimaries(jt.workingColorSpace),J=w.colorSpace===Bn?null:jt.getPrimaries(w.colorSpace),at=w.colorSpace===Bn||j===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);const dt=w.isCompressedTexture||w.image[0].isCompressedTexture,et=w.image[0]&&w.image[0].isDataTexture,ht=[];for(let tt=0;tt<6;tt++)!dt&&!et?ht[tt]=x(w.image[tt],!0,i.maxCubemapSize):ht[tt]=et?w.image[tt].image:w.image[tt],ht[tt]=_e(w,ht[tt]);const At=ht[0],gt=r.convert(w.format,w.colorSpace),lt=r.convert(w.type),Ht=y(w.internalFormat,gt,lt,w.colorSpace),O=w.isVideoTexture!==!0,rt=z.__version===void 0||I===!0,ft=F.dataReady;let yt=A(w,At);ct(s.TEXTURE_CUBE_MAP,w);let st;if(dt){O&&rt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Ht,At.width,At.height);for(let tt=0;tt<6;tt++){st=ht[tt].mipmaps;for(let bt=0;bt<st.length;bt++){const Gt=st[bt];w.format!==un?gt!==null?O?ft&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,0,0,Gt.width,Gt.height,gt,Gt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,Ht,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ft&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,0,0,Gt.width,Gt.height,gt,lt,Gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt,Ht,Gt.width,Gt.height,0,gt,lt,Gt.data)}}}else{if(st=w.mipmaps,O&&rt){st.length>0&&yt++;const tt=de(ht[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Ht,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(et){O?ft&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,ht[tt].width,ht[tt].height,gt,lt,ht[tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Ht,ht[tt].width,ht[tt].height,0,gt,lt,ht[tt].data);for(let bt=0;bt<st.length;bt++){const le=st[bt].image[tt].image;O?ft&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,0,0,le.width,le.height,gt,lt,le.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,Ht,le.width,le.height,0,gt,lt,le.data)}}else{O?ft&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,gt,lt,ht[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Ht,gt,lt,ht[tt]);for(let bt=0;bt<st.length;bt++){const Gt=st[bt];O?ft&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,0,0,gt,lt,Gt.image[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,bt+1,Ht,gt,lt,Gt.image[tt])}}}m(w)&&d(s.TEXTURE_CUBE_MAP),z.__version=F.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function pt(C,w,_,I,F,z){const j=r.convert(_.format,_.colorSpace),J=r.convert(_.type),at=y(_.internalFormat,j,J,_.colorSpace),dt=n.get(w),et=n.get(_);if(et.__renderTarget=w,!dt.__hasExternalTextures){const ht=Math.max(1,w.width>>z),At=Math.max(1,w.height>>z);F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?e.texImage3D(F,z,at,ht,At,w.depth,0,j,J,null):e.texImage2D(F,z,at,ht,At,0,j,J,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),St(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,I,F,et.__webglTexture,0,Kt(w)):(F===s.TEXTURE_2D||F>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&F<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,I,F,et.__webglTexture,z),e.bindFramebuffer(s.FRAMEBUFFER,null)}function vt(C,w,_){if(s.bindRenderbuffer(s.RENDERBUFFER,C),w.depthBuffer){const I=w.depthTexture,F=I&&I.isDepthTexture?I.type:null,z=M(w.stencilBuffer,F),j=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=Kt(w);St(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,J,z,w.width,w.height):_?s.renderbufferStorageMultisample(s.RENDERBUFFER,J,z,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,z,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,C)}else{const I=w.textures;for(let F=0;F<I.length;F++){const z=I[F],j=r.convert(z.format,z.colorSpace),J=r.convert(z.type),at=y(z.internalFormat,j,J,z.colorSpace),dt=Kt(w);_&&St(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,dt,at,w.width,w.height):St(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt,at,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,at,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ut(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const I=n.get(w.depthTexture);I.__renderTarget=w,(!I.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),W(w.depthTexture,0);const F=I.__webglTexture,z=Kt(w);if(w.depthTexture.format===us)St(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,F,0,z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,F,0);else if(w.depthTexture.format===ds)St(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,F,0,z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,F,0);else throw new Error("Unknown depthTexture format")}function Ot(C){const w=n.get(C),_=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const I=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),I){const F=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,I.removeEventListener("dispose",F)};I.addEventListener("dispose",F),w.__depthDisposeCallback=F}w.__boundDepthTexture=I}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(_)throw new Error("target.depthTexture not supported in Cube render targets");const I=C.texture.mipmaps;I&&I.length>0?ut(w.__webglFramebuffer[0],C):ut(w.__webglFramebuffer,C)}else if(_){w.__webglDepthbuffer=[];for(let I=0;I<6;I++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[I]),w.__webglDepthbuffer[I]===void 0)w.__webglDepthbuffer[I]=s.createRenderbuffer(),vt(w.__webglDepthbuffer[I],C,!1);else{const F=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,z=w.__webglDepthbuffer[I];s.bindRenderbuffer(s.RENDERBUFFER,z),s.framebufferRenderbuffer(s.FRAMEBUFFER,F,s.RENDERBUFFER,z)}}else{const I=C.texture.mipmaps;if(I&&I.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),vt(w.__webglDepthbuffer,C,!1);else{const F=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,z=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,z),s.framebufferRenderbuffer(s.FRAMEBUFFER,F,s.RENDERBUFFER,z)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ee(C,w,_){const I=n.get(C);w!==void 0&&pt(I.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),_!==void 0&&Ot(C)}function L(C){const w=C.texture,_=n.get(C),I=n.get(w);C.addEventListener("dispose",R);const F=C.textures,z=C.isWebGLCubeRenderTarget===!0,j=F.length>1;if(j||(I.__webglTexture===void 0&&(I.__webglTexture=s.createTexture()),I.__version=w.version,o.memory.textures++),z){_.__webglFramebuffer=[];for(let J=0;J<6;J++)if(w.mipmaps&&w.mipmaps.length>0){_.__webglFramebuffer[J]=[];for(let at=0;at<w.mipmaps.length;at++)_.__webglFramebuffer[J][at]=s.createFramebuffer()}else _.__webglFramebuffer[J]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){_.__webglFramebuffer=[];for(let J=0;J<w.mipmaps.length;J++)_.__webglFramebuffer[J]=s.createFramebuffer()}else _.__webglFramebuffer=s.createFramebuffer();if(j)for(let J=0,at=F.length;J<at;J++){const dt=n.get(F[J]);dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&St(C)===!1){_.__webglMultisampledFramebuffer=s.createFramebuffer(),_.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,_.__webglMultisampledFramebuffer);for(let J=0;J<F.length;J++){const at=F[J];_.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,_.__webglColorRenderbuffer[J]);const dt=r.convert(at.format,at.colorSpace),et=r.convert(at.type),ht=y(at.internalFormat,dt,et,at.colorSpace,C.isXRRenderTarget===!0),At=Kt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,At,ht,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,_.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(_.__webglDepthRenderbuffer=s.createRenderbuffer(),vt(_.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(z){e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture),ct(s.TEXTURE_CUBE_MAP,w);for(let J=0;J<6;J++)if(w.mipmaps&&w.mipmaps.length>0)for(let at=0;at<w.mipmaps.length;at++)pt(_.__webglFramebuffer[J][at],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,at);else pt(_.__webglFramebuffer[J],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);m(w)&&d(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(j){for(let J=0,at=F.length;J<at;J++){const dt=F[J],et=n.get(dt);let ht=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ht=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ht,et.__webglTexture),ct(ht,dt),pt(_.__webglFramebuffer,C,dt,s.COLOR_ATTACHMENT0+J,ht,0),m(dt)&&d(ht)}e.unbindTexture()}else{let J=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,I.__webglTexture),ct(J,w),w.mipmaps&&w.mipmaps.length>0)for(let at=0;at<w.mipmaps.length;at++)pt(_.__webglFramebuffer[at],C,w,s.COLOR_ATTACHMENT0,J,at);else pt(_.__webglFramebuffer,C,w,s.COLOR_ATTACHMENT0,J,0);m(w)&&d(J),e.unbindTexture()}C.depthBuffer&&Ot(C)}function zt(C){const w=C.textures;for(let _=0,I=w.length;_<I;_++){const F=w[_];if(m(F)){const z=v(C),j=n.get(F).__webglTexture;e.bindTexture(z,j),d(z),e.unbindTexture()}}}const Rt=[],Lt=[];function Mt(C){if(C.samples>0){if(St(C)===!1){const w=C.textures,_=C.width,I=C.height;let F=s.COLOR_BUFFER_BIT;const z=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=n.get(C),J=w.length>1;if(J)for(let dt=0;dt<w.length;dt++)e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,j.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer);const at=C.texture.mipmaps;at&&at.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,j.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let dt=0;dt<w.length;dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(F|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(F|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,j.__webglColorRenderbuffer[dt]);const et=n.get(w[dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,et,0)}s.blitFramebuffer(0,0,_,I,0,0,_,I,F,s.NEAREST),l===!0&&(Rt.length=0,Lt.length=0,Rt.push(s.COLOR_ATTACHMENT0+dt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Rt.push(z),Lt.push(z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Lt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Rt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let dt=0;dt<w.length;dt++){e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,j.__webglColorRenderbuffer[dt]);const et=n.get(w[dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,j.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,et,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const w=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Kt(C){return Math.min(i.maxSamples,C.samples)}function St(C){const w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Vt(C){const w=o.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function _e(C,w){const _=C.colorSpace,I=C.format,F=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||_!==zi&&_!==Bn&&(jt.getTransfer(_)===re?(I!==un||F!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",_)),w}function de(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=W,this.setTexture2DArray=V,this.setTexture3D=K,this.setTextureCube=G,this.rebindTextures=ee,this.setupRenderTarget=L,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=St}function Zm(s,t){function e(n,i=Bn){let r;const o=jt.getTransfer(i);if(n===Mn)return s.UNSIGNED_BYTE;if(n===jo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Jo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Wl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Xl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gl)return s.BYTE;if(n===Vl)return s.SHORT;if(n===cs)return s.UNSIGNED_SHORT;if(n===Zo)return s.INT;if(n===oi)return s.UNSIGNED_INT;if(n===hn)return s.FLOAT;if(n===ms)return s.HALF_FLOAT;if(n===ql)return s.ALPHA;if(n===Yl)return s.RGB;if(n===un)return s.RGBA;if(n===us)return s.DEPTH_COMPONENT;if(n===ds)return s.DEPTH_STENCIL;if(n===ur)return s.RED;if(n===Qo)return s.RED_INTEGER;if(n===$l)return s.RG;if(n===ta)return s.RG_INTEGER;if(n===ea)return s.RGBA_INTEGER;if(n===Ks||n===Zs||n===js||n===Js)if(o===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ks)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ks)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Js)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_o||n===xo||n===vo||n===Mo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===So||n===yo||n===wo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===So||n===yo)return o===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bo||n===To||n===Eo||n===Ao||n===Ro||n===Co||n===Po||n===Lo||n===Do||n===Io||n===Uo||n===No||n===Fo||n===Oo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===To)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ao)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ro)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Co)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Po)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Do)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Io)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===No)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zo||n===Bo||n===ko)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zo)return o===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ko)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ho||n===Go||n===Vo||n===Wo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ho)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Go)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const jm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jm=`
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

}`;class Qm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new uc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Sn({vertexShader:jm,fragmentShader:Jm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Tt(new Ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class t0 extends Hi{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null;const x=typeof XRWebGLBinding<"u",m=new Qm,d={},v=e.getContextAttributes();let y=null,M=null;const A=[],E=[],R=new Bt;let D=null;const b=new je;b.viewport=new oe;const S=new je;S.viewport=new oe;const P=[b,S],N=new Mu;let B=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Z=A[$];return Z===void 0&&(Z=new Br,A[$]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function($){let Z=A[$];return Z===void 0&&(Z=new Br,A[$]=Z),Z.getGripSpace()},this.getHand=function($){let Z=A[$];return Z===void 0&&(Z=new Br,A[$]=Z),Z.getHandSpace()};function W($){const Z=E.indexOf($.inputSource);if(Z===-1)return;const pt=A[Z];pt!==void 0&&(pt.update($.inputSource,$.frame,c||o),pt.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",K);for(let $=0;$<A.length;$++){const Z=E[$];Z!==null&&(E[$]=null,A[$].disconnect(Z))}B=null,Y=null,m.reset();for(const $ in d)delete d[$];t.setRenderTarget(y),p=null,f=null,u=null,i=null,M=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",V),i.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,vt=null,ut=null;v.depth&&(ut=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=v.stencil?ds:us,vt=v.stencil?hs:oi);const Ot={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ot),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new ai(f.textureWidth,f.textureHeight,{format:un,type:Mn,depthTexture:new hc(f.textureWidth,f.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const pt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,pt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new ai(p.framebufferWidth,p.framebufferHeight,{format:un,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Et.setContext(i),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K($){for(let Z=0;Z<$.removed.length;Z++){const pt=$.removed[Z],vt=E.indexOf(pt);vt>=0&&(E[vt]=null,A[vt].disconnect(pt))}for(let Z=0;Z<$.added.length;Z++){const pt=$.added[Z];let vt=E.indexOf(pt);if(vt===-1){for(let Ot=0;Ot<A.length;Ot++)if(Ot>=E.length){E.push(pt),vt=Ot;break}else if(E[Ot]===null){E[Ot]=pt,vt=Ot;break}if(vt===-1)break}const ut=A[vt];ut&&ut.connect(pt)}}const G=new U,Q=new U;function it($,Z,pt){G.setFromMatrixPosition(Z.matrixWorld),Q.setFromMatrixPosition(pt.matrixWorld);const vt=G.distanceTo(Q),ut=Z.projectionMatrix.elements,Ot=pt.projectionMatrix.elements,ee=ut[14]/(ut[10]-1),L=ut[14]/(ut[10]+1),zt=(ut[9]+1)/ut[5],Rt=(ut[9]-1)/ut[5],Lt=(ut[8]-1)/ut[0],Mt=(Ot[8]+1)/Ot[0],Kt=ee*Lt,St=ee*Mt,Vt=vt/(-Lt+Mt),_e=Vt*-Lt;if(Z.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(_e),$.translateZ(Vt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ut[10]===-1)$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const de=ee+Vt,C=L+Vt,w=Kt-_e,_=St+(vt-_e),I=zt*L/C*de,F=Rt*L/C*de;$.projectionMatrix.makePerspective(w,_,I,F,de,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function nt($,Z){Z===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Z.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let Z=$.near,pt=$.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(pt=m.depthFar)),N.near=S.near=b.near=Z,N.far=S.far=b.far=pt,(B!==N.near||Y!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,Y=N.far),N.layers.mask=$.layers.mask|6,b.layers.mask=N.layers.mask&3,S.layers.mask=N.layers.mask&5;const vt=$.parent,ut=N.cameras;nt(N,vt);for(let Ot=0;Ot<ut.length;Ot++)nt(ut[Ot],vt);ut.length===2?it(N,b,S):N.projectionMatrix.copy(b.projectionMatrix),ct($,N,vt)};function ct($,Z,pt){pt===null?$.matrix.copy(Z.matrixWorld):($.matrix.copy(pt.matrixWorld),$.matrix.invert(),$.matrix.multiply(Z.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=fs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function($){return d[$]};let Pt=null;function kt($,Z){if(h=Z.getViewerPose(c||o),g=Z,h!==null){const pt=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let vt=!1;pt.length!==N.cameras.length&&(N.cameras.length=0,vt=!0);for(let L=0;L<pt.length;L++){const zt=pt[L];let Rt=null;if(p!==null)Rt=p.getViewport(zt);else{const Mt=u.getViewSubImage(f,zt);Rt=Mt.viewport,L===0&&(t.setRenderTargetTextures(M,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(M))}let Lt=P[L];Lt===void 0&&(Lt=new je,Lt.layers.enable(L),Lt.viewport=new oe,P[L]=Lt),Lt.matrix.fromArray(zt.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(zt.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),L===0&&(N.matrix.copy(Lt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),vt===!0&&N.cameras.push(Lt)}const ut=i.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const L=u.getDepthInformation(pt[0]);L&&L.isValid&&L.texture&&m.init(L,i.renderState)}if(ut&&ut.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<pt.length;L++){const zt=pt[L].camera;if(zt){let Rt=d[zt];Rt||(Rt=new uc,d[zt]=Rt);const Lt=u.getCameraImage(zt);Rt.sourceTexture=Lt}}}}for(let pt=0;pt<A.length;pt++){const vt=E[pt],ut=A[pt];vt!==null&&ut!==void 0&&ut.update(vt,Z,c||o)}Pt&&Pt($,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const Et=new gc;Et.setAnimationLoop(kt),this.setAnimationLoop=function($){Pt=$},this.dispose=function(){}}}const jn=new dn,e0=new Qt;function n0(s,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,rc(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,v,y,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,v,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Be&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Be&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const v=t.get(d),y=v.envMap,M=v.envMapRotation;y&&(m.envMap.value=y,jn.copy(M),jn.x*=-1,jn.y*=-1,jn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(jn.y*=-1,jn.z*=-1),m.envMapRotation.value.setFromMatrix4(e0.makeRotationFromEuler(jn)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=y*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Be&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){const v=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function i0(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){const M=y.program;n.uniformBlockBinding(v,M)}function c(v,y){let M=i[v.id];M===void 0&&(g(v),M=h(v),i[v.id]=M,v.addEventListener("dispose",m));const A=y.program;n.updateUBOMapping(v,A);const E=t.render.frame;r[v.id]!==E&&(f(v),r[v.id]=E)}function h(v){const y=u();v.__bindingPointIndex=y;const M=s.createBuffer(),A=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,A,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,M),M}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const y=i[v.id],M=v.uniforms,A=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let E=0,R=M.length;E<R;E++){const D=Array.isArray(M[E])?M[E]:[M[E]];for(let b=0,S=D.length;b<S;b++){const P=D[b];if(p(P,E,b,A)===!0){const N=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let Y=0;for(let W=0;W<B.length;W++){const V=B[W],K=x(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,N+Y,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,Y),Y+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(v,y,M,A){const E=v.value,R=y+"_"+M;if(A[R]===void 0)return typeof E=="number"||typeof E=="boolean"?A[R]=E:A[R]=E.clone(),!0;{const D=A[R];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return A[R]=E,!0}else if(D.equals(E)===!1)return D.copy(E),!0}return!1}function g(v){const y=v.uniforms;let M=0;const A=16;for(let R=0,D=y.length;R<D;R++){const b=Array.isArray(y[R])?y[R]:[y[R]];for(let S=0,P=b.length;S<P;S++){const N=b[S],B=Array.isArray(N.value)?N.value:[N.value];for(let Y=0,W=B.length;Y<W;Y++){const V=B[Y],K=x(V),G=M%A,Q=G%K.boundary,it=G+Q;M+=Q,it!==0&&A-it<K.storage&&(M+=A-it),N.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=K.storage}}}const E=M%A;return E>0&&(M+=A-E),v.__size=M,v.__cache={},this}function x(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){const y=v.target;y.removeEventListener("dispose",m);const M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function d(){for(const v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:l,update:c,dispose:d}}class s0{constructor(t={}){const{canvas:e=Ih(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,d=null;const v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let A=!1;this._outputColorSpace=Ge;let E=0,R=0,D=null,b=-1,S=null;const P=new oe,N=new oe;let B=null;const Y=new Nt(0);let W=0,V=e.width,K=e.height,G=1,Q=null,it=null;const nt=new oe(0,0,V,K),ct=new oe(0,0,V,K);let Pt=!1;const kt=new ra;let Et=!1,$=!1;const Z=new Qt,pt=new U,vt=new oe,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ot=!1;function ee(){return D===null?G:1}let L=n;function zt(T,k){return e.getContext(T,k)}try{const T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ko}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",st,!1),L===null){const k="webgl2";if(L=zt(k,T),L===null)throw zt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Rt,Lt,Mt,Kt,St,Vt,_e,de,C,w,_,I,F,z,j,J,at,dt,et,ht,At,gt,lt,Ht;function O(){Rt=new pp(L),Rt.init(),gt=new Zm(L,Rt),Lt=new ap(L,Rt,t,gt),Mt=new $m(L,Rt),Lt.reversedDepthBuffer&&f&&Mt.buffers.depth.setReversed(!0),Kt=new _p(L),St=new Nm,Vt=new Km(L,Rt,Mt,St,Lt,gt,Kt),_e=new cp(M),de=new fp(M),C=new yu(L),lt=new rp(L,C),w=new mp(L,C,Kt,lt),_=new vp(L,w,C,Kt),et=new xp(L,Lt,Vt),J=new lp(St),I=new Um(M,_e,de,Rt,Lt,lt,J),F=new n0(M,St),z=new Om,j=new Vm(Rt),dt=new sp(M,_e,de,Mt,_,p,l),at=new qm(M,_,Lt),Ht=new i0(L,Kt,Lt,Mt),ht=new op(L,Rt,Kt),At=new gp(L,Rt,Kt),Kt.programs=I.programs,M.capabilities=Lt,M.extensions=Rt,M.properties=St,M.renderLists=z,M.shadowMap=at,M.state=Mt,M.info=Kt}O();const rt=new t0(M,L);this.xr=rt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const T=Rt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Rt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(V,K,!1))},this.getSize=function(T){return T.set(V,K)},this.setSize=function(T,k,X=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,K=k,e.width=Math.floor(T*G),e.height=Math.floor(k*G),X===!0&&(e.style.width=T+"px",e.style.height=k+"px"),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(V*G,K*G).floor()},this.setDrawingBufferSize=function(T,k,X){V=T,K=k,G=X,e.width=Math.floor(T*X),e.height=Math.floor(k*X),this.setViewport(0,0,T,k)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(nt)},this.setViewport=function(T,k,X,q){T.isVector4?nt.set(T.x,T.y,T.z,T.w):nt.set(T,k,X,q),Mt.viewport(P.copy(nt).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(ct)},this.setScissor=function(T,k,X,q){T.isVector4?ct.set(T.x,T.y,T.z,T.w):ct.set(T,k,X,q),Mt.scissor(N.copy(ct).multiplyScalar(G).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(T){Mt.setScissorTest(Pt=T)},this.setOpaqueSort=function(T){Q=T},this.setTransparentSort=function(T){it=T},this.getClearColor=function(T){return T.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor(...arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,X=!0){let q=0;if(T){let H=!1;if(D!==null){const ot=D.texture.format;H=ot===ea||ot===ta||ot===Qo}if(H){const ot=D.texture.type,_t=ot===Mn||ot===oi||ot===cs||ot===hs||ot===jo||ot===Jo,wt=dt.getClearColor(),xt=dt.getClearAlpha(),It=wt.r,Ft=wt.g,Ct=wt.b;_t?(g[0]=It,g[1]=Ft,g[2]=Ct,g[3]=xt,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=It,x[1]=Ft,x[2]=Ct,x[3]=xt,L.clearBufferiv(L.COLOR,0,x))}else q|=L.COLOR_BUFFER_BIT}k&&(q|=L.DEPTH_BUFFER_BIT),X&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),dt.dispose(),z.dispose(),j.dispose(),St.dispose(),_e.dispose(),de.dispose(),_.dispose(),lt.dispose(),Ht.dispose(),I.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",fn),rt.removeEventListener("sessionend",ha),Wn.stop()};function ft(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const T=Kt.autoReset,k=at.enabled,X=at.autoUpdate,q=at.needsUpdate,H=at.type;O(),Kt.autoReset=T,at.enabled=k,at.autoUpdate=X,at.needsUpdate=q,at.type=H}function st(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function tt(T){const k=T.target;k.removeEventListener("dispose",tt),bt(k)}function bt(T){Gt(T),St.remove(T)}function Gt(T){const k=St.get(T).programs;k!==void 0&&(k.forEach(function(X){I.releaseProgram(X)}),T.isShaderMaterial&&I.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,X,q,H,ot){k===null&&(k=ut);const _t=H.isMesh&&H.matrixWorld.determinant()<0,wt=Ec(T,k,X,q,H);Mt.setMaterial(q,_t);let xt=X.index,It=1;if(q.wireframe===!0){if(xt=w.getWireframeAttribute(X),xt===void 0)return;It=2}const Ft=X.drawRange,Ct=X.attributes.position;let Yt=Ft.start*It,ne=(Ft.start+Ft.count)*It;ot!==null&&(Yt=Math.max(Yt,ot.start*It),ne=Math.min(ne,(ot.start+ot.count)*It)),xt!==null?(Yt=Math.max(Yt,0),ne=Math.min(ne,xt.count)):Ct!=null&&(Yt=Math.max(Yt,0),ne=Math.min(ne,Ct.count));const me=ne-Yt;if(me<0||me===1/0)return;lt.setup(H,q,wt,X,xt);let he,ae=ht;if(xt!==null&&(he=C.get(xt),ae=At,ae.setIndex(he)),H.isMesh)q.wireframe===!0?(Mt.setLineWidth(q.wireframeLinewidth*ee()),ae.setMode(L.LINES)):ae.setMode(L.TRIANGLES);else if(H.isLine){let Dt=q.linewidth;Dt===void 0&&(Dt=1),Mt.setLineWidth(Dt*ee()),H.isLineSegments?ae.setMode(L.LINES):H.isLineLoop?ae.setMode(L.LINE_LOOP):ae.setMode(L.LINE_STRIP)}else H.isPoints?ae.setMode(L.POINTS):H.isSprite&&ae.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ps("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ae.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Rt.get("WEBGL_multi_draw"))ae.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Dt=H._multiDrawStarts,fe=H._multiDrawCounts,Zt=H._multiDrawCount,Ve=xt?C.get(xt).bytesPerElement:1,hi=St.get(q).currentProgram.getUniforms();for(let We=0;We<Zt;We++)hi.setValue(L,"_gl_DrawID",We),ae.render(Dt[We]/Ve,fe[We])}else if(H.isInstancedMesh)ae.renderInstances(Yt,me,H.count);else if(X.isInstancedBufferGeometry){const Dt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,fe=Math.min(X.instanceCount,Dt);ae.renderInstances(Yt,me,fe)}else ae.render(Yt,me)};function le(T,k,X){T.transparent===!0&&T.side===Ce&&T.forceSinglePass===!1?(T.side=Be,T.needsUpdate=!0,_s(T,k,X),T.side=Vn,T.needsUpdate=!0,_s(T,k,X),T.side=Ce):_s(T,k,X)}this.compile=function(T,k,X=null){X===null&&(X=T),d=j.get(X),d.init(k),y.push(d),X.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),T!==X&&T.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),d.setupLights();const q=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ot=H.material;if(ot)if(Array.isArray(ot))for(let _t=0;_t<ot.length;_t++){const wt=ot[_t];le(wt,X,H),q.add(wt)}else le(ot,X,H),q.add(ot)}),d=y.pop(),q},this.compileAsync=function(T,k,X=null){const q=this.compile(T,k,X);return new Promise(H=>{function ot(){if(q.forEach(function(_t){St.get(_t).currentProgram.isReady()&&q.delete(_t)}),q.size===0){H(T);return}setTimeout(ot,10)}Rt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Jt=null;function yn(T){Jt&&Jt(T)}function fn(){Wn.stop()}function ha(){Wn.start()}const Wn=new gc;Wn.setAnimationLoop(yn),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(T){Jt=T,rt.setAnimationLoop(T),T===null?Wn.stop():Wn.start()},rt.addEventListener("sessionstart",fn),rt.addEventListener("sessionend",ha),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(k),k=rt.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,k,D),d=j.get(T,y.length),d.init(k),y.push(d),Z.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),kt.setFromProjectionMatrix(Z,vn,k.reversedDepth),$=this.localClippingEnabled,Et=J.init(this.clippingPlanes,$),m=z.get(T,v.length),m.init(),v.push(m),rt.enabled===!0&&rt.isPresenting===!0){const ot=M.xr.getDepthSensingMesh();ot!==null&&mr(ot,k,-1/0,M.sortObjects)}mr(T,k,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(Q,it),Ot=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Ot&&dt.addToRenderList(m,T),this.info.render.frame++,Et===!0&&J.beginShadows();const X=d.state.shadowsArray;at.render(X,T,k),Et===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,H=m.transmissive;if(d.setupLights(),k.isArrayCamera){const ot=k.cameras;if(H.length>0)for(let _t=0,wt=ot.length;_t<wt;_t++){const xt=ot[_t];da(q,H,T,xt)}Ot&&dt.render(T);for(let _t=0,wt=ot.length;_t<wt;_t++){const xt=ot[_t];ua(m,T,xt,xt.viewport)}}else H.length>0&&da(q,H,T,k),Ot&&dt.render(T),ua(m,T,k);D!==null&&R===0&&(Vt.updateMultisampleRenderTarget(D),Vt.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(M,T,k),lt.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(d=y[y.length-1],Et===!0&&J.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function mr(T,k,X,q){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||kt.intersectsSprite(T)){q&&vt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Z);const _t=_.update(T),wt=T.material;wt.visible&&m.push(T,_t,wt,X,vt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||kt.intersectsObject(T))){const _t=_.update(T),wt=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),vt.copy(T.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),vt.copy(_t.boundingSphere.center)),vt.applyMatrix4(T.matrixWorld).applyMatrix4(Z)),Array.isArray(wt)){const xt=_t.groups;for(let It=0,Ft=xt.length;It<Ft;It++){const Ct=xt[It],Yt=wt[Ct.materialIndex];Yt&&Yt.visible&&m.push(T,_t,Yt,X,vt.z,Ct)}}else wt.visible&&m.push(T,_t,wt,X,vt.z,null)}}const ot=T.children;for(let _t=0,wt=ot.length;_t<wt;_t++)mr(ot[_t],k,X,q)}function ua(T,k,X,q){const H=T.opaque,ot=T.transmissive,_t=T.transparent;d.setupLightsView(X),Et===!0&&J.setGlobalState(M.clippingPlanes,X),q&&Mt.viewport(P.copy(q)),H.length>0&&gs(H,k,X),ot.length>0&&gs(ot,k,X),_t.length>0&&gs(_t,k,X),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function da(T,k,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[q.id]===void 0&&(d.state.transmissionRenderTarget[q.id]=new ai(1,1,{generateMipmaps:!0,type:Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float")?ms:Mn,minFilter:si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));const ot=d.state.transmissionRenderTarget[q.id],_t=q.viewport||P;ot.setSize(_t.z*M.transmissionResolutionScale,_t.w*M.transmissionResolutionScale);const wt=M.getRenderTarget(),xt=M.getActiveCubeFace(),It=M.getActiveMipmapLevel();M.setRenderTarget(ot),M.getClearColor(Y),W=M.getClearAlpha(),W<1&&M.setClearColor(16777215,.5),M.clear(),Ot&&dt.render(X);const Ft=M.toneMapping;M.toneMapping=Gn;const Ct=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),d.setupLightsView(q),Et===!0&&J.setGlobalState(M.clippingPlanes,q),gs(T,X,q),Vt.updateMultisampleRenderTarget(ot),Vt.updateRenderTargetMipmap(ot),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let ne=0,me=k.length;ne<me;ne++){const he=k[ne],ae=he.object,Dt=he.geometry,fe=he.material,Zt=he.group;if(fe.side===Ce&&ae.layers.test(q.layers)){const Ve=fe.side;fe.side=Be,fe.needsUpdate=!0,fa(ae,X,q,Dt,fe,Zt),fe.side=Ve,fe.needsUpdate=!0,Yt=!0}}Yt===!0&&(Vt.updateMultisampleRenderTarget(ot),Vt.updateRenderTargetMipmap(ot))}M.setRenderTarget(wt,xt,It),M.setClearColor(Y,W),Ct!==void 0&&(q.viewport=Ct),M.toneMapping=Ft}function gs(T,k,X){const q=k.isScene===!0?k.overrideMaterial:null;for(let H=0,ot=T.length;H<ot;H++){const _t=T[H],wt=_t.object,xt=_t.geometry,It=_t.group;let Ft=_t.material;Ft.allowOverride===!0&&q!==null&&(Ft=q),wt.layers.test(X.layers)&&fa(wt,k,X,xt,Ft,It)}}function fa(T,k,X,q,H,ot){T.onBeforeRender(M,k,X,q,H,ot),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(M,k,X,q,T,ot),H.transparent===!0&&H.side===Ce&&H.forceSinglePass===!1?(H.side=Be,H.needsUpdate=!0,M.renderBufferDirect(X,k,q,H,T,ot),H.side=Vn,H.needsUpdate=!0,M.renderBufferDirect(X,k,q,H,T,ot),H.side=Ce):M.renderBufferDirect(X,k,q,H,T,ot),T.onAfterRender(M,k,X,q,H,ot)}function _s(T,k,X){k.isScene!==!0&&(k=ut);const q=St.get(T),H=d.state.lights,ot=d.state.shadowsArray,_t=H.state.version,wt=I.getParameters(T,H.state,ot,k,X),xt=I.getProgramCacheKey(wt);let It=q.programs;q.environment=T.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(T.isMeshStandardMaterial?de:_e).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,It===void 0&&(T.addEventListener("dispose",tt),It=new Map,q.programs=It);let Ft=It.get(xt);if(Ft!==void 0){if(q.currentProgram===Ft&&q.lightsStateVersion===_t)return ma(T,wt),Ft}else wt.uniforms=I.getUniforms(T),T.onBeforeCompile(wt,M),Ft=I.acquireProgram(wt,xt),It.set(xt,Ft),q.uniforms=wt.uniforms;const Ct=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ct.clippingPlanes=J.uniform),ma(T,wt),q.needsLights=Rc(T),q.lightsStateVersion=_t,q.needsLights&&(Ct.ambientLightColor.value=H.state.ambient,Ct.lightProbe.value=H.state.probe,Ct.directionalLights.value=H.state.directional,Ct.directionalLightShadows.value=H.state.directionalShadow,Ct.spotLights.value=H.state.spot,Ct.spotLightShadows.value=H.state.spotShadow,Ct.rectAreaLights.value=H.state.rectArea,Ct.ltc_1.value=H.state.rectAreaLTC1,Ct.ltc_2.value=H.state.rectAreaLTC2,Ct.pointLights.value=H.state.point,Ct.pointLightShadows.value=H.state.pointShadow,Ct.hemisphereLights.value=H.state.hemi,Ct.directionalShadowMap.value=H.state.directionalShadowMap,Ct.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ct.spotShadowMap.value=H.state.spotShadowMap,Ct.spotLightMatrix.value=H.state.spotLightMatrix,Ct.spotLightMap.value=H.state.spotLightMap,Ct.pointShadowMap.value=H.state.pointShadowMap,Ct.pointShadowMatrix.value=H.state.pointShadowMatrix),q.currentProgram=Ft,q.uniformsList=null,Ft}function pa(T){if(T.uniformsList===null){const k=T.currentProgram.getUniforms();T.uniformsList=tr.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function ma(T,k){const X=St.get(T);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function Ec(T,k,X,q,H){k.isScene!==!0&&(k=ut),Vt.resetTextureUnits();const ot=k.fog,_t=q.isMeshStandardMaterial?k.environment:null,wt=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:zi,xt=(q.isMeshStandardMaterial?de:_e).get(q.envMap||_t),It=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ft=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ct=!!X.morphAttributes.position,Yt=!!X.morphAttributes.normal,ne=!!X.morphAttributes.color;let me=Gn;q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(me=M.toneMapping);const he=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ae=he!==void 0?he.length:0,Dt=St.get(q),fe=d.state.lights;if(Et===!0&&($===!0||T!==S)){const Ne=T===S&&q.id===b;J.setState(q,T,Ne)}let Zt=!1;q.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==fe.state.version||Dt.outputColorSpace!==wt||H.isBatchedMesh&&Dt.batching===!1||!H.isBatchedMesh&&Dt.batching===!0||H.isBatchedMesh&&Dt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Dt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Dt.instancing===!1||!H.isInstancedMesh&&Dt.instancing===!0||H.isSkinnedMesh&&Dt.skinning===!1||!H.isSkinnedMesh&&Dt.skinning===!0||H.isInstancedMesh&&Dt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Dt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Dt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Dt.instancingMorph===!1&&H.morphTexture!==null||Dt.envMap!==xt||q.fog===!0&&Dt.fog!==ot||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==J.numPlanes||Dt.numIntersection!==J.numIntersection)||Dt.vertexAlphas!==It||Dt.vertexTangents!==Ft||Dt.morphTargets!==Ct||Dt.morphNormals!==Yt||Dt.morphColors!==ne||Dt.toneMapping!==me||Dt.morphTargetsCount!==ae)&&(Zt=!0):(Zt=!0,Dt.__version=q.version);let Ve=Dt.currentProgram;Zt===!0&&(Ve=_s(q,k,H));let hi=!1,We=!1,Xi=!1;const pe=Ve.getUniforms(),Je=Dt.uniforms;if(Mt.useProgram(Ve.program)&&(hi=!0,We=!0,Xi=!0),q.id!==b&&(b=q.id,We=!0),hi||S!==T){Mt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),pe.setValue(L,"projectionMatrix",T.projectionMatrix),pe.setValue(L,"viewMatrix",T.matrixWorldInverse);const He=pe.map.cameraPosition;He!==void 0&&He.setValue(L,pt.setFromMatrixPosition(T.matrixWorld)),Lt.logarithmicDepthBuffer&&pe.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&pe.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,We=!0,Xi=!0)}if(H.isSkinnedMesh){pe.setOptional(L,H,"bindMatrix"),pe.setOptional(L,H,"bindMatrixInverse");const Ne=H.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),pe.setValue(L,"boneTexture",Ne.boneTexture,Vt))}H.isBatchedMesh&&(pe.setOptional(L,H,"batchingTexture"),pe.setValue(L,"batchingTexture",H._matricesTexture,Vt),pe.setOptional(L,H,"batchingIdTexture"),pe.setValue(L,"batchingIdTexture",H._indirectTexture,Vt),pe.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&pe.setValue(L,"batchingColorTexture",H._colorsTexture,Vt));const Qe=X.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&et.update(H,X,Ve),(We||Dt.receiveShadow!==H.receiveShadow)&&(Dt.receiveShadow=H.receiveShadow,pe.setValue(L,"receiveShadow",H.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Je.envMap.value=xt,Je.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&k.environment!==null&&(Je.envMapIntensity.value=k.environmentIntensity),We&&(pe.setValue(L,"toneMappingExposure",M.toneMappingExposure),Dt.needsLights&&Ac(Je,Xi),ot&&q.fog===!0&&F.refreshFogUniforms(Je,ot),F.refreshMaterialUniforms(Je,q,G,K,d.state.transmissionRenderTarget[T.id]),tr.upload(L,pa(Dt),Je,Vt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(tr.upload(L,pa(Dt),Je,Vt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&pe.setValue(L,"center",H.center),pe.setValue(L,"modelViewMatrix",H.modelViewMatrix),pe.setValue(L,"normalMatrix",H.normalMatrix),pe.setValue(L,"modelMatrix",H.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Ne=q.uniformsGroups;for(let He=0,gr=Ne.length;He<gr;He++){const Xn=Ne[He];Ht.update(Xn,Ve),Ht.bind(Xn,Ve)}}return Ve}function Ac(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function Rc(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,k,X){const q=St.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),St.get(T.texture).__webglTexture=k,St.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){const X=St.get(T);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0};const Cc=L.createFramebuffer();this.setRenderTarget=function(T,k=0,X=0){D=T,E=k,R=X;let q=!0,H=null,ot=!1,_t=!1;if(T){const xt=St.get(T);if(xt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(L.FRAMEBUFFER,null),q=!1;else if(xt.__webglFramebuffer===void 0)Vt.setupRenderTarget(T);else if(xt.__hasExternalTextures)Vt.rebindTextures(T,St.get(T.texture).__webglTexture,St.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ct=T.depthTexture;if(xt.__boundDepthTexture!==Ct){if(Ct!==null&&St.has(Ct)&&(T.width!==Ct.image.width||T.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(T)}}const It=T.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(_t=!0);const Ft=St.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ft[k])?H=Ft[k][X]:H=Ft[k],ot=!0):T.samples>0&&Vt.useMultisampledRTT(T)===!1?H=St.get(T).__webglMultisampledFramebuffer:Array.isArray(Ft)?H=Ft[X]:H=Ft,P.copy(T.viewport),N.copy(T.scissor),B=T.scissorTest}else P.copy(nt).multiplyScalar(G).floor(),N.copy(ct).multiplyScalar(G).floor(),B=Pt;if(X!==0&&(H=Cc),Mt.bindFramebuffer(L.FRAMEBUFFER,H)&&q&&Mt.drawBuffers(T,H),Mt.viewport(P),Mt.scissor(N),Mt.setScissorTest(B),ot){const xt=St.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,xt.__webglTexture,X)}else if(_t){const xt=k;for(let It=0;It<T.textures.length;It++){const Ft=St.get(T.textures[It]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+It,Ft.__webglTexture,X,xt)}}else if(T!==null&&X!==0){const xt=St.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xt.__webglTexture,X)}b=-1},this.readRenderTargetPixels=function(T,k,X,q,H,ot,_t,wt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=St.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(xt=xt[_t]),xt){Mt.bindFramebuffer(L.FRAMEBUFFER,xt);try{const It=T.textures[wt],Ft=It.format,Ct=It.type;if(!Lt.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-q&&X>=0&&X<=T.height-H&&(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+wt),L.readPixels(k,X,q,H,gt.convert(Ft),gt.convert(Ct),ot))}finally{const It=D!==null?St.get(D).__webglFramebuffer:null;Mt.bindFramebuffer(L.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(T,k,X,q,H,ot,_t,wt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=St.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(xt=xt[_t]),xt)if(k>=0&&k<=T.width-q&&X>=0&&X<=T.height-H){Mt.bindFramebuffer(L.FRAMEBUFFER,xt);const It=T.textures[wt],Ft=It.format,Ct=It.type;if(!Lt.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Yt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Yt),L.bufferData(L.PIXEL_PACK_BUFFER,ot.byteLength,L.STREAM_READ),T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+wt),L.readPixels(k,X,q,H,gt.convert(Ft),gt.convert(Ct),0);const ne=D!==null?St.get(D).__webglFramebuffer:null;Mt.bindFramebuffer(L.FRAMEBUFFER,ne);const me=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Uh(L,me,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Yt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ot),L.deleteBuffer(Yt),L.deleteSync(me),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,X=0){const q=Math.pow(2,-X),H=Math.floor(T.image.width*q),ot=Math.floor(T.image.height*q),_t=k!==null?k.x:0,wt=k!==null?k.y:0;Vt.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,_t,wt,H,ot),Mt.unbindTexture()};const Pc=L.createFramebuffer(),Lc=L.createFramebuffer();this.copyTextureToTexture=function(T,k,X=null,q=null,H=0,ot=null){ot===null&&(H!==0?(ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=H,H=0):ot=0);let _t,wt,xt,It,Ft,Ct,Yt,ne,me;const he=T.isCompressedTexture?T.mipmaps[ot]:T.image;if(X!==null)_t=X.max.x-X.min.x,wt=X.max.y-X.min.y,xt=X.isBox3?X.max.z-X.min.z:1,It=X.min.x,Ft=X.min.y,Ct=X.isBox3?X.min.z:0;else{const Qe=Math.pow(2,-H);_t=Math.floor(he.width*Qe),wt=Math.floor(he.height*Qe),T.isDataArrayTexture?xt=he.depth:T.isData3DTexture?xt=Math.floor(he.depth*Qe):xt=1,It=0,Ft=0,Ct=0}q!==null?(Yt=q.x,ne=q.y,me=q.z):(Yt=0,ne=0,me=0);const ae=gt.convert(k.format),Dt=gt.convert(k.type);let fe;k.isData3DTexture?(Vt.setTexture3D(k,0),fe=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Vt.setTexture2DArray(k,0),fe=L.TEXTURE_2D_ARRAY):(Vt.setTexture2D(k,0),fe=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);const Zt=L.getParameter(L.UNPACK_ROW_LENGTH),Ve=L.getParameter(L.UNPACK_IMAGE_HEIGHT),hi=L.getParameter(L.UNPACK_SKIP_PIXELS),We=L.getParameter(L.UNPACK_SKIP_ROWS),Xi=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,he.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,he.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,It),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ft),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ct);const pe=T.isDataArrayTexture||T.isData3DTexture,Je=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){const Qe=St.get(T),Ne=St.get(k),He=St.get(Qe.__renderTarget),gr=St.get(Ne.__renderTarget);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,He.__webglFramebuffer),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,gr.__webglFramebuffer);for(let Xn=0;Xn<xt;Xn++)pe&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.get(T).__webglTexture,H,Ct+Xn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.get(k).__webglTexture,ot,me+Xn)),L.blitFramebuffer(It,Ft,_t,wt,Yt,ne,_t,wt,L.DEPTH_BUFFER_BIT,L.NEAREST);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||St.has(T)){const Qe=St.get(T),Ne=St.get(k);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,Pc),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Lc);for(let He=0;He<xt;He++)pe?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qe.__webglTexture,H,Ct+He):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Qe.__webglTexture,H),Je?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ne.__webglTexture,ot,me+He):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ne.__webglTexture,ot),H!==0?L.blitFramebuffer(It,Ft,_t,wt,Yt,ne,_t,wt,L.COLOR_BUFFER_BIT,L.NEAREST):Je?L.copyTexSubImage3D(fe,ot,Yt,ne,me+He,It,Ft,_t,wt):L.copyTexSubImage2D(fe,ot,Yt,ne,It,Ft,_t,wt);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Je?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(fe,ot,Yt,ne,me,_t,wt,xt,ae,Dt,he.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(fe,ot,Yt,ne,me,_t,wt,xt,ae,he.data):L.texSubImage3D(fe,ot,Yt,ne,me,_t,wt,xt,ae,Dt,he):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ot,Yt,ne,_t,wt,ae,Dt,he.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ot,Yt,ne,he.width,he.height,ae,he.data):L.texSubImage2D(L.TEXTURE_2D,ot,Yt,ne,_t,wt,ae,Dt,he);L.pixelStorei(L.UNPACK_ROW_LENGTH,Zt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ve),L.pixelStorei(L.UNPACK_SKIP_PIXELS,hi),L.pixelStorei(L.UNPACK_SKIP_ROWS,We),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Xi),ot===0&&k.generateMipmaps&&L.generateMipmap(fe),Mt.unbindTexture()},this.initRenderTarget=function(T){St.get(T).__webglFramebuffer===void 0&&Vt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Vt.setTextureCube(T,0):T.isData3DTexture?Vt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Vt.setTexture2DArray(T,0):Vt.setTexture2D(T,0),Mt.unbindTexture()},this.resetState=function(){E=0,R=0,D=null,Mt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}const Ut=2.2,Ke=-.55,jr=.35,Cn=3.05,Ml=.12,r0=.6,Sl=.9,ri=.55,Ye=4,ss=1,lr=ss*ri,er=3.2,o0=2.7,Sc=.12,yc=-3.2,wc=4.3,a0=.6,Jr=.36,l0=2.2,yl=8,Xs=3,wl=100,c0=25,h0=5,u0=150,d0=5,bl=10,Qr=.88,to=.82,f0=27,p0=2,m0=16,eo=12,bc="tidepost_best_v1";function g0(s){const t=Math.max(1,Math.floor(s)),e=t<=2?3:4,n=3*e+1,i=t<=1?3:t===2||t===3?4:t===4||t===5?5:6,r=t===1?1:t<=4?2:3,o=t===1?0:t<=4?1:2,a=t<=2?0:t<=4?1:t===5||t===6?2:t%2===0?3:2,l=t<=2?1.8:t<=4?1.35:t<=6?1.25:Math.max(1.08,1.2-(t-6)*.025),c=t<=2?10:t<=4?7:t<=6?6:5,h=t<=2?38:t<=4?44:46,u=t<=2?50:t<=4?56:54,f=Math.max(m0,f0-(t-1)*p0);return{night:t,B:e,N:n,letters:i,trenches:r,stones:o,broken:a,lowFactor:l,lowBase:c,minLow:h,maxLow:u,surge:f}}function _0(s){let t=1779033703^s.length;for(let e=0;e<s.length;e++)t=Math.imul(t^s.charCodeAt(e),3432918353),t=t<<13|t>>>19;return function(){return t=Math.imul(t^t>>>16,2246822507),t=Math.imul(t^t>>>13,3266489909),(t^=t>>>16)>>>0}}function sn(s){let t=(typeof s=="number"?s:_0(String(s))())>>>0;const e=function(){t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.int=n=>Math.floor(e()*n),e.range=(n,i)=>n+(i-n)*e(),e.pick=n=>n[Math.floor(e()*n.length)],e.chance=n=>e()<n,e.shuffle=n=>{const i=n.slice();for(let r=i.length-1;r>0;r--){const o=Math.floor(e()*(r+1));[i[r],i[o]]=[i[o],i[r]]}return i},e}function nr(...s){let t=2166136261;for(const e of s){let n=(e|0)>>>0;for(let i=0;i<4;i++)t^=n>>>i*8&255,t=Math.imul(t,16777619)>>>0}return t>>>0}function Tl(s,t){return nr(s|0,t*7919+13)}const x0=new Set(["street","dock","bridge","stones","plaza","terrace"]),ti=[{dx:0,dz:-1},{dx:1,dz:0},{dx:0,dz:1},{dx:-1,dz:0}];function Ae(s){return x0.has(s)}function se(s,t,e){return t<0||e<0||t>=s.N||e>=s.N?null:s.cells[e*s.N+t]}function kn(s,t,e){const n=(s.N-1)/2;return{x:(t-n)*Ut,z:(e-n)*Ut}}function rs(s,t,e){const n=(s.N-1)/2;return{x:Math.floor(t/Ut+n+.5),z:Math.floor(e/Ut+n+.5)}}function Pi(s,t,e){const n=s.N,i=new Int32Array(n*n).fill(-1);if(t<0||t>=n*n||!e(s.cells[t]))return i;const r=new Int32Array(n*n);let o=0,a=0;for(i[t]=0,r[a++]=t;o<a;){const l=r[o++],c=l%n,h=(l-c)/n,u=i[l]+1;for(const{dx:f,dz:p}of ti){const g=c+f,x=h+p;if(g<0||x<0||g>=n||x>=n)continue;const m=x*n+g;i[m]===-1&&e(s.cells[m])&&(i[m]=u,r[a++]=m)}}return i}function $e(s,t){return s.z*t.N+s.x}function no(s,t,e){const n=Pi(s,s.startIdx,i=>Ae(i.kind));for(const i of s.cells)if(Ae(i.kind)&&n[$e(i,s)]<0)return!1;if(e>0){const i=new Array(e).fill(0);for(const r of t)r.trenchId>=0&&(r.kind==="bridge"||r.kind==="stones")&&i[r.trenchId]++;for(let r=0;r<e;r++)if(i[r]<2)return!1}return!0}function v0(s,t,e){const n=1<<s,i=1e9,r=new Float64Array(n*s).fill(i),o=new Int32Array(n*s).fill(-1);for(let p=0;p<s;p++)r[(1<<p)*s+p]=t[p];for(let p=1;p<n;p++)for(let g=0;g<s;g++){if(!(p&1<<g))continue;const x=r[p*s+g];if(!(x>=i))for(let m=0;m<s;m++){if(p&1<<m)continue;const d=p|1<<m,v=x+e[g][m];v<r[d*s+m]&&(r[d*s+m]=v,o[d*s+m]=g)}}let a=i,l=-1;const c=n-1;for(let p=0;p<s;p++){const g=r[c*s+p];g<a&&(a=g,l=p)}const h=[];let u=c,f=l;for(;f!==-1;){h.push(f);const p=o[u*s+f];u^=1<<f,f=p}return h.reverse(),{length:a,order:h}}function El(s){return s?s.kind==="terrace"||s.kind==="tower"?s.tier*ri:s.floor:null}let Tc="";function ir(s,t,e,n=!1){const i=_=>(Tc=_,null),r=sn(e),{B:o,N:a}=t,l=new Array(a*a);for(let _=0;_<a;_++)for(let I=0;I<a;I++)l[_*a+I]={x:I,z:_,kind:I%3===0||_%3===0?"street":"house",floor:0,tier:0,trenchId:-1,bridgeAxis:null,pass:!0,interior:!1,door:null};const c=3*Math.ceil(o/2),h=a-1,u=h*a+c,f=c,p=1,g={N:a,startIdx:u,cells:l},x=[];for(let _=1;_<o;_++)3*_!==c&&x.push({axis:"v",line:3*_});const m=[];for(let _=1;_<o;_++)m.push({axis:"h",line:3*_});const d=r.shuffle(x),v=r.shuffle(m),y=[];d.length&&y.push(d[0]);const M=r.shuffle([...d.slice(1),...v]);for(const _ of M){if(y.length>=t.trenches)break;y.push(_)}y.length=Math.min(y.length,t.trenches);const A=y.length,E=[];for(let _=0;_<y.length;_++){const I=y[_];if(E.push({axis:I.axis,line:I.line,id:_}),I.axis==="v")for(let F=0;F<a;F++){const z=l[F*a+I.line];z.kind="trench",z.trenchId=_}else for(let F=0;F<a;F++){const z=l[I.line*a+F];z.kind="trench",z.trenchId=_}}const R=l[p*a+f];if(R.kind!=="street")return i("tower-site");R.kind="tower";for(const[_,I]of[[-1,0],[1,0],[0,-1],[0,1]]){const F=se(g,f+_,p+I);if(!F||!["street","house"].includes(F.kind))return i("terrace-site");F.kind="terrace"}const D=new Set(E.filter(_=>_.axis==="v").map(_=>_.line)),b=new Set(E.filter(_=>_.axis==="h").map(_=>_.line)),S=[];for(const _ of E)if(_.axis==="v")for(let I=0;I<a;I+=3){if(b.has(I))continue;const F=l[I*a+_.line],z=se(g,F.x-1,F.z),j=se(g,F.x+1,F.z);!z||!j||["tower","terrace"].includes(z.kind)||["tower","terrace"].includes(j.kind)||(F.kind="bridge",F.bridgeAxis="x",F.trenchId=_.id,F.interior=I>0&&I<a-1,S.push(F))}else for(let I=0;I<a;I+=3){if(D.has(I))continue;const F=l[_.line*a+I],z=se(g,F.x,F.z-1),j=se(g,F.x,F.z+1);!z||!j||["tower","terrace"].includes(z.kind)||["tower","terrace"].includes(j.kind)||(F.kind="bridge",F.bridgeAxis="z",F.trenchId=_.id,F.interior=I>0&&I<a-1,S.push(F))}const P=(_,I)=>{let F=0;for(let z=0;z<I;z++){const j=r.shuffle(S.filter(dt=>dt.kind==="bridge"&&dt.trenchId>=0)),J=[...j.filter(dt=>dt.interior),...j.filter(dt=>!dt.interior)];let at=!1;for(const dt of J){const et=dt.kind;if(dt.kind=_,no(g,S,A)){at=!0,F++;break}dt.kind=et}if(!at)break}return F},N=n?Math.max(0,t.broken-1):t.broken,B=n?Math.max(0,t.stones-1):t.stones;if(P("broken",N)<N)return i("broken");if(P("stones",B)<B)return i("stones");const Y=n?0:o===3?.34:.3,W=n?0:Math.round(o*o*.8);let V=0;const K=r.shuffle(l.filter(_=>{if(_.kind!=="street"||_.x===0||_.z===0||_.x===a-1||_.z===a-1)return!1;const I=_.x%3===0&&_.z%3!==0,F=_.z%3===0&&_.x%3!==0;if(!I&&!F||Math.abs(_.x-c)+Math.abs(_.z-h)<=2||Math.abs(_.x-f)<=1&&Math.abs(_.z-p)<=2)return!1;for(const{dx:z,dz:j}of ti){const J=se(g,_.x+z,_.z+j);if(J&&["bridge","broken","stones","trench","terrace","tower","plaza"].includes(J.kind))return!1}return!0}));for(const _ of K){if(V>=W)break;r.chance(Y)&&(_.kind="house",no(g,S,A)?V++:_.kind="street")}const G=a*.8,Q=r()*Math.PI*2,it=new Float32Array(a*a);for(let _=0;_<a*a;_++)it[_]=(r()-.5)*.55;for(const _ of l){const I=_.x-f,F=(_.z-p)*1.06;let z=Math.hypot(I,F);if(z>.01){const J=Math.atan2(F,I);z+=Math.sin(J*3+Q)*.5+Math.sin(J*2-Q*.7)*.32}z=Math.max(0,z+it[$e(_,g)]);const j=z/G;_.tier=j<.2?Ye:j<.4?Ye-1:j<.6?Ye-2:j<.8?1:0}l[u].kind="dock",l[u].tier=ss;for(const[_,I]of[[-1,0],[1,0],[0,-1]]){const F=se(g,c+_,h+I);F&&(F.tier=ss)}const nt=new Set;for(const _ of S){const I=_.bridgeAxis==="x"?1:0,F=_.bridgeAxis==="z"?1:0;for(const z of[-1,1]){const j=se(g,_.x+z*I,_.z+z*F);if(!j||!Ae(j.kind))return i("bank-kind");nt.add($e(j,g)),j.tier>Ye-1&&(j.tier=Ye-1)}}for(let _=-2;_<=2;_++)for(let I=-2;I<=2;I++){const F=se(g,f+I,p+_);F&&(["trench","bridge","broken","stones"].includes(F.kind)||nt.has($e(F,g))||(F.tier=Ye))}const ct=_=>{for(let I=0;I<8;I++){let F=!1;for(const z of l){let j=z.tier;for(const{dx:J,dz:at}of ti){const dt=se(g,z.x+J,z.z+at);dt&&(j=_?Math.max(j,dt.tier):Math.min(j,dt.tier))}_&&j-z.tier>1&&(z.tier=j-1,F=!0),!_&&z.tier-j>1&&(z.tier=j+1,F=!0)}if(!F)break}};ct(!0),ct(!1),ct(!0),ct(!1),l[u].tier=ss;for(const[_,I]of[[-1,0],[1,0]]){const F=se(g,c+_,h+I);F&&(F.tier=ss)}R.tier=Ye;for(const{dx:_,dz:I}of ti){const F=se(g,f+_,p+I);F&&F.kind==="terrace"&&(F.tier=Ye)}for(const _ of l)for(const{dx:I,dz:F}of ti){const z=se(g,_.x+I,_.z+F);if(z&&Math.abs(_.tier-z.tier)>1)return i("terrain-step")}for(const _ of nt)if(l[_].tier>=Ye)return i("bank-tier");for(const _ of l)_.floor=_.tier*ri;for(const _ of l)_.kind==="trench"?_.floor=yc:_.kind==="stones"?_.floor=Sc:_.kind==="broken"?_.floor=-99:_.kind==="tower"||_.kind==="terrace"?_.floor=er:_.kind==="dock"?_.floor=lr:_.kind==="plaza"&&(_.floor=_.tier*ri);for(const _ of S){if(_.kind!=="bridge")continue;const I=_.bridgeAxis==="x"?1:0,F=_.bridgeAxis==="z"?1:0,z=se(g,_.x-I,_.z-F),j=se(g,_.x+I,_.z+F);if(!z||!j||!Ae(z.kind)||!Ae(j.kind))return i("bank");const J=El(z),at=El(j);if(J===null||at===null)return i("bank-floor");_.floor=Math.max(J,at)+ri}if(R.floor<=er-.01)return i("tower-low");if(!no(g,S,A))return i("conn2");const Pt=Pi(g,u,_=>Ae(_.kind)),kt=[];for(const _ of l){if(_.kind!=="house")continue;const I=[];for(const{dx:j,dz:J}of ti){const at=se(g,_.x+j,_.z+J);at&&at.kind==="street"&&Pt[$e(at,g)]>=0&&I.push({dx:j,dz:J,tile:at})}if(!I.length)continue;const F=r.pick(I),z=Pt[$e(F.tile,g)];z<5||kt.push({house:_,door:F,dist:z})}if(kt.length<t.letters)return i("cands "+kt.length);const Et=[],$=new Set;let Z=null,pt=-1/0;for(const _ of kt){const I=_.dist+_.house.tier*.45+r()*3.5;I>pt&&(pt=I,Z=_)}Et.push(Z),$.add(Z.house.z*a+Z.house.x);const vt=[Pi(g,$e(Z.door.tile,g),_=>Ae(_.kind))];for(;Et.length<t.letters;){let _=null,I=-1/0;for(let F=0;F<2&&!_;F++){const z=F===0?3:0;for(const j of kt){if($.has(j.house.z*a+j.house.x))continue;let J=1/0;for(const dt of vt){const et=dt[$e(j.door.tile,g)];et>=0&&et<J&&(J=et)}if(J===1/0&&(J=0),J<z)continue;const at=J*1+j.dist*.28+j.house.tier*.4+r()*2.2;at>I&&(I=at,_=j)}}if(!_)return i("pick");Et.push(_),$.add(_.house.z*a+_.house.x),vt.push(Pi(g,$e(_.door.tile,g),F=>Ae(F.kind)))}if(!Et.some(_=>_.house.tier>=3)){let _=null,I=-1/0,F=null;for(let j=0;j<2&&!_;j++){const J=j===0?2:0;for(const at of kt){if(at.house.tier<3)continue;const dt=at.house.z*a+at.house.x;if($.has(dt))continue;const et=$e(at.door.tile,g);let ht=1/0;for(let gt=0;gt<Et.length-1;gt++){const lt=vt[gt][et];lt>=0&&lt<ht&&(ht=lt)}if(ht===1/0&&(ht=0),ht<J)continue;const At=ht+at.dist*.25+r()*2;At>I&&(_=at,I=At,F=Pi(g,et,gt=>Ae(gt.kind)))}}if(!_)return i("high-target");const z=Et[Et.length-1];$.delete(z.house.z*a+z.house.x),$.add(_.house.z*a+_.house.x),Et[Et.length-1]=_,vt[vt.length-1]=F}const ut=Et.length,Ot=[],ee=[];for(let _=0;_<ut;_++){const I=$e(Et[_].door.tile,g);Ot.push(Pt[I]);const F=Pi(g,I,j=>Ae(j.kind)),z=[];for(let j=0;j<ut;j++){const J=F[$e(Et[j].door.tile,g)];if(J<0)return i("dist");z.push(J)}ee.push(z)}if(Ot.some(_=>_<0))return i("distStart");const L=v0(ut,Ot,ee),zt=L.length,Rt=zt*Ut/wc,Lt=Math.min(t.maxLow,Math.max(t.minLow,Math.round(Rt*t.lowFactor+t.lowBase))),Mt=Et.map((_,I)=>{_.house.awaitingIndex=I,_.house.door={dx:_.door.dx,dz:_.door.dz,x:_.door.tile.x,z:_.door.tile.z,floor:_.door.tile.floor};const F=kn(g,_.house.x,_.house.z),z=kn(g,_.door.tile.x,_.door.tile.z);return{index:I,house:_.house,doorTile:_.door.tile,door:_.house.door,bx:F.x,bz:F.z,x:F.x+_.door.dx*Ut*.5,z:F.z+_.door.dz*Ut*.5,streetX:z.x,streetZ:z.z,floor:_.house.floor}});for(const _ of l)if(_.kind==="house"&&!(_.awaitingIndex>=0)){for(const{dx:I,dz:F}of ti){const z=se(g,_.x+I,_.z+F);if(z&&["street","plaza","terrace"].includes(z.kind)){_.face={dx:I,dz:F};break}}_.face||(_.face={dx:0,dz:1})}for(const _ of l)_.awaitingIndex=_.awaitingIndex??-1;const Kt=[],St=(a-1)/2,Vt=new Set(Mt.map(_=>_.doorTile.x+","+_.doorTile.z));for(const _ of l){if(_.kind!=="street"||Math.abs(_.x-c)+Math.abs(_.z-h)<=2||nt.has($e(_,g)))continue;const F=Vt.has(_.x+","+_.z),z=_.x%3===0&&_.z%3===0,j=(_.x-St)*Ut,J=(_.z-St)*Ut,at=_.floor,dt=Ut*.5-.3,et=()=>({x:(r()<.5?-1:1)*dt,z:(r()<.5?-1:1)*dt}),ht=et();let At=!1;if(!F&&r()<.16){const gt=.34+r()*.08,lt=r()<.45,Ht=lt?gt*.75:0,O=lt?(r()-.5)*.1:0,rt=lt?(r()-.5)*.1:0;Kt.push({type:"crate",shape:"box",x:j+ht.x,z:J+ht.z,hx:gt/2+.015,hz:gt/2+.015,s:gt,stacked:lt,s2:Ht,ox2:O,oz2:rt,floor:at,cellX:_.x,cellZ:_.z}),At=!0}if(!F&&r()<.09){const gt=At?{x:-ht.x,z:-ht.z}:et();Kt.push({type:"barrel",shape:"circle",x:j+gt.x,z:J+gt.z,r:.21,floor:at,cellX:_.x,cellZ:_.z})}if(z&&r()<.62){const gt=(r()<.5?-1:1)*(Ut*.5-.24),lt=(r()<.5?-1:1)*(Ut*.5-.24);Kt.push({type:"lamp",shape:"circle",x:j+gt,z:J+lt,r:.12,floor:at,dir:gt>0?-1:1,cellX:_.x,cellZ:_.z})}}for(const _ of S){if(_.kind!=="bridge")continue;const I=(_.x-St)*Ut,F=(_.z-St)*Ut,z=(Ut+1.05)/2,j=.75,J=.08;_.bridgeAxis==="x"?(Kt.push({type:"rail",shape:"box",x:I,z:F-j,hx:z,hz:J,floor:_.floor,cellX:_.x,cellZ:_.z}),Kt.push({type:"rail",shape:"box",x:I,z:F+j,hx:z,hz:J,floor:_.floor,cellX:_.x,cellZ:_.z})):(Kt.push({type:"rail",shape:"box",x:I-j,z:F,hx:J,hz:z,floor:_.floor,cellX:_.x,cellZ:_.z}),Kt.push({type:"rail",shape:"box",x:I+j,z:F,hx:J,hz:z,floor:_.floor,cellX:_.x,cellZ:_.z}))}const _e=new Array(Ye+1).fill(0);for(const _ of l)_e[_.tier]++;let de=0;const C=new Set(["street","dock","plaza","terrace"]);for(const _ of l)if(C.has(_.kind))for(const[I,F]of[[1,0],[0,1]]){const z=se(g,_.x+I,_.z+F);z&&C.has(z.kind)&&Math.abs(z.floor-_.floor)>=.3&&de++}const w=kn(g,f,p);return{ok:!0,night:s,B:o,N:a,sx:c,sz:h,startIdx:u,sumX:f,sumZ:p,seed:e,spec:t,cells:l,crossings:S,lines:E,trenchCount:A,awaiting:Mt,obstacles:Kt,lowDuration:Lt,surgeDuration:t.surge,optTiles:zt,optSeconds:Rt,optOrder:L.order,removals:V,brokenCount:S.filter(_=>_.kind==="broken").length,stoneCount:S.filter(_=>_.kind==="stones").length,bridgeCount:S.filter(_=>_.kind==="bridge").length,relaxed:n,tower:{x:f,z:p,wx:w.x,wz:w.z,floor:er,plazaFloor:Ye*ri,safeRadius:o0,cells:[[f-1,p],[f+1,p],[f,p-1],[f,p+1]]},tierHistogram:_e,stairEdges:de,maxTier:Ye,cellAt:(_,I)=>se(g,_,I)}}globalThis.__tryGenerate=ir;function Al(s,t){const e=g0(s);for(let i=0;i<70;i++){const r=nr(t|0,i*2654435761+101),o=ir(s,e,r,!1);if(o)return o.attempts=i+1,o}for(let i=0;i<40;i++){const r=nr(t|0,i*40503+7919),o=ir(s,e,r,!0);if(o)return o.attempts=100+i,o}const n={...e,trenches:1,broken:0,stones:0};for(let i=0;i<200;i++){const r=nr(t|0,i*97+31337),o=ir(s,n,r,!0);if(o)return o.attempts=500+i,o.relaxed=!0,o}throw new Error("town generation failed for seed "+t+" last="+Tc)}function Ie(s,t){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function Ue(s,{repeat:t=!0,srgb:e=!0}={}){const n=new du(s);return e&&(n.colorSpace=Ge),t&&(n.wrapS=ls,n.wrapT=ls),n.anisotropy=4,n.needsUpdate=!0,n}function ki(s,t,e,n,i,r){s.beginPath(),s.moveTo(t+r,e),s.arcTo(t+n,e,t+n,e+i,r),s.arcTo(t+n,e+i,t,e+i,r),s.arcTo(t,e+i,t,e,r),s.arcTo(t,e,t+n,e,r),s.closePath()}function cr(s,t,e){const n=[parseInt(s.slice(1,3),16),parseInt(s.slice(3,5),16),parseInt(s.slice(5,7),16)],i=[parseInt(t.slice(1,3),16),parseInt(t.slice(3,5),16),parseInt(t.slice(5,7),16)],r=n.map((o,a)=>Math.round(o+(i[a]-o)*e));return`rgb(${r[0]},${r[1]},${r[2]})`}function M0(){const t=Ie(256,256),e=t.getContext("2d"),n=sn(4242);e.fillStyle="#1c2736",e.fillRect(0,0,256,256);const i=6,r=7,o=256/i,a=256/r,l=["#5f748b","#566a82","#69809a","#4d6179","#5a6f86","#63768c","#516579"];for(let c=-1;c<=r;c++)for(let h=-1;h<=i;h++){const u=c%2===0?0:o*.5,f=o*(.78+n()*.14),p=a*(.7+n()*.16),g=h*o+u+o*.5+(n()-.5)*5,x=c*a+a*.5+(n()-.5)*5,m=n()<.1?"#787a74":l[Math.floor(n()*l.length)],d=e.createLinearGradient(g-f/2,x-p/2,g+f/2,x+p/2);d.addColorStop(0,cr(m,"#c7d6e6",.28)),d.addColorStop(.45,m),d.addColorStop(1,cr(m,"#0d1622",.32)),e.fillStyle=d,ki(e,g-f/2,x-p/2,f,p,7+n()*4),e.fill(),e.strokeStyle="rgba(210,232,255,0.16)",e.lineWidth=1.5,e.beginPath(),e.moveTo(g-f*.32,x-p*.3),e.lineTo(g+f*.2,x-p*.34),e.stroke()}for(let c=0;c<90;c++){const h=n()*256,u=n()*256;e.fillStyle=n()<.5?"rgba(60,104,88,0.22)":"rgba(12,20,32,0.22)",e.beginPath(),e.ellipse(h,u,2+n()*8,1.5+n()*4,n()*3,0,Math.PI*2),e.fill()}return Ue(t)}function S0(){const t=Ie(128,128),e=t.getContext("2d"),n=sn(919);e.fillStyle="#f0ede6",e.fillRect(0,0,128,128);for(let r=0;r<260;r++){const o=n()*128,a=n()*128,l=3+n()*16,c=n()<.55;e.fillStyle=c?`rgba(120,120,130,${.03+n()*.05})`:`rgba(255,255,255,${.05+n()*.08})`,e.beginPath(),e.ellipse(o,a,l,l*(.4+n()*.8),n()*3,0,Math.PI*2),e.fill()}for(let r=0;r<12;r++){const o=n()*128;e.fillStyle=`rgba(90,100,115,${.04+n()*.05})`,e.fillRect(o,n()*30,1+n()*2,40+n()*70)}const i=e.createLinearGradient(0,128*.72,0,128);return i.addColorStop(0,"rgba(70,110,100,0)"),i.addColorStop(1,"rgba(60,105,95,0.32)"),e.fillStyle=i,e.fillRect(0,128*.72,128,128*.28),Ue(t)}function y0(){const t=Ie(256,256),e=t.getContext("2d"),n=sn(1717);e.fillStyle="#1b2533",e.fillRect(0,0,256,256);const i=5,r=256/i;for(let a=0;a<i;a++){let c=-(a%2===0?0:30)-n()*20;for(;c<256;){const h=42+n()*38,u=["#5a6c84","#52647b","#63768e","#4b5d74","#5d6f82"][Math.floor(n()*5)],f=e.createLinearGradient(c,a*r,c,a*r+r);f.addColorStop(0,cr(u,"#c3d4e6",.2)),f.addColorStop(.5,u),f.addColorStop(1,cr(u,"#0a121c",.35)),e.fillStyle=f,ki(e,c+2,a*r+2,h-4,r-4,4),e.fill(),c+=h}}for(let a=0;a<70;a++)e.fillStyle=n()<.6?"rgba(56,102,84,0.3)":"rgba(180,200,220,0.1)",e.beginPath(),e.ellipse(n()*256,n()*256,3+n()*12,2+n()*6,n()*3,0,Math.PI*2),e.fill();const o=e.createLinearGradient(0,256*.55,0,256);return o.addColorStop(0,"rgba(8,18,28,0)"),o.addColorStop(1,"rgba(8,18,28,0.45)"),e.fillStyle=o,e.fillRect(0,256*.55,256,256*.45),Ue(t)}function w0(){const t=Ie(128,128),e=t.getContext("2d"),n=sn(515);e.fillStyle="#b9bec6",e.fillRect(0,0,128,128);const i=5,r=5,o=128/i,a=128/r;for(let l=i;l>=-1;l--)for(let c=-1;c<=r;c++){const h=l%2===0?0:a*.5,u=c*a+h,f=l*o,p=.82+n()*.18,g=Math.round(205*p),x=e.createLinearGradient(u,f,u,f+o*1.25);x.addColorStop(0,`rgb(${g+22},${g+24},${g+26})`),x.addColorStop(1,`rgb(${Math.round(g*.72)},${Math.round(g*.74)},${Math.round(g*.78)})`),e.fillStyle=x,e.beginPath(),e.moveTo(u,f),e.lineTo(u+a,f),e.lineTo(u+a,f+o*.72),e.quadraticCurveTo(u+a*.5,f+o*1.3,u,f+o*.72),e.closePath(),e.fill(),e.strokeStyle="rgba(30,36,46,0.5)",e.lineWidth=2,e.stroke(),e.strokeStyle="rgba(255,255,255,0.14)",e.lineWidth=1,e.beginPath(),e.moveTo(u+4,f+3),e.lineTo(u+a-4,f+3),e.stroke()}for(let l=0;l<26;l++)e.fillStyle=n()<.5?"rgba(70,110,90,0.28)":"rgba(40,48,60,0.2)",e.beginPath(),e.ellipse(n()*128,n()*128,4+n()*10,2+n()*5,n()*3,0,Math.PI*2),e.fill();return Ue(t)}function b0(){const t=Ie(128,128),e=t.getContext("2d"),n=sn(808);e.fillStyle="#c8b08d",e.fillRect(0,0,128,128);const i=4,r=128/i;for(let o=0;o<i;o++){const a=o*r,l=.86+n()*.2;e.fillStyle=`rgba(${Math.round(200*l)},${Math.round(176*l)},${Math.round(140*l)},0.9)`,e.fillRect(0,a+1,128,r-2);for(let c=0;c<12;c++){const h=a+5+n()*(r-10);e.strokeStyle=`rgba(80,55,35,${.08+n()*.16})`,e.lineWidth=1+n(),e.beginPath(),e.moveTo(n()*30,h),e.bezierCurveTo(128*.3,h+(n()-.5)*5,128*.6,h+(n()-.5)*5,128,h+(n()-.5)*3),e.stroke()}e.fillStyle="rgba(35,24,18,0.85)",e.fillRect(0,a,128,2.5),e.fillStyle="rgba(40,40,46,0.8)",e.beginPath(),e.arc(12+n()*8,a+r*.5,2,0,6.3),e.fill(),e.beginPath(),e.arc(116-n()*8,a+r*.5,2,0,6.3),e.fill()}return Ue(t)}function T0(){const s=Ie(128,128),t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,255,255,0.72)"),e.addColorStop(.45,"rgba(255,255,255,0.24)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Ue(s,{repeat:!1})}function E0(){const t=Ie(128,128),e=t.getContext("2d"),n=sn(606);e.clearRect(0,0,128,128),e.lineCap="round";for(let i=0;i<2;i++){e.strokeStyle=`rgba(255,255,255,${.2-i*.08})`,e.lineWidth=7-i*2.5,e.setLineDash([10+n()*14,5+n()*9]);const r=15+i*4;e.beginPath(),e.moveTo(r+8,r),e.lineTo(128-r-8,r),e.quadraticCurveTo(128-r,r,128-r,r+8),e.lineTo(128-r,128-r-8),e.quadraticCurveTo(128-r,128-r,128-r-8,128-r),e.lineTo(r+8,128-r),e.quadraticCurveTo(r,128-r,r,128-r-8),e.lineTo(r,r+8),e.quadraticCurveTo(r,r,r+8,r),e.closePath(),e.stroke()}e.setLineDash([]);for(let i=0;i<38;i++){const r=Math.floor(n()*4);let o,a;const l=18+n()*92,c=16+(n()-.5)*16;r===0?(o=l,a=c):r===1?(o=128-c,a=l):r===2?(o=l,a=128-c):(o=c,a=l),e.fillStyle=`rgba(255,255,255,${.12+n()*.22})`,e.beginPath(),e.arc(o,a,1+n()*2.6,0,Math.PI*2),e.fill()}return Ue(t,{repeat:!1})}function A0(){const s=Ie(16,128),t=s.getContext("2d"),e=t.createLinearGradient(0,128,0,0);return e.addColorStop(0,"rgb(255,255,255)"),e.addColorStop(.12,"rgb(235,235,235)"),e.addColorStop(.4,"rgb(130,130,130)"),e.addColorStop(.75,"rgb(40,40,40)"),e.addColorStop(1,"rgb(0,0,0)"),t.fillStyle=e,t.fillRect(0,0,16,128),Ue(s,{repeat:!1,srgb:!1})}function R0(){const s=Ie(16,128),t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,128);return e.addColorStop(0,"rgb(255,255,255)"),e.addColorStop(.25,"rgb(190,190,190)"),e.addColorStop(.65,"rgb(70,70,70)"),e.addColorStop(1,"rgb(0,0,0)"),t.fillStyle=e,t.fillRect(0,0,16,128),Ue(s,{repeat:!1,srgb:!1})}function C0(){const e=Ie(64,96),n=e.getContext("2d"),i=n.createRadialGradient(64*.5,96*.52,2,64*.5,96*.55,96*.62);return i.addColorStop(0,"#fff7d6"),i.addColorStop(.35,"#ffdf94"),i.addColorStop(.75,"#ffb147"),i.addColorStop(1,"#e07d24"),n.fillStyle=i,n.fillRect(0,0,64,96),n.fillStyle="rgba(255,240,200,0.55)",n.beginPath(),n.moveTo(0,0),n.lineTo(17,0),n.quadraticCurveTo(7,96*.4,12,96),n.lineTo(0,96),n.closePath(),n.fill(),n.beginPath(),n.moveTo(64,0),n.lineTo(47,0),n.quadraticCurveTo(57,96*.4,52,96),n.lineTo(64,96),n.closePath(),n.fill(),n.strokeStyle="#2a1a10",n.lineWidth=7,n.strokeRect(2,2,60,92),n.lineWidth=4.5,n.beginPath(),n.moveTo(64/2,0),n.lineTo(64/2,96),n.moveTo(0,96*.46),n.lineTo(64,96*.46),n.stroke(),n.strokeStyle="rgba(255,255,255,0.35)",n.lineWidth=1.5,n.strokeRect(5,5,54,86),Ue(e,{repeat:!1})}function P0(){const t=Ie(64,64),e=t.getContext("2d");e.clearRect(0,0,64,64);const n=e.createRadialGradient(32,32,2,32,32,30);return n.addColorStop(0,"rgba(190,235,255,0.95)"),n.addColorStop(.55,"rgba(95,185,240,0.85)"),n.addColorStop(1,"rgba(60,130,210,0)"),e.fillStyle=n,e.beginPath(),e.arc(32,32,30,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(225,246,255,0.9)",e.lineWidth=2.5,e.beginPath(),e.arc(32,32,19,0,Math.PI*2),e.stroke(),e.fillStyle="#e9f6ff",e.fillRect(21,26,22,15),e.strokeStyle="#2f6ea0",e.lineWidth=2,e.beginPath(),e.moveTo(21,26),e.lineTo(32,35),e.lineTo(43,26),e.stroke(),Ue(t,{repeat:!1})}function L0(){const t=Ie(256,256),e=t.getContext("2d"),n=sn(313),i=e.createRadialGradient(256*.42,256*.4,10,256*.5,256*.5,256*.5);i.addColorStop(0,"#fffef9"),i.addColorStop(.55,"#fff4dd"),i.addColorStop(.86,"#eeddbb"),i.addColorStop(1,"#d3c29f"),e.fillStyle=i,e.beginPath(),e.arc(256/2,256/2,256/2-2,0,Math.PI*2),e.fill(),e.save(),e.beginPath(),e.arc(256/2,256/2,256/2-2,0,Math.PI*2),e.clip();for(let r=0;r<14;r++){const o=n()*Math.PI*2,a=n()*256*.34,l=256/2+Math.cos(o)*a,c=256/2+Math.sin(o)*a,h=8+n()*26,u=e.createRadialGradient(l,c,0,l,c,h);u.addColorStop(0,`rgba(160,142,112,${.1+n()*.1})`),u.addColorStop(1,"rgba(160,142,112,0)"),e.fillStyle=u,e.beginPath(),e.ellipse(l,c,h*(1+n()*.5),h*(.6+n()*.4),n()*3,0,Math.PI*2),e.fill()}return e.restore(),Ue(t,{repeat:!1})}function D0(){const e=Ie(256,128),n=e.getContext("2d"),i=sn(2025);for(let r=0;r<26;r++){const o=30+i()*196,a=128*.55+(i()-.5)*128*.35,l=18+i()*34,c=n.createRadialGradient(o,a,0,o,a,l);c.addColorStop(0,"rgba(255,255,255,0.34)"),c.addColorStop(.6,"rgba(255,255,255,0.14)"),c.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=c,n.beginPath(),n.ellipse(o,a,l*1.5,l*.7,0,0,Math.PI*2),n.fill()}return Ue(e,{repeat:!1})}function I0(s,{fg:t="#fff1cf",bg:e="#1d3a5c",border:n="#e7c37a",size:i=128,font:r='bold 84px "LXGW WenKai Lite", "Noto Serif CJK SC", "Songti SC", serif'}={}){const o=Ie(i,i),a=o.getContext("2d");return a.fillStyle=e,ki(a,4,4,i-8,i-8,16),a.fill(),a.strokeStyle=n,a.lineWidth=6,ki(a,9,9,i-18,i-18,12),a.stroke(),a.fillStyle=t,a.font=r,a.textAlign="center",a.textBaseline="middle",a.fillText(s,i/2,i/2+4),Ue(o,{repeat:!1})}function U0(){const t=Ie(64,64),e=t.getContext("2d");e.clearRect(0,0,64,64);const n=e.createRadialGradient(32,32,2,32,32,30);n.addColorStop(0,"#d8ecff"),n.addColorStop(1,"#7fa8cc"),e.fillStyle=n,e.beginPath(),e.arc(32,32,27,0,6.3),e.fill(),e.strokeStyle="#20344c",e.lineWidth=4,e.beginPath(),e.arc(32,32,27,0,6.3),e.stroke(),e.lineWidth=3,e.lineCap="round",e.beginPath(),e.moveTo(32,32),e.lineTo(32,16),e.moveTo(32,32),e.lineTo(43,37),e.stroke();for(let i=0;i<12;i++){const r=i/12*Math.PI*2;e.fillStyle="#20344c",e.beginPath(),e.arc(32+Math.cos(r)*22,32+Math.sin(r)*22,1.7,0,6.3),e.fill()}return Ue(t,{repeat:!1})}function N0(){const t=Ie(128,128),e=t.getContext("2d");e.clearRect(0,0,128,128);const n=e.createRadialGradient(64,64,6,64,64,62);return n.addColorStop(0,"rgba(255,255,255,0.2)"),n.addColorStop(.75,"rgba(255,255,255,0.08)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,ki(e,12,12,104,104,22),e.fill(),e.strokeStyle="rgba(255,255,255,0.9)",e.lineWidth=4.5,ki(e,14,14,100,100,22),e.stroke(),e.strokeStyle="rgba(255,255,255,0.55)",e.lineWidth=2.6,e.beginPath(),e.moveTo(64,26),e.lineTo(102,64),e.lineTo(64,102),e.lineTo(26,64),e.closePath(),e.stroke(),e.fillStyle="rgba(255,255,255,0.95)",e.beginPath(),e.moveTo(50,82),e.lineTo(78,82),e.lineTo(78,77),e.quadraticCurveTo(71,74,70,66),e.quadraticCurveTo(69,55,64,49),e.quadraticCurveTo(59,55,58,66),e.quadraticCurveTo(57,74,50,77),e.closePath(),e.fill(),e.beginPath(),e.arc(64,86,4.2,0,Math.PI*2),e.fill(),Ue(t,{repeat:!1})}function F0(){return{cobble:M0(),plaster:S0(),stone:y0(),roof:w0(),planks:b0(),glow:T0(),foam:E0(),beacon:A0(),beam:R0(),windowLit:C0(),seal:P0(),pad:N0(),moon:L0(),cloud:D0(),clock:U0(),sign:I0("邮")}}function $o(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Se;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const p=s[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Rl(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][f]);const g=Rl(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Rl(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Re(o,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<e;g++){const x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}const O0=`
uniform float uTime;
uniform float uSwell;
varying vec3 vWorld;
varying vec3 vNormalW;
void main() {
  vec3 p = position;
  float t = uTime;
  float h = sin(p.x * 0.32 + t * 0.85) * 0.5
          + sin(p.z * 0.27 - t * 0.65 + 1.3) * 0.5
          + sin((p.x + p.z) * 0.62 + t * 1.5) * 0.28;
  p.y += h * 0.085 * uSwell;
  // 近似法线
  float dhdx = cos(p.x * 0.32 + t * 0.85) * 0.5 * 0.32 * 0.085 * uSwell
             + cos((p.x + p.z) * 0.62 + t * 1.5) * 0.28 * 0.62 * 0.085 * uSwell;
  float dhdz = -cos(p.z * 0.27 - t * 0.65 + 1.3) * 0.5 * 0.27 * 0.085 * uSwell
             + cos((p.x + p.z) * 0.62 + t * 1.5) * 0.28 * 0.62 * 0.085 * uSwell;
  vNormalW = normalize(vec3(-dhdx, 1.0, -dhdz));
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,z0=`
uniform float uTime;
uniform vec3 uDeep;
uniform vec3 uShallow;
uniform vec3 uGlow;
uniform vec3 uSpec;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform vec3 uMoonDir;
uniform float uSwell;
varying vec3 vWorld;
varying vec3 vNormalW;
void main() {
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(cameraPosition - vWorld);
  float ndv = clamp(dot(V, N), 0.0, 1.0);
  float fres = pow(1.0 - ndv, 3.0);

  // 细碎、低对比的暗涌纹理（不再用大块白色波光）
  float a = vWorld.x * 2.3 + sin(vWorld.z * 1.5 + uTime * 0.5) * 1.4 + uTime * 0.6;
  float b = vWorld.z * 2.6 - sin(vWorld.x * 1.8 - uTime * 0.32) * 1.2 - uTime * 0.5;
  float ripple = smoothstep(0.9, 1.0, sin(a) * sin(b));

  // 很克制的月光反光：小而冷，避免整片水面泛白
  vec3 R = reflect(-V, N);
  float spec = pow(max(dot(R, normalize(uMoonDir)), 0.0), 180.0);

  float depthMix = clamp(fres * 0.62 + 0.10 * sin(vWorld.x * 0.11 + vWorld.z * 0.07 + uTime * 0.1) + 0.03, 0.0, 1.0);
  vec3 col = mix(uDeep, uShallow, depthMix);
  col += uGlow * (ripple * 0.06 + fres * 0.05);
  col += uSpec * spec * 0.5 * (0.6 + 0.4 * uSwell);

  float dist = length(cameraPosition - vWorld);
  float f = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
  col = mix(col, uFogColor * 0.72, clamp(f, 0.0, 1.0));

  gl_FragColor = vec4(col, 0.965);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Cl=new Nt("#041927"),Pl=new Nt("#0e3a55"),B0=new Nt("#031220"),k0=new Nt("#0b2c46"),Ll=new Nt("#3f86a3"),H0=new Nt("#356f8f"),Dl=new Nt("#9fc0e2"),G0=new Nt("#7ea3c8");class V0{constructor(t,e,n,i,r={}){const o=r.segments||88;this.geometry=new Ze(220,220,o,o),this.geometry.rotateX(-Math.PI/2),this.uniforms={uTime:{value:0},uSwell:{value:1},uDeep:{value:Cl.clone()},uShallow:{value:Pl.clone()},uGlow:{value:Ll.clone()},uSpec:{value:Dl.clone()},uFogColor:{value:new Nt(n)},uFogDensity:{value:i},uMoonDir:{value:new U(-.38,.62,-.68).normalize()}},this.material=new Sn({uniforms:this.uniforms,vertexShader:O0,fragmentShader:z0,transparent:!0,depthWrite:!1}),this.mesh=new Tt(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,t.add(this.mesh),this.foamGeo=new Ze(1,1),this.foamGeo.rotateX(-Math.PI/2),this.foamMat=new ze({map:e.foam,transparent:!0,blending:Me,depthWrite:!1,toneMapped:!1,fog:!1}),this.foamMesh=null,this.foamCells=[],this._dummy=new ve,this._color=new Nt,this.level=Ke}buildFoam(t){this.foamMesh&&(this.foamMesh.parent?.remove(this.foamMesh),this.foamMesh.dispose(),this.foamMesh=null);const e=[],n=(t.N-1)/2;for(const r of t.cells)Ae(r.kind)&&e.push({x:(r.x-n)*Ut,z:(r.z-n)*Ut,floor:r.floor,phase:(r.x*1.7+r.z*2.3)%6.28,scale:r.kind==="bridge"||r.kind==="stones"?.95:1.08});this.foamCells=e;const i=new lu(this.foamGeo,this.foamMat,e.length);i.frustumCulled=!1,i.renderOrder=3,i.instanceMatrix.setUsage(gh);for(let r=0;r<e.length;r++)i.setColorAt(r,this._color.setRGB(0,0,0));this.foamMesh=i,this.foamMesh.userData.owner=this,this._foamParent=null}addFoamTo(t){this.foamMesh&&this.foamMesh.parent!==t&&t.add(this.foamMesh),this._foamParent=t}update(t,e,n){this.level=e;const i=xr.clamp((e-Ke)/(Cn-Ke),0,1);this.mesh.position.y=e;const r=this.uniforms;r.uTime.value=t,r.uSwell.value=.7+i*1.1,r.uDeep.value.copy(Cl).lerp(B0,i*.85),r.uShallow.value.copy(Pl).lerp(k0,i*.8),r.uGlow.value.copy(Ll).lerp(H0,i),r.uSpec.value.copy(Dl).lerp(G0,i);const o=this.foamMesh;if(o){const a=this._dummy,l=this._color;for(let c=0;c<this.foamCells.length;c++){const h=this.foamCells[c],u=e-h.floor;let f=0;if(u>-.34&&u<.72){const p=xr.clamp((u+.34)/.22,0,1),g=xr.clamp(1-(u-.16)/.56,0,1);f=p*g}if(f*=(.72+.28*Math.sin(t*1.8+h.phase))*.17,f>.01){a.position.set(h.x,e+.07,h.z);const p=Ut*h.scale*(1+.02*Math.sin(t*1.3+h.phase));a.scale.set(p,1,p),a.rotation.set(0,0,0)}else a.position.set(h.x,e+.07,h.z),a.scale.set(1e-4,1e-4,1e-4),a.rotation.set(0,0,0);a.updateMatrix(),o.setMatrixAt(c,a.matrix),l.setRGB(f*.42,f*.66,f*.8),o.setColorAt(c,l)}o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)}}}const Il="#0a1f36",Ul=.0108;function ie(s=0,t=0,e=0,n=0,i=0,r=0,o=1,a=1,l=1){return new Qt().compose(new U(s,t,e),new Gi().setFromEuler(new dn(n,i,r)),new U(o,a,l))}function Nl(s,t,e){const n=s/2,i=e/2,r=[],o=[],a=[],l=(f,p,g,x)=>{for(const m of[f,p,g])r.push(m[0],m[1],m[2]),o.push(x[0],x[1],x[2]);a.push(0,0,1,0,.5,1)},c=(f,p,g,x,m)=>{const d=[f,p,g,f,g,x],v=[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]];for(let y=0;y<6;y++)r.push(d[y][0],d[y][1],d[y][2]),o.push(m[0],m[1],m[2]),a.push(v[y][0],v[y][1])};l([-n,0,i],[n,0,i],[0,t,i],[0,0,1]),l([n,0,-i],[-n,0,-i],[0,t,-i],[0,0,-1]);let h=new U(-t,n,0).normalize();c([-n,0,i],[0,t,i],[0,t,-i],[-n,0,-i],[h.x,h.y,h.z]),h=new U(t,n,0).normalize(),c([n,0,i],[n,0,-i],[0,t,-i],[0,t,i],[h.x,h.y,h.z]);const u=new Se;return u.setAttribute("position",new ue(r,3)),u.setAttribute("normal",new ue(o,3)),u.setAttribute("uv",new ue(a,2)),u}class W0{constructor(){this.buckets=new Map,this.parent=new Qt,this.stack=[],this.houseId=-1,this.houseKeys=new Set}push(t){this.stack.push(this.parent),this.parent=this.parent.clone().multiply(t)}pop(){this.parent=this.stack.pop()}add(t,e,n=null){let i=e;e.index&&(i=e.toNonIndexed(),e.dispose());const r=n?new Qt().multiplyMatrices(this.parent,n):this.parent.clone();i.applyMatrix4(r);const o=i.attributes.position.count,a=new Float32Array(o);a.fill(this.houseId),i.setAttribute("aHouseId",new Re(a,1)),this.houseId>=0&&this.houseKeys.add(t);let l=this.buckets.get(t);l||(l=[],this.buckets.set(t,l)),l.push(i)}box(t,e,n,i,r,o,a,l=0,c=0,h=0){this.add(t,new Ee(e,n,i),ie(r,o,a,l,c,h))}cyl(t,e,n,i,r,o,a,l,c=0,h=0,u=0,f=!1){this.add(t,new ge(e,n,i,r,1,f),ie(o,a,l,c,h,u))}cone(t,e,n,i,r,o,a,l=0,c=0,h=0){this.add(t,new Pn(e,n,i),ie(r,o,a,l,c,h))}finish(t,e){const n=e.mats;for(const[i,r]of this.buckets){const o=n[i];if(!o){console.warn("[world] missing material",i);continue}const a=$o(r,!1);if(!a){console.warn("[world] merge failed",i);continue}const l=new Tt(a,o);if(l.castShadow=o.userData.cast!==!1,l.receiveShadow=o.userData.receive!==!1,l.castShadow&&e.fadeDepthMat&&(l.customDepthMaterial=e.fadeDepthMat),l.matrixAutoUpdate=!1,t.add(l),r.forEach(c=>c.dispose()),this.houseKeys.has(i)&&!e.noFadeKeys.has(i)){const c=e.getFadeMaterial(i);if(c){const h=new Tt(a,c);h.castShadow=!1,h.receiveShadow=!1,h.matrixAutoUpdate=!1,h.userData.sharedGeo=!0,h.visible=!1,h.renderOrder=1,t.add(h),e.fadeMeshes.push(h)}}}this.buckets.clear()}}function qt(s,t={}){return Object.assign(new dc(s),t)}const X0=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,q0=`
uniform vec3 uTop;
uniform vec3 uHorizon;
uniform vec3 uGlow;
uniform vec3 uGlowDir;
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  float h = clamp(d.y, -0.12, 1.0);
  vec3 col = mix(uHorizon, uTop, smoothstep(-0.03, 0.58, h));
  float g = pow(max(dot(d, normalize(uGlowDir)), 0.0), 5.0);
  col += uGlow * g * 0.42 * smoothstep(-0.08, 0.3, h);
  // 低空一层薄云带
  float band = smoothstep(0.02, 0.16, h) * smoothstep(0.4, 0.18, h);
  col += vec3(0.05, 0.09, 0.13) * band * (0.6 + 0.4 * sin(d.x * 9.0 + d.z * 5.0));
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Fl=new U(.34,.098,-.94).normalize();class Y0{constructor(t,e,n={}){this.scene=t,this.lowFx=!!n.lowFx,this.T=e,this.time=0,this.awaiting=[],this.letters=[],this._dynMats=[],this.rand=sn(1),this.maxHouses=96,this.fadeData=new Float32Array(this.maxHouses).fill(1),this.fadeTex=new cc(this.fadeData,this.maxHouses,1,ur,hn),this.fadeTex.minFilter=ke,this.fadeTex.magFilter=ke,this.fadeTex.generateMipmaps=!1,this.fadeTex.unpackAlignment=1,this.fadeTex.needsUpdate=!0,this.fadeUniform={value:this.fadeTex},this.fadeMats={},this.fadeMeshes=[],this.houseStates=[],this.noFadeKeys=new Set(["puddle","deepBed","sign","clock","lhGlow","mailbox","towerGlow"]),this.tower=null,this.farRocks=[],t.background=new Nt("#071224"),t.fog=new sa(Il,Ul);const i=e,r=u=>qt({map:i.plaster,color:u,roughness:.88,metalness:.02}),o=u=>qt({map:i.roof,color:u,roughness:.72,metalness:.1}),a=(u,f={})=>new ze({color:u,...f});this.mats={ground0:qt({map:i.cobble,color:"#8ea3bd",roughness:.6,metalness:.08}),ground1:qt({map:i.cobble,color:"#9fb2c8",roughness:.62,metalness:.08}),ground2:qt({map:i.cobble,color:"#b4bfce",roughness:.64,metalness:.07}),ground3:qt({map:i.cobble,color:"#c8c7c3",roughness:.66,metalness:.06}),ground4:qt({map:i.cobble,color:"#d6cab6",roughness:.68,metalness:.05}),terraceTop:qt({map:i.cobble,color:"#e9dcc4",roughness:.58,metalness:.06}),plazaTop:qt({map:i.cobble,color:"#d9cdb9",roughness:.64,metalness:.06}),cliff:qt({map:i.stone,color:"#c7d3e2",roughness:.88}),stairStone:qt({map:i.stone,color:"#d4dde8",roughness:.84}),towerStone:qt({map:i.stone,color:"#dde5f0",roughness:.8,emissive:"#2a3850",emissiveIntensity:.55}),towerGlow:a("#ffd58a",{toneMapped:!1,fog:!1}),base:qt({map:i.stone,color:"#a9b9cd",roughness:.86}),dockTop:qt({map:i.planks,color:"#b99a7a",roughness:.74}),wallA:r("#b8705f"),wallB:r("#6f9d90"),wallC:r("#d2c2a3"),wallD:r("#5c7898"),wallE:r("#b48f57"),wallF:r("#9385ad"),wallG:r("#7fa2b0"),roofA:o("#69b5a5"),roofB:o("#6680ad"),roofC:o("#d18b77"),roofD:o("#917bae"),roofE:o("#7e9ab2"),trim:qt({color:"#3c2c26",roughness:.85}),frame:qt({color:"#d0c5ae",roughness:.8}),glass:qt({color:"#071224",roughness:.28,metalness:.35,emissive:"#030c1c",emissiveIntensity:.35}),door:qt({color:"#593927",roughness:.78}),doorAlt:qt({color:"#2f5a68",roughness:.78}),brass:qt({color:"#c99c4c",roughness:.35,metalness:.85}),metal:qt({color:"#2a3342",roughness:.6,metalness:.5}),wood:qt({map:i.planks,color:"#8e6f53",roughness:.82}),woodDark:qt({color:"#392b25",roughness:.85}),rock:qt({color:"#40506a",roughness:.94}),rockMoss:qt({color:"#3d6457",roughness:.94}),moss:qt({color:"#3f7058",roughness:.9}),weed:qt({color:"#2f6c4e",roughness:.85}),coral:qt({color:"#bb6c64",roughness:.8}),buoyRed:qt({color:"#bd4c3f",roughness:.6}),buoyCream:qt({color:"#dfd2b3",roughness:.6}),shell:qt({color:"#e3cfc0",roughness:.6}),puddle:qt({color:"#143548",roughness:.05,metalness:.8,transparent:!0,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),deepBed:a("#04131f",{fog:!0}),mailbox:qt({color:"#2f6690",roughness:.5,metalness:.3}),postWall:r("#a9b9c9"),postTrim:qt({color:"#26384e",roughness:.7}),postRoof:o("#6d8fc4"),lighthouse:qt({color:"#d9dee6",roughness:.8}),lhRed:qt({color:"#b34a3e",roughness:.75}),lhGlow:a("#eaf6ff",{toneMapped:!1}),sign:a("#ffffff",{map:i.sign,toneMapped:!1,transparent:!1}),clock:a("#ffffff",{map:i.clock,toneMapped:!1,transparent:!0})};for(const u of["glass","puddle","deepBed","sign","clock","lhGlow","towerGlow"])this.mats[u].userData.cast=!1;for(const u of["puddle","deepBed","sign","clock","towerGlow"])this.mats[u].userData.receive=!1;for(const u of Object.keys(this.mats)){const f=this.mats[u];f.isMeshStandardMaterial&&!this.noFadeKeys.has(u)&&this._patchFade(f,"opaque")}this.fadeDepthMat=new fc({depthPacking:Kl}),this._patchFade(this.fadeDepthMat,"opaque"),this.letterMat=a("#ffe4ad",{toneMapped:!1,side:Ce}),this.hemi=new pu("#8fb3ee","#152531",1.25),t.add(this.hemi),this.ambient=new vu("#33497a",.5),t.add(this.ambient),this.moonLight=new xu("#c6d9ff",2.7),this.moonLight.position.set(-22,34,-20),this.moonLight.target.position.set(0,0,0),this.moonLight.castShadow=!0,this.moonLight.shadow.mapSize.set(1024,1024);const l=this.moonLight.shadow.camera;l.left=-23,l.right=23,l.top=23,l.bottom=-23,l.near=1,l.far=95,this.moonLight.shadow.bias=-6e-4,this.moonLight.shadow.normalBias=.05,t.add(this.moonLight),t.add(this.moonLight.target),this.root=new ce,t.add(this.root),this.townRoot=new ce,t.add(this.townRoot),this.water=new V0(t,i,Il,Ul,{segments:this.lowFx?40:88}),this._buildEnvironment();const c=new la(.5,.66,32);c.rotateX(-Math.PI/2);const h=a("#ffd27a",{transparent:!0,opacity:.85,blending:Me,depthWrite:!1,toneMapped:!1,side:Ce,fog:!1});this.ring=new Tt(c,h),this.ring.visible=!1,this.ring.renderOrder=7,t.add(this.ring),this.group=null,this._motes=null,this.mists=null}_buildEnvironment(){const t=this.T,e=new Sn({uniforms:{uTop:{value:new Nt("#030816")},uHorizon:{value:new Nt("#1a3d63")},uGlow:{value:new Nt("#5f86c4")},uGlowDir:{value:Fl.clone()}},vertexShader:X0,fragmentShader:q0,side:Be,depthWrite:!1,fog:!1}),n=new Tt(new Ui(175,32,16),e);n.renderOrder=-10,n.frustumCulled=!1,this.scene.add(n),this.sky=n;const i=sn(777),r=520,o=new Float32Array(r*3);for(let Q=0;Q<r;Q++){const it=i()*2-1,nt=i()*Math.PI*2,ct=Math.abs(it)*.95+.04,Pt=Math.sqrt(Math.max(0,1-ct*ct));o[Q*3]=Math.cos(nt)*Pt*162,o[Q*3+1]=ct*162,o[Q*3+2]=Math.sin(nt)*Pt*162}const a=new Se;a.setAttribute("position",new Re(o,3));const l=new Qs({size:1.7,map:t.glow,color:"#d6e4ff",transparent:!0,opacity:.92,depthWrite:!1,blending:Me,sizeAttenuation:!0,fog:!1,toneMapped:!1}),c=new Gr(a,l);c.frustumCulled=!1,c.renderOrder=-8,this.scene.add(c);const h=new Float32Array(138);for(let Q=0;Q<46;Q++){const it=i()*Math.PI*2,nt=.1+i()*.7,ct=Math.sqrt(Math.max(0,1-nt*nt));h[Q*3]=Math.cos(it)*ct*162,h[Q*3+1]=nt*162,h[Q*3+2]=Math.sin(it)*ct*162}const u=new Se;u.setAttribute("position",new Re(h,3));const f=new Qs({size:3.6,map:t.glow,color:"#f0f6ff",transparent:!0,opacity:.95,depthWrite:!1,blending:Me,sizeAttenuation:!0,fog:!1,toneMapped:!1}),p=new Gr(u,f);p.frustumCulled=!1,p.renderOrder=-8,this.scene.add(p);const g=Fl.clone().multiplyScalar(150),x=new ln({map:t.moon,transparent:!0,toneMapped:!1,fog:!1,depthWrite:!1}),m=new gn(x);m.position.copy(g),m.scale.set(25,25,1),m.renderOrder=-7,this.scene.add(m);const d=new ln({map:t.glow,color:"#ffe3a8",transparent:!0,opacity:.5,blending:Me,depthWrite:!1,fog:!1,toneMapped:!1}),v=new gn(d);v.position.copy(g).multiplyScalar(.99),v.scale.set(74,74,1),v.renderOrder=-9,this.scene.add(v),this.clouds=[];const y=[{a:.4,rad:100,y:46,sx:66,sy:26,o:.26,sp:.012},{a:1.35,rad:118,y:58,sx:82,sy:30,o:.2,sp:.009},{a:2.2,rad:92,y:40,sx:58,sy:22,o:.24,sp:.014},{a:3.1,rad:122,y:64,sx:90,sy:32,o:.18,sp:.008},{a:4,rad:96,y:44,sx:62,sy:24,o:.24,sp:.013},{a:5,rad:112,y:54,sx:76,sy:28,o:.2,sp:.01},{a:5.8,rad:84,y:38,sx:54,sy:20,o:.22,sp:.015}];for(const Q of y){const it=new ln({map:t.cloud,color:"#86a8d8",transparent:!0,opacity:Q.o,depthWrite:!1,fog:!1,toneMapped:!1}),nt=new gn(it);nt.scale.set(Q.sx,Q.sy,1),nt.userData={...Q},this.clouds.push(nt),this.scene.add(nt)}const M=new ce,A=this.mats.rock,E=new Tt(new Pn(9,6,9),A);E.position.y=-.5,E.scale.set(1.3,1,.9),M.add(E);const R=new Tt(new Pn(5,4,7),A);R.position.set(7,-.8,2),M.add(R);const D=new Tt(new ge(1.25,1.8,11,14),this.mats.lighthouse);D.position.y=7.4,M.add(D);for(const[Q,it]of[[5.2,1.62],[9.4,1.36]]){const nt=new Tt(new ge(it,it+.12,2,14),this.mats.lhRed);nt.position.y=Q,M.add(nt)}const b=new Tt(new ge(2,1.9,.45,14),this.mats.postTrim);b.position.y=13.1,M.add(b);const S=new Tt(new ge(1.05,1.05,1.7,12),this.mats.lhGlow);S.position.y=14.2,M.add(S);const P=new Tt(new Pn(1.5,1.7,14),this.mats.lhRed);P.position.y=15.9,M.add(P);const N=new ln({map:t.glow,color:"#d6efff",transparent:!0,opacity:.85,blending:Me,depthWrite:!1,fog:!1,toneMapped:!1}),B=new gn(N);B.position.y=14.2,B.scale.set(11,11,1),M.add(B),M.position.set(-44,0,-52),this.scene.add(M),this.lighthouse=M;const Y=new Pn(4.6,34,18,1,!0);Y.translate(0,-17,0),Y.rotateZ(Math.PI/2);const W=new ze({color:"#bfe4ff",alphaMap:t.beam,transparent:!0,opacity:.3,blending:Me,depthWrite:!1,side:Ce,fog:!1,toneMapped:!1}),V=new ce,K=new Tt(Y,W),G=new Tt(Y,W);G.rotation.y=Math.PI,V.add(K,G),V.position.set(-44,14.2,-52),this.scene.add(V),this.lhBeam=V}clearTown(){this.letters.forEach(e=>{e.mesh.geometry.dispose(),this.scene.remove(e.mesh)}),this.letters.length=0,this.awaiting=[],(e=>{e.traverse(n=>{n.geometry&&!n.userData.sharedGeo&&n.geometry.dispose()}),e.clear()})(this.townRoot);for(const e of this._dynMats)e.dispose();this._dynMats=[],this.ring.visible=!1,this.scene.remove(this.townRoot),this.townRoot=new ce,this.scene.add(this.townRoot),this.group=null,this._motes=null,this.awaiting=[],this.fadeMeshes=[],this.houseStates=[],this.tower=null,this.farRocks=[],this._fadeVisible=!1,this.fadeData.fill(1),this.fadeTex.needsUpdate=!0}dynMat(t){return this._dynMats.push(t),t}_patchFade(t,e){t.onBeforeCompile=n=>{n.uniforms.uFadeTex=this.fadeUniform,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aHouseId;
varying float vHouseId;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHouseId = aHouseId;`);let i=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uFadeTex;
varying float vHouseId;`);e==="opaque"?i=i.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vHouseId >= 0.0) { float fa = texelFetch(uFadeTex, ivec2(int(vHouseId + 0.5), 0), 0).r; if (fa < 0.985) discard; }`):(i=i.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
float fadeA = 0.0; if (vHouseId >= 0.0) { fadeA = texelFetch(uFadeTex, ivec2(int(vHouseId + 0.5), 0), 0).r; } if (vHouseId < 0.0 || fadeA >= 0.985) discard;`),i=i.replace("#include <opaque_fragment>","gl_FragColor = vec4( outgoingLight, diffuseColor.a * fadeA );")),n.fragmentShader=i},t.customProgramCacheKey=()=>"tide-fade-"+e,t.needsUpdate=!0}getFadeMaterial(t){if(this.fadeMats[t])return this.fadeMats[t];const e=this.mats[t];if(!e||!e.isMeshStandardMaterial||this.noFadeKeys.has(t))return null;const n=e.clone();return n.transparent=!0,n.depthWrite=!1,n.opacity=1,this._patchFade(n,"fade"),this.fadeMats[t]=n,n}dynGeo(t){const e=t.index?t.toNonIndexed():t,n=e.attributes.position.count,i=new Float32Array(n).fill(-1);return e.setAttribute("aHouseId",new Re(i,1)),e}_updateFade(t,e,n){const i=this.houseStates;if(!i.length){this._fadeVisible=!1;return}let r=!1,o=!1;if(n&&e){const l=e.position.x,c=e.position.y,h=e.position.z,u=n.x-l,f=n.y-c,p=n.z-h,g=Math.hypot(u,f,p)||1,x=Math.max(0,g-.75);for(const m of i){let d=0,v=x,y=!0;for(const[M,A,E,R]of[[l,u,m.minX,m.maxX],[c,f,m.minY,m.maxY],[h,p,m.minZ,m.maxZ]]){if(Math.abs(A)<1e-6){if(M<E||M>R){y=!1;break}continue}let D=(E-M)/A,b=(R-M)/A;if(D>b){const S=D;D=b,b=S}if(d=Math.max(d,D),v=Math.min(v,b),d>v){y=!1;break}}m.target=y?.16:1}}else for(const l of i)l.target=1;const a=1-Math.exp(-9*t);for(const l of i)l.alpha!==l.target&&(l.alpha+=(l.target-l.alpha)*a,Math.abs(l.alpha-l.target)<.004&&(l.alpha=l.target),l.alpha>1&&(l.alpha=1),l.alpha<.16&&(l.alpha=.16),this.fadeData[l.id]=l.alpha,r=!0),l.alpha<.985&&(o=!0);if(r&&(this.fadeTex.needsUpdate=!0),o!==this._fadeVisible){this._fadeVisible=o;for(const l of this.fadeMeshes)l.visible=o}}_fadeFactor(t){if(t===void 0||t<0||!this.houseStates[t])return 1;const e=this.houseStates[t].alpha;return Math.max(.05,Math.min(1,(e-.16)/.84))}ringBell(){this.tower&&(this.tower.bellT=1.6)}setTowerSafe(t){this.tower&&(this.tower.reached=!!t)}build(t){this.clearTown(),this.town=t,this.T;const e=new ce;this.townRoot.add(e),this.group=e;const n=sn((t.seed^1374496523)>>>0),i=new W0,r=t.N,o=(r-1)/2,a=(m,d)=>({x:(m-o)*Ut,z:(d-o)*Ut}),l=r*Ut/2;new Set(t.awaiting.map(m=>m.doorTile.x+","+m.doorTile.z));const c=new Array(r*r);for(const m of t.cells){const d=a(m.x,m.z);if(m.kind==="street"||m.kind==="dock"||m.kind==="terrace"||m.kind==="plaza"){const v=m.kind==="dock"?"dockTop":m.kind==="terrace"?"terraceTop":m.kind==="plaza"?"plazaTop":"ground"+Math.max(0,Math.min(Ye,m.tier));i.box(v,Ut,.2,Ut,d.x,m.floor-.1,d.z);const y=m.floor-.18,M=-3.05,A=y-M;if(i.box("base",Ut-.02,A,Ut-.02,d.x,M+A/2,d.z),m.kind==="dock"){for(const[E,R,D,b]of[[0,1.06,Ut+.1,.14],[0,-1.06,Ut+.1,.14],[1.06,0,.14,Ut+.1],[-1.06,0,.14,Ut+.1]])i.box("woodDark",D,.24,b,d.x+E,m.floor-.08,d.z+R);for(const[E,R]of[[-.86,-.86],[.86,-.86],[.86,.86]])i.cyl("woodDark",.12,.15,.55,8,d.x+E,m.floor+.22,d.z+R),i.cyl("brass",.14,.14,.06,8,d.x+E,m.floor+.51,d.z+R)}}else m.kind==="trench"&&i.box("deepBed",Ut+.2,.3,Ut+.2,d.x,yc-.15,d.z)}this._addTerraceEdges(i,t,a),this._towerStatic(i,t);const h=["wallA","wallB","wallC","wallD","wallE","wallF","wallG"],u=["roofA","roofB","roofC","roofD","roofE"],f=(m,d)=>d===1?0:m===1?1:d===-1?2:3;let p=0;for(const m of t.cells){if(m.kind!=="house")continue;const d=p++,v=a(m.x,m.z),y=m.floor,A=m.awaitingIndex>=0?m.door:m.face||{dx:0,dz:1},E=f(A.dx,A.dz),R=n()<.5?-1:1,D=h[Math.floor(n()*h.length)],b=u[Math.floor(n()*u.length)],S=2.55+n()*1.05,P=.85+n()*.35,N=1.84,B=1.78,Y=(n()-.5)*.08,W=(n()-.5)*.05,V=(n()-.5)*.05,K=n()<.5,G=n()<.6,Q=n()<.72,it=n()<.5?-1:1,nt=(n()-.5)*.38,ct=n()<.5,Pt=n()<.5?"door":"doorAlt",kt=ie(v.x+W,y,v.z+V,0,Y,0);c[m.z*r+m.x]={H:kt,id:d,x:v.x+W,z:v.z+V,floor:y,yaw:Y,h:S,roofH:P,W:N,D:B,doorFace:E,doorSign:R};const Et=y+S+P+.4;if(this.houseStates.push({id:d,x:v.x+W,z:v.z+V,floor:y,top:Et,minX:v.x+W-1.02,maxX:v.x+W+1.02,minZ:v.z+V-1.02,maxZ:v.z+V+1.02,minY:y-.2,maxY:Et,alpha:1,target:1}),i.houseId=d,i.push(kt),i.box(D,N,S+2.2,B,0,(S-2.2)/2,0),ct&&i.box("base",N+.08,.22,B+.08,0,.05,0),G){const L=N/2-.015,zt=B/2-.015;for(const Lt of[-1,1])for(const Mt of[-1,1])i.box("trim",.09,S-.1,.09,Lt*L,S/2,Mt*zt);const Rt=S-1.12;i.box("trim",N+.05,.09,.07,0,Rt,B/2+.005),i.box("trim",N+.05,.09,.07,0,Rt,-B/2-.005),i.box("trim",.07,.09,B+.05,N/2+.005,Rt,0),i.box("trim",.07,.09,B+.05,-N/2-.005,Rt,0)}const $=B/2;for(let L=0;L<4;L++){i.push(ie(0,0,0,0,L*Math.PI/2,0));for(const zt of[-.42,.42])this._staticWindow(i,zt,S-.72,$);if(L===E)this._staticWindow(i,-R*.44,.98,$),this._staticDoor(i,R*.4,$,Pt);else for(const zt of[-.42,.42])this._staticWindow(i,zt,.98,$);if(n()<.35){const zt=(n()<.5?-1:1)*.42;i.box("wood",.4,.12,.14,zt,1.36,$+.1),i.box("moss",.34,.08,.1,zt,1.45,$+.1)}i.pop()}i.push(ie(0,S,0,0,K?Math.PI/2:0,0));const Z=K?B:N,pt=K?N:B;i.add(D,Nl(Z,P,pt),ie(0,-.02,0));const vt=.15,ut=Z/2+vt,Ot=Math.atan2(P,ut),ee=Math.hypot(ut,P)+.07;for(const L of[-1,1])i.box(b,ee,.1,pt+vt*2,L*ut*.5,P*.5+.05,0,0,0,-L*Ot);i.box(b,.17,.11,pt+vt*2+.05,0,P+.09,0),Q&&(i.box("base",.3,.95,.3,it*Z*.24,P*.62+.1,nt*pt),i.box("trim",.38,.09,.38,it*Z*.24,P*.62+.6,nt*pt)),i.pop(),i.pop(),i.houseId=-1}for(const m of t.crossings){const d=a(m.x,m.z),v=m.bridgeAxis==="z";if(m.kind==="bridge")i.push(ie(d.x,m.floor,d.z,0,v?Math.PI/2:0,0)),this._bridge(i,n,!1,n()*.3),i.pop();else if(m.kind==="broken"){const y=m.bridgeAxis==="x"?1:0,M=m.bridgeAxis==="z"?1:0,A=se(t,m.x-y,m.z-M),E=se(t,m.x+y,m.z+M);let R=.4;A&&E&&Ae(A.kind)&&Ae(E.kind)&&(R=Math.max(A.floor,E.floor)+ri),i.push(ie(d.x,R,d.z,0,v?Math.PI/2:0,0)),this._bridge(i,n,!0,.4),i.pop()}else if(m.kind==="stones"){i.push(ie(d.x,0,d.z,0,v?Math.PI/2:0,0));for(let y=0;y<5;y++){const M=-1.18+y*.59+(n()-.5)*.1,A=(y%2===0?-1:1)*(.1+n()*.12),E=.27+n()*.07,R=n()<.45?"rockMoss":"rock";i.add(R,new ge(E*.88,E*1.22,.32,7),ie(M,Sc-.16,A,0,n()*3,0,1.08,1,.92))}i.pop()}}const g=a(t.sx,t.sz);for(const m of t.cells){if(m.kind!=="street")continue;const d=a(m.x,m.z),v=m.floor;if(Math.abs(m.x-t.sx)+Math.abs(m.z-t.sz)<=2)continue;const M=(n()<.5?-1:1)*(Ut*.5-.36),A=(n()<.5?-1:1)*(Ut*.5-.36);if(n()<.3&&i.add("puddle",new dr(1,16),ie(d.x+(n()-.5)*.7,v+.028,d.z+(n()-.5)*.7,-Math.PI/2,0,0,.26+n()*.32,.17+n()*.2,1)),n()<.34)for(let R=0;R<3;R++){const D=.28+n()*.3;i.cone("weed",.05,D,5,d.x+M+(n()-.5)*.16,v+D/2,d.z+A+(n()-.5)*.16,(n()-.5)*.4,0,(n()-.5)*.4)}}for(const m of t.obstacles)m.type==="crate"?(i.box("wood",m.s,m.s,m.s,m.x,m.floor+m.s/2,m.z),m.stacked&&i.box("wood",m.s2,m.s2,m.s2,m.x+m.ox2,m.floor+m.s+m.s2/2,m.z+m.oz2)):m.type==="barrel"?(i.cyl("wood",.16,.19,.42,10,m.x,m.floor+.21,m.z),i.cyl("metal",.17,.17,.05,10,m.x,m.floor+.36,m.z)):m.type==="lamp"&&(i.cyl("metal",.045,.065,2.05,6,m.x,m.floor+1.025,m.z),i.box("metal",.34,.05,.05,m.x+m.dir*.15,m.floor+2.04,m.z),i.box("glass",.15,.22,.15,m.x+m.dir*.3,m.floor+1.86,m.z),i.box("metal",.2,.045,.2,m.x+m.dir*.3,m.floor+1.99,m.z),i.box("metal",.18,.04,.18,m.x+m.dir*.3,m.floor+1.73,m.z));this.farRocks=[];let x=0;for(;this.farRocks.length<8&&x<500;){x++;const m=n()*Math.PI*2,d=l+9+n()*10,v=Math.cos(m)*d,y=Math.sin(m)*d,M=.45+n()*.9,A=M*1.25+.4,E=Math.abs(v)-A>l+5,R=Math.abs(y)-A>l+5;if(!E&&!R||y>0&&Math.abs(v-(g.x-1.6))<7.5&&y<l+12||this.farRocks.some(b=>Math.hypot(b.x-v,b.z-y)<b.r+M*1.25+1.4))continue;this.farRocks.push({x:v,z:y,r:M*1.25});const D=n()<.4?"rockMoss":"rock";if(i.add(D,new aa(M,0),ie(v,-.35+n()*.55,y,n()*3,n()*3,n()*3,1.15,.62+n()*.35,.95)),n()<.45)for(let b=0;b<2;b++){const S=.6+n()*.8;i.cone("weed",.07,S,5,v+(n()-.5)*1,.1+S/2,y+(n()-.5)*1,(n()-.5)*.5,0,(n()-.5)*.5)}}this._postOffice(i,n,g.x,g.z,l),i.finish(e,this),this._buildAwaiting(t,e,c),this._buildTowerDyn(e,t,n),this.water.buildFoam(t),this.water.addFoamTo(this.scene),this._buildAtmosphere(e,t,l,n)}_addTerraceEdges(t,e,n){const i={street:1,dock:1,terrace:1,plaza:1,house:1},r={street:1,dock:1,terrace:1,plaza:1};for(const o of e.cells)if(!(!i[o.kind]||o.floor<=-50))for(const[a,l]of[[1,0],[0,1]]){const c=se(e,o.x+a,o.z+l);if(!c||!i[c.kind]||c.floor<=-50)continue;const h=c.floor-o.floor,u=Math.abs(h);if(u<.3)continue;const f=h>0?c:o,p=h>0?o:c,g=n(f.x,f.z),x=n(p.x,p.z),m=(g.x+x.x)/2,d=(g.z+x.z)/2,v=Math.sign(g.x-x.x),y=Math.sign(g.z-x.z),M=a===1,A=f.floor+.014,E=p.floor-.16,R=A-E,D=(A+E)/2;if(M?t.box("cliff",.22,R,Ut,m+v*.11,D,d):t.box("cliff",Ut,R,.22,m,D,d+y*.11),r[o.kind]&&r[c.kind]&&u<=1.2){const b=Math.max(3,Math.min(5,Math.round(u/.2))),S=.9,P=1.56,N=S/b;for(let B=0;B<b;B++){const Y=p.floor+u*(B+1)/b,W=p.floor-.2,V=Y-W,K=(Y+W)/2,G=-S/2+(B+.5)*N;M?t.box("stairStone",N+.035,V,P,m+v*G,K,d):t.box("stairStone",P,V,N+.035,m,K,d+y*G)}}}}_towerStatic(t,e){const n=e.tower.floor,i=e.tower.wx,r=e.tower.wz;t.push(ie(i,0,r,0,0,0)),t.box("terraceTop",Ut,.2,Ut,0,n-.1,0);const o=n-1.8;t.box("cliff",Ut-.04,n-.18-o,Ut-.04,0,(n-.18+o)/2,0),t.box("towerStone",1.9,.9,1.9,0,n+.45,0),t.box("postTrim",2.02,.12,2.02,0,n+.93,0),t.box("door",.62,.98,.08,0,n+.5,.975),t.box("postTrim",.82,.12,.1,0,n+1.04,.97),t.box("cliff",1,.14,.36,0,n+.07,1.08);const a=n+.99,l=n+5.25;t.box("towerStone",1.56,l-a,1.56,0,(a+l)/2,0);for(const p of[n+2.35,n+4.35])t.box("postTrim",1.7,.14,1.7,0,p,0);for(const p of[-1,1])for(const g of[-1,1])t.box("postTrim",.15,l-a,.15,p*.72,(a+l)/2,g*.72);for(let p=0;p<4;p++){t.push(ie(0,0,0,0,p*Math.PI/2,0));for(const g of[n+3.2,n+4.95])t.box("frame",.36,.62,.06,0,g,.79),t.box("towerGlow",.24,.5,.05,0,g,.815),t.box("postTrim",.44,.08,.1,0,g-.37,.8),t.box("postTrim",.04,.5,.03,0,g,.85);t.pop()}const c=l+.07,h=l+1.45;t.box("towerStone",1.86,h-c,1.86,0,(c+h)/2,0),t.box("postTrim",2,.14,2,0,c+.02,0),t.box("postTrim",2.06,.16,2.06,0,h,0);for(let p=0;p<4;p++)t.push(ie(0,0,0,0,p*Math.PI/2,0)),t.add("clock",new Ze(1.08,1.08),ie(0,(c+h)/2+.03,.945)),t.box("postTrim",1.2,.07,.06,0,(c+h)/2+.62,.93),t.box("postTrim",1.2,.07,.06,0,(c+h)/2-.56,.93),t.box("postTrim",.07,1.25,.06,-.565,(c+h)/2+.03,.93),t.box("postTrim",.07,1.25,.06,.565,(c+h)/2+.03,.93),t.pop();const u=h+.08,f=u+1.78;t.box("postTrim",1.96,.14,1.96,0,u+.05,0);for(const p of[-1,1])for(const g of[-1,1])t.box("towerStone",.26,f-u,.26,p*.72,(u+f)/2,g*.72);for(let p=0;p<4;p++)t.push(ie(0,0,0,0,p*Math.PI/2,0)),t.box("towerStone",1.56,.42,.12,0,u+.3,.74),t.box("postTrim",1.56,.07,.16,0,u+.54,.74),t.box("towerStone",.28,.26,.14,-.64,f-.1,.74),t.box("towerStone",.28,.26,.14,.64,f-.1,.74),t.pop();t.box("postTrim",2.04,.18,2.04,0,f+.08,0),t.box("postTrim",1.3,.1,.1,0,f-.12,0),t.cyl("postRoof",.02,1.42,2.85,4,0,f+.17+1.42,0,0,Math.PI/4,0),t.box("postRoof",2.04,.12,2.04,0,f+.2,0),t.cyl("brass",.035,.05,1,6,0,f+3.6,0),t.box("brass",.5,.05,.05,.08,f+3.85,0),t.add("brass",new Ui(.11,8,6),ie(0,f+3.3,0)),t.pop()}_buildTowerDyn(t,e,n){const i=this.T,r=e.tower.floor,o=e.tower.wx,a=e.tower.wz,l=r+6.78,c=l+1.78,h=new ce;t.add(h);const u=this.dynMat(new ze({color:"#ffd996",toneMapped:!1,fog:!1})),f=new Tt(this.dynGeo(new ge(.3,.34,1,10)),u);f.position.set(o,l+.95,a),h.add(f);const p=this.dynMat(new ln({map:i.glow,color:"#ffe2a6",transparent:!0,opacity:.55,blending:Me,depthWrite:!1,fog:!1,toneMapped:!1})),g=new gn(p);g.position.set(o,l+1,a),g.scale.set(9.2,9.2,1),g.renderOrder=7,h.add(g);const x=this.dynMat(new ln({map:i.glow,color:"#ffc978",transparent:!0,opacity:.5,blending:Me,depthWrite:!1,fog:!1,toneMapped:!1})),m=new gn(x);m.position.set(o,r+1.35,a+1.2),m.scale.set(2.3,2.3,1),m.renderOrder=6,h.add(m);const d=this.dynMat(new ze({color:"#ffd27a",toneMapped:!1,fog:!1})),v=new Tt(this.dynGeo(new Ee(.16,.22,.16)),d);v.position.set(o,r+1.38,a+1.03),h.add(v);const y=new ce;y.position.set(o,c-.1,a);const M=qt({color:"#d9a94c",roughness:.32,metalness:.85}),A=new Tt(new ge(.17,.42,.62,12,1,!1),M);A.position.y=-.4;const E=new Tt(new ge(.46,.46,.1,12),M);E.position.y=-.74;const R=new Tt(new Ui(.09,8,6),this.mats.postTrim);R.geometry=this.dynGeo(R.geometry),R.position.y=-.86,y.add(A,E,R),h.add(y);const D=this.dynMat(new ze({color:"#ffe3ad",alphaMap:i.beacon,transparent:!0,opacity:.28,blending:Me,depthWrite:!1,side:Ce,fog:!1,toneMapped:!1})),b=new ge(.3,.85,14,14,1,!0);b.translate(0,7,0);const S=new Tt(b,D);S.position.set(o,c-.6,a),S.renderOrder=6,h.add(S);const P=this.dynMat(new ze({color:"#ffe6b8",alphaMap:i.beam,transparent:!0,opacity:.2,blending:Me,depthWrite:!1,side:Ce,fog:!1,toneMapped:!1})),N=new Pn(3.2,30,16,1,!0);N.translate(0,-15,0),N.rotateZ(Math.PI/2);const B=new ce;B.position.set(o,l+1,a);const Y=new Tt(N,P),W=new Tt(N,P);W.rotation.y=Math.PI,B.add(Y,W),h.add(B);const V=this.dynMat(new ze({map:i.pad,color:"#ffd27a",transparent:!0,opacity:.36,blending:Me,depthWrite:!1,toneMapped:!1,fog:!1,side:Ce})),K=[],G=(e.N-1)/2;for(const[it,nt]of e.tower.cells){const ct=new Ze(1.45,1.45);ct.rotateX(-Math.PI/2),ct.translate((it-G)*Ut,r+.02,(nt-G)*Ut),K.push(ct)}const Q=new Tt($o(K,!1),V);K.forEach(it=>it.dispose()),Q.renderOrder=3,h.add(Q),this.tower={group:h,halo:g,haloMat:p,coreMat:u,doorHalo:m,doorHaloMat:x,doorLampMat:d,bellPivot:y,bellMat:M,shaftMat:D,beamMat:P,beamGroup:B,padMat:V,padMesh:Q,reached:!1,bellT:0,phase:n()*6.28,x:o,z:a,y:l+1}}_staticWindow(t,e,n,i){t.box("frame",.46,.56,.05,e,n,i+.022),t.box("glass",.35,.45,.05,e,n,i+.05),t.box("frame",.52,.05,.1,e,n-.305,i+.05)}_staticDoor(t,e,n,i){t.box("frame",.64,.1,.08,e,.99,n+.04),t.box("frame",.08,.94,.08,e-.3,.47,n+.04),t.box("frame",.08,.94,.08,e+.3,.47,n+.04),t.box(i,.52,.9,.07,e,.45,n+.035),t.box("brass",.05,.05,.05,e+.17,.47,n+.085),t.box("base",.78,.13,.46,e,-.035,n+.25)}_bridge(t,e,n,i){const r=Ut+1.05,o=1.6,a=9,l=r/a;for(let c=0;c<a;c++){const h=-r/2+l*(c+.5);n&&c>=3&&c<=5||t.box("wood",l-.035,.11,o+(e()-.5)*.08,h,-.055+(e()-.5)*.025,(e()-.5)*.03,(e()-.5)*.03,0,(e()-.5)*.025)}if(n){t.box("wood",l*.9,.1,o*.8,-l*.95,-.32,.1,0,.1,.85),t.box("wood",l*.8,.1,o*.75,l*1.2,-.5,-.05,.1,-.15,-1),t.box("woodDark",r*.3,.13,.13,-r*.35,-.19,o/2-.14),t.box("woodDark",r*.3,.13,.13,r*.35,-.19,-o/2+.14),t.box("woodDark",r*.32,.13,.13,-r*.33,-.19,-o/2+.14,0,0,-.25),t.box("woodDark",r*.22,.13,.13,r*.4,-.19,o/2-.14,0,0,.3);for(const c of[-r*.42,-r*.16,r*.16,r*.42])for(const h of[-1,1])t.box("woodDark",.09,.52,.09,c,.52/2-.05,h*(o/2-.04),0,0,c>0&&h>0?.5:0);t.box("woodDark",r*.3,.07,.07,-r*.29,.46,-.76),t.box("woodDark",r*.28,.07,.07,r*.3,.46,o/2-.04,0,0,-.3);return}for(const c of[-1,1]){const h=c*(o/2-.05);t.box("woodDark",r*1,.13,.13,0,-.18,h*.82);for(const u of[-r*.42,-r*.14,r*.14,r*.42])t.box("woodDark",.085,.62,.085,u,.25,h),t.box("metal",.1,.04,.1,u,.57,h);t.box("woodDark",r*.98,.065,.075,0,.5,h),t.box("woodDark",r*.98,.05,.055,0,.24,h)}for(const c of[-1,1])t.box("base",.34,.34,o+.26,c*(r/2-.1),-.2,0);t.box("metal",.07,.72,.07,-r/2+.02,.28,-.75),t.box("metal",.07,.72,.07,r/2-.02,.28,o/2-.05)}_postOffice(t,e,n,i,r){const a=n-1.62,l=r-.35,c=r+2.75,h=(l+c)/2,u=lr-.02;t.box("dockTop",3,.26,c-l,a,u-.13,h);for(const[E,R]of[[a-1.35,l+.2],[a+1.35,l+.2],[a-1.35,c-.2],[a+1.35,c-.2],[a-1.35,h],[a+1.35,h]])t.cyl("woodDark",.14,.17,4.2,8,E,u-2.1,R),t.cyl("base",.2,.22,.22,8,E,u+.08,R);t.box("woodDark",3+.12,.16,.16,a,u-.02,c),t.box("woodDark",.16,.16,c-l,a-3/2,u-.02,h),t.box("dockTop",.9,.16,1.1,n-.86,u-.08,r-.08);const f=2.34,p=1.92,g=2.5,x=a,m=r+1.5;t.push(ie(x,u,m,0,0,0)),t.box("postWall",f,g+1,p,0,(g-1)/2,0),t.box("base",f+.1,.3,p+.1,0,.04,0),this._staticDoor(t,-.25,p/2,"doorAlt"),this._staticWindow(t,.55,1.55,p/2),this._staticWindow(t,-.72,1.55,p/2),t.push(ie(0,0,0,0,Math.PI/2,0)),this._staticWindow(t,0,1.5,f/2),t.pop(),t.push(ie(0,g,0,0,Math.PI/2,0)),t.add("postWall",Nl(p,.95,f),ie(0,-.02,0));const d=p/2+.18,v=Math.atan2(.95,d),y=Math.hypot(d,.95)+.08;for(const E of[-1,1])t.box("postRoof",y,.12,f+.42,E*d*.5,.95*.5+.06,0,0,0,-E*v);t.box("postRoof",.2,.13,f+.46,0,1.03,0),t.pop();const M=.78,A=.12;t.box("postWall",.86,4.3,.86,M,2.15,A),t.box("postTrim",.98,.16,.98,M,3.2,A),t.box("postTrim",.98,.18,.98,M,4.3,A),t.cyl("postRoof",.02,.78,1.15,4,M,4.96,A,0,Math.PI/4,0),t.box("brass",.05,.5,.05,M,5.72,A),t.add("sign",new Ze(.74,.74),ie(-.68,2.16,p/2+.1)),t.box("postTrim",.82,.82,.06,-.68,2.16,p/2+.055),t.add("clock",new Ze(.56,.56),ie(M,3.75,A+.445)),t.add("clock",new Ze(.44,.44),ie(M-.445,3.75,A,0,-Math.PI/2,0)),t.pop()}_buildAwaiting(t,e,n){const i=this.T,r=new ce;r.name="awaiting",e.add(r);const o=t.N;for(const a of t.awaiting){const l=n[a.house.z*o+a.house.x],c=l.H,h=ut=>c.clone().multiply(ie(0,0,0,0,ut*Math.PI/2,0)),u=[];for(let ut=0;ut<4;ut++){const Ot=h(ut),ee=[[-.42,l.h-.72],[.42,l.h-.72]];ut===l.doorFace?ee.push([-l.doorSign*.44,.98]):ee.push([-.42,.98],[.42,.98]);for(const[L,zt]of ee){const Rt=new Ze(.38,.48);Rt.applyMatrix4(Ot.clone().multiply(ie(L,zt,l.D/2+.082))),u.push(Rt)}}const f=$o(u,!1);u.forEach(ut=>ut.dispose());const p=this.dynMat(new ze({map:i.windowLit,transparent:!0,opacity:1,toneMapped:!1,fog:!1,depthWrite:!1,side:Ce})),g=new Tt(f,p);g.renderOrder=5,r.add(g);const x=h(l.doorFace),m=new U(l.doorSign*.4,.5,l.D/2+.3).applyMatrix4(x),d=new U(l.doorSign*.4,1.52,l.D/2+.2).applyMatrix4(x),v=new U(l.doorSign*.4,1.1,l.D/2+.6).applyMatrix4(x),y=new U(0,l.h*.55,.5).applyMatrix4(c),M=this.dynMat(new ze({color:"#ffd88a",toneMapped:!1,transparent:!0,fog:!1})),A=new Tt(new Ee(.15,.21,.15),M);A.position.copy(d),A.renderOrder=5,r.add(A);const E=new Tt(this.dynGeo(new Ee(.21,.05,.21)),this.mats.metal);E.position.copy(d).add(new U(0,.135,0)),E.rotation.y=l.yaw+l.doorFace*Math.PI/2,r.add(E);const R=new Tt(this.dynGeo(new Ee(.06,.06,.26)),this.mats.metal);R.position.copy(d).add(new U(0,.19,0)),R.rotation.y=l.yaw+l.doorFace*Math.PI/2,r.add(R);const D=[],b=(ut,Ot,ee)=>{const L=this.dynMat(new ln({map:i.glow,color:"#ffc36a",transparent:!0,opacity:ee,blending:Me,depthWrite:!1,fog:!1,toneMapped:!1})),zt=new gn(L);zt.position.copy(ut),zt.scale.set(Ot,Ot,1),zt.renderOrder=6,zt.userData.baseScale=Ot,zt.userData.baseOpacity=ee,r.add(zt),D.push(zt)};b(y,3.9,.2),b(v,1.75,.5);const S=new U(-l.doorSign*.62,0,l.D/2+.43).applyMatrix4(x),P=new ce;P.position.copy(S),P.rotation.y=l.yaw+l.doorFace*Math.PI/2;const N=new Tt(this.dynGeo(new Ee(.085,.92,.085)),this.mats.woodDark);N.position.y=.41,P.add(N);const B=new Tt(new Ee(.27,.21,.35),this.mats.mailbox);B.position.y=.92,P.add(B);const Y=new Tt(this.dynGeo(new Ee(.31,.05,.39)),this.mats.metal);Y.position.y=1.045,P.add(Y);const W=new Tt(this.dynGeo(new Ee(.2,.035,.03)),this.mats.woodDark);W.position.set(0,.97,.178),P.add(W);const V=new ce;V.position.set(.155,.93,.02),V.rotation.z=Math.PI;const K=new Tt(this.dynGeo(new Ee(.03,.26,.03)),this.mats.brass);K.position.y=.13,V.add(K);const G=new Tt(this.dynGeo(new Ee(.14,.09,.025)),this.mats.buoyRed);G.position.set(.07,.23,0),V.add(G),P.add(V),r.add(P);const Q=S.clone().add(new U(0,.96,0)),it=this.dynMat(new ze({color:"#ffc264",alphaMap:i.beacon,transparent:!0,opacity:.5,blending:Me,depthWrite:!1,side:Ce,fog:!1,toneMapped:!1})),nt=new ge(.09,.4,bl+1.5,14,1,!0);nt.translate(0,bl/2,0);const ct=new Tt(nt,it);ct.renderOrder=6;const Pt=new ce;Pt.position.set(l.x,l.floor+l.h+l.roofH+.55,l.z),Pt.add(ct);const kt=this.dynMat(new ln({map:i.glow,color:"#ffbe62",transparent:!0,opacity:.7,blending:Me,depthWrite:!1,fog:!1,toneMapped:!1})),Et=new gn(kt);Et.position.y=.25,Et.scale.set(1.9,1.9,1),Pt.add(Et),r.add(Pt);const $=this.dynMat(new ln({map:i.seal,transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!1})),Z=new gn($);Z.position.copy(m).add(new U(0,.55,0)),Z.scale.set(.8,.8,1),Z.visible=!1,Z.renderOrder=7,r.add(Z);const pt=new U(l.doorSign*.4,0,l.D/2+.78).applyMatrix4(x),vt=a.doorTile.floor;this.awaiting.push({index:a.index,houseId:l.id,info:l,panes:g,winMat:p,lanternMat:M,halos:D,beamGroup:Pt,beamMesh:ct,beamMat:it,bSpriteMat:kt,seal:Z,sealMat:$,flagPivot:V,doorPos:m,mailPos:Q,ringPos:pt,ringFloor:vt,phase:a.index*1.73+l.x*.13,deliveredAt:-1,lit:!0})}}_buildAtmosphere(t,e,n,i){const r=this.T,o=110,a=new Float32Array(o*3),l=new Float32Array(o*3),c=new Float32Array(o);for(let p=0;p<o;p++){const g=i()*Math.PI*2,x=Math.sqrt(i())*(n+5);a[p*3]=Math.cos(g)*x,a[p*3+1]=i()*2.2,a[p*3+2]=Math.sin(g)*x,c[p]=i()*6.28,l[p*3]=a[p*3],l[p*3+1]=a[p*3+1],l[p*3+2]=a[p*3+2]}const h=new Se;h.setAttribute("position",new Re(l,3));const u=this.dynMat(new Qs({size:.2,map:r.glow,color:"#9be8e2",transparent:!0,opacity:.6,blending:Me,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1})),f=new Gr(h,u);f.frustumCulled=!1,f.renderOrder=4,t.add(f),this._motes={points:f,base:a,phases:c,count:o},this.mists=[]}update(t,e,n,i,r=null){this.time=e,this.water.update(e,n),this._updateFade(t,i,r);for(const a of this.awaiting){const l=this._fadeFactor(a.houseId);if(a.deliveredAt>=0){const c=Math.max(0,e-a.deliveredAt),h=Math.min(1,c/.85),u=1-h;a.winMat.opacity=.96*u*u*l,a.lanternMat.opacity=u*l;for(const p of a.halos)p.material.opacity=p.userData.baseOpacity*u*u*l;a.beamMat.opacity=.55*u*l,a.bSpriteMat.opacity=.72*u*l;const f=Math.min(1,c/.38);if(a.flagPivot.rotation.z=Math.PI*Math.pow(1-f,2),h>=1){a.panes.visible=!1,a.beamGroup.visible=!1;for(const g of a.halos)g.visible=!1;a.seal.visible=!0,a.sealMat.opacity=(.78+.22*Math.sin(e*2.6+a.phase))*l;const p=.74+.06*Math.sin(e*2.6+a.phase);a.seal.scale.set(p,p,1)}}else{const c=a.phase,h=Math.sin(e*2.1+c);a.winMat.opacity=(.93+.07*Math.sin(e*5.3+c*2))*l,a.lanternMat.opacity=(.92+.08*Math.sin(e*6.1+c))*l,a.beamMat.opacity=(.3+.12*h)*l;const u=.9+.12*Math.sin(e*1.7+c);a.beamGroup.scale.set(u,1,u),a.bSpriteMat.opacity=(.48+.18*Math.sin(e*2.4+c))*l;for(const f of a.halos){const p=.9+.1*Math.sin(e*3.1+c*1.7);f.material.opacity=f.userData.baseOpacity*p*l;const g=f.userData.baseScale*(.97+.05*Math.sin(e*2.2+c));f.scale.set(g,g,1)}}}const o=this.tower;if(o){const a=.5+.5*Math.sin(e*2+o.phase);o.haloMat.opacity=.46+.18*a;const l=8.8+1.4*a;o.halo.scale.set(l,l,1),o.beamMat.opacity=.15+.06*a,o.beamGroup.rotation.y=e*.34,o.shaftMat.opacity=.2+.1*a,o.doorHaloMat.opacity=.42+.14*Math.sin(e*4.3+o.phase),o.coreMat.color.set(o.reached?"#fff2cf":"#ffd48c"),o.haloMat.color.set(o.reached?"#fff1c8":"#ffe2a6");let c=0;o.bellT>0&&(o.bellT=Math.max(0,o.bellT-t),c=Math.sin(e*15)*.5*Math.min(1,o.bellT/.5)),o.bellPivot.rotation.z=c,o.padMat.opacity=(o.reached?.78:.34)+.14*Math.sin(e*3.1+o.phase),o.padMat.color.set(o.reached?"#b8f0c8":"#ffd27a")}if(this.ring.visible){const a=1+.08*Math.sin(e*5.5);this.ring.scale.set(a,1,a),this.ring.material.opacity=.72+.22*Math.sin(e*5.5)}if(this._motes){const a=this._motes,l=a.points.geometry.attributes.position.array;for(let c=0;c<a.count;c++){const h=a.phases[c];l[c*3]=a.base[c*3]+Math.sin(e*.35+h)*.6,l[c*3+1]=n+.35+a.base[c*3+1]*.6+Math.sin(e*.7+h)*.22,l[c*3+2]=a.base[c*3+2]+Math.cos(e*.3+h*1.3)*.6}a.points.geometry.attributes.position.needsUpdate=!0}for(let a=this.letters.length-1;a>=0;a--){const l=this.letters[a];l.t+=t;const c=Math.min(1,l.t/l.dur),h=c*c*(3-2*c);l.mesh.position.lerpVectors(l.from,l.to,h),l.mesh.position.y+=Math.sin(c*Math.PI)*l.arc,i&&l.mesh.quaternion.copy(i.quaternion),l.mesh.rotateZ(c*7.5+l.spin);const u=1+Math.sin(c*Math.PI)*.5;l.mesh.scale.set(u,u,u),c>=1&&(this.scene.remove(l.mesh),l.mesh.geometry.dispose(),this.letters.splice(a,1),l.onArrive&&l.onArrive())}}updateAmbient(t,e){if(this.lhBeam&&(this.lhBeam.rotation.y=e*.32),this.clouds)for(const n of this.clouds){const i=n.userData,r=i.a+e*i.sp;n.position.set(Math.cos(r)*i.rad,i.y,Math.sin(r)*i.rad)}}flyLetter(t,e,n,i=.42){const r=new Ze(.36,.24),o=new Tt(r,this.letterMat);o.position.copy(t),o.renderOrder=8,o.material.toneMapped=!1,this.scene.add(o),this.letters.push({mesh:o,from:t.clone(),to:e.clone(),t:0,dur:i,arc:1.3,onArrive:n,spin:Math.random()*6})}deliverVisual(t,e){const n=this.awaiting.find(i=>i.index===t);n&&n.deliveredAt<0&&(n.deliveredAt=e)}setRing(t,e){if(!t){this.ring.visible=!1;return}this.ring.visible=!0,this.ring.position.set(t.x,t.y+.06,t.z)}}function Te(s,t={}){return new dc({color:s,roughness:.82,metalness:.02,...t})}class $0{constructor(t,e){this.scene=t,this.textures=e,this.pos=new U,this.vel=new Bt,this.yaw=Math.PI,this.walkT=0,this.amp=0,this.stepAccum=0,this.sweeping=-1,this.depth=0,this.wading=!1,this.tileX=0,this.tileZ=0,this._build(e.glow)}_build(t){const e=new ce;this.root=e,this.scene.add(e);const n=new ce;n.scale.setScalar(1.2),e.add(n),this.model=n;const i=Te("#2d4a80"),r=Te("#22375f"),o=Te("#1f2c4e"),a=Te("#75492a"),l=Te("#54321d"),c=Te("#f2c59c",{roughness:.7}),h=Te("#e2573f"),u=Te("#c44833"),f=Te("#20345c"),p=Te("#172746"),g=Te("#1c1a22"),x=Te("#d3a44f",{metalness:.8,roughness:.3}),m=Te("#15151d"),d=Te("#2a303c",{metalness:.6,roughness:.45}),v=(nt,ct,Pt,kt,Et,$,Z,pt=n)=>{const vt=new Tt(new Ee(nt,ct,Pt),kt);return vt.position.set(Et,$,Z),vt.castShadow=!0,pt.add(vt),vt},y=(nt,ct,Pt,kt,Et,$=n,Z=1,pt=1,vt=1)=>{const ut=new Tt(new Ui(nt,12,9),ct);return ut.position.set(Pt,kt,Et),ut.scale.set(Z,pt,vt),ut.castShadow=!0,$.add(ut),ut};this.legL=new ce,this.legL.position.set(-.11,.47,0),n.add(this.legL),v(.16,.4,.19,o,0,-.2,0,this.legL),v(.19,.13,.27,g,0,-.42,.035,this.legL),this.legR=new ce,this.legR.position.set(.11,.47,0),n.add(this.legR),v(.16,.4,.19,o,0,-.2,0,this.legR),v(.19,.13,.27,g,0,-.42,.035,this.legR);const M=new Tt(new ge(.235,.325,.64,10),i);M.position.y=.79,M.castShadow=!0,n.add(M);const A=new Tt(new ge(.3,.325,.075,10),l);A.position.y=.665,n.add(A),v(.09,.065,.03,x,0,.665,.318),v(.3,.12,.05,r,0,.51,.295),y(.028,x,.07,.88,.292),y(.028,x,.07,.78,.305),v(.27,.25,.11,a,.3,.68,.05),v(.28,.1,.12,l,.3,.765,.06),y(.022,x,.3,.71,.112);const E=v(.05,.72,.03,l,.04,.85,.27);E.rotation.z=.62,E.rotation.x=-.08;const R=v(.05,.72,.03,l,.04,.85,-.26);R.rotation.z=-.62,R.rotation.x=.08;const D=new Tt(new ge(.235,.265,.13,10),h);D.position.y=1.085,D.castShadow=!0,n.add(D),this.scarfTail=new ce,this.scarfTail.position.set(-.12,1.05,-.2),n.add(this.scarfTail),v(.115,.36,.055,u,0,-.18,0,this.scarfTail),v(.115,.08,.06,h,0,-.37,0,this.scarfTail);const b=new ce;b.position.y=1.27,n.add(b),this.head=b,y(.218,c,0,0,0,b,1,.96,.98),y(.2,Te("#3a2a25"),0,.015,-.065,b,1.03,.9,.95),y(.027,m,-.078,.02,.192,b),y(.027,m,.078,.02,.192,b),y(.032,Te("#e58f80",{roughness:.9}),-.135,-.045,.165,b,1,.7,.4),y(.032,Te("#e58f80",{roughness:.9}),.135,-.045,.165,b,1,.7,.4),y(.026,Te("#e6ae86",{roughness:.7}),0,-.012,.213,b);const S=new Tt(new ge(.236,.244,.115,12),f);S.position.set(0,.155,-.005),S.castShadow=!0,b.add(S);const P=new Tt(new ge(.252,.236,.05,12),f);P.position.set(0,.225,-.005),P.castShadow=!0,b.add(P);const N=v(.37,.035,.22,p,0,.118,.205,b);N.rotation.x=.16,y(.04,x,0,.2,.226,b,1,1,.5),v(.09,.025,.02,x,0,.165,.235,b),this.armR=new ce,this.armR.position.set(.285,.99,0),n.add(this.armR),this.armR.rotation.z=.12,v(.115,.36,.13,i,0,-.17,0,this.armR),v(.12,.08,.135,r,0,-.32,0,this.armR),y(.06,c,0,-.39,0,this.armR),this.armL=new ce,this.armL.position.set(-.285,.99,0),n.add(this.armL),this.armL.rotation.x=-.95,this.armL.rotation.z=-.08,v(.115,.34,.13,i,0,-.17,0,this.armL),v(.12,.08,.135,r,0,-.32,0,this.armL),y(.06,c,0,-.375,0,this.armL);const B=new ce;B.position.set(0,-.39,.02),this.armL.add(B),this.lantern=B,v(.022,.13,.022,d,0,-.055,0,B);const Y=new Tt(new Pn(.105,.085,8),d);Y.position.y=-.145,B.add(Y);const W=new Tt(new ge(.095,.095,.03,8),d);W.position.y=-.195,B.add(W),this.lanternCoreMat=new ze({color:"#ffd98f",toneMapped:!1,fog:!1});const V=new Tt(new ge(.068,.082,.17,8),this.lanternCoreMat);V.position.y=-.295,B.add(V);const K=new Tt(new ge(.095,.075,.045,8),d);K.position.y=-.4,B.add(K);for(let nt=0;nt<4;nt++){const ct=nt/4*Math.PI*2+Math.PI/4,Pt=new Tt(new Ee(.018,.18,.018),d);Pt.position.set(Math.cos(ct)*.082,-.295,Math.sin(ct)*.082),B.add(Pt)}this.light=new gu("#ffb057",26,13,1.8),this.light.position.set(0,-.28,0),B.add(this.light),this.haloMat=new ln({map:t,color:"#ffbf69",transparent:!0,opacity:.5,blending:Me,depthWrite:!1,fog:!1,toneMapped:!1});const G=new gn(this.haloMat);G.position.set(0,-.28,0),G.scale.set(2,2,1),G.renderOrder=6,B.add(G),this.halo=G;const Q=new ze({color:"#02060c",transparent:!0,opacity:.34,depthWrite:!1}),it=new Tt(new dr(.46,20),Q);it.rotation.x=-Math.PI/2,it.position.y=.035,it.renderOrder=3,e.add(it),this.blob=it,this.root.visible=!1}resetAt(t,e,n){this.pos.set(t,n,e),this.root.position.copy(this.pos),this.root.rotation.set(0,Math.PI,0),this.model.rotation.set(0,0,0),this.model.position.set(0,0,0),this.yaw=Math.PI,this.sweeping=-1,this.walkT=0,this.amp=0,this.stepAccum=0,this.depth=0,this.wading=!1,this.root.visible=!0,this.root.scale.setScalar(1),this._applyPose(0,0)}resetPose(){this.model.rotation.set(0,0,0),this.root.scale.setScalar(1),this.sweeping=-1}startSweep(){this.sweeping=0,this._sweepT=0}_tilesBlocked(t,e,n,i,r){const o=(i.N-1)/2,a=Jr,l=Math.floor((t-a)/Ut+o+.5),c=Math.floor((t+a)/Ut+o+.5),h=Math.floor((e-a)/Ut+o+.5),u=Math.floor((e+a)/Ut+o+.5),f=Ut/2;for(let x=h;x<=u;x++)for(let m=l;m<=c;m++){const d=se(i,m,x);if(d&&Ae(d.kind)||n.x===m&&n.z===x)continue;const v=t-(m-o)*Ut,y=e-(x-o)*Ut,M=Math.max(-f,Math.min(f,v)),A=Math.max(-f,Math.min(f,y)),E=v-M,R=y-A;if(E*E+R*R<a*a)return!0}const p=rs(i,t,e),g=se(i,p.x,p.z);return(!g||!Ae(g.kind)||r-g.floor>r0)&&!(p.x===n.x&&p.z===n.z)}_overlapsObstacle(t,e,n){const i=Jr,r=t-n.x,o=e-n.z;if(n.shape==="circle"){const u=n.r+i;return r*r+o*o<u*u}const a=Math.max(-n.hx,Math.min(n.hx,r)),l=Math.max(-n.hz,Math.min(n.hz,o)),c=r-a,h=o-l;return c*c+h*h<i*i}_blockedAt(t,e,n,i,r){if(this._tilesBlocked(t,e,n,i,r))return!0;const o=i.obstacles;if(o){for(let a=0;a<o.length;a++)if(this._overlapsObstacle(t,e,o[a]))return!0}return!1}_resolveObstacles(t,e,n){const i=n.obstacles;if(!i||!i.length)return{x:t,z:e};const r=Jr;let o=t,a=e;for(let l=0;l<4;l++){let c=!1;for(let h=0;h<i.length;h++){const u=i[h],f=o-u.x,p=a-u.z;if(u.shape==="circle"){const g=u.r+r,x=f*f+p*p;if(x<g*g){const m=Math.sqrt(x);if(m<1e-5)o+=g+.002;else{const d=g-m+.002;o+=f/m*d,a+=p/m*d}c=!0}}else{const g=Math.max(-u.hx,Math.min(u.hx,f)),x=Math.max(-u.hz,Math.min(u.hz,p)),m=f-g,d=p-x,v=m*m+d*d;if(v<r*r){if(v>1e-10){const y=Math.sqrt(v),M=r-y+.002;o+=m/y*M,a+=d/y*M}else{const y=u.hx+r-Math.abs(f),M=u.hz+r-Math.abs(p);y<=M?o=u.x+(f>=0?1:-1)*(u.hx+r+.002):a=u.z+(p>=0?1:-1)*(u.hz+r+.002)}c=!0}}}if(!c)break}return{x:o,z:a}}update(t,e,n,i,r,o){const a={moved:!1,stepped:!1,wading:!1,depth:0,moving:!1,cell:null},l=this.root;if(this.sweeping>=0){this._sweepT+=t;const nt=Math.min(1,this._sweepT/.95);return this.model.rotation.x=nt*5.2,this.model.rotation.z=Math.sin(nt*9)*.3,l.position.y=this.pos.y-nt*1.1,l.rotation.y+=t*14,this.light.intensity=26*(1-nt*.8),a}let c=e.x,h=e.z;const u=Math.hypot(c,h);u>1&&(c/=u,h/=u);const f=Math.hypot(c,h)>.05,p=-Math.sin(n),g=-Math.cos(n),x=Math.cos(n),m=-Math.sin(n);let d=x*c+p*h,v=m*c+g*h;const y=Math.hypot(d,v);y>1&&(d/=y,v/=y);const M=rs(i,this.pos.x,this.pos.z),A=se(i,M.x,M.z),E=A&&Ae(A.kind)?A.floor:this.pos.y,R=r-E,D=R>Ml,b=wc*(D?a0:1)*(R>.4?.86:1),S=d*b*t,P=v*b*t;let N=this.pos.x,B=this.pos.z;if(f){S!==0&&!this._tilesBlocked(N+S,B,M,i,r)&&(N+=S);const nt=rs(i,N,this.pos.z);P!==0&&!this._tilesBlocked(N,B+P,nt,i,r)&&(B+=P);const ct=this._resolveObstacles(N,B,i);if(ct.x!==N||ct.z!==B){const Pt=(kt,Et)=>!this._tilesBlocked(kt,Et,M,i,r);Pt(ct.x,ct.z)?(N=ct.x,B=ct.z):Pt(ct.x,B)?N=ct.x:Pt(N,ct.z)?B=ct.z:(N=this.pos.x,B=this.pos.z)}}const Y=Math.hypot(N-this.pos.x,B-this.pos.z);this.pos.x=N,this.pos.z=B;const W=rs(i,N,B),V=se(i,W.x,W.z),K=V&&Ae(V.kind)?V.floor:E,G=r-K;if(this.tileX=W.x,this.tileZ=W.z,this.pos.y+=(K-this.pos.y)*(1-Math.exp(-16*t)),this.depth=G,this.wading=G>Ml,a.depth=G,a.cell=V,a.wading=this.wading,f){let ct=Math.atan2(d,v)-this.yaw;for(;ct>Math.PI;)ct-=Math.PI*2;for(;ct<-Math.PI;)ct+=Math.PI*2;this.yaw+=ct*(1-Math.exp(-14*t))}const Q=f&&Y>5e-4;a.moving=Q,a.moved=Q,this.amp+=((Q?1:0)-this.amp)*(1-Math.exp(-10*t)),Q&&(this.walkT+=t*(this.wading?7.2:9.6)*(.75+.25*Math.min(1,Y/(b*t+1e-6)))),this.stepAccum+=Y;const it=this.wading?1.1:.86;return this.stepAccum>it&&(this.stepAccum=0,a.stepped=!0),this._applyPose(o,this.amp),l.position.set(this.pos.x,this.pos.y,this.pos.z),l.rotation.y=this.yaw,this.blob.position.y=.035+Math.max(-.02,this.pos.y-K),a}_applyPose(t,e){const n=this.walkT,i=Math.sin(n)*e;this.legL.rotation.x=i*.72,this.legR.rotation.x=-i*.72,this.armR.rotation.x=-i*.62,this.armL.rotation.x=-.95+Math.sin(n*2)*.035*e+Math.sin(t*1.6)*.025,this.armL.rotation.z=-.08+Math.sin(t*1.3)*.02,this.model.position.y=Math.abs(Math.sin(n))*.045*e+Math.sin(t*2.1)*.008,this.model.rotation.z=i*.035,this.model.rotation.x=.05*e+(this.wading?.05:0),this.head.rotation.y=Math.sin(t*.7)*.12*(1-e*.6),this.head.rotation.x=Math.sin(n*2)*.025*e,this.scarfTail.rotation.x=.5+Math.sin(n*2+.6)*.16*e+Math.sin(t*1.8)*.1+e*.25,this.scarfTail.rotation.z=Math.sin(n+.8)*.12*e,this.lantern.rotation.x=Math.sin(n*2+.4)*.16*e+Math.sin(t*1.5)*.04-this.model.rotation.x*.6,this.lantern.rotation.z=Math.sin(n+.3)*.1*e,this.light.intensity=25+Math.sin(t*9.3)*1.6+Math.sin(t*23.7)*1.1,this.haloMat.opacity=.48+Math.sin(t*8.7)*.05}}const en=[293.66,349.23,392,440,523.25,587.33,659.25,698.46,783.99];class K0{constructor(){this.ctx=null,this.started=!1,this.muted=!1,this._tide=0,this._musicTick=0,this._musicTimer=null,this._stepFlip=!1}init(){if(this.started){this.resume();return}try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.started=!0,this.master=e.createGain(),this.master.gain.value=this.muted?0:.85;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=18,n.ratio.value=4,n.attack.value=.006,n.release.value=.25,this.master.connect(n),n.connect(e.destination),this.sfxBus=e.createGain(),this.sfxBus.gain.value=.95,this.sfxBus.connect(this.master),this.musicBus=e.createGain(),this.musicBus.gain.value=.55;const i=e.createDelay(1);i.delayTime.value=.37;const r=e.createGain();r.gain.value=.3;const o=e.createGain();o.gain.value=.34,this.musicBus.connect(this.master),this.musicBus.connect(i),i.connect(r),r.connect(i),i.connect(o),o.connect(this.master);const a=e.sampleRate*2,l=e.createBuffer(1,a,e.sampleRate),c=l.getChannelData(0);for(let h=0;h<a;h++)c[h]=Math.random()*2-1;this.noiseBuf=l,this._startOcean(),this._musicTimer=setInterval(()=>this._musicScheduler(),1e3)}catch(t){console.warn("[audio] init failed",t),this.started=!1}}_now(){return this.ctx?this.ctx.currentTime:0}_startOcean(){const t=this.ctx,e=(n,i,r,o,a,l)=>{const c=t.createBufferSource();c.buffer=this.noiseBuf,c.loop=!0;const h=t.createBiquadFilter();h.type=n,h.frequency.value=i,h.Q.value=r;const u=t.createGain();if(u.gain.value=o,c.connect(h),h.connect(u),u.connect(this.master),c.start(),a){const f=t.createOscillator();f.frequency.value=a;const p=t.createGain();p.gain.value=l,f.connect(p),p.connect(u.gain),f.start()}return{src:c,flt:h,g:u,base:o}};this.oceanLow=e("lowpass",360,.6,.2,.085,.07),this.oceanHigh=e("bandpass",1150,.7,.028,.13,.018),this.oceanRumble=e("lowpass",90,.8,0,.21,.03)}setTide(t){if(this._tide=t,!this.ctx)return;const e=this.ctx.currentTime,n=this.oceanLow.g.gain,i=this.oceanHigh.g.gain,r=this.oceanRumble.g.gain;n.setTargetAtTime(.18+t*.16,e,.25),i.setTargetAtTime(.026+t*.075,e,.25),r.setTargetAtTime(t*.11,e,.3)}setMuted(t){this.muted=t,this.ctx&&this.master.gain.setTargetAtTime(t?0:.85,this.ctx.currentTime,.05)}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{})}resume(){this.ctx&&this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}_tone({freq:t,type:e="sine",at:n=0,dur:i=.3,gain:r=.15,bus:o=null,attack:a=.006,sweepTo:l=null,hold:c=0}){if(!this.ctx)return;const h=this.ctx,u=h.currentTime+n,f=h.createOscillator();f.type=e,f.frequency.setValueAtTime(t,u),l&&f.frequency.exponentialRampToValueAtTime(Math.max(20,l),u+i);const p=h.createGain();p.gain.setValueAtTime(1e-4,u),p.gain.linearRampToValueAtTime(r,u+a),c>0&&p.gain.setValueAtTime(r,u+a+c),p.gain.exponentialRampToValueAtTime(1e-4,u+i),f.connect(p),p.connect(o||this.sfxBus),f.start(u),f.stop(u+i+.05)}_noise({at:t=0,dur:e=.2,gain:n=.2,type:i="bandpass",freq:r=800,q:o=.8,sweepTo:a=null,attack:l=.006,hold:c=0,bus:h=null}){if(!this.ctx)return;const u=this.ctx,f=u.currentTime+t,p=u.createBufferSource();p.buffer=this.noiseBuf,p.loop=!0;const g=u.createBiquadFilter();g.type=i,g.frequency.setValueAtTime(r,f),a&&g.frequency.exponentialRampToValueAtTime(Math.max(30,a),f+e),g.Q.value=o;const x=u.createGain();x.gain.setValueAtTime(1e-4,f),x.gain.linearRampToValueAtTime(n,f+l),c>0&&x.gain.setValueAtTime(n,f+l+c),x.gain.exponentialRampToValueAtTime(1e-4,f+e),p.connect(g),g.connect(x),x.connect(h||this.sfxBus),p.start(f,Math.random()*1.5),p.stop(f+e+.05)}_bell(t,e=0,n=.16,i=.9,r=null){this._tone({freq:t,type:"sine",at:e,dur:i,gain:n,bus:r}),this._tone({freq:t*2.01,type:"sine",at:e,dur:i*.55,gain:n*.32,bus:r}),this._tone({freq:t*3,type:"triangle",at:e,dur:i*.3,gain:n*.12,bus:r})}_musicScheduler(){if(!(!this.ctx||this.ctx.state!=="running"||this.muted)&&(this._musicTick++,Math.random()<.62)){const t=Math.floor(Math.random()*(en.length-2)),e=en[t];this._musicBox(e,0,.05),Math.random()<.4&&this._musicBox(en[t+2]*(Math.random()<.3?2:1),.36,.035),Math.random()<.25&&this._musicBox(en[Math.max(0,t-2)],.72,.032)}}_musicBox(t,e,n){this._tone({freq:t,type:"sine",at:e,dur:1.7,gain:n,bus:this.musicBus,attack:.01}),this._tone({freq:t*2,type:"sine",at:e,dur:.7,gain:n*.28,bus:this.musicBus,attack:.008})}uiClick(){this._tone({freq:720,type:"sine",dur:.09,gain:.08,sweepTo:900,bus:this.musicBus})}startNight(){this._bell(392,0,.12,.9,this.musicBus),this._bell(587.33,.16,.1,.9,this.musicBus),this._noise({at:0,dur:.5,gain:.05,type:"highpass",freq:2400,bus:this.musicBus})}step(t){this._stepFlip=!this._stepFlip;const e=this._stepFlip?1:.86;t?(this._noise({dur:.22,gain:.13,type:"bandpass",freq:980*e,q:.9,sweepTo:420}),this._tone({freq:260*e,type:"sine",dur:.09,gain:.045,sweepTo:130})):(this._noise({dur:.075,gain:.075,type:"bandpass",freq:620*e,q:1.4,sweepTo:280}),this._noise({at:.01,dur:.035,gain:.03,type:"highpass",freq:3e3}))}deliver(t){const e=Math.max(1,t),n=Math.min(en.length-4,(e-1)%5+2);[en[n],en[n+1],en[n+2],en[n+2]*1.5].forEach((r,o)=>this._bell(r,o*.065,.15,.85)),this._noise({at:0,dur:.16,gain:.07,type:"highpass",freq:2600,sweepTo:4200}),e>=2&&this._bell(en[Math.min(en.length-1,n+3)],.28,.1+Math.min(.08,e*.015),1)}mailLand(){this._bell(1046.5,0,.05,.5),this._noise({dur:.1,gain:.05,type:"bandpass",freq:1800,q:1.2})}fullClear(){[587.33,739.99,880,1174.66,1479.98,1760].forEach((e,n)=>this._bell(e,n*.085,.14,1.3)),this._tone({freq:146.83,type:"triangle",dur:2,gain:.09,attack:.05}),this._tone({freq:220,type:"sine",at:.1,dur:2,gain:.07,attack:.08}),this._noise({at:0,dur:1.2,gain:.04,type:"highpass",freq:3e3})}surgeWarn(){this._tone({freq:61.7,type:"sawtooth",dur:2.4,gain:.13,attack:.5,hold:.3,sweepTo:82}),this._tone({freq:92.5,type:"sawtooth",dur:2.2,gain:.07,attack:.6,hold:.2,sweepTo:110}),this._noise({dur:2.4,gain:.16,type:"lowpass",freq:300,q:.7,sweepTo:900,attack:.6,hold:.2}),this._bell(196,.15,.09,2.2),this._bell(261.63,.4,.07,2)}sweep(){this._noise({dur:1.5,gain:.42,type:"lowpass",freq:1700,q:.8,sweepTo:160,attack:.04,hold:.1}),this._tone({freq:110,type:"sine",dur:.9,gain:.2,sweepTo:42}),this._tone({freq:300,type:"triangle",dur:.35,gain:.08,sweepTo:120})}flameOut(){this._tone({freq:660,type:"triangle",dur:.35,gain:.12,sweepTo:330}),this._noise({dur:.4,gain:.12,type:"highpass",freq:1800,sweepTo:500})}floodIn(){this._noise({dur:1.6,gain:.36,type:"lowpass",freq:220,q:.7,sweepTo:1500,attack:.5,hold:.15}),this._tone({freq:73.4,type:"sine",dur:1.6,gain:.14,attack:.5})}recede(){this._noise({dur:2.6,gain:.22,type:"lowpass",freq:1300,q:.6,sweepTo:220,attack:.2,hold:.5});for(let t=0;t<6;t++)this._bell(en[t+2]*(t%2?2:1),.2+t*.22,.055,1.4,this.musicBus)}gameOver(){[440,349.23,293.66,220,164.81].forEach((e,n)=>{this._tone({freq:e,type:"triangle",at:n*.24,dur:1.1,gain:.14}),this._bell(e/2,n*.24,.1,1.6)}),this._tone({freq:55,type:"sine",at:.9,dur:2.2,gain:.16,attack:.1})}towerBell(){if(!this.ctx)return;const t=293.66,e=[[.5,.16,3.6],[1,.2,2.8],[2,.085,1.9],[2.4,.06,1.6],[3,.045,1.3],[4.2,.025,1]];for(const[n,i,r]of e)this._tone({freq:t*n,type:"sine",dur:r,gain:i,attack:.006});this._noise({dur:.35,gain:.05,type:"lowpass",freq:520,q:.7})}summary(){this._bell(523.25,0,.1,1.2,this.musicBus),this._bell(659.25,.12,.08,1.2,this.musicBus)}}const io=s=>document.getElementById(s),pn=(s,t,e)=>Math.max(t,Math.min(e,s)),ns={x:0,z:0},mn=new Set(["intro","play","surge","clear"]),qs=new U,Ys=new U,$s=new U,Z0='<svg viewBox="0 0 28 21" width="27" height="20"><rect x="1.6" y="1.6" width="24.8" height="17.8" rx="3.2" fill="rgba(255,199,107,.16)" stroke="currentColor" stroke-width="2"/><path d="M2.8 4.2 L14 12.2 L25.2 4.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',j0='<svg viewBox="0 0 16 20" width="15" height="19"><path d="M8 1.2 C10.4 5 13.4 7.2 13.4 12 A5.4 5.4 0 0 1 2.6 12 C2.6 8.8 4.3 6.9 5.9 5.1 C6.3 7 6.9 7.9 8 8.3 C7.3 5.6 7.3 3.3 8 1.2 Z" fill="currentColor"/></svg>';function J0(s){const t=Math.max(0,Math.ceil(s));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}function Q0(){try{return parseInt(localStorage.getItem(bc)||"0",10)||0}catch{return 0}}function tg(s){try{localStorage.setItem(bc,String(s))}catch{}}function eg(){try{return localStorage.getItem("tidepost_muted")==="1"}catch{return!1}}function ng(s){try{localStorage.setItem("tidepost_muted",s?"1":"0")}catch{}}function ig(){try{const s=document.createElement("canvas"),t=s.getContext("webgl2")||s.getContext("webgl");if(!t)return!0;const e=t.getExtension("WEBGL_debug_renderer_info"),n=e?String(t.getParameter(e.UNMASKED_RENDERER_WEBGL)):"";return/swiftshader|llvmpipe|software|basic render/i.test(n)}catch{return!1}}class sg{constructor(){const t=new URLSearchParams(location.search);this.urlSeed=t.has("seed")?parseInt(t.get("seed"),10)>>>0:null,this.forceTouch=t.get("touch")==="1",this.isTouch=this.forceTouch||window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0&&!window.matchMedia("(pointer: fine)").matches,this.isTouch&&document.body.classList.add("touch"),this.softwareGL=ig(),this.lowFx=t.get("fx")!=="1"&&(t.get("lowfx")==="1"||this.softwareGL),this.renderer=new s0({antialias:!this.lowFx,powerPreference:"high-performance",alpha:!1}),this.resScale=Math.min(1,Math.max(.4,parseFloat(t.get("res")||"1")||1)),this.renderer.setPixelRatio((this.lowFx?1:Math.min(window.devicePixelRatio||1,2))*this.resScale),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!this.lowFx,this.renderer.shadowMap.type=zl,this.renderer.toneMapping=kl,this.renderer.toneMappingExposure=1.12,this.renderer.outputColorSpace=Ge,io("stage").appendChild(this.renderer.domElement),this.canvas=this.renderer.domElement,this.scene=new ru,this.camera=new je(46,window.innerWidth/window.innerHeight,.1,420),this.camera.position.set(0,18,20),this.textures=F0(),this.world=new Y0(this.scene,this.textures,{lowFx:this.lowFx}),this.player=new $0(this.scene,this.textures),this.audio=new K0,this.muted=eg(),this.audio.muted=this.muted,this.state="title",this.prevState=null,this.animTime=0,this.gameClock=0,this.night=1,this.score=0,this.best=Q0(),this.flames=Xs,this.runDelivered=0,this.baseSeed=this.urlSeed??(Date.now()^Math.floor(Math.random()*2147483647))>>>0,this.town=null,this.lowDuration=60,this.surgeDuration=27,this.surgeHold=15,this.surgeRise=eo,this.timeLeft=72,this.waterLevel=Ke,this.nightDelivered=0,this.deliveredSet=new Set,this.comboCount=0,this.lastDeliverAt=-999,this.nightStats={letters:0,combo:0,full:0,total:0,flameBack:!1},this.targetIdx=-1,this.sweepTimer=0,this.sweepImmune=!1,this.sweepAnim=0,this.wet=0,this.deliverQueued=!1,this._hudKey="",this._hudRatio=-1,this._lastAudioTide=-1,this.reachedTower=!1,this.inTower=!1,this.sheltered=!1,this.finalSweep=!1,this.wipeShown=!1,this.floodTimer=0,this.cam={yaw:.3,pitch:Qr,zoom:to,mode:"title",orbitAngle:.72,inited:!1,shake:0,yawTween:null,pos:new U(6,16,18),look:new U(0,1.2,0)},this.keys=new Set,this.joy={x:0,y:0},this.drag=null,this.pinch=null,this.el={};for(const e of["hud","hud-night","hud-letters","hud-flames","hud-score","hud-best","combo-pill","btn-mute","btn-pause","btn-deliver","btn-cam","btn-start","btn-next","btn-restart","btn-resume","btn-quit","tide-card","tide-phase","tide-label","tide-fill","tide-marker","tower-chip","tower-chip-text","prompt","hint","banner","banner-title","banner-sub","intro-card","intro-night","intro-sub","floaters","wet-vignette","sweep-flash","flood-wipe","curtain","touch-controls","joy-zone","joy-base","joy-knob","screen-title","screen-summary","screen-gameover","screen-pause","title-best","sum-kicker","sum-title","sum-letters","sum-combo","sum-full","sum-full-row","sum-total","sum-score","sum-note","go-night","go-letters","go-score","go-best"])this.el[e]=io(e);this.el["btn-mute"].classList.toggle("muted",this.muted),this.el["title-best"].textContent=this.best.toLocaleString("en-US"),this.el["hud-best"].textContent=this.best.toLocaleString("en-US"),this._bindEvents(),this._enterTitle(),this._lastT=0,this._loop=this._loop.bind(this),requestAnimationFrame(this._loop),this._makeDebug()}_enterTitle(){this.state="title",this.town=Al(2,Tl(this.baseSeed,2)),this.world.build(this.town),this.waterLevel=Ke,this.player.root.visible=!1,this.cam.mode="title",this.cam.orbitAngle=-.2,this.cam.inited=!1,this.el.hud.classList.add("hidden"),this.el["screen-title"].classList.add("show"),this.el["screen-summary"].classList.remove("show"),this.el["screen-gameover"].classList.remove("show"),this.el["screen-pause"].classList.remove("show"),document.body.classList.remove("playing")}startRun(){this.audio.init(),this.audio.uiClick(),this.baseSeed=this.urlSeed??(Date.now()^Math.floor(Math.random()*2147483647))>>>0,this.score=0,this.flames=Xs,this.runDelivered=0,this.keys.clear(),this._hideScreens(),this.el.hud.classList.remove("hidden"),this.cam.mode="follow",this.cam.yaw=.3,this.cam.pitch=Qr,this.cam.zoom=to,this.cam.yawTween=null,this._loadNight(1,{}),this._setState("intro"),this.introTimer=0,this.showIntroCard(),this.audio.startNight(),this.audio.setTide(0),this._showHint(this.isTouch?"左下摇杆走动 · 单指拖动或右侧「视角」键转视角 · 双指缩放 · 靠近亮灯人家点「送信」":"WASD 走动 · 拖动画面上下左右转视角 · 滚轮缩放 · 靠近亮灯人家按 E 送信",10)}_hideScreens(){for(const t of["screen-title","screen-summary","screen-gameover","screen-pause"])this.el[t].classList.remove("show")}_loadNight(t,e={}){this.night=t,this.town=Al(t,Tl(this.baseSeed,t)),this.world.build(this.town);const n=kn(this.town,this.town.sx,this.town.sz);this.player.resetAt(n.x,n.z,lr),this.lowDuration=this.town.lowDuration,this.surgeDuration=this.town.surgeDuration,this.surgeHold=Math.max(0,this.surgeDuration-eo),this.surgeRise=eo,this.timeLeft=this.lowDuration+this.surgeDuration,this.waterLevel=e.water??Ke,this.nightDelivered=0,this.deliveredSet=new Set,this.comboCount=0,this.lastDeliverAt=-999,this.gameClock=0,this.nightStats={letters:0,combo:0,full:0,total:0,flameBack:!1},this.targetIdx=-2,this.sweepTimer=0,this.sweepImmune=!1,this.sweepAnim=0,this.wet=0,this.deliverQueued=!1,this.reachedTower=!1,this.inTower=!1,this.sheltered=!1,this.finalSweep=!1,this.wipeShown=!1,this.floodTimer=0,this.cam.shake=0,this.cam.yawTween=null,this._hudKey="",this._hudRatio=-1,this._lastAudioTide=-1,this.world.setRing(null),this.world.setTowerSafe(!1),this.el["wet-vignette"].style.opacity="0",this.el["btn-deliver"].classList.remove("ready"),this.el.prompt.classList.remove("show"),this.el["flood-wipe"].classList.remove("show"),this._buildHudLetters(),this._updateHud(!0),this._setTarget(-1)}_buildHudLetters(){const t=this.world.awaiting.length;let e='<span class="hud-cap">信</span>';for(let i=0;i<t;i++)e+=`<span class="env" data-i="${i}">${Z0}</span>`;this.el["hud-letters"].innerHTML=e,this.envEls=[...this.el["hud-letters"].querySelectorAll(".env")],this.el["hud-night"].textContent=`第 ${this.night} 夜`;let n='<span class="hud-cap">灯油</span>';for(let i=0;i<Xs;i++)n+=`<span class="flame ${i<this.flames?"on":""}" data-i="${i}">${j0}</span>`;this.el["hud-flames"].innerHTML=n,this.flameEls=[...this.el["hud-flames"].querySelectorAll(".flame")]}_setState(t){t!=="surge"&&document.body.classList.remove("surge"),this.state=t,document.body.classList.toggle("playing",mn.has(t))}_active(){return mn.has(this.state)}_loop(t){requestAnimationFrame(this._loop),this._lastT||(this._lastT=t);let e=(t-this._lastT)/1e3;if(this._lastT=t,e>0||(e=.016),e>.05&&(e=.05),this.state==="paused"||this.renderPaused)return;this.animTime+=e,this._update(e),this._updateCamera(e);const n=this.cam.mode==="follow"&&this.player.root.visible?{x:this.player.pos.x,y:this.player.pos.y+.85,z:this.player.pos.z}:null;this.world.update(e,this.animTime,this.waterLevel,this.camera,n),this.world.updateAmbient(e,this.animTime),this.renderer.render(this.scene,this.camera),this._updateHudFrame()}_update(t){switch(this.state){case"title":this.waterLevel=Ke;break;case"intro":case"play":case"surge":this._updateActive(t);break;case"clear":this._updateClear(t);break;case"flooding":this._updateFlooding(t);break;case"summary":this._updateSummary(t);break;case"recede":this._updateRecede(t);break;case"gameover":this._updateIdle(t);break}}_updateIdle(t){this.player.update(t,ns,this.cam.yaw,this.town,this.waterLevel,this.animTime)}_computeWater(){const t=this.timeLeft;if(t>this.surgeDuration){const i=pn(1-(t-this.surgeDuration)/this.lowDuration,0,1);return Ke+(jr-Ke)*Math.pow(i,1.5)}const e=this.surgeDuration-t,n=pn((e-this.surgeHold)/this.surgeRise,0,1);return jr+(Cn-jr)*Math.pow(n,1.35)}_inTowerZone(){const t=se(this.town,this.player.tileX,this.player.tileZ);return!!(t&&t.kind==="terrace")}_reachTower(){this.reachedTower||(this.reachedTower=!0,this.world.setTowerSafe(!0),this.world.ringBell(),this.audio.towerBell(),this.showBanner("躲进钟楼！","潮水淹不到这里 · 等潮水退去",2.2,"blue"),this._updateHud(!0))}_updateActive(t){if(this.sweepAnim>0){this.sweepAnim-=t,this.player.update(t,ns,this.cam.yaw,this.town,this.waterLevel,this.animTime),this.sweepAnim<=0&&this._afterSweep();return}if(this.state==="intro"&&(this.introTimer+=t,this.introTimer>=2.1&&(this._hideIntroCard(),this._setState("play"))),this.state==="play"||this.state==="surge"){const a=this.timeLeft;if(this.timeLeft=Math.max(0,this.timeLeft-t),this.gameClock+=t,this.state==="play"&&a>this.surgeDuration&&this.timeLeft<=this.surgeDuration&&this._enterSurge(),this.state==="surge"&&this.timeLeft<=0){this._endSurge();return}}this.waterLevel=this._computeWater();const e=this._buildMoveInput(),n=this.player.update(t,e,this.cam.yaw,this.town,this.waterLevel,this.animTime);n.stepped&&this.audio.step(n.wading),this.inTower=this._inTowerZone(),this.inTower&&this.state==="surge"&&!this.reachedTower&&this._reachTower();const i=!this.inTower&&n.depth>.02?pn((n.depth+.05)/.55,0,1):0;if(this.wet+=(i-this.wet)*(1-Math.exp(-6*t)),this.el["wet-vignette"].style.opacity=(this.wet*.95).toFixed(2),!this.inTower&&n.depth>Sl&&!this.sweepImmune){if(this.sweepTimer+=t,this.sweepTimer>.13){this._triggerSweep();return}}else n.depth<Sl-.1&&(this.sweepTimer=0);const r=this.deliverQueued;this.deliverQueued=!1;const o=this._findTarget();o!==this.targetIdx&&this._setTarget(o),o>=0&&r&&this._deliver(o)}_buildMoveInput(){let t=0,e=0;const n=this.keys;return(n.has("KeyD")||n.has("ArrowRight"))&&(t+=1),(n.has("KeyA")||n.has("ArrowLeft"))&&(t-=1),(n.has("KeyW")||n.has("ArrowUp"))&&(e+=1),(n.has("KeyS")||n.has("ArrowDown"))&&(e-=1),t+=this.joy.x,e+=-this.joy.y,{x:t,z:e}}_enterSurge(){this._setState("surge"),document.body.classList.add("surge"),this.audio.surgeWarn(),this.audio.towerBell(),this.world.ringBell(),this.showBanner("涨潮了！","钟声响了——往最高处亮着的钟楼跑，躲进去就安全",2.8,"danger"),this._inTowerZone()&&this._reachTower()}_findTarget(){let t=-1,e=l0;const n=this.player.pos.x,i=this.player.pos.z;for(const r of this.world.awaiting){if(this.deliveredSet.has(r.index))continue;const o=Math.hypot(n-r.doorPos.x,i-r.doorPos.z);o<e&&(e=o,t=r.index)}return t}_setTarget(t){if(this.targetIdx=t,this.el.prompt.classList.toggle("show",t>=0),this.el["btn-deliver"].classList.toggle("ready",t>=0&&this._active()),t>=0){const e=this.world.awaiting[t];this.world.setRing({x:e.ringPos.x,y:e.ringFloor,z:e.ringPos.z},this.animTime)}else this.world.setRing(null)}_deliver(t){const e=this.world.awaiting[t];if(!e||this.deliveredSet.has(t))return;this.deliveredSet.add(t);const n=this.gameClock;n-this.lastDeliverAt<=yl?this.comboCount+=1:this.comboCount=1,this.lastDeliverAt=n;const i=Math.min(this.comboCount-1,h0)*c0,r=wl+i;this.score+=r,this.nightDelivered+=1,this.runDelivered+=1,this.nightStats.letters+=wl,this.nightStats.combo+=i,this.nightStats.total+=r,this.audio.deliver(this.comboCount);const o=new U(this.player.pos.x,this.player.pos.y+1.22,this.player.pos.z),a=e.mailPos.clone();this.world.flyLetter(o,a,()=>{this.world.deliverVisual(t,this.animTime),this.audio.mailLand()},.42);const l=e.doorPos.clone().add(new U(0,.85,0));this._floatText(l,`+${r}`,this.comboCount>1?`连送 ×${this.comboCount}`:""),this._updateHud(!0),this.nightDelivered>=this.world.awaiting.length?this._beginClear():this._setTarget(this._findTarget())}_floatText(t,e,n="",i=!1){if($s.copy(t).project(this.camera),$s.z>1)return;const r=($s.x*.5+.5)*window.innerWidth,o=(-$s.y*.5+.5)*window.innerHeight,a=document.createElement("div");a.className="floater"+(i?" plain":""),a.style.left=`${r.toFixed(1)}px`,a.style.top=`${o.toFixed(1)}px`,a.innerHTML=`<b>${e}</b>${n?`<small>${n}</small>`:""}`,this.el.floaters.appendChild(a),setTimeout(()=>a.remove(),1600)}_beginClear(){this._setState("clear"),this.clearTimer=0;const t=Math.max(0,this.timeLeft),e=u0+Math.round(t)*d0;let n=!1;this.flames<Xs&&(this.flames+=1,n=!0),this.nightStats.full=e,this.nightStats.total+=e,this.nightStats.flameBack=n,this.score+=e,this._setTarget(-1),this.wet=0,this.el["wet-vignette"].style.opacity="0",this.audio.fullClear(),this.showBanner("满灯！",`全部 ${this.world.awaiting.length} 封都送到了 · 剩余 ${Math.ceil(t)} 秒`,1.9),this._buildHudLetters(),this._updateHud(!0),this._saveBest()}_updateClear(t){this.clearTimer+=t;const e=this._buildMoveInput(),n=this.player.update(t,e,this.cam.yaw,this.town,this.waterLevel,this.animTime);n.stepped&&this.audio.step(n.wading),this.clearTimer>=2&&this._showSummary(!0)}_endSurge(){if(this.timeLeft=0,this._setTarget(-1),this.deliverQueued=!1,this.inTower=this._inTowerZone(),this.sheltered=this.reachedTower||this.inTower,this.inTower&&(this.reachedTower=!0),this._setState("flooding"),this.floodTimer=0,this.wipeShown=!1,this.floodStartWater=this.waterLevel,this.wet=0,this.el["wet-vignette"].style.opacity="0",this._flashTowerChip(),this.sheltered)this.finalSweep=!1,this.audio.floodIn(),this.el["flood-wipe"].classList.add("show"),this.wipeShown=!0;else{this.finalSweep=!0,this.flames=Math.max(0,this.flames-1),this.comboCount=0,this.lastDeliverAt=-999,this.player.startSweep(),this.cam.shake=.85,this.audio.sweep(),this.audio.flameOut();const t=this.el["sweep-flash"];t.classList.remove("show"),t.offsetWidth,t.classList.add("show");for(const n of this.flameEls)n.classList.toggle("on",Number(n.dataset.i)<this.flames);const e=this.flameEls[this.flames];e&&e.classList.add("lost"),this.showBanner("没跑到钟楼！",this.flames>0?`被潮水卷走 · 熄了一盏灯油（还剩 ${this.flames} 盏）`:"灯油熄尽了…",2,"danger")}this._updateHud(!0)}_updateFlooding(t){this.floodTimer+=t;let e;this.finalSweep?(this.floodTimer>=1&&!this.wipeShown&&(this.wipeShown=!0,this.el["flood-wipe"].classList.add("show"),this.audio.floodIn()),e=pn((this.floodTimer-1)/1,0,1)):e=pn(this.floodTimer/1,0,1);const n=1-Math.pow(1-e,3);this.waterLevel=this.floodStartWater+(Cn-this.floodStartWater)*n,this.player.update(t,ns,this.cam.yaw,this.town,this.waterLevel,this.animTime);const i=this.finalSweep?2.2:1.3;this.floodTimer>=i&&(this.el["flood-wipe"].classList.remove("show"),this.wipeShown=!1,this.finalSweep&&this.flames<=0?this._gameOver():this._showSummary(!1))}_triggerSweep(){this.sweepTimer=0,this.sweepImmune=!0,this.sweepAnim=.95,this.deliverQueued=!1,this.player.startSweep(),this.cam.shake=.8,this._setTarget(-1),this.audio.sweep();const t=this.el["sweep-flash"];t.classList.remove("show"),t.offsetWidth,t.classList.add("show"),this.showBanner("被浪冲回码头！","快往山顶亮着的钟楼跑——没到钟楼就会被潮水卷走",2,"danger"),this._updateHud(!0)}_afterSweep(){if(this.sweepAnim=0,this.state==="flooding"||this.state==="gameover"||this.state==="summary")return;const t=kn(this.town,this.town.sx,this.town.sz);this.player.resetAt(t.x,t.z,lr),this._snapCameraToPlayer(),this.wet=0,this.el["wet-vignette"].style.opacity="0",this.reachedTower&&this.showBanner("回到码头","你已到过钟楼，潮水不会卷走你 · 抓紧送信或回钟楼",1.9,"blue")}_showSummary(t){this._setState("summary"),this.summaryTimer=0,this.summaryCleared=t,this.waterLevel=t?this.waterLevel:Cn,this._saveBest(),this.audio.summary();const e=this.nightStats,n=this.world.awaiting.length,i=this.el,r=!t&&this.sheltered;i["sum-kicker"].textContent=`第 ${this.night} 夜 · ${t?"满灯收工":r?"躲进钟楼":"没跑到钟楼"}`,i["sum-title"].textContent=t?`全部 ${n} 封都送到了！`:`送出了 ${this.nightDelivered} / ${n} 封`,i["sum-letters"].textContent=`+${e.letters}`,i["sum-combo"].textContent=`+${e.combo}`,i["sum-full"].textContent=`+${e.full}`,i["sum-total"].textContent=`+${e.total}`,i["sum-score"].textContent=this.score.toLocaleString("en-US"),i["sum-full-row"].style.opacity=e.full>0?"1":"0.42";let o="";if(t)o=(e.flameBack?"灯油回了一盏。":"")+"潮水退下去后，小镇会换一副模样。";else{const a=n-this.nightDelivered,l=r?"你躲进了钟楼，潮水没有卷走你。":"没跑到钟楼，被潮水卷走了——熄了一盏灯油。",c=a>0?this.nightDelivered===0?`一封也没送出去，还有 ${a} 封信被潮水带走了。`:`还有 ${a} 封信被潮水带走了。`:"";o=l+c+"下一夜路会全变。"}i["sum-note"].textContent=o,i["screen-summary"].classList.add("show")}_updateSummary(t){this.summaryTimer+=t,this._updateIdle(t),this.summaryTimer>=5.8&&this._beginNextNight()}_beginNextNight(){if(this.state!=="summary")return;this.audio.uiClick(),this.el["screen-summary"].classList.remove("show"),this._hideIntroCard(),this._setState("recede");const t=this.night+1;this.recede={phase:"cover",t:0,nextNight:t},this.cam.mode="overview",this.cam.orbitAngle=.72,this.el.curtain.classList.add("show"),this.el["flood-wipe"].classList.remove("show")}_updateRecede(t){const e=this.recede;if(e.t+=t,e.phase==="cover"){this.player.update(t,ns,this.cam.yaw,this.town,this.waterLevel,this.animTime),e.t>=.62&&(e.phase="drain",e.t=0,this._loadNight(e.nextNight,{water:Cn}),this.waterLevel=Cn,this.audio.recede(),this.audio.setTide(1),this.el.curtain.classList.remove("show"),this.cam.mode="overview",this.cam.orbitAngle=.72,this.showBanner("潮水退了",`小镇换了副模样 · 今晚 ${this.world.awaiting.length} 盏灯亮着`,2.3,"blue"));return}const i=Math.min(1,e.t/3.8),r=i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;this.waterLevel=Cn+(Ke-Cn)*r,this.player.update(t,ns,this.cam.yaw,this.town,this.waterLevel,this.animTime),i>=1&&(this.waterLevel=Ke,this.cam.mode="follow",this.cam.yaw=.3,this.cam.pitch=Qr,this.cam.zoom=to,this.cam.yawTween=null,this._setState("intro"),this.introTimer=0,this.showIntroCard(),this.audio.startNight(),this.audio.setTide(0),this._updateHud(!0))}_snapCameraToPlayer(){this._followCameraTarget(this.cam.pos,this.cam.look),this.cam.mode="follow",this.cam.inited=!0,this.cam.yawTween=null}_alignCameraToPlayer(){let t=this.player.yaw+Math.PI-this.cam.yaw;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;if(Math.abs(t)<.012){this.cam.yawTween=null;return}this.cam.yawTween={target:this.cam.yaw+t}}_gameOver(){this._setState("gameover"),this._saveBest(),this.audio.gameOver(),this._setTarget(-1),this._hideIntroCard(),this.el["go-night"].textContent=`第 ${this.night} 夜`,this.el["go-letters"].textContent=`${this.runDelivered} 封`,this.el["go-score"].textContent=this.score.toLocaleString("en-US"),this.el["go-best"].textContent=this.best.toLocaleString("en-US"),this.el["screen-gameover"].classList.add("show")}restartRun(){this.audio.resume(),this.audio.uiClick(),this._hideScreens(),this.el["screen-pause"].classList.remove("show"),this.state="intro",this.startRun()}_saveBest(){this.score>this.best&&(this.best=this.score,tg(this.best),this.el["hud-best"].textContent=this.best.toLocaleString("en-US"),this.el["title-best"].textContent=this.best.toLocaleString("en-US"))}togglePause(){if(this.state==="paused"){this.state=this.prevState,this.prevState=null,this._lastT=0,this.el["screen-pause"].classList.remove("show"),document.body.classList.toggle("playing",mn.has(this.state)),this.audio.resume();return}["intro","play","surge","clear"].includes(this.state)&&(this.prevState=this.state,this.state="paused",this.keys.clear(),this.joy.x=0,this.joy.y=0,this.el["joy-knob"].style.transform="translate(0px, 0px)",this.deliverQueued=!1,this._towerChipKey="",document.body.classList.remove("playing"),this.showBanner("","",.1),this.el["screen-pause"].classList.add("show"),this.audio.suspend(),this.audio.uiClick())}toggleMute(){this.muted=!this.muted,this.audio.setMuted(this.muted),this.el["btn-mute"].classList.toggle("muted",this.muted),ng(this.muted),this.audio.ctx&&this.audio.uiClick()}_aspectFactor(){const t=this.camera.aspect;return t<1?Math.min(1.72,.86+.58/t):1}_followCameraTarget(t,e){const n=this.cam,i=this.town?this.town.B:3,r=pn((n.pitch-.42)/(1.25-.42),0,1),o=r*r*(3-2*r),a=n.zoom*this._aspectFactor()*(i===4?1.16:1),l=(21.5+(8.5-21.5)*o)*a,c=(8.4+(23.5-8.4)*o)*a,h=(5.2+(1.2-5.2)*o)*(i===4?1.08:1)*a,u=(2+-1*o)*a,f=-Math.sin(n.yaw),p=-Math.cos(n.yaw),g=this.player.pos.x,x=this.player.pos.y,m=this.player.pos.z;e.set(g+f*u,x+h,m+p*u),t.set(g+f*u+Math.sin(n.yaw)*l,x+c,m+p*u+Math.cos(n.yaw)*l)}_updateCamera(t){const e=this.cam,n=this.camera,i=this._aspectFactor(),r=this.town?this.town.B:3;let o=1;if(e.mode==="title"){const h=(r===4?29:26.4)*e.zoom*i,u=e.orbitAngle+Math.sin(this.animTime*.075)*.24,f=n.aspect>1.15?-3.6:0,p=Math.cos(u),g=-Math.sin(u),x=p*f,m=g*f;qs.set(x+Math.sin(u)*Math.cos(.262)*h,2.7+Math.sin(.262)*h,m+Math.cos(u)*Math.cos(.262)*h),Ys.set(x,2.7,m),o=e.inited?1-Math.exp(-2.4*t):1}else if(e.mode==="overview"){const h=(r===4?28:23.5)*e.zoom*i,u=e.orbitAngle+Math.sin(this.animTime*.06)*.35;qs.set(Math.sin(u)*Math.cos(.86)*h,1.6+Math.sin(.86)*h,Math.cos(u)*Math.cos(.86)*h),Ys.set(0,2.2,-.8),o=e.inited?1-Math.exp(-2.6*t):1}else{if(e.yawTween){const l=e.yawTween.target-e.yaw;e.yaw+=l*(1-Math.exp(-10*t)),Math.abs(l)<.008&&(e.yaw=e.yawTween.target,e.yawTween=null)}this._followCameraTarget(qs,Ys),o=e.inited?1-Math.exp(-6.5*t):1}e.pos.lerp(qs,o),e.look.lerp(Ys,o),e.inited=!0;const a=e.mode==="title"||e.mode==="overview"?52:50;Math.abs(n.fov-a)>.02&&(n.fov+=(a-n.fov)*(1-Math.exp(-2.5*t)),n.updateProjectionMatrix()),n.position.copy(e.pos),e.shake>.01&&(n.position.x+=(Math.random()-.5)*e.shake*.8,n.position.y+=(Math.random()-.5)*e.shake*.5,n.position.z+=(Math.random()-.5)*e.shake*.8,e.shake*=Math.exp(-4.2*t)),n.lookAt(e.look)}_updateHud(t=!1){this.el.hud&&(this.el["hud-score"].textContent=this.score.toLocaleString("en-US"),this.el["hud-best"].textContent=this.best.toLocaleString("en-US"),this.envEls&&this.envEls.forEach((e,n)=>e.classList.toggle("done",n<this.nightDelivered)),this.flameEls&&this.flameEls.forEach((e,n)=>e.classList.toggle("on",n<this.flames)),this._hudKey="")}_updateHudFrame(){if(this.state==="title")return;const t=this.el["tide-card"],e=pn((this.waterLevel-Ke)/(Cn-Ke),0,1);let n="",i="低潮",r="";const o=this.state==="paused"?this.prevState:this.state;if(o==="intro")i="退潮",n=`退潮约 ${Math.round(this.lowDuration)} 秒`,r="calm";else if(o==="play"){const g=Math.max(0,this.timeLeft-this.surgeDuration);i="低潮",n=`退潮剩 ${J0(Math.ceil(g))}`,g<=10&&(r="warn")}else o==="surge"?(i="涨潮",n=`涨潮！${Math.ceil(this.timeLeft)} 秒`,r="surge"):o==="clear"?(i="满灯",n="全部送达！",r="calm"):o==="flooding"?(i="涨潮",n="潮水来了",r="surge"):o==="recede"&&(i="退潮",n="潮水正在退去…",r="calm");const a=`${n}|${i}|${r}`;a!==this._hudKey&&(this._hudKey=a,this.el["tide-label"].textContent=n,this.el["tide-phase"].textContent=i,t.classList.toggle("warn",r==="warn"),t.classList.toggle("surge",r==="surge"),t.classList.toggle("calm",r==="calm"));const l=Math.round(e*500)/500;l!==this._hudRatio&&(this._hudRatio=l,this.el["tide-fill"].style.transform=`scaleX(${Math.max(.015,l)})`,this.el["tide-marker"].style.left=`${(l*100).toFixed(1)}%`);let c="",h="",u=!0;o==="intro"||o==="play"?c="避难所 · 山顶钟楼":o==="surge"?this.reachedTower?(c="已在钟楼 · 潮水淹不到",h="safe"):(c="涨潮！快跑向钟楼",h="alert"):o==="clear"?(c="满灯收工 · 不用躲了",h="safe"):o==="flooding"?this.sheltered?(c="钟楼里 · 安全",h="safe"):(c="没跑到钟楼 · 被卷走了",h="alert"):u=!1;const f=u?`${c}|${h}`:"hide";if(f!==this._towerChipKey){this._towerChipKey=f;const g=this.el["tower-chip"];g.classList.toggle("show",u),g.classList.toggle("alert",h==="alert"),g.classList.toggle("safe",h==="safe"),this.el["tower-chip-text"].textContent=u?c:""}const p=this.comboCount>=2&&(o==="play"||o==="surge")&&this.gameClock-this.lastDeliverAt<=yl;if(this.el["combo-pill"].classList.toggle("show",p),p){const g=`连送 ×${this.comboCount}`;this.el["combo-pill"].textContent!==g&&(this.el["combo-pill"].textContent=g)}this.audio.ctx&&Math.abs(e-this._lastAudioTide)>.03&&(this._lastAudioTide=e,this.audio.setTide(e))}_flashTowerChip(){this._towerChipKey=""}showBanner(t,e="",n=2,i=""){const r=this.el.banner;if(!t){r.classList.remove("show");return}this.el["banner-title"].textContent=t,this.el["banner-sub"].textContent=e||"",r.classList.remove("danger","blue"),i&&r.classList.add(i),r.classList.add("show"),clearTimeout(this._bannerTimer),this._bannerTimer=setTimeout(()=>r.classList.remove("show"),n*1e3)}showIntroCard(){const t=this.world.awaiting.length;this.el["intro-night"].textContent=`第 ${this.night} 夜`,this.el["intro-sub"].innerHTML=`今晚 ${t} 封信 · 退潮约 ${Math.round(this.lowDuration)} 秒 · <b class="intro-surge">今晚涨潮 ${this.surgeDuration} 秒</b>`,this.el["intro-card"].classList.add("show")}_hideIntroCard(){this.el["intro-card"].classList.remove("show")}_showHint(t,e=8){const n=this.el.hint;n.textContent=t,n.classList.add("show"),clearTimeout(this._hintTimer),this._hintTimer=setTimeout(()=>n.classList.remove("show"),e*1e3)}_bindEvents(){const t=(d,v)=>{const y=this.el[d]||io(d);y.addEventListener("click",M=>{M.preventDefault(),v(),y.blur&&y.blur()})};t("btn-start",()=>this.startRun()),t("btn-next",()=>this._beginNextNight()),t("btn-restart",()=>this.restartRun()),t("btn-resume",()=>this.togglePause()),t("btn-quit",()=>this.restartRun()),t("btn-pause",()=>this.togglePause()),t("btn-mute",()=>this.toggleMute()),window.addEventListener("keydown",d=>{const v=d.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(v)&&d.preventDefault(),!d.repeat){if(this.keys.add(v),v==="KeyM"){this.toggleMute();return}if(v==="Escape"||v==="KeyP"){this.togglePause();return}(v==="KeyE"||v==="Space"||v==="Enter")&&(this.state==="title"?v!=="KeyE"&&this.startRun():this.state==="summary"?this._beginNextNight():this.state==="gameover"?this.restartRun():this.state==="intro"||this.state==="play"||this.state==="surge"?this.deliverQueued=!0:this.state==="paused"&&v==="Enter"&&this.togglePause())}}),window.addEventListener("keyup",d=>{this.keys.delete(d.code)}),window.addEventListener("blur",()=>{this.keys.clear(),mn.has(this.state)&&this.togglePause()}),document.addEventListener("visibilitychange",()=>{document.hidden&&mn.has(this.state)&&this.togglePause()});const e=this.canvas,n=new Map,i=()=>{const d=[...n.values()];return Math.max(10,Math.hypot(d[0].x-d[1].x,d[0].y-d[1].y))};e.addEventListener("contextmenu",d=>d.preventDefault()),e.addEventListener("pointerdown",d=>{if(!(d.pointerType==="mouse"&&d.button!==0&&d.button!==2)&&mn.has(this.state)){this.cam.yawTween=null,n.set(d.pointerId,{x:d.clientX,y:d.clientY});try{e.setPointerCapture(d.pointerId)}catch{}n.size===1?(this.drag={id:d.pointerId,x:d.clientX,y:d.clientY},document.body.classList.add("dragging")):n.size===2&&(this.drag=null,this.pinch={dist:i(),zoom:this.cam.zoom})}}),e.addEventListener("pointermove",d=>{const v=n.get(d.pointerId);if(v){if(v.x=d.clientX,v.y=d.clientY,n.size>=2&&this.pinch){this.cam.zoom=pn(this.pinch.zoom*(this.pinch.dist/i()),.6,1.5);return}if(this.drag&&d.pointerId===this.drag.id){const y=d.clientX-this.drag.x,M=d.clientY-this.drag.y;this.drag.x=d.clientX,this.drag.y=d.clientY,this.cam.yaw-=y*.0055,this.cam.pitch=pn(this.cam.pitch+M*.0042,.42,1.25)}}});const r=d=>{if(n.has(d.pointerId))if(n.delete(d.pointerId),n.size<2&&(this.pinch=null),n.size===1){const[v,y]=[...n.entries()][0];this.drag={id:v,x:y.x,y:y.y}}else n.size===0&&(this.drag=null,document.body.classList.remove("dragging"))};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("wheel",d=>{mn.has(this.state)&&(d.preventDefault(),this.cam.zoom=pn(this.cam.zoom*(1+d.deltaY*8e-4),.6,1.5))},{passive:!1});const o=this.el["joy-zone"],a=this.el["joy-base"],l=this.el["joy-knob"];let c=null,h={x:0,y:0};const u=d=>{let v=d.clientX-h.x,y=d.clientY-h.y;const M=Math.hypot(v,y),A=42;M>A&&(v*=A/M,y*=A/M),l.style.transform=`translate(${v.toFixed(1)}px, ${y.toFixed(1)}px)`,this.joy.x=v/A,this.joy.y=y/A};o.addEventListener("pointerdown",d=>{if(!mn.has(this.state))return;d.preventDefault(),d.stopPropagation(),c=d.pointerId;const v=a.getBoundingClientRect();h={x:v.left+v.width/2,y:v.top+v.height/2};try{o.setPointerCapture(d.pointerId)}catch{}u(d)}),o.addEventListener("pointermove",d=>{d.pointerId===c&&(d.preventDefault(),u(d))});const f=d=>{d.pointerId===c&&(c=null,this.joy.x=0,this.joy.y=0,l.style.transform="translate(0px, 0px)")};o.addEventListener("pointerup",f),o.addEventListener("pointercancel",f),this.el["btn-deliver"].addEventListener("pointerdown",d=>{d.preventDefault(),d.stopPropagation(),mn.has(this.state)&&this.targetIdx>=0&&(this.deliverQueued=!0)});const p=this.el["btn-cam"];let g=null,x=null;p.addEventListener("pointerdown",d=>{if(mn.has(this.state)){d.preventDefault(),d.stopPropagation(),g=d.pointerId,x={x:d.clientX,yaw:this.cam.yaw,moved:!1,t:performance.now()},this.cam.yawTween=null,p.classList.add("active");try{p.setPointerCapture(d.pointerId)}catch{}}}),p.addEventListener("pointermove",d=>{if(d.pointerId!==g||!x)return;d.preventDefault();const v=d.clientX-x.x;Math.abs(v)>5&&(x.moved=!0),x.moved&&(this.cam.yaw=x.yaw-v*.0042)});const m=d=>{if(d.pointerId!==g)return;p.classList.remove("active");const v=x;g=null,x=null,v&&!v.moved&&performance.now()-v.t<500&&this._alignCameraToPlayer()};p.addEventListener("pointerup",m),p.addEventListener("pointercancel",d=>{d.pointerId===g&&(p.classList.remove("active"),g=null,x=null)}),window.addEventListener("resize",()=>{const d=window.innerWidth,v=window.innerHeight;this.renderer.setPixelRatio((this.lowFx?1:Math.min(window.devicePixelRatio||1,2))*this.resScale),this.renderer.setSize(d,v),this.camera.aspect=d/v,this.camera.updateProjectionMatrix(),this.state==="paused"&&this.renderer.render(this.scene,this.camera)})}_makeDebug(){const t=this;this.debug={snapshot(){const e=t.town.tower;return{state:t.state,night:t.night,score:t.score,best:t.best,flames:t.flames,timeLeft:t.timeLeft,lowDuration:t.lowDuration,surgeDuration:t.surgeDuration,waterLevel:t.waterLevel,nightDelivered:t.nightDelivered,totalLetters:t.world.awaiting.length,targetIdx:t.targetIdx,delivered:[...t.deliveredSet],comboCount:t.comboCount,reachedTower:t.reachedTower,inTower:t.inTower,sheltered:t.sheltered,finalSweep:t.finalSweep,player:{x:t.player.pos.x,y:t.player.pos.y,z:t.player.pos.z,tileX:t.player.tileX,tileZ:t.player.tileZ,depth:t.player.depth,wading:t.player.wading},camYaw:t.cam.yaw,camPitch:t.cam.pitch,camZoom:t.cam.zoom,camMode:t.cam.mode,camYawTween:t.cam.yawTween?t.cam.yawTween.target:null,obstacleCount:t.town.obstacles.length,surgeHold:t.surgeHold,surgeRise:t.surgeRise,playerYaw:t.player.yaw,farRocks:(t.world.farRocks||[]).map(n=>({x:+n.x.toFixed(2),z:+n.z.toFixed(2),r:+n.r.toFixed(2)})),sceneEdge:t.town.N*2.2/2,tower:{x:e.wx,z:e.wz,tx:e.x,tz:e.z,floor:e.floor,plazaFloor:e.plazaFloor},fadingHouses:t.world.houseStates.filter(n=>n.alpha<.9).map(n=>({id:n.id,alpha:n.alpha,houseX:n.x,houseZ:n.z})),houseCount:t.world.houseStates.length,anomalies:t.town.awaiting.map(n=>({i:n.index,x:n.x,z:n.z,doorX:n.doorTile.x,doorZ:n.doorTile.z,floor:n.floor,tier:n.house.tier,ring:(()=>{const i=t.world.awaiting[n.index];return{x:i.ringPos.x,z:i.ringPos.z,doorWX:i.doorPos.x,doorWZ:i.doorPos.z,y:i.ringFloor}})()})),start:{x:kn(t.town,t.town.sx,t.town.sz).x,z:kn(t.town,t.town.sx,t.town.sz).z,tx:t.town.sx,tz:t.town.sz},townSeed:t.town.seed}},teleport(e,n,i=null){const r=rs(t.town,e,n),o=se(t.town,r.x,r.z),a=i??(o&&Ae(o.kind)?o.floor:0);t.player.resetAt(e,n,a),t.player.yaw=Math.PI,t.sweepAnim=0,t._snapCameraToPlayer()},teleportToAwaiting(e,n=.55){const i=t.world.awaiting[e],r=i.ringPos.x-i.doorPos.x,o=i.ringPos.z-i.doorPos.z,a=Math.hypot(r,o)||1;this.teleport(i.ringPos.x+r/a*n,i.ringPos.z+o/a*n,i.ringFloor)},teleportToTower(){const e=t.town.tower,n=kn(t.town,e.x,e.z+1);this.teleport(n.x,n.z,er)},skipIntro(){t.state==="intro"&&(t.introTimer=2.2)},setTimeLeft(e){t.timeLeft=e,t.gameClock=100},setScore(e){t.score=e,t._updateHud(!0)},deliver(){t.targetIdx>=0&&(t.deliverQueued=!0)},forceSweep(){t._triggerSweep()},failTide(){["intro","play","surge"].includes(t.state)&&(t.state!=="surge"&&(t.timeLeft=t.surgeDuration,t._enterSurge()),t.timeLeft=1,t.sweepImmune=!0,t.sweepAnim=0)},skipSummary(){t.summaryTimer=99},fastForward(e){t.timeLeft=Math.max(.01,t.timeLeft-e)},jumpNight(e){t._active()&&(t.night=Math.max(1,e-1),t._setState("summary"),t._beginNextNight())},setRes(e){t.resScale=e,t.renderer.setPixelRatio((t.lowFx?1:Math.min(window.devicePixelRatio||1,2))*e),t.renderer.setSize(window.innerWidth,window.innerHeight)},pauseRender(){t.renderPaused=!0},resumeRender(){t.renderPaused=!1,t._lastT=0}}}}async function rg(){try{await Promise.race([document.fonts.load('700 84px "LXGW WenKai Lite"',"邮潮汐"),new Promise(t=>setTimeout(t,900))])}catch{}const s=new sg;window.__tide=s,window.__tideReady=!0}rg();
