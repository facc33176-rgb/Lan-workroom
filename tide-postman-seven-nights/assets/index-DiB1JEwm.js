(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Ba="180",Yh=0,fl=1,$h=2,Gc=1,Vc=2,zn=3,ei=0,qe=1,Ae=2,jn=0,ji=1,ge=2,dl=3,pl=4,Zh=5,vi=100,Kh=101,Jh=102,jh=103,Qh=104,tu=200,eu=201,nu=202,iu=203,Yo=204,$o=205,su=206,ru=207,ou=208,au=209,lu=210,cu=211,hu=212,uu=213,fu=214,Zo=0,Ko=1,Jo=2,es=3,jo=4,Qo=5,ta=6,ea=7,Wc=0,du=1,pu=2,Qn=0,mu=1,gu=2,_u=3,Xc=4,xu=5,vu=6,Mu=7,qc=300,ns=301,is=302,na=303,ia=304,Xr=306,zs=1e3,Si=1001,sa=1002,Ye=1003,yu=1004,js=1005,bn=1006,jr=1007,wi=1008,An=1009,Yc=1010,$c=1011,Os=1012,ka=1013,Ti=1014,xn=1015,Ys=1016,Ha=1017,Ga=1018,Bs=1020,Zc=35902,Kc=35899,Jc=1021,jc=1022,vn=1023,ks=1026,Hs=1027,qr=1028,Va=1029,Qc=1030,Wa=1031,Xa=1033,Lr=33776,Dr=33777,Ir=33778,Ur=33779,ra=35840,oa=35841,aa=35842,la=35843,ca=36196,ha=37492,ua=37496,fa=37808,da=37809,pa=37810,ma=37811,ga=37812,_a=37813,xa=37814,va=37815,Ma=37816,ya=37817,Sa=37818,wa=37819,ba=37820,Ta=37821,Ea=36492,Aa=36494,Ra=36495,Ca=36283,Pa=36284,La=36285,Da=36286,Su=3200,th=3201,eh=0,wu=1,$n="",Ke="srgb",ss="srgb-linear",Or="linear",ue="srgb",Li=7680,ml=519,bu=512,Tu=513,Eu=514,nh=515,Au=516,Ru=517,Cu=518,Pu=519,Ia=35044,Lu=35048,gl="300 es",Tn=2e3,Br=2001;class ls{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _l=1234567;const Ps=Math.PI/180,Gs=180/Math.PI;function En(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[s&255]+Fe[s>>8&255]+Fe[s>>16&255]+Fe[s>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function Jt(s,t,e){return Math.max(t,Math.min(e,s))}function qa(s,t){return(s%t+t)%t}function Du(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Iu(s,t,e){return s!==t?(e-s)/(t-s):0}function Ls(s,t,e){return(1-e)*s+e*t}function Uu(s,t,e,n){return Ls(s,t,1-Math.exp(-e*n))}function Nu(s,t=1){return t-Math.abs(qa(s,t*2)-t)}function Fu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function zu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Ou(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Bu(s,t){return s+Math.random()*(t-s)}function ku(s){return s*(.5-Math.random())}function Hu(s){s!==void 0&&(_l=s);let t=_l+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gu(s){return s*Ps}function Vu(s){return s*Gs}function Wu(s){return(s&s-1)===0&&s!==0}function Xu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function qu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Yu(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*m,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*m,a*c);break;case"ZYZ":s.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function gn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ce(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Qr={DEG2RAD:Ps,RAD2DEG:Gs,generateUUID:En,clamp:Jt,euclideanModulo:qa,mapLinear:Du,inverseLerp:Iu,lerp:Ls,damp:Uu,pingpong:Nu,smoothstep:Fu,smootherstep:zu,randInt:Ou,randFloat:Bu,randFloatSpread:ku,seededRandom:Hu,degToRad:Gu,radToDeg:Vu,isPowerOfTwo:Wu,ceilPowerOfTwo:Xu,floorPowerOfTwo:qu,setQuaternionFromProperEuler:Yu,normalize:ce,denormalize:gn};class pt{constructor(t=0,e=0){pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ni{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==m){let g=1-a;const p=l*f+c*d+h*m+u*_,w=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const R=Math.sqrt(x),A=Math.atan2(R,p*w);g=Math.sin(g*A)/R,a=Math.sin(a*A)/R}const v=a*w;if(l=l*g+f*v,c=c*g+d*v,h=h*g+m*v,u=u*g+_*v,g===1-a){const R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return to.copy(this).projectOnVector(t),this.sub(to)}reflect(t){return this.sub(to.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const to=new D,xl=new ni;class $t{constructor(t,e,n,i,r,o,a,l,c){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],_=i[0],g=i[3],p=i[6],w=i[1],x=i[4],v=i[7],R=i[2],A=i[5],E=i[8];return r[0]=o*_+a*w+l*R,r[3]=o*g+a*x+l*A,r[6]=o*p+a*v+l*E,r[1]=c*_+h*w+u*R,r[4]=c*g+h*x+u*A,r[7]=c*p+h*v+u*E,r[2]=f*_+d*w+m*R,r[5]=f*g+d*x+m*A,r[8]=f*p+d*v+m*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=f*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(eo.makeScale(t,e)),this}rotate(t){return this.premultiply(eo.makeRotation(-t)),this}translate(t,e){return this.premultiply(eo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const eo=new $t;function ih(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function kr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function $u(){const s=kr("canvas");return s.style.display="block",s}const vl={};function Vs(s){s in vl||(vl[s]=!0,console.warn(s))}function Zu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Ml=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ku(){const s={enabled:!0,workingColorSpace:ss,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(i.r=kn(i.r),i.g=kn(i.g),i.b=kn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(i.r=Qi(i.r),i.g=Qi(i.g),i.b=Qi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$n?Or:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Vs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Vs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ss]:{primaries:t,whitePoint:n,transfer:Or,toXYZ:Ml,fromXYZ:yl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:Ml,fromXYZ:yl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),s}const oe=Ku();function kn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Qi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Di;class Ju{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Di===void 0&&(Di=kr("canvas")),Di.width=t.width,Di.height=t.height;const i=Di.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Di}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=kr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=kn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(kn(e[n]/255)*255):e[n]=kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ju=0;class Ya{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=En(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(no(i[o].image)):r.push(no(i[o]))}else r=no(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function no(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ju.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qu=0;const io=new D;class Be extends ls{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,n=Si,i=Si,r=bn,o=wi,a=vn,l=An,c=Be.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=En(),this.name="",this.source=new Ya(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(io).x}get height(){return this.source.getSize(io).y}get depth(){return this.source.getSize(io).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zs:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case sa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zs:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case sa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=qc;Be.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,i=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,v=(d+1)/2,R=(p+1)/2,A=(h+f)/4,E=(u+_)/4,L=(m+g)/4;return x>v&&x>R?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=A/n,r=E/n):v>R?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=A/i,r=L/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=E/r,i=L/r),this.set(n,i,r,e),this}let w=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(u-_)/w,this.z=(f-h)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class tf extends ls{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new Be(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ya(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ei extends tf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class sh extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ef extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ri{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fn):fn.fromBufferAttribute(r,o),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qs.copy(n.boundingBox)),Qs.applyMatrix4(t.matrixWorld),this.union(Qs)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(us),tr.subVectors(this.max,us),Ii.subVectors(t.a,us),Ui.subVectors(t.b,us),Ni.subVectors(t.c,us),Hn.subVectors(Ui,Ii),Gn.subVectors(Ni,Ui),oi.subVectors(Ii,Ni);let e=[0,-Hn.z,Hn.y,0,-Gn.z,Gn.y,0,-oi.z,oi.y,Hn.z,0,-Hn.x,Gn.z,0,-Gn.x,oi.z,0,-oi.x,-Hn.y,Hn.x,0,-Gn.y,Gn.x,0,-oi.y,oi.x,0];return!so(e,Ii,Ui,Ni,tr)||(e=[1,0,0,0,1,0,0,0,1],!so(e,Ii,Ui,Ni,tr))?!1:(er.crossVectors(Hn,Gn),e=[er.x,er.y,er.z],so(e,Ii,Ui,Ni,tr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ln=[new D,new D,new D,new D,new D,new D,new D,new D],fn=new D,Qs=new Ri,Ii=new D,Ui=new D,Ni=new D,Hn=new D,Gn=new D,oi=new D,us=new D,tr=new D,er=new D,ai=new D;function so(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ai.fromArray(s,r);const a=i.x*Math.abs(ai.x)+i.y*Math.abs(ai.y)+i.z*Math.abs(ai.z),l=t.dot(ai),c=e.dot(ai),h=n.dot(ai);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const nf=new Ri,fs=new D,ro=new D;class Ci{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):nf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fs.subVectors(t,this.center);const e=fs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(fs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ro.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fs.copy(t.center).add(ro)),this.expandByPoint(fs.copy(t.center).sub(ro))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Dn=new D,oo=new D,nr=new D,Vn=new D,ao=new D,ir=new D,lo=new D;class $a{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){oo.copy(t).add(e).multiplyScalar(.5),nr.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub(oo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(nr),a=Vn.dot(this.direction),l=-Vn.dot(nr),c=Vn.lengthSq(),h=Math.abs(1-o*o);let u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(oo).addScaledVector(nr,f),d}intersectSphere(t,e){Dn.subVectors(t.center,this.origin);const n=Dn.dot(this.direction),i=Dn.dot(Dn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,n,i,r){ao.subVectors(e,t),ir.subVectors(n,t),lo.crossVectors(ao,ir);let o=this.direction.dot(lo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vn.subVectors(this.origin,t);const l=a*this.direction.dot(ir.crossVectors(Vn,ir));if(l<0)return null;const c=a*this.direction.dot(ao.cross(Vn));if(c<0||l+c>o)return null;const h=-a*Vn.dot(lo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ee{constructor(t,e,n,i,r,o,a,l,c,h,u,f,d,m,_,g){ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,f,d,m,_,g)}set(t,e,n,i,r,o,a,l,c,h,u,f,d,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ee().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Fi.setFromMatrixColumn(t,0).length(),r=1/Fi.setFromMatrixColumn(t,1).length(),o=1/Fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,m=c*h,_=c*u;e[0]=f+_*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,m=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-_*u}else if(t.order==="XZY"){const f=o*l,d=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sf,t,rf)}lookAt(t,e,n){const i=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Wn.crossVectors(n,tn),Wn.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Wn.crossVectors(n,tn)),Wn.normalize(),sr.crossVectors(tn,Wn),i[0]=Wn.x,i[4]=sr.x,i[8]=tn.x,i[1]=Wn.y,i[5]=sr.y,i[9]=tn.y,i[2]=Wn.z,i[6]=sr.z,i[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],_=n[6],g=n[10],p=n[14],w=n[3],x=n[7],v=n[11],R=n[15],A=i[0],E=i[4],L=i[8],S=i[12],y=i[1],P=i[5],N=i[9],F=i[13],X=i[2],G=i[6],V=i[10],$=i[14],W=i[3],tt=i[7],at=i[11],rt=i[15];return r[0]=o*A+a*y+l*X+c*W,r[4]=o*E+a*P+l*G+c*tt,r[8]=o*L+a*N+l*V+c*at,r[12]=o*S+a*F+l*$+c*rt,r[1]=h*A+u*y+f*X+d*W,r[5]=h*E+u*P+f*G+d*tt,r[9]=h*L+u*N+f*V+d*at,r[13]=h*S+u*F+f*$+d*rt,r[2]=m*A+_*y+g*X+p*W,r[6]=m*E+_*P+g*G+p*tt,r[10]=m*L+_*N+g*V+p*at,r[14]=m*S+_*F+g*$+p*rt,r[3]=w*A+x*y+v*X+R*W,r[7]=w*E+x*P+v*G+R*tt,r[11]=w*L+x*N+v*V+R*at,r[15]=w*S+x*F+v*$+R*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+_*(+e*l*d-e*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],_=t[13],g=t[14],p=t[15],w=u*g*c-_*f*c+_*l*d-a*g*d-u*l*p+a*f*p,x=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,v=h*_*c-m*u*c+m*a*d-o*_*d-h*a*p+o*u*p,R=m*u*l-h*_*l-m*a*f+o*_*f+h*a*g-o*u*g,A=e*w+n*x+i*v+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/A;return t[0]=w*E,t[1]=(_*f*r-u*g*r-_*i*d+n*g*d+u*i*p-n*f*p)*E,t[2]=(a*g*r-_*l*r+_*i*c-n*g*c-a*i*p+n*l*p)*E,t[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*E,t[4]=x*E,t[5]=(h*g*r-m*f*r+m*i*d-e*g*d-h*i*p+e*f*p)*E,t[6]=(m*l*r-o*g*r-m*i*c+e*g*c+o*i*p-e*l*p)*E,t[7]=(o*f*r-h*l*r+h*i*c-e*f*c-o*i*d+e*l*d)*E,t[8]=v*E,t[9]=(m*u*r-h*_*r-m*n*d+e*_*d+h*n*p-e*u*p)*E,t[10]=(o*_*r-m*a*r+m*n*c-e*_*c-o*n*p+e*a*p)*E,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*E,t[12]=R*E,t[13]=(h*_*i-m*u*i+m*n*f-e*_*f-h*n*g+e*u*g)*E,t[14]=(m*a*i-o*_*i-m*n*l+e*_*l+o*n*g-e*a*g)*E,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*E,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,_=o*h,g=o*u,p=a*u,w=l*c,x=l*h,v=l*u,R=n.x,A=n.y,E=n.z;return i[0]=(1-(_+p))*R,i[1]=(d+v)*R,i[2]=(m-x)*R,i[3]=0,i[4]=(d-v)*A,i[5]=(1-(f+p))*A,i[6]=(g+w)*A,i[7]=0,i[8]=(m+x)*E,i[9]=(g-w)*E,i[10]=(1-(f+_))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Fi.set(i[0],i[1],i[2]).length();const o=Fi.set(i[4],i[5],i[6]).length(),a=Fi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],dn.copy(this);const c=1/r,h=1/o,u=1/a;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,e.setFromRotationMatrix(dn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Tn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===Tn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Br)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Tn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===Tn)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Br)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Fi=new D,dn=new ee,sf=new D(0,0,0),rf=new D(1,1,1),Wn=new D,sr=new D,tn=new D,Sl=new ee,wl=new ni;class an{constructor(t=0,e=0,n=0,i=an.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wl.setFromEuler(this),this.setFromQuaternion(wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}an.DEFAULT_ORDER="XYZ";class rh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let of=0;const bl=new D,zi=new ni,In=new ee,rr=new D,ds=new D,af=new D,lf=new ni,Tl=new D(1,0,0),El=new D(0,1,0),Al=new D(0,0,1),Rl={type:"added"},cf={type:"removed"},Oi={type:"childadded",child:null},co={type:"childremoved",child:null};class Te extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=En(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new D,e=new an,n=new ni,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ee},normalMatrix:{value:new $t}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.multiply(zi),this}rotateOnWorldAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.premultiply(zi),this}rotateX(t){return this.rotateOnAxis(Tl,t)}rotateY(t){return this.rotateOnAxis(El,t)}rotateZ(t){return this.rotateOnAxis(Al,t)}translateOnAxis(t,e){return bl.copy(t).applyQuaternion(this.quaternion),this.position.add(bl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tl,t)}translateY(t){return this.translateOnAxis(El,t)}translateZ(t){return this.translateOnAxis(Al,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?rr.copy(t):rr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(ds,rr,this.up):In.lookAt(rr,ds,this.up),this.quaternion.setFromRotationMatrix(In),i&&(In.extractRotation(i.matrixWorld),zi.setFromRotationMatrix(In),this.quaternion.premultiply(zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rl),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cf),co.child=t,this.dispatchEvent(co),co.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rl),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,t,af),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,lf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Te.DEFAULT_UP=new D(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pn=new D,Un=new D,ho=new D,Nn=new D,Bi=new D,ki=new D,Cl=new D,uo=new D,fo=new D,po=new D,mo=new fe,go=new fe,_o=new fe;class un{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),pn.subVectors(t,e),i.cross(pn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){pn.subVectors(i,e),Un.subVectors(n,e),ho.subVectors(t,e);const o=pn.dot(pn),a=pn.dot(Un),l=pn.dot(ho),c=Un.dot(Un),h=Un.dot(ho),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Nn.x),l.addScaledVector(o,Nn.y),l.addScaledVector(a,Nn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return mo.setScalar(0),go.setScalar(0),_o.setScalar(0),mo.fromBufferAttribute(t,e),go.fromBufferAttribute(t,n),_o.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(mo,r.x),o.addScaledVector(go,r.y),o.addScaledVector(_o,r.z),o}static isFrontFacing(t,e,n,i){return pn.subVectors(n,e),Un.subVectors(t,e),pn.cross(Un).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),pn.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return un.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Bi.subVectors(i,n),ki.subVectors(r,n),uo.subVectors(t,n);const l=Bi.dot(uo),c=ki.dot(uo);if(l<=0&&c<=0)return e.copy(n);fo.subVectors(t,i);const h=Bi.dot(fo),u=ki.dot(fo);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Bi,o);po.subVectors(t,r);const d=Bi.dot(po),m=ki.dot(po);if(m>=0&&d<=m)return e.copy(r);const _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(ki,a);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Cl.subVectors(r,i),a=(u-h)/(u-h+(d-m)),e.copy(i).addScaledVector(Cl,a);const p=1/(g+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(Bi,o).addScaledVector(ki,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},or={h:0,s:0,l:0};function xo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=oe.workingColorSpace){if(t=qa(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=xo(o,r,t+1/3),this.g=xo(o,r,t),this.b=xo(o,r,t-1/3)}return oe.colorSpaceToWorking(this,i),this}setStyle(t,e=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){const n=oh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}copyLinearToSRGB(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return oe.workingToColorSpace(ze.copy(this),t),Math.round(Jt(ze.r*255,0,255))*65536+Math.round(Jt(ze.g*255,0,255))*256+Math.round(Jt(ze.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(ze.copy(this),e);const n=ze.r,i=ze.g,r=ze.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Ke){oe.workingToColorSpace(ze.copy(this),t);const e=ze.r,n=ze.g,i=ze.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(or);const n=Ls(Xn.h,or.h,e),i=Ls(Xn.s,or.s,e),r=Ls(Xn.l,or.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new zt;zt.NAMES=oh;let hf=0;class ii extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=En(),this.name="",this.type="Material",this.blending=ji,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yo,this.blendDst=$o,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ml,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yo&&(n.blendSrc=this.blendSrc),this.blendDst!==$o&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ml&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Me extends ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ee=new D,ar=new pt;let uf=0;class we{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ia,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ar.fromBufferAttribute(this,e),ar.applyMatrix3(t),this.setXY(e,ar.x,ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ia&&(t.usage=this.usage),t}}class ah extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class lh extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ne extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ff=0;const hn=new ee,vo=new Te,Hi=new D,en=new Ri,ps=new Ri,De=new D;class _e extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=En(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ih(t)?lh:ah)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return vo.lookAt(t),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ps.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(en.min,ps.min),en.expandByPoint(De),De.addVectors(en.max,ps.max),en.expandByPoint(De)):(en.expandByPoint(ps.min),en.expandByPoint(ps.max))}en.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)De.fromBufferAttribute(a,c),l&&(Hi.fromBufferAttribute(t,c),De.add(Hi)),i=Math.max(i,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new D,l[L]=new D;const c=new D,h=new D,u=new D,f=new pt,d=new pt,m=new pt,_=new D,g=new D;function p(L,S,y){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,y),h.sub(c),u.sub(c),d.sub(f),m.sub(f);const P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(P),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(P),a[L].add(_),a[S].add(_),a[y].add(_),l[L].add(g),l[S].add(g),l[y].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,S=w.length;L<S;++L){const y=w[L],P=y.start,N=y.count;for(let F=P,X=P+N;F<X;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const x=new D,v=new D,R=new D,A=new D;function E(L){R.fromBufferAttribute(i,L),A.copy(R);const S=a[L];x.copy(S),x.sub(R.multiplyScalar(R.dot(S))).normalize(),v.crossVectors(A,S);const P=v.dot(l[L])<0?-1:1;o.setXYZW(L,x.x,x.y,x.z,P)}for(let L=0,S=w.length;L<S;++L){const y=w[L],P=y.start,N=y.count;for(let F=P,X=P+N;F<X;F+=3)E(t.getX(F+0)),E(t.getX(F+1)),E(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new we(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pl=new ee,li=new $a,lr=new Ci,Ll=new D,cr=new D,hr=new D,ur=new D,Mo=new D,fr=new D,Dl=new D,dr=new D;class At extends Te{constructor(t=new _e,e=new Me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){fr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Mo.fromBufferAttribute(u,t),o?fr.addScaledVector(Mo,h):fr.addScaledVector(Mo.sub(e),h))}e.add(fr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(r),li.copy(t.ray).recast(t.near),!(lr.containsPoint(li.origin)===!1&&(li.intersectSphere(lr,Ll)===null||li.origin.distanceToSquared(Ll)>(t.far-t.near)**2))&&(Pl.copy(r).invert(),li.copy(t.ray).applyMatrix4(Pl),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,li)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=o[g.materialIndex],w=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=w,R=x;v<R;v+=3){const A=a.getX(v),E=a.getX(v+1),L=a.getX(v+2);i=pr(this,p,t,n,c,h,u,A,E,L),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const w=a.getX(g),x=a.getX(g+1),v=a.getX(g+2);i=pr(this,o,t,n,c,h,u,w,x,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=o[g.materialIndex],w=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=w,R=x;v<R;v+=3){const A=v,E=v+1,L=v+2;i=pr(this,p,t,n,c,h,u,A,E,L),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const w=g,x=g+1,v=g+2;i=pr(this,o,t,n,c,h,u,w,x,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function df(s,t,e,n,i,r,o,a){let l;if(t.side===qe?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===ei,a),l===null)return null;dr.copy(a),dr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(dr);return c<e.near||c>e.far?null:{distance:c,point:dr.clone(),object:s}}function pr(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,cr),s.getVertexPosition(l,hr),s.getVertexPosition(c,ur);const h=df(s,t,e,n,cr,hr,ur,Dl);if(h){const u=new D;un.getBarycoord(Dl,cr,hr,ur,u),i&&(h.uv=un.getInterpolatedAttribute(i,a,l,c,u,new pt)),r&&(h.uv1=un.getInterpolatedAttribute(r,a,l,c,u,new pt)),o&&(h.normal=un.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new D,materialIndex:0};un.getNormal(cr,hr,ur,f.normal),h.face=f,h.barycoord=u}return h}class Re extends _e{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function m(_,g,p,w,x,v,R,A,E,L,S){const y=v/E,P=R/L,N=v/2,F=R/2,X=A/2,G=E+1,V=L+1;let $=0,W=0;const tt=new D;for(let at=0;at<V;at++){const rt=at*P-F;for(let dt=0;dt<G;dt++){const Pt=dt*y-N;tt[_]=Pt*w,tt[g]=rt*x,tt[p]=X,c.push(tt.x,tt.y,tt.z),tt[_]=0,tt[g]=0,tt[p]=A>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(dt/E),u.push(1-at/L),$+=1}}for(let at=0;at<L;at++)for(let rt=0;rt<E;rt++){const dt=f+rt+G*at,Pt=f+rt+G*(at+1),Gt=f+(rt+1)+G*(at+1),It=f+(rt+1)+G*at;l.push(dt,Pt,It),l.push(Pt,Gt,It),W+=6}a.addGroup(d,W,S),d+=W,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Re(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function We(s){const t={};for(let e=0;e<s.length;e++){const n=rs(s[e]);for(const i in n)t[i]=n[i]}return t}function pf(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ch(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const mf={clone:rs,merge:We};var gf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rn extends ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gf,this.fragmentShader=_f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=pf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class hh extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qn=new D,Il=new pt,Ul=new pt;class rn extends hh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Gs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ps*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(Ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,Il,Ul),e.subVectors(Ul,Il)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ps*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Gi=-90,Vi=1;class xf extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new rn(Gi,Vi,t,e);i.layers=this.layers,this.add(i);const r=new rn(Gi,Vi,t,e);r.layers=this.layers,this.add(r);const o=new rn(Gi,Vi,t,e);o.layers=this.layers,this.add(o);const a=new rn(Gi,Vi,t,e);a.layers=this.layers,this.add(a);const l=new rn(Gi,Vi,t,e);l.layers=this.layers,this.add(l);const c=new rn(Gi,Vi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class uh extends Be{constructor(t=[],e=ns,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class vf extends Ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new uh(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Re(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:jn});r.uniforms.tEquirect.value=e;const o=new At(i,r),a=e.minFilter;return e.minFilter===wi&&(e.minFilter=bn),new xf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class re extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mf={type:"move"};class yo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mf)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Za{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new Za(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class yf extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Sf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ia,this.updateRanges=[],this.version=0,this.uuid=En()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ve=new D;class Hr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new we(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Hr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class mn extends ii{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Wi;const ms=new D,Xi=new D,qi=new D,Yi=new pt,gs=new pt,fh=new ee,mr=new D,_s=new D,gr=new D,Nl=new pt,So=new pt,Fl=new pt;class Sn extends Te{constructor(t=new mn){if(super(),this.isSprite=!0,this.type="Sprite",Wi===void 0){Wi=new _e;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Sf(e,5);Wi.setIndex([0,1,2,0,2,3]),Wi.setAttribute("position",new Hr(n,3,0,!1)),Wi.setAttribute("uv",new Hr(n,2,3,!1))}this.geometry=Wi,this.material=t,this.center=new pt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xi.setFromMatrixScale(this.matrixWorld),fh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xi.multiplyScalar(-qi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;_r(mr.set(-.5,-.5,0),qi,o,Xi,i,r),_r(_s.set(.5,-.5,0),qi,o,Xi,i,r),_r(gr.set(.5,.5,0),qi,o,Xi,i,r),Nl.set(0,0),So.set(1,0),Fl.set(1,1);let a=t.ray.intersectTriangle(mr,_s,gr,!1,ms);if(a===null&&(_r(_s.set(-.5,.5,0),qi,o,Xi,i,r),So.set(0,1),a=t.ray.intersectTriangle(mr,gr,_s,!1,ms),a===null))return;const l=t.ray.origin.distanceTo(ms);l<t.near||l>t.far||e.push({distance:l,point:ms.clone(),uv:un.getInterpolation(ms,mr,_s,gr,Nl,So,Fl,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function _r(s,t,e,n,i,r){Yi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(gs.x=r*Yi.x-i*Yi.y,gs.y=i*Yi.x+r*Yi.y):gs.copy(Yi),s.copy(t),s.x+=gs.x,s.y+=gs.y,s.applyMatrix4(fh)}class dh extends Be{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Ye,h=Ye,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zl extends we{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const $i=new ee,Ol=new ee,xr=[],Bl=new Ri,wf=new ee,xs=new At,vs=new Ci;class ph extends At{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,wf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$i),Bl.copy(t.boundingBox).applyMatrix4($i),this.boundingBox.union(Bl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$i),vs.copy(t.boundingSphere).applyMatrix4($i),this.boundingSphere.union(vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vs.copy(this.boundingSphere),vs.applyMatrix4(n),t.ray.intersectsSphere(vs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,$i),Ol.multiplyMatrices(n,$i),xs.matrixWorld=Ol,xs.raycast(t,xr);for(let o=0,a=xr.length;o<a;o++){const l=xr[o];l.instanceId=r,l.object=this,e.push(l)}xr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new dh(new Float32Array(i*this.count),i,this.count,qr,xn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const wo=new D,bf=new D,Tf=new $t;class _i{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=wo.subVectors(n,e).cross(bf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(wo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Tf.getNormalMatrix(t),i=this.coplanarPoint(wo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ci=new Ci,Ef=new pt(.5,.5),vr=new D;class Ka{constructor(t=new _i,e=new _i,n=new _i,i=new _i,r=new _i,o=new _i){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Tn,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],_=r[9],g=r[10],p=r[11],w=r[12],x=r[13],v=r[14],R=r[15];if(i[0].setComponents(c-o,d-h,p-m,R-w).normalize(),i[1].setComponents(c+o,d+h,p+m,R+w).normalize(),i[2].setComponents(c+a,d+u,p+_,R+x).normalize(),i[3].setComponents(c-a,d-u,p-_,R-x).normalize(),n)i[4].setComponents(l,f,g,v).normalize(),i[5].setComponents(c-l,d-f,p-g,R-v).normalize();else if(i[4].setComponents(c-l,d-f,p-g,R-v).normalize(),e===Tn)i[5].setComponents(c+l,d+f,p+g,R+v).normalize();else if(e===Br)i[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(t){ci.center.set(0,0,0);const e=Ef.distanceTo(t.center);return ci.radius=.7071067811865476+e,ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(vr.x=i.normal.x>0?t.max.x:t.min.x,vr.y=i.normal.y>0?t.max.y:t.min.y,vr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(vr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class mh extends ii{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Gr=new D,Vr=new D,kl=new ee,Ms=new $a,Mr=new Ci,bo=new D,Hl=new D;class Af extends Te{constructor(t=new _e,e=new mh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Gr.fromBufferAttribute(e,i-1),Vr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Gr.distanceTo(Vr);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(i),Mr.radius+=r,t.ray.intersectsSphere(Mr)===!1)return;kl.copy(i).invert(),Ms.copy(t.ray).applyMatrix4(kl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=c){const p=h.getX(_),w=h.getX(_+1),x=yr(this,t,Ms,l,p,w,_);x&&e.push(x)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(d),p=yr(this,t,Ms,l,_,g,m-1);p&&e.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=c){const p=yr(this,t,Ms,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=yr(this,t,Ms,l,m-1,d,m-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function yr(s,t,e,n,i,r,o){const a=s.geometry.attributes.position;if(Gr.fromBufferAttribute(a,i),Vr.fromBufferAttribute(a,r),e.distanceSqToSegment(Gr,Vr,bo,Hl)>n)return;bo.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(bo);if(!(c<t.near||c>t.far))return{distance:c,point:Hl.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const Gl=new D,Vl=new D;class Rf extends Af{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Gl.fromBufferAttribute(e,i),Vl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Gl.distanceTo(Vl);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ts extends ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Wl=new ee,Ua=new $a,Sr=new Ci,wr=new D;class Ds extends Te{constructor(t=new _e,e=new ts){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(i),Sr.radius+=r,t.ray.intersectsSphere(Sr)===!1)return;Wl.copy(i).invert(),Ua.copy(t.ray).applyMatrix4(Wl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,_=d;m<_;m++){const g=c.getX(m);wr.fromBufferAttribute(u,g),Xl(wr,g,l,i,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,_=d;m<_;m++)wr.fromBufferAttribute(u,m),Xl(wr,m,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Xl(s,t,e,n,i,r,o){const a=Ua.distanceSqToPoint(s);if(a<e){const l=new D;Ua.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Cf extends Be{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class gh extends Be{constructor(t,e,n=Ti,i,r,o,a=Ye,l=Ye,c,h=ks,u=1){if(h!==ks&&h!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ya(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class _h extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class $s extends _e{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new D,h=new pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $s(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ye extends _e{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let m=0;const _=[],g=n/2;let p=0;w(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(d,2));function w(){const v=new D,R=new D;let A=0;const E=(e-t)/n;for(let L=0;L<=r;L++){const S=[],y=L/r,P=y*(e-t)+t;for(let N=0;N<=i;N++){const F=N/i,X=F*l+a,G=Math.sin(X),V=Math.cos(X);R.x=P*G,R.y=-y*n+g,R.z=P*V,u.push(R.x,R.y,R.z),v.set(G,E,V).normalize(),f.push(v.x,v.y,v.z),d.push(F,1-y),S.push(m++)}_.push(S)}for(let L=0;L<i;L++)for(let S=0;S<r;S++){const y=_[S][L],P=_[S+1][L],N=_[S+1][L+1],F=_[S][L+1];(t>0||S!==0)&&(h.push(y,P,F),A+=3),(e>0||S!==r-1)&&(h.push(P,N,F),A+=3)}c.addGroup(p,A,0),p+=A}function x(v){const R=m,A=new pt,E=new D;let L=0;const S=v===!0?t:e,y=v===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,g*y,0),f.push(0,y,0),d.push(.5,.5),m++;const P=m;for(let N=0;N<=i;N++){const X=N/i*l+a,G=Math.cos(X),V=Math.sin(X);E.x=S*V,E.y=g*y,E.z=S*G,u.push(E.x,E.y,E.z),f.push(0,y,0),A.x=G*.5+.5,A.y=V*.5*y+.5,d.push(A.x,A.y),m++}for(let N=0;N<i;N++){const F=R+N,X=P+N;v===!0?h.push(X,X+1,F):h.push(X+1,X,F),L+=3}c.addGroup(p,L,v===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ye(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Je extends ye{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Je(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zs extends _e{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const x=new D,v=new D,R=new D;for(let A=0;A<e.length;A+=3)d(e[A+0],x),d(e[A+1],v),d(e[A+2],R),l(x,v,R,w)}function l(w,x,v,R){const A=R+1,E=[];for(let L=0;L<=A;L++){E[L]=[];const S=w.clone().lerp(v,L/A),y=x.clone().lerp(v,L/A),P=A-L;for(let N=0;N<=P;N++)N===0&&L===A?E[L][N]=S:E[L][N]=S.clone().lerp(y,N/P)}for(let L=0;L<A;L++)for(let S=0;S<2*(A-L)-1;S++){const y=Math.floor(S/2);S%2===0?(f(E[L][y+1]),f(E[L+1][y]),f(E[L][y])):(f(E[L][y+1]),f(E[L+1][y+1]),f(E[L+1][y]))}}function c(w){const x=new D;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(w),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){const w=new D;for(let x=0;x<r.length;x+=3){w.x=r[x+0],w.y=r[x+1],w.z=r[x+2];const v=g(w)/2/Math.PI+.5,R=p(w)/Math.PI+.5;o.push(v,1-R)}m(),u()}function u(){for(let w=0;w<o.length;w+=6){const x=o[w+0],v=o[w+2],R=o[w+4],A=Math.max(x,v,R),E=Math.min(x,v,R);A>.9&&E<.1&&(x<.2&&(o[w+0]+=1),v<.2&&(o[w+2]+=1),R<.2&&(o[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function d(w,x){const v=w*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function m(){const w=new D,x=new D,v=new D,R=new D,A=new pt,E=new pt,L=new pt;for(let S=0,y=0;S<r.length;S+=9,y+=6){w.set(r[S+0],r[S+1],r[S+2]),x.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),A.set(o[y+0],o[y+1]),E.set(o[y+2],o[y+3]),L.set(o[y+4],o[y+5]),R.copy(w).add(x).add(v).divideScalar(3);const P=g(R);_(A,y+0,w,P),_(E,y+2,x,P),_(L,y+4,v,P)}}function _(w,x,v,R){R<0&&w.x===1&&(o[x]=w.x-1),v.x===0&&v.z===0&&(o[x]=R/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zs(t.vertices,t.indices,t.radius,t.details)}}class Is extends Zs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Is(t.radius,t.detail)}}class Cn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new pt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,i=[],r=[],o=[],a=new D,l=new ee;for(let d=0;d<=t;d++){const m=d/t;i[d]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Jt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Jt(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ja extends Cn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Pf extends Ja{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ja(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const br=new D,To=new ja,Eo=new ja,Ao=new ja;class Lf extends Cn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(br.subVectors(i[0],i[1]).add(i[0]),c=br);const u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(br.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=br),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),To.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,_,g),Eo.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,_,g),Ao.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(To.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Eo.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ao.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(To.calc(l),Eo.calc(l),Ao.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ql(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Df(s,t){const e=1-s;return e*e*t}function If(s,t){return 2*(1-s)*s*t}function Uf(s,t){return s*s*t}function Us(s,t,e,n){return Df(s,t)+If(s,e)+Uf(s,n)}function Nf(s,t){const e=1-s;return e*e*e*t}function Ff(s,t){const e=1-s;return 3*e*e*s*t}function zf(s,t){return 3*(1-s)*s*s*t}function Of(s,t){return s*s*s*t}function Ns(s,t,e,n,i){return Nf(s,t)+Ff(s,e)+zf(s,n)+Of(s,i)}class xh extends Cn{constructor(t=new pt,e=new pt,n=new pt,i=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new pt){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ns(t,i.x,r.x,o.x,a.x),Ns(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bf extends Cn{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ns(t,i.x,r.x,o.x,a.x),Ns(t,i.y,r.y,o.y,a.y),Ns(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vh extends Cn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kf extends Cn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mh extends Cn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Us(t,i.x,r.x,o.x),Us(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hf extends Cn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Us(t,i.x,r.x,o.x),Us(t,i.y,r.y,o.y),Us(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yh extends Cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(ql(a,l.x,c.x,h.x,u.x),ql(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new pt().fromArray(i))}return this}}var Na=Object.freeze({__proto__:null,ArcCurve:Pf,CatmullRomCurve3:Lf,CubicBezierCurve:xh,CubicBezierCurve3:Bf,EllipseCurve:Ja,LineCurve:vh,LineCurve3:kf,QuadraticBezierCurve:Mh,QuadraticBezierCurve3:Hf,SplineCurve:yh});class Gf extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Na[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Na[i.type]().fromJSON(i))}return this}}class Yl extends Gf{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new vh(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Mh(this.currentPoint.clone(),new pt(t,e),new pt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new xh(this.currentPoint.clone(),new pt(t,e),new pt(n,i),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new yh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new Ja(t,e,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Sh extends Yl{constructor(t){super(t),this.uuid=En(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Yl().fromJSON(i))}return this}}function Vf(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=wh(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=$f(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<i;f+=e){const d=s[f],m=s[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ws(r,o,e,a,l,c,0),o}function wh(s,t,e,n,i){let r;if(i===rd(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=$l(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=$l(o/n|0,s[o],s[o+1],r);return r&&os(r,r.next)&&(qs(r),r=r.next),r}function Ai(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(os(e,e.next)||Se(e.prev,e,e.next)===0)){if(qs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ws(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Qf(s,n,i,r);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?Xf(s,n,i,r):Wf(s)){t.push(l.i,s.i,c.i),qs(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=qf(Ai(s),t),Ws(s,t,e,n,i,r,2)):o===2&&Yf(s,t,e,n,i,r):Ws(Ai(s),t,e,n,i,r,1);break}}}function Wf(s){const t=s.prev,e=s,n=s.next;if(Se(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),f=Math.max(i,r,o),d=Math.max(a,l,c);let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Es(i,a,r,l,o,c,m.x,m.y)&&Se(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Xf(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Se(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),_=Math.max(a,l,c),g=Math.max(h,u,f),p=Fa(d,m,t,e,n),w=Fa(_,g,t,e,n);let x=s.prevZ,v=s.nextZ;for(;x&&x.z>=p&&v&&v.z<=w;){if(x.x>=d&&x.x<=_&&x.y>=m&&x.y<=g&&x!==i&&x!==o&&Es(a,h,l,u,c,f,x.x,x.y)&&Se(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=d&&v.x<=_&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&Es(a,h,l,u,c,f,v.x,v.y)&&Se(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=_&&x.y>=m&&x.y<=g&&x!==i&&x!==o&&Es(a,h,l,u,c,f,x.x,x.y)&&Se(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=w;){if(v.x>=d&&v.x<=_&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&Es(a,h,l,u,c,f,v.x,v.y)&&Se(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function qf(s,t){let e=s;do{const n=e.prev,i=e.next.next;!os(n,i)&&Th(n,e,e.next,i)&&Xs(n,i)&&Xs(i,n)&&(t.push(n.i,e.i,i.i),qs(e),qs(e.next),e=s=i),e=e.next}while(e!==s);return Ai(e)}function Yf(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&nd(o,a)){let l=Eh(o,a);o=Ai(o,o.next),l=Ai(l,l.next),Ws(o,t,e,n,i,r,0),Ws(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function $f(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=wh(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(ed(c))}i.sort(Zf);for(let r=0;r<i.length;r++)e=Kf(i[r],e);return e}function Zf(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Kf(s,t){const e=Jf(s,t);if(!e)return t;const n=Eh(e,s);return Ai(n,n.next),Ai(e,e.next)}function Jf(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if(os(s,e))return e;do{if(os(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&bh(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);Xs(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&jf(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function jf(s,t){return Se(s.prev,s,t.prev)<0&&Se(t.next,s,s.next)<0}function Qf(s,t,e,n){let i=s;do i.z===0&&(i.z=Fa(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,td(i)}function td(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Fa(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function ed(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function bh(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Es(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&bh(s,t,e,n,i,r,o,a)}function nd(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!id(s,t)&&(Xs(s,t)&&Xs(t,s)&&sd(s,t)&&(Se(s.prev,s,t.prev)||Se(s,t.prev,t))||os(s,t)&&Se(s.prev,s,s.next)>0&&Se(t.prev,t,t.next)>0)}function Se(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function os(s,t){return s.x===t.x&&s.y===t.y}function Th(s,t,e,n){const i=Er(Se(s,t,e)),r=Er(Se(s,t,n)),o=Er(Se(e,n,s)),a=Er(Se(e,n,t));return!!(i!==r&&o!==a||i===0&&Tr(s,e,t)||r===0&&Tr(s,n,t)||o===0&&Tr(e,s,n)||a===0&&Tr(e,t,n))}function Tr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Er(s){return s>0?1:s<0?-1:0}function id(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Th(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Xs(s,t){return Se(s.prev,s,s.next)<0?Se(s,t,s.next)>=0&&Se(s,s.prev,t)>=0:Se(s,t,s.prev)<0||Se(s,s.next,t)<0}function sd(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Eh(s,t){const e=za(s.i,s.x,s.y),n=za(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function $l(s,t,e,n){const i=za(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function qs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function za(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rd(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class od{static triangulate(t,e,n=2){return Vf(t,e,n)}}class Ki{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Ki.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Zl(t),Kl(n,t);let o=t.length;e.forEach(Zl);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Kl(n,e[l]);const a=od.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Zl(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Kl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Qa extends _e{constructor(t=new Sh([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new ne(i,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:ad;let x,v=!1,R,A,E,L;p&&(x=p.getSpacedPoints(h),v=!0,f=!1,R=p.computeFrenetFrames(h,!1),A=new D,E=new D,L=new D),f||(g=0,d=0,m=0,_=0);const S=a.extractPoints(c);let y=S.shape;const P=S.holes;if(!Ki.isClockWise(y)){y=y.reverse();for(let nt=0,it=P.length;nt<it;nt++){const J=P[nt];Ki.isClockWise(J)&&(P[nt]=J.reverse())}}function F(nt){const J=10000000000000001e-36;let K=nt[0];for(let ct=1;ct<=nt.length;ct++){const lt=ct%nt.length,_t=nt[lt],Xt=_t.x-K.x,Vt=_t.y-K.y,C=Xt*Xt+Vt*Vt,b=Math.max(Math.abs(_t.x),Math.abs(_t.y),Math.abs(K.x),Math.abs(K.y)),M=J*b*b;if(C<=M){nt.splice(lt,1),ct--;continue}K=_t}}F(y),P.forEach(F);const X=P.length,G=y;for(let nt=0;nt<X;nt++){const it=P[nt];y=y.concat(it)}function V(nt,it,J){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(it,J)}const $=y.length;function W(nt,it,J){let K,ct,lt;const _t=nt.x-it.x,Xt=nt.y-it.y,Vt=J.x-nt.x,C=J.y-nt.y,b=_t*_t+Xt*Xt,M=_t*C-Xt*Vt;if(Math.abs(M)>Number.EPSILON){const U=Math.sqrt(b),z=Math.sqrt(Vt*Vt+C*C),O=it.x-Xt/U,j=it.y+_t/U,Q=J.x-C/z,mt=J.y+Vt/z,Mt=((Q-O)*C-(mt-j)*Vt)/(_t*C-Xt*Vt);K=O+_t*Mt-nt.x,ct=j+Xt*Mt-nt.y;const ot=K*K+ct*ct;if(ot<=2)return new pt(K,ct);lt=Math.sqrt(ot/2)}else{let U=!1;_t>Number.EPSILON?Vt>Number.EPSILON&&(U=!0):_t<-Number.EPSILON?Vt<-Number.EPSILON&&(U=!0):Math.sign(Xt)===Math.sign(C)&&(U=!0),U?(K=-Xt,ct=_t,lt=Math.sqrt(b)):(K=_t,ct=Xt,lt=Math.sqrt(b/2))}return new pt(K/lt,ct/lt)}const tt=[];for(let nt=0,it=G.length,J=it-1,K=nt+1;nt<it;nt++,J++,K++)J===it&&(J=0),K===it&&(K=0),tt[nt]=W(G[nt],G[J],G[K]);const at=[];let rt,dt=tt.concat();for(let nt=0,it=X;nt<it;nt++){const J=P[nt];rt=[];for(let K=0,ct=J.length,lt=ct-1,_t=K+1;K<ct;K++,lt++,_t++)lt===ct&&(lt=0),_t===ct&&(_t=0),rt[K]=W(J[K],J[lt],J[_t]);at.push(rt),dt=dt.concat(rt)}let Pt;if(g===0)Pt=Ki.triangulateShape(G,P);else{const nt=[],it=[];for(let J=0;J<g;J++){const K=J/g,ct=d*Math.cos(K*Math.PI/2),lt=m*Math.sin(K*Math.PI/2)+_;for(let _t=0,Xt=G.length;_t<Xt;_t++){const Vt=V(G[_t],tt[_t],lt);St(Vt.x,Vt.y,-ct),K===0&&nt.push(Vt)}for(let _t=0,Xt=X;_t<Xt;_t++){const Vt=P[_t];rt=at[_t];const C=[];for(let b=0,M=Vt.length;b<M;b++){const U=V(Vt[b],rt[b],lt);St(U.x,U.y,-ct),K===0&&C.push(U)}K===0&&it.push(C)}}Pt=Ki.triangulateShape(nt,it)}const Gt=Pt.length,It=m+_;for(let nt=0;nt<$;nt++){const it=f?V(y[nt],dt[nt],It):y[nt];v?(E.copy(R.normals[0]).multiplyScalar(it.x),A.copy(R.binormals[0]).multiplyScalar(it.y),L.copy(x[0]).add(E).add(A),St(L.x,L.y,L.z)):St(it.x,it.y,0)}for(let nt=1;nt<=h;nt++)for(let it=0;it<$;it++){const J=f?V(y[it],dt[it],It):y[it];v?(E.copy(R.normals[nt]).multiplyScalar(J.x),A.copy(R.binormals[nt]).multiplyScalar(J.y),L.copy(x[nt]).add(E).add(A),St(L.x,L.y,L.z)):St(J.x,J.y,u/h*nt)}for(let nt=g-1;nt>=0;nt--){const it=nt/g,J=d*Math.cos(it*Math.PI/2),K=m*Math.sin(it*Math.PI/2)+_;for(let ct=0,lt=G.length;ct<lt;ct++){const _t=V(G[ct],tt[ct],K);St(_t.x,_t.y,u+J)}for(let ct=0,lt=P.length;ct<lt;ct++){const _t=P[ct];rt=at[ct];for(let Xt=0,Vt=_t.length;Xt<Vt;Xt++){const C=V(_t[Xt],rt[Xt],K);v?St(C.x,C.y+x[h-1].y,x[h-1].x+J):St(C.x,C.y,u+J)}}}Z(),et();function Z(){const nt=i.length/3;if(f){let it=0,J=$*it;for(let K=0;K<Gt;K++){const ct=Pt[K];gt(ct[2]+J,ct[1]+J,ct[0]+J)}it=h+g*2,J=$*it;for(let K=0;K<Gt;K++){const ct=Pt[K];gt(ct[0]+J,ct[1]+J,ct[2]+J)}}else{for(let it=0;it<Gt;it++){const J=Pt[it];gt(J[2],J[1],J[0])}for(let it=0;it<Gt;it++){const J=Pt[it];gt(J[0]+$*h,J[1]+$*h,J[2]+$*h)}}n.addGroup(nt,i.length/3-nt,0)}function et(){const nt=i.length/3;let it=0;wt(G,it),it+=G.length;for(let J=0,K=P.length;J<K;J++){const ct=P[J];wt(ct,it),it+=ct.length}n.addGroup(nt,i.length/3-nt,1)}function wt(nt,it){let J=nt.length;for(;--J>=0;){const K=J;let ct=J-1;ct<0&&(ct=nt.length-1);for(let lt=0,_t=h+g*2;lt<_t;lt++){const Xt=$*lt,Vt=$*(lt+1),C=it+K+Xt,b=it+ct+Xt,M=it+ct+Vt,U=it+K+Vt;Ot(C,b,M,U)}}}function St(nt,it,J){l.push(nt),l.push(it),l.push(J)}function gt(nt,it,J){Zt(nt),Zt(it),Zt(J);const K=i.length/3,ct=w.generateTopUV(n,i,K-3,K-2,K-1);I(ct[0]),I(ct[1]),I(ct[2])}function Ot(nt,it,J,K){Zt(nt),Zt(it),Zt(K),Zt(it),Zt(J),Zt(K);const ct=i.length/3,lt=w.generateSideWallUV(n,i,ct-6,ct-3,ct-2,ct-1);I(lt[0]),I(lt[1]),I(lt[3]),I(lt[1]),I(lt[2]),I(lt[3])}function Zt(nt){i.push(l[nt*3+0]),i.push(l[nt*3+1]),i.push(l[nt*3+2])}function I(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ld(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Na[i.type]().fromJSON(i)),new Qa(n,t.options)}}const ad={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new pt(r,o),new pt(a,l),new pt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],m=t[i*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new pt(o,1-l),new pt(c,1-u),new pt(f,1-m),new pt(_,1-p)]:[new pt(a,1-l),new pt(h,1-u),new pt(d,1-m),new pt(g,1-p)]}};function ld(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class tl extends Zs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new tl(t.radius,t.detail)}}class el extends Zs{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new el(t.radius,t.detail)}}class Xe extends _e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const w=p*f-o;for(let x=0;x<c;x++){const v=x*u-r;m.push(v,-w,0),_.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){const x=w+c*p,v=w+c*(p+1),R=w+1+c*(p+1),A=w+1+c*p;d.push(x,v,A),d.push(v,R,A)}this.setIndex(d),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xe(t.width,t.height,t.widthSegments,t.heightSegments)}}class Yr extends _e{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/i,d=new D,m=new pt;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){const p=r+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let _=0;_<i;_++){const g=_*(n+1);for(let p=0;p<n;p++){const w=p+g,x=w,v=w+n+1,R=w+n+2,A=w+1;a.push(x,v,A),a.push(v,R,A)}}this.setIndex(a),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Bn extends _e{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new D,f=new D,d=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const w=[],x=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){const A=R/e;u.x=-t*Math.cos(i+A*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(i+A*r)*Math.sin(o+x*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(A+v,1-x),w.push(c++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){const x=h[p][w+1],v=h[p][w],R=h[p+1][w],A=h[p+1][w+1];(p!==0||o>0)&&d.push(x,v,A),(p!==n-1||l<Math.PI)&&d.push(v,R,A)}this.setIndex(d),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class nl extends _e{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new D,u=new D,f=new D;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){const _=m/i*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){const _=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,w=(i+1)*d+m;o.push(_,g,w),o.push(g,p,w)}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class il extends ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ah extends ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class cd extends ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class $r extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class hd extends $r{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ro=new ee,Jl=new D,jl=new D;class Rh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ka,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Jl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jl),jl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jl),e.updateMatrixWorld(),Ro.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ro,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ro)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ql=new ee,ys=new D,Co=new D;class ud extends Rh{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ys.setFromMatrixPosition(t.matrixWorld),n.position.copy(ys),Co.copy(n.position),Co.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Co),n.updateMatrixWorld(),i.makeTranslation(-ys.x,-ys.y,-ys.z),Ql.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ql,n.coordinateSystem,n.reversedDepth)}}class fd extends $r{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ud}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ch extends hh{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class dd extends Rh{constructor(){super(new Ch(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pd extends $r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new dd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class md extends $r{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class gd extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function tc(s,t,e,n){const i=_d(n);switch(e){case Jc:return s*t;case qr:return s*t/i.components*i.byteLength;case Va:return s*t/i.components*i.byteLength;case Qc:return s*t*2/i.components*i.byteLength;case Wa:return s*t*2/i.components*i.byteLength;case jc:return s*t*3/i.components*i.byteLength;case vn:return s*t*4/i.components*i.byteLength;case Xa:return s*t*4/i.components*i.byteLength;case Lr:case Dr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ir:case Ur:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case oa:case la:return Math.max(s,16)*Math.max(t,8)/4;case ra:case aa:return Math.max(s,8)*Math.max(t,8)/2;case ca:case ha:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ua:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case da:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case pa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ma:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ga:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case _a:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case xa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case va:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ma:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ya:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case wa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ba:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ta:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ea:case Aa:case Ra:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ca:case Pa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case La:case Da:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _d(s){switch(s){case An:case Yc:return{byteLength:1,components:1};case Os:case $c:case Ys:return{byteLength:2,components:1};case Ha:case Ga:return{byteLength:2,components:4};case Ti:case ka:case xn:return{byteLength:4,components:1};case Zc:case Kc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ba}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ba);function Ph(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function xd(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],_=u[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const _=u[d];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var vd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Md=`#ifdef USE_ALPHAHASH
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
#endif`,yd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Td=`#ifdef USE_AOMAP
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
#endif`,Ed=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ad=`#ifdef USE_BATCHING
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
#endif`,Rd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ld=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dd=`#ifdef USE_IRIDESCENCE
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
#endif`,Id=`#ifdef USE_BUMPMAP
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
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gd=`#define PI 3.141592653589793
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
} // validated`,Vd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wd=`vec3 transformedNormal = objectNormal;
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
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jd=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ip=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,op=`#ifdef USE_GRADIENTMAP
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
}`,ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hp=`uniform bool receiveShadow;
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
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gp=`PhysicalMaterial material;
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
#endif`,_p=`struct PhysicalMaterial {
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
}`,xp=`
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
#endif`,vp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rp=`#if defined( USE_POINTS_UV )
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
#endif`,Cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`#ifdef USE_MORPHTARGETS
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
#endif`,Np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hp=`#ifdef USE_NORMALMAP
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
#endif`,Gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i0=`float getShadowMask() {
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
}`,s0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,o0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,l0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const x0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v0=`uniform sampler2D t2D;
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b0=`#include <common>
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
}`,T0=`#if DEPTH_PACKING == 3200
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
}`,E0=`#define DISTANCE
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
}`,A0=`#define DISTANCE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`uniform float scale;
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
}`,L0=`uniform vec3 diffuse;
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
}`,D0=`#include <common>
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
}`,I0=`uniform vec3 diffuse;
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
}`,U0=`#define LAMBERT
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
}`,N0=`#define LAMBERT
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
}`,F0=`#define MATCAP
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
}`,z0=`#define MATCAP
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
}`,O0=`#define NORMAL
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
}`,B0=`#define NORMAL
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
}`,k0=`#define PHONG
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
}`,H0=`#define PHONG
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
}`,G0=`#define STANDARD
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
}`,V0=`#define STANDARD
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
}`,W0=`#define TOON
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
}`,X0=`#define TOON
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
}`,q0=`uniform float size;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,Z0=`uniform vec3 color;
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
}`,K0=`uniform float rotation;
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
}`,J0=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:vd,alphahash_pars_fragment:Md,alphamap_fragment:yd,alphamap_pars_fragment:Sd,alphatest_fragment:wd,alphatest_pars_fragment:bd,aomap_fragment:Td,aomap_pars_fragment:Ed,batching_pars_vertex:Ad,batching_vertex:Rd,begin_vertex:Cd,beginnormal_vertex:Pd,bsdfs:Ld,iridescence_fragment:Dd,bumpmap_pars_fragment:Id,clipping_planes_fragment:Ud,clipping_planes_pars_fragment:Nd,clipping_planes_pars_vertex:Fd,clipping_planes_vertex:zd,color_fragment:Od,color_pars_fragment:Bd,color_pars_vertex:kd,color_vertex:Hd,common:Gd,cube_uv_reflection_fragment:Vd,defaultnormal_vertex:Wd,displacementmap_pars_vertex:Xd,displacementmap_vertex:qd,emissivemap_fragment:Yd,emissivemap_pars_fragment:$d,colorspace_fragment:Zd,colorspace_pars_fragment:Kd,envmap_fragment:Jd,envmap_common_pars_fragment:jd,envmap_pars_fragment:Qd,envmap_pars_vertex:tp,envmap_physical_pars_fragment:up,envmap_vertex:ep,fog_vertex:np,fog_pars_vertex:ip,fog_fragment:sp,fog_pars_fragment:rp,gradientmap_pars_fragment:op,lightmap_pars_fragment:ap,lights_lambert_fragment:lp,lights_lambert_pars_fragment:cp,lights_pars_begin:hp,lights_toon_fragment:fp,lights_toon_pars_fragment:dp,lights_phong_fragment:pp,lights_phong_pars_fragment:mp,lights_physical_fragment:gp,lights_physical_pars_fragment:_p,lights_fragment_begin:xp,lights_fragment_maps:vp,lights_fragment_end:Mp,logdepthbuf_fragment:yp,logdepthbuf_pars_fragment:Sp,logdepthbuf_pars_vertex:wp,logdepthbuf_vertex:bp,map_fragment:Tp,map_pars_fragment:Ep,map_particle_fragment:Ap,map_particle_pars_fragment:Rp,metalnessmap_fragment:Cp,metalnessmap_pars_fragment:Pp,morphinstance_vertex:Lp,morphcolor_vertex:Dp,morphnormal_vertex:Ip,morphtarget_pars_vertex:Up,morphtarget_vertex:Np,normal_fragment_begin:Fp,normal_fragment_maps:zp,normal_pars_fragment:Op,normal_pars_vertex:Bp,normal_vertex:kp,normalmap_pars_fragment:Hp,clearcoat_normal_fragment_begin:Gp,clearcoat_normal_fragment_maps:Vp,clearcoat_pars_fragment:Wp,iridescence_pars_fragment:Xp,opaque_fragment:qp,packing:Yp,premultiplied_alpha_fragment:$p,project_vertex:Zp,dithering_fragment:Kp,dithering_pars_fragment:Jp,roughnessmap_fragment:jp,roughnessmap_pars_fragment:Qp,shadowmap_pars_fragment:t0,shadowmap_pars_vertex:e0,shadowmap_vertex:n0,shadowmask_pars_fragment:i0,skinbase_vertex:s0,skinning_pars_vertex:r0,skinning_vertex:o0,skinnormal_vertex:a0,specularmap_fragment:l0,specularmap_pars_fragment:c0,tonemapping_fragment:h0,tonemapping_pars_fragment:u0,transmission_fragment:f0,transmission_pars_fragment:d0,uv_pars_fragment:p0,uv_pars_vertex:m0,uv_vertex:g0,worldpos_vertex:_0,background_vert:x0,background_frag:v0,backgroundCube_vert:M0,backgroundCube_frag:y0,cube_vert:S0,cube_frag:w0,depth_vert:b0,depth_frag:T0,distanceRGBA_vert:E0,distanceRGBA_frag:A0,equirect_vert:R0,equirect_frag:C0,linedashed_vert:P0,linedashed_frag:L0,meshbasic_vert:D0,meshbasic_frag:I0,meshlambert_vert:U0,meshlambert_frag:N0,meshmatcap_vert:F0,meshmatcap_frag:z0,meshnormal_vert:O0,meshnormal_frag:B0,meshphong_vert:k0,meshphong_frag:H0,meshphysical_vert:G0,meshphysical_frag:V0,meshtoon_vert:W0,meshtoon_frag:X0,points_vert:q0,points_frag:Y0,shadow_vert:$0,shadow_frag:Z0,sprite_vert:K0,sprite_frag:J0},bt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},wn={basic:{uniforms:We([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:We([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:We([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:We([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:We([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:We([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:We([bt.points,bt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:We([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:We([bt.common,bt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:We([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:We([bt.sprite,bt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:We([bt.common,bt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:We([bt.lights,bt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};wn.physical={uniforms:We([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const Ar={r:0,b:0,g:0},hi=new an,j0=new ee;function Q0(s,t,e,n,i,r,o){const a=new zt(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1;const R=m(x);R===null?p(a,l):R&&R.isColor&&(p(R,1),v=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(x,v){const R=m(v);R&&(R.isCubeTexture||R.mapping===Xr)?(h===void 0&&(h=new At(new Re(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:rs(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),hi.copy(v.backgroundRotation),hi.x*=-1,hi.y*=-1,hi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(j0.makeRotationFromEuler(hi)),h.material.toneMapped=oe.getTransfer(R.colorSpace)!==ue,(u!==R||f!==R.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=R,f=R.version,d=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new At(new Xe(2,2),new Rn({name:"BackgroundMaterial",uniforms:rs(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=oe.getTransfer(R.colorSpace)!==ue,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||f!==R.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=R,f=R.version,d=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,v){x.getRGB(Ar,ch(s)),n.buffers.color.setClear(Ar.r,Ar.g,Ar.b,v,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:_,addToRenderList:g,dispose:w}}function tm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(y,P,N,F,X){let G=!1;const V=u(F,N,P);r!==V&&(r=V,c(r.object)),G=d(y,F,N,X),G&&m(y,F,N,X),X!==null&&t.update(X,s.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,v(y,P,N,F),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,P,N){const F=N.wireframe===!0;let X=n[y.id];X===void 0&&(X={},n[y.id]=X);let G=X[P.id];G===void 0&&(G={},X[P.id]=G);let V=G[F];return V===void 0&&(V=f(l()),G[F]=V),V}function f(y){const P=[],N=[],F=[];for(let X=0;X<e;X++)P[X]=0,N[X]=0,F[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:F,object:y,attributes:{},index:null}}function d(y,P,N,F){const X=r.attributes,G=P.attributes;let V=0;const $=N.getAttributes();for(const W in $)if($[W].location>=0){const at=X[W];let rt=G[W];if(rt===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(rt=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(rt=y.instanceColor)),at===void 0||at.attribute!==rt||rt&&at.data!==rt.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function m(y,P,N,F){const X={},G=P.attributes;let V=0;const $=N.getAttributes();for(const W in $)if($[W].location>=0){let at=G[W];at===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(at=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(at=y.instanceColor));const rt={};rt.attribute=at,at&&at.data&&(rt.data=at.data),X[W]=rt,V++}r.attributes=X,r.attributesNum=V,r.index=F}function _(){const y=r.newAttributes;for(let P=0,N=y.length;P<N;P++)y[P]=0}function g(y){p(y,0)}function p(y,P){const N=r.newAttributes,F=r.enabledAttributes,X=r.attributeDivisors;N[y]=1,F[y]===0&&(s.enableVertexAttribArray(y),F[y]=1),X[y]!==P&&(s.vertexAttribDivisor(y,P),X[y]=P)}function w(){const y=r.newAttributes,P=r.enabledAttributes;for(let N=0,F=P.length;N<F;N++)P[N]!==y[N]&&(s.disableVertexAttribArray(N),P[N]=0)}function x(y,P,N,F,X,G,V){V===!0?s.vertexAttribIPointer(y,P,N,X,G):s.vertexAttribPointer(y,P,N,F,X,G)}function v(y,P,N,F){_();const X=F.attributes,G=N.getAttributes(),V=P.defaultAttributeValues;for(const $ in G){const W=G[$];if(W.location>=0){let tt=X[$];if(tt===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(tt=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(tt=y.instanceColor)),tt!==void 0){const at=tt.normalized,rt=tt.itemSize,dt=t.get(tt);if(dt===void 0)continue;const Pt=dt.buffer,Gt=dt.type,It=dt.bytesPerElement,Z=Gt===s.INT||Gt===s.UNSIGNED_INT||tt.gpuType===ka;if(tt.isInterleavedBufferAttribute){const et=tt.data,wt=et.stride,St=tt.offset;if(et.isInstancedInterleavedBuffer){for(let gt=0;gt<W.locationSize;gt++)p(W.location+gt,et.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let gt=0;gt<W.locationSize;gt++)g(W.location+gt);s.bindBuffer(s.ARRAY_BUFFER,Pt);for(let gt=0;gt<W.locationSize;gt++)x(W.location+gt,rt/W.locationSize,Gt,at,wt*It,(St+rt/W.locationSize*gt)*It,Z)}else{if(tt.isInstancedBufferAttribute){for(let et=0;et<W.locationSize;et++)p(W.location+et,tt.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let et=0;et<W.locationSize;et++)g(W.location+et);s.bindBuffer(s.ARRAY_BUFFER,Pt);for(let et=0;et<W.locationSize;et++)x(W.location+et,rt/W.locationSize,Gt,at,rt*It,rt/W.locationSize*et*It,Z)}}else if(V!==void 0){const at=V[$];if(at!==void 0)switch(at.length){case 2:s.vertexAttrib2fv(W.location,at);break;case 3:s.vertexAttrib3fv(W.location,at);break;case 4:s.vertexAttrib4fv(W.location,at);break;default:s.vertexAttrib1fv(W.location,at)}}}}w()}function R(){L();for(const y in n){const P=n[y];for(const N in P){const F=P[N];for(const X in F)h(F[X].object),delete F[X];delete P[N]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const N in P){const F=P[N];for(const X in F)h(F[X].object),delete F[X];delete P[N]}delete n[y.id]}function E(y){for(const P in n){const N=n[P];if(N[y.id]===void 0)continue;const F=N[y.id];for(const X in F)h(F[X].object),delete F[X];delete N[y.id]}}function L(){S(),o=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:g,disableUnusedAttributes:w}}function em(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*f[_];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function nm(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==vn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const L=E===Ys&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==An&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==xn&&!L)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:R,maxSamples:A}}function im(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new _i,a=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{const w=r?0:n,x=w*4;let v=p.clippingState||null;l.value=v,v=h(m,f,x,d);for(let R=0;R!==x;++R)v[R]=e[R];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=d+_*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,v=d;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(w,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function sm(s){let t=new WeakMap;function e(o,a){return a===na?o.mapping=ns:a===ia&&(o.mapping=is),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===na||a===ia)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new vf(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ji=4,ec=[.125,.215,.35,.446,.526,.582],Mi=20,Po=new Ch,nc=new zt;let Lo=null,Do=0,Io=0,Uo=!1;const xi=(1+Math.sqrt(5))/2,Zi=1/xi,ic=[new D(-xi,Zi,0),new D(xi,Zi,0),new D(-Zi,0,xi),new D(Zi,0,xi),new D(0,xi,-Zi),new D(0,xi,Zi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],rm=new D;class sc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=rm}=r;Lo=this._renderer.getRenderTarget(),Do=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ac(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Lo,Do,Io),this._renderer.xr.enabled=Uo,t.scissorTest=!1,Rr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ns||t.mapping===is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lo=this._renderer.getRenderTarget(),Do=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Ys,format:vn,colorSpace:ss,depthBuffer:!1},i=rc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=om(r)),this._blurMaterial=am(r,t,e)}return i}_compileMaterial(t){const e=new At(this._lodPlanes[0],t);this._renderer.compile(e,Po)}_sceneToCubeUV(t,e,n,i,r){const l=new rn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(nc),u.toneMapping=Qn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const _=new Me({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new At(new Re,_);let p=!1;const w=t.background;w?w.isColor&&(_.color.copy(w),t.background=null,p=!0):(_.color.copy(nc),p=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):v===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));const R=this._cubeSize;Rr(i,v*R,x>2?R:0,R,R),u.setRenderTarget(i),p&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=w}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ns||t.mapping===is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ac()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=oc());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new At(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Rr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Po)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ic[(i-r-1)%ic.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new At(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Mi-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Mi;g>Mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Mi}`);const p=[];let w=0;for(let E=0;E<Mi;++E){const L=E/_,S=Math.exp(-L*L/2);p.push(S),E===0?w+=S:E<g&&(w+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/w;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=m,f.mipInt.value=x-n;const v=this._sizeLods[i],R=3*v*(i>x-Ji?i-x+Ji:0),A=4*(this._cubeSize-v);Rr(e,R,A,3*v,2*v),l.setRenderTarget(e),l.render(u,Po)}}function om(s){const t=[],e=[],n=[];let i=s;const r=s-Ji+1+ec.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Ji?l=ec[o-s+Ji-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,_=3,g=2,p=1,w=new Float32Array(_*m*d),x=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let A=0;A<d;A++){const E=A%3*2/3-1,L=A>2?0:-1,S=[E,L,0,E+2/3,L,0,E+2/3,L+1,0,E,L,0,E+2/3,L+1,0,E,L+1,0];w.set(S,_*m*A),x.set(f,g*m*A);const y=[A,A,A,A,A,A];v.set(y,p*m*A)}const R=new _e;R.setAttribute("position",new we(w,_)),R.setAttribute("uv",new we(x,g)),R.setAttribute("faceIndex",new we(v,p)),t.push(R),i>Ji&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function rc(s,t,e){const n=new Ei(s,t,e);return n.texture.mapping=Xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Rr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function am(s,t,e){const n=new Float32Array(Mi),i=new D(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:sl(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function oc(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sl(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function ac(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function sl(){return`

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
	`}function lm(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===na||l===ia,h=l===ns||l===is;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new sc(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new sc(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function cm(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Vs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function hm(s,t,e,n){const i={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],s.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,m=u.attributes.position;let _=0;if(d!==null){const w=d.array;_=d.version;for(let x=0,v=w.length;x<v;x+=3){const R=w[x+0],A=w[x+1],E=w[x+2];f.push(R,A,A,E,E,R)}}else if(m!==void 0){const w=m.array;_=m.version;for(let x=0,v=w.length/3-1;x<v;x+=3){const R=x+0,A=x+1,E=x+2;f.push(R,A,A,E,E,R)}}else return;const g=new(ih(f)?lh:ah)(f,1);g.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function um(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,m);let p=0;for(let w=0;w<m;w++)p+=d[w]*_[w];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function fm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function dm(s,t,e){const n=new WeakMap,i=new fe;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let y=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let R=a.attributes.position.count*v,A=1;R>t.maxTextureSize&&(A=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const E=new Float32Array(R*A*4*u),L=new sh(E,R,A,u);L.type=xn,L.needsUpdate=!0;const S=v*4;for(let P=0;P<u;P++){const N=p[P],F=w[P],X=x[P],G=R*A*4*P;for(let V=0;V<N.count;V++){const $=V*S;m===!0&&(i.fromBufferAttribute(N,V),E[G+$+0]=i.x,E[G+$+1]=i.y,E[G+$+2]=i.z,E[G+$+3]=0),_===!0&&(i.fromBufferAttribute(F,V),E[G+$+4]=i.x,E[G+$+5]=i.y,E[G+$+6]=i.z,E[G+$+7]=0),g===!0&&(i.fromBufferAttribute(X,V),E[G+$+8]=i.x,E[G+$+9]=i.y,E[G+$+10]=i.z,E[G+$+11]=X.itemSize===4?i.w:1)}}f={count:u,texture:L,size:new pt(R,A)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function pm(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Lh=new Be,lc=new gh(1,1),Dh=new sh,Ih=new ef,Uh=new uh,cc=[],hc=[],uc=new Float32Array(16),fc=new Float32Array(9),dc=new Float32Array(4);function cs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=cc[i];if(r===void 0&&(r=new Float32Array(i),cc[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Pe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Le(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Zr(s,t){let e=hc[t];e===void 0&&(e=new Int32Array(t),hc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function mm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function gm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2fv(this.addr,t),Le(e,t)}}function _m(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;s.uniform3fv(this.addr,t),Le(e,t)}}function xm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4fv(this.addr,t),Le(e,t)}}function vm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;dc.set(n),s.uniformMatrix2fv(this.addr,!1,dc),Le(e,n)}}function Mm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;fc.set(n),s.uniformMatrix3fv(this.addr,!1,fc),Le(e,n)}}function ym(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;uc.set(n),s.uniformMatrix4fv(this.addr,!1,uc),Le(e,n)}}function Sm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function wm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2iv(this.addr,t),Le(e,t)}}function bm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3iv(this.addr,t),Le(e,t)}}function Tm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4iv(this.addr,t),Le(e,t)}}function Em(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Am(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2uiv(this.addr,t),Le(e,t)}}function Rm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3uiv(this.addr,t),Le(e,t)}}function Cm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4uiv(this.addr,t),Le(e,t)}}function Pm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(lc.compareFunction=nh,r=lc):r=Lh,e.setTexture2D(t||r,i)}function Lm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ih,i)}function Dm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Uh,i)}function Im(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Dh,i)}function Um(s){switch(s){case 5126:return mm;case 35664:return gm;case 35665:return _m;case 35666:return xm;case 35674:return vm;case 35675:return Mm;case 35676:return ym;case 5124:case 35670:return Sm;case 35667:case 35671:return wm;case 35668:case 35672:return bm;case 35669:case 35673:return Tm;case 5125:return Em;case 36294:return Am;case 36295:return Rm;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return Dm;case 36289:case 36303:case 36311:case 36292:return Im}}function Nm(s,t){s.uniform1fv(this.addr,t)}function Fm(s,t){const e=cs(t,this.size,2);s.uniform2fv(this.addr,e)}function zm(s,t){const e=cs(t,this.size,3);s.uniform3fv(this.addr,e)}function Om(s,t){const e=cs(t,this.size,4);s.uniform4fv(this.addr,e)}function Bm(s,t){const e=cs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function km(s,t){const e=cs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Hm(s,t){const e=cs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Gm(s,t){s.uniform1iv(this.addr,t)}function Vm(s,t){s.uniform2iv(this.addr,t)}function Wm(s,t){s.uniform3iv(this.addr,t)}function Xm(s,t){s.uniform4iv(this.addr,t)}function qm(s,t){s.uniform1uiv(this.addr,t)}function Ym(s,t){s.uniform2uiv(this.addr,t)}function $m(s,t){s.uniform3uiv(this.addr,t)}function Zm(s,t){s.uniform4uiv(this.addr,t)}function Km(s,t,e){const n=this.cache,i=t.length,r=Zr(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Lh,r[o])}function Jm(s,t,e){const n=this.cache,i=t.length,r=Zr(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Ih,r[o])}function jm(s,t,e){const n=this.cache,i=t.length,r=Zr(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Uh,r[o])}function Qm(s,t,e){const n=this.cache,i=t.length,r=Zr(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Dh,r[o])}function tg(s){switch(s){case 5126:return Nm;case 35664:return Fm;case 35665:return zm;case 35666:return Om;case 35674:return Bm;case 35675:return km;case 35676:return Hm;case 5124:case 35670:return Gm;case 35667:case 35671:return Vm;case 35668:case 35672:return Wm;case 35669:case 35673:return Xm;case 5125:return qm;case 36294:return Ym;case 36295:return $m;case 36296:return Zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return Qm}}class eg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Um(e.type)}}class ng{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tg(e.type)}}class ig{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const No=/(\w+)(\])?(\[|\.)?/g;function pc(s,t){s.seq.push(t),s.map[t.id]=t}function sg(s,t,e){const n=s.name,i=n.length;for(No.lastIndex=0;;){const r=No.exec(n),o=No.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){pc(e,c===void 0?new eg(a,s,t):new ng(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new ig(a),pc(e,u)),e=u}}}class Nr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);sg(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function mc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const rg=37297;let og=0;function ag(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const gc=new $t;function lg(s){oe._getMatrix(gc,oe.workingColorSpace,s);const t=`mat3( ${gc.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(s)){case Or:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function _c(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ag(s.getShaderSource(t),a)}else return r}function cg(s,t){const e=lg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function hg(s,t){let e;switch(t){case mu:e="Linear";break;case gu:e="Reinhard";break;case _u:e="Cineon";break;case Xc:e="ACESFilmic";break;case vu:e="AgX";break;case Mu:e="Neutral";break;case xu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Cr=new D;function ug(){oe.getLuminanceCoefficients(Cr);const s=Cr.x.toFixed(4),t=Cr.y.toFixed(4),e=Cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(As).join(`
`)}function dg(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pg(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function As(s){return s!==""}function xc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oa(s){return s.replace(mg,_g)}const gg=new Map;function _g(s,t){let e=Kt[t];if(e===void 0){const n=gg.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Oa(e)}const xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mc(s){return s.replace(xg,vg)}function vg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function yc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Mg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Gc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Vc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===zn&&(t="SHADOWMAP_TYPE_VSM"),t}function yg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ns:case is:t="ENVMAP_TYPE_CUBE";break;case Xr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Sg(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===is&&(t="ENVMAP_MODE_REFRACTION"),t}function wg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Wc:t="ENVMAP_BLENDING_MULTIPLY";break;case du:t="ENVMAP_BLENDING_MIX";break;case pu:t="ENVMAP_BLENDING_ADD";break}return t}function bg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Tg(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Mg(e),c=yg(e),h=Sg(e),u=wg(e),f=bg(e),d=fg(e),m=dg(r),_=i.createProgram();let g,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(As).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(As).join(`
`),p.length>0&&(p+=`
`)):(g=[yc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(As).join(`
`),p=[yc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Qn?hg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,cg("linearToOutputTexel",e.outputColorSpace),ug(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(As).join(`
`)),o=Oa(o),o=xc(o,e),o=vc(o,e),a=Oa(a),a=xc(a,e),a=vc(a,e),o=Mc(o),a=Mc(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=w+g+o,v=w+p+a,R=mc(i,i.VERTEX_SHADER,x),A=mc(i,i.FRAGMENT_SHADER,v);i.attachShader(_,R),i.attachShader(_,A),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function E(P){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(_)||"",F=i.getShaderInfoLog(R)||"",X=i.getShaderInfoLog(A)||"",G=N.trim(),V=F.trim(),$=X.trim();let W=!0,tt=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,R,A);else{const at=_c(i,R,"vertex"),rt=_c(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+G+`
`+at+`
`+rt)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(V===""||$==="")&&(tt=!1);tt&&(P.diagnostics={runnable:W,programLog:G,vertexShader:{log:V,prefix:g},fragmentShader:{log:$,prefix:p}})}i.deleteShader(R),i.deleteShader(A),L=new Nr(i,_),S=pg(i,_)}let L;this.getUniforms=function(){return L===void 0&&E(this),L};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,rg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=og++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=A,this}let Eg=0;class Ag{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Rg(t),e.set(t,n)),n}}class Rg{constructor(t){this.id=Eg++,this.code=t,this.usedTimes=0}}function Cg(s,t,e,n,i,r,o){const a=new rh,l=new Ag,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,y,P,N,F){const X=N.fog,G=F.geometry,V=S.isMeshStandardMaterial?N.environment:null,$=(S.isMeshStandardMaterial?e:t).get(S.envMap||V),W=$&&$.mapping===Xr?$.image.height:null,tt=m[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const at=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,rt=at!==void 0?at.length:0;let dt=0;G.morphAttributes.position!==void 0&&(dt=1),G.morphAttributes.normal!==void 0&&(dt=2),G.morphAttributes.color!==void 0&&(dt=3);let Pt,Gt,It,Z;if(tt){const ae=wn[tt];Pt=ae.vertexShader,Gt=ae.fragmentShader}else Pt=S.vertexShader,Gt=S.fragmentShader,l.update(S),It=l.getVertexShaderID(S),Z=l.getFragmentShaderID(S);const et=s.getRenderTarget(),wt=s.state.buffers.depth.getReversed(),St=F.isInstancedMesh===!0,gt=F.isBatchedMesh===!0,Ot=!!S.map,Zt=!!S.matcap,I=!!$,nt=!!S.aoMap,it=!!S.lightMap,J=!!S.bumpMap,K=!!S.normalMap,ct=!!S.displacementMap,lt=!!S.emissiveMap,_t=!!S.metalnessMap,Xt=!!S.roughnessMap,Vt=S.anisotropy>0,C=S.clearcoat>0,b=S.dispersion>0,M=S.iridescence>0,U=S.sheen>0,z=S.transmission>0,O=Vt&&!!S.anisotropyMap,j=C&&!!S.clearcoatMap,Q=C&&!!S.clearcoatNormalMap,mt=C&&!!S.clearcoatRoughnessMap,Mt=M&&!!S.iridescenceMap,ot=M&&!!S.iridescenceThicknessMap,vt=U&&!!S.sheenColorMap,Ft=U&&!!S.sheenRoughnessMap,Tt=!!S.specularMap,xt=!!S.specularColorMap,qt=!!S.specularIntensityMap,B=z&&!!S.transmissionMap,ut=z&&!!S.thicknessMap,yt=!!S.gradientMap,Ct=!!S.alphaMap,ht=S.alphaTest>0,st=!!S.alphaHash,Dt=!!S.extensions;let Yt=Qn;S.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Yt=s.toneMapping);const pe={shaderID:tt,shaderType:S.type,shaderName:S.name,vertexShader:Pt,fragmentShader:Gt,defines:S.defines,customVertexShaderID:It,customFragmentShaderID:Z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:gt,batchingColor:gt&&F._colorsTexture!==null,instancing:St,instancingColor:St&&F.instanceColor!==null,instancingMorph:St&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:et===null?s.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ss,alphaToCoverage:!!S.alphaToCoverage,map:Ot,matcap:Zt,envMap:I,envMapMode:I&&$.mapping,envMapCubeUVHeight:W,aoMap:nt,lightMap:it,bumpMap:J,normalMap:K,displacementMap:f&&ct,emissiveMap:lt,normalMapObjectSpace:K&&S.normalMapType===wu,normalMapTangentSpace:K&&S.normalMapType===eh,metalnessMap:_t,roughnessMap:Xt,anisotropy:Vt,anisotropyMap:O,clearcoat:C,clearcoatMap:j,clearcoatNormalMap:Q,clearcoatRoughnessMap:mt,dispersion:b,iridescence:M,iridescenceMap:Mt,iridescenceThicknessMap:ot,sheen:U,sheenColorMap:vt,sheenRoughnessMap:Ft,specularMap:Tt,specularColorMap:xt,specularIntensityMap:qt,transmission:z,transmissionMap:B,thicknessMap:ut,gradientMap:yt,opaque:S.transparent===!1&&S.blending===ji&&S.alphaToCoverage===!1,alphaMap:Ct,alphaTest:ht,alphaHash:st,combine:S.combine,mapUv:Ot&&_(S.map.channel),aoMapUv:nt&&_(S.aoMap.channel),lightMapUv:it&&_(S.lightMap.channel),bumpMapUv:J&&_(S.bumpMap.channel),normalMapUv:K&&_(S.normalMap.channel),displacementMapUv:ct&&_(S.displacementMap.channel),emissiveMapUv:lt&&_(S.emissiveMap.channel),metalnessMapUv:_t&&_(S.metalnessMap.channel),roughnessMapUv:Xt&&_(S.roughnessMap.channel),anisotropyMapUv:O&&_(S.anisotropyMap.channel),clearcoatMapUv:j&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Q&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&_(S.sheenRoughnessMap.channel),specularMapUv:Tt&&_(S.specularMap.channel),specularColorMapUv:xt&&_(S.specularColorMap.channel),specularIntensityMapUv:qt&&_(S.specularIntensityMap.channel),transmissionMapUv:B&&_(S.transmissionMap.channel),thicknessMapUv:ut&&_(S.thicknessMap.channel),alphaMapUv:Ct&&_(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(K||Vt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!G.attributes.uv&&(Ot||Ct),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:F.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:dt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Yt,decodeVideoTexture:Ot&&S.map.isVideoTexture===!0&&oe.getTransfer(S.map.colorSpace)===ue,decodeVideoTextureEmissive:lt&&S.emissiveMap.isVideoTexture===!0&&oe.getTransfer(S.emissiveMap.colorSpace)===ue,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ae,flipSided:S.side===qe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Dt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&S.extensions.multiDraw===!0||gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return pe.vertexUv1s=c.has(1),pe.vertexUv2s=c.has(2),pe.vertexUv3s=c.has(3),c.clear(),pe}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)y.push(P),y.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(w(y,S),x(y,S),y.push(s.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function w(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function x(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const y=m[S.type];let P;if(y){const N=wn[y];P=mf.clone(N.uniforms)}else P=S.uniforms;return P}function R(S,y){let P;for(let N=0,F=h.length;N<F;N++){const X=h[N];if(X.cacheKey===y){P=X,++P.usedTimes;break}}return P===void 0&&(P=new Tg(s,y,S,r),h.push(P)),P}function A(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:A,releaseShaderCache:E,programs:h,dispose:L}}function Pg(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Lg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Sc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function wc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,m,_,g){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function a(u,f,d,m,_,g){const p=o(u,f,d,m,_,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,m,_,g){const p=o(u,f,d,m,_,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Lg),n.length>1&&n.sort(f||Sc),i.length>1&&i.sort(f||Sc)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Dg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new wc,s.set(n,[o])):i>=r.length?(o=new wc,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ig(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new zt};break;case"SpotLight":e={position:new D,direction:new D,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function Ug(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Ng=0;function Fg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function zg(s){const t=new Ig,e=Ug(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const i=new D,r=new ee,o=new ee;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,w=0,x=0,v=0,R=0,A=0,E=0;c.sort(Fg);for(let S=0,y=c.length;S<y;S++){const P=c[S],N=P.color,F=P.intensity,X=P.distance,G=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*F,u+=N.g*F,f+=N.b*F;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],F);E++}else if(P.isDirectionalLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,W=e.get(P);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=P.shadow.matrix,w++}n.directional[d]=V,d++}else if(P.isSpotLight){const V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(N).multiplyScalar(F),V.distance=X,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[_]=V;const $=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,$.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[_]=$.matrix,P.castShadow){const W=e.get(P);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=G,v++}_++}else if(P.isRectAreaLight){const V=t.get(P);V.color.copy(N).multiplyScalar(F),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=V,g++}else if(P.isPointLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){const $=P.shadow,W=e.get(P);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,W.shadowCameraNear=$.camera.near,W.shadowCameraFar=$.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=P.shadow.matrix,x++}n.point[m]=V,m++}else if(P.isHemisphereLight){const V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(F),V.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[p]=V,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==d||L.pointLength!==m||L.spotLength!==_||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==w||L.numPointShadows!==x||L.numSpotShadows!==v||L.numSpotMaps!==R||L.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,L.directionalLength=d,L.pointLength=m,L.spotLength=_,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=w,L.numPointShadows=x,L.numSpotShadows=v,L.numSpotMaps=R,L.numLightProbes=E,n.version=Ng++)}function l(c,h){let u=0,f=0,d=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const x=c[p];if(x.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(x.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function bc(s){const t=new zg(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Og(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new bc(s),t.set(i,[a])):r>=o.length?(a=new bc(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kg=`uniform sampler2D shadow_pass;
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
}`;function Hg(s,t,e){let n=new Ka;const i=new pt,r=new pt,o=new fe,a=new Ah({depthPacking:th}),l=new cd,c={},h=e.maxTextureSize,u={[ei]:qe,[qe]:ei,[Ae]:Ae},f=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Bg,fragmentShader:kg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new _e;m.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new At(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gc;let p=this.type;this.render=function(A,E,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const S=s.getRenderTarget(),y=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),N=s.state;N.setBlending(jn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const F=p!==zn&&this.type===zn,X=p===zn&&this.type!==zn;for(let G=0,V=A.length;G<V;G++){const $=A[G],W=$.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const tt=W.getFrameExtents();if(i.multiply(tt),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/tt.x),i.x=r.x*tt.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/tt.y),i.y=r.y*tt.y,W.mapSize.y=r.y)),W.map===null||F===!0||X===!0){const rt=this.type!==zn?{minFilter:Ye,magFilter:Ye}:{};W.map!==null&&W.map.dispose(),W.map=new Ei(i.x,i.y,rt),W.map.texture.name=$.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const at=W.getViewportCount();for(let rt=0;rt<at;rt++){const dt=W.getViewport(rt);o.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),N.viewport(o),W.updateMatrices($,rt),n=W.getFrustum(),v(E,L,W.camera,$,this.type)}W.isPointLightShadow!==!0&&this.type===zn&&w(W,L),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(S,y,P)};function w(A,E){const L=t.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ei(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(E,null,L,f,_,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(E,null,L,d,_,null)}function x(A,E,L,S){let y=null;const P=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)y=P;else if(y=L.isPointLight===!0?l:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const N=y.uuid,F=E.uuid;let X=c[N];X===void 0&&(X={},c[N]=X);let G=X[F];G===void 0&&(G=y.clone(),X[F]=G,E.addEventListener("dispose",R)),y=G}if(y.visible=E.visible,y.wireframe=E.wireframe,S===zn?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:u[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const N=s.properties.get(y);N.light=L}return y}function v(A,E,L,S,y){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===zn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const F=t.update(A),X=A.material;if(Array.isArray(X)){const G=F.groups;for(let V=0,$=G.length;V<$;V++){const W=G[V],tt=X[W.materialIndex];if(tt&&tt.visible){const at=x(A,tt,S,y);A.onBeforeShadow(s,A,E,L,F,at,W),s.renderBufferDirect(L,null,F,at,A,W),A.onAfterShadow(s,A,E,L,F,at,W)}}}else if(X.visible){const G=x(A,X,S,y);A.onBeforeShadow(s,A,E,L,F,G,null),s.renderBufferDirect(L,null,F,G,A,null),A.onAfterShadow(s,A,E,L,F,G,null)}}const N=A.children;for(let F=0,X=N.length;F<X;F++)v(N[F],E,L,S,y)}function R(A){A.target.removeEventListener("dispose",R);for(const L in c){const S=c[L],y=A.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const Gg={[Zo]:Ko,[Jo]:ta,[jo]:ea,[es]:Qo,[Ko]:Zo,[ta]:Jo,[ea]:jo,[Qo]:es};function Vg(s,t){function e(){let B=!1;const ut=new fe;let yt=null;const Ct=new fe(0,0,0,0);return{setMask:function(ht){yt!==ht&&!B&&(s.colorMask(ht,ht,ht,ht),yt=ht)},setLocked:function(ht){B=ht},setClear:function(ht,st,Dt,Yt,pe){pe===!0&&(ht*=Yt,st*=Yt,Dt*=Yt),ut.set(ht,st,Dt,Yt),Ct.equals(ut)===!1&&(s.clearColor(ht,st,Dt,Yt),Ct.copy(ut))},reset:function(){B=!1,yt=null,Ct.set(-1,0,0,0)}}}function n(){let B=!1,ut=!1,yt=null,Ct=null,ht=null;return{setReversed:function(st){if(ut!==st){const Dt=t.get("EXT_clip_control");st?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),ut=st;const Yt=ht;ht=null,this.setClear(Yt)}},getReversed:function(){return ut},setTest:function(st){st?et(s.DEPTH_TEST):wt(s.DEPTH_TEST)},setMask:function(st){yt!==st&&!B&&(s.depthMask(st),yt=st)},setFunc:function(st){if(ut&&(st=Gg[st]),Ct!==st){switch(st){case Zo:s.depthFunc(s.NEVER);break;case Ko:s.depthFunc(s.ALWAYS);break;case Jo:s.depthFunc(s.LESS);break;case es:s.depthFunc(s.LEQUAL);break;case jo:s.depthFunc(s.EQUAL);break;case Qo:s.depthFunc(s.GEQUAL);break;case ta:s.depthFunc(s.GREATER);break;case ea:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ct=st}},setLocked:function(st){B=st},setClear:function(st){ht!==st&&(ut&&(st=1-st),s.clearDepth(st),ht=st)},reset:function(){B=!1,yt=null,Ct=null,ht=null,ut=!1}}}function i(){let B=!1,ut=null,yt=null,Ct=null,ht=null,st=null,Dt=null,Yt=null,pe=null;return{setTest:function(ae){B||(ae?et(s.STENCIL_TEST):wt(s.STENCIL_TEST))},setMask:function(ae){ut!==ae&&!B&&(s.stencilMask(ae),ut=ae)},setFunc:function(ae,Pn,Mn){(yt!==ae||Ct!==Pn||ht!==Mn)&&(s.stencilFunc(ae,Pn,Mn),yt=ae,Ct=Pn,ht=Mn)},setOp:function(ae,Pn,Mn){(st!==ae||Dt!==Pn||Yt!==Mn)&&(s.stencilOp(ae,Pn,Mn),st=ae,Dt=Pn,Yt=Mn)},setLocked:function(ae){B=ae},setClear:function(ae){pe!==ae&&(s.clearStencil(ae),pe=ae)},reset:function(){B=!1,ut=null,yt=null,Ct=null,ht=null,st=null,Dt=null,Yt=null,pe=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,w=null,x=null,v=null,R=null,A=null,E=new zt(0,0,0),L=0,S=!1,y=null,P=null,N=null,F=null,X=null;const G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,$=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=$>=2);let tt=null,at={};const rt=s.getParameter(s.SCISSOR_BOX),dt=s.getParameter(s.VIEWPORT),Pt=new fe().fromArray(rt),Gt=new fe().fromArray(dt);function It(B,ut,yt,Ct){const ht=new Uint8Array(4),st=s.createTexture();s.bindTexture(B,st),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Dt=0;Dt<yt;Dt++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(ut,0,s.RGBA,1,1,Ct,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(ut+Dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return st}const Z={};Z[s.TEXTURE_2D]=It(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=It(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=It(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=It(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(s.DEPTH_TEST),o.setFunc(es),J(!1),K(fl),et(s.CULL_FACE),nt(jn);function et(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function wt(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function St(B,ut){return u[B]!==ut?(s.bindFramebuffer(B,ut),u[B]=ut,B===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ut),B===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ut),!0):!1}function gt(B,ut){let yt=d,Ct=!1;if(B){yt=f.get(ut),yt===void 0&&(yt=[],f.set(ut,yt));const ht=B.textures;if(yt.length!==ht.length||yt[0]!==s.COLOR_ATTACHMENT0){for(let st=0,Dt=ht.length;st<Dt;st++)yt[st]=s.COLOR_ATTACHMENT0+st;yt.length=ht.length,Ct=!0}}else yt[0]!==s.BACK&&(yt[0]=s.BACK,Ct=!0);Ct&&s.drawBuffers(yt)}function Ot(B){return m!==B?(s.useProgram(B),m=B,!0):!1}const Zt={[vi]:s.FUNC_ADD,[Kh]:s.FUNC_SUBTRACT,[Jh]:s.FUNC_REVERSE_SUBTRACT};Zt[jh]=s.MIN,Zt[Qh]=s.MAX;const I={[tu]:s.ZERO,[eu]:s.ONE,[nu]:s.SRC_COLOR,[Yo]:s.SRC_ALPHA,[lu]:s.SRC_ALPHA_SATURATE,[ou]:s.DST_COLOR,[su]:s.DST_ALPHA,[iu]:s.ONE_MINUS_SRC_COLOR,[$o]:s.ONE_MINUS_SRC_ALPHA,[au]:s.ONE_MINUS_DST_COLOR,[ru]:s.ONE_MINUS_DST_ALPHA,[cu]:s.CONSTANT_COLOR,[hu]:s.ONE_MINUS_CONSTANT_COLOR,[uu]:s.CONSTANT_ALPHA,[fu]:s.ONE_MINUS_CONSTANT_ALPHA};function nt(B,ut,yt,Ct,ht,st,Dt,Yt,pe,ae){if(B===jn){_===!0&&(wt(s.BLEND),_=!1);return}if(_===!1&&(et(s.BLEND),_=!0),B!==Zh){if(B!==g||ae!==S){if((p!==vi||v!==vi)&&(s.blendEquation(s.FUNC_ADD),p=vi,v=vi),ae)switch(B){case ji:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ge:s.blendFunc(s.ONE,s.ONE);break;case dl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case pl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case ji:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ge:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case dl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}w=null,x=null,R=null,A=null,E.set(0,0,0),L=0,g=B,S=ae}return}ht=ht||ut,st=st||yt,Dt=Dt||Ct,(ut!==p||ht!==v)&&(s.blendEquationSeparate(Zt[ut],Zt[ht]),p=ut,v=ht),(yt!==w||Ct!==x||st!==R||Dt!==A)&&(s.blendFuncSeparate(I[yt],I[Ct],I[st],I[Dt]),w=yt,x=Ct,R=st,A=Dt),(Yt.equals(E)===!1||pe!==L)&&(s.blendColor(Yt.r,Yt.g,Yt.b,pe),E.copy(Yt),L=pe),g=B,S=!1}function it(B,ut){B.side===Ae?wt(s.CULL_FACE):et(s.CULL_FACE);let yt=B.side===qe;ut&&(yt=!yt),J(yt),B.blending===ji&&B.transparent===!1?nt(jn):nt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);const Ct=B.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),lt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?et(s.SAMPLE_ALPHA_TO_COVERAGE):wt(s.SAMPLE_ALPHA_TO_COVERAGE)}function J(B){y!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),y=B)}function K(B){B!==Yh?(et(s.CULL_FACE),B!==P&&(B===fl?s.cullFace(s.BACK):B===$h?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):wt(s.CULL_FACE),P=B}function ct(B){B!==N&&(V&&s.lineWidth(B),N=B)}function lt(B,ut,yt){B?(et(s.POLYGON_OFFSET_FILL),(F!==ut||X!==yt)&&(s.polygonOffset(ut,yt),F=ut,X=yt)):wt(s.POLYGON_OFFSET_FILL)}function _t(B){B?et(s.SCISSOR_TEST):wt(s.SCISSOR_TEST)}function Xt(B){B===void 0&&(B=s.TEXTURE0+G-1),tt!==B&&(s.activeTexture(B),tt=B)}function Vt(B,ut,yt){yt===void 0&&(tt===null?yt=s.TEXTURE0+G-1:yt=tt);let Ct=at[yt];Ct===void 0&&(Ct={type:void 0,texture:void 0},at[yt]=Ct),(Ct.type!==B||Ct.texture!==ut)&&(tt!==yt&&(s.activeTexture(yt),tt=yt),s.bindTexture(B,ut||Z[B]),Ct.type=B,Ct.texture=ut)}function C(){const B=at[tt];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function b(){try{s.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function M(){try{s.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function U(){try{s.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function z(){try{s.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function O(){try{s.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{s.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{s.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function mt(){try{s.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Mt(){try{s.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ot(){try{s.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function vt(B){Pt.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),Pt.copy(B))}function Ft(B){Gt.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),Gt.copy(B))}function Tt(B,ut){let yt=c.get(ut);yt===void 0&&(yt=new WeakMap,c.set(ut,yt));let Ct=yt.get(B);Ct===void 0&&(Ct=s.getUniformBlockIndex(ut,B.name),yt.set(B,Ct))}function xt(B,ut){const Ct=c.get(ut).get(B);l.get(ut)!==Ct&&(s.uniformBlockBinding(ut,Ct,B.__bindingPointIndex),l.set(ut,Ct))}function qt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},tt=null,at={},u={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,w=null,x=null,v=null,R=null,A=null,E=new zt(0,0,0),L=0,S=!1,y=null,P=null,N=null,F=null,X=null,Pt.set(0,0,s.canvas.width,s.canvas.height),Gt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:wt,bindFramebuffer:St,drawBuffers:gt,useProgram:Ot,setBlending:nt,setMaterial:it,setFlipSided:J,setCullFace:K,setLineWidth:ct,setPolygonOffset:lt,setScissorTest:_t,activeTexture:Xt,bindTexture:Vt,unbindTexture:C,compressedTexImage2D:b,compressedTexImage3D:M,texImage2D:Mt,texImage3D:ot,updateUBOMapping:Tt,uniformBlockBinding:xt,texStorage2D:Q,texStorage3D:mt,texSubImage2D:U,texSubImage3D:z,compressedTexSubImage2D:O,compressedTexSubImage3D:j,scissor:vt,viewport:Ft,reset:qt}}function Wg(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return d?new OffscreenCanvas(C,b):kr("canvas")}function _(C,b,M){let U=1;const z=Vt(C);if((z.width>M||z.height>M)&&(U=M/Math.max(z.width,z.height)),U<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const O=Math.floor(U*z.width),j=Math.floor(U*z.height);u===void 0&&(u=m(O,j));const Q=b?m(O,j):u;return Q.width=O,Q.height=j,Q.getContext("2d").drawImage(C,0,0,O,j),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+O+"x"+j+")."),Q}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){s.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(C,b,M,U,z=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let O=b;if(b===s.RED&&(M===s.FLOAT&&(O=s.R32F),M===s.HALF_FLOAT&&(O=s.R16F),M===s.UNSIGNED_BYTE&&(O=s.R8)),b===s.RED_INTEGER&&(M===s.UNSIGNED_BYTE&&(O=s.R8UI),M===s.UNSIGNED_SHORT&&(O=s.R16UI),M===s.UNSIGNED_INT&&(O=s.R32UI),M===s.BYTE&&(O=s.R8I),M===s.SHORT&&(O=s.R16I),M===s.INT&&(O=s.R32I)),b===s.RG&&(M===s.FLOAT&&(O=s.RG32F),M===s.HALF_FLOAT&&(O=s.RG16F),M===s.UNSIGNED_BYTE&&(O=s.RG8)),b===s.RG_INTEGER&&(M===s.UNSIGNED_BYTE&&(O=s.RG8UI),M===s.UNSIGNED_SHORT&&(O=s.RG16UI),M===s.UNSIGNED_INT&&(O=s.RG32UI),M===s.BYTE&&(O=s.RG8I),M===s.SHORT&&(O=s.RG16I),M===s.INT&&(O=s.RG32I)),b===s.RGB_INTEGER&&(M===s.UNSIGNED_BYTE&&(O=s.RGB8UI),M===s.UNSIGNED_SHORT&&(O=s.RGB16UI),M===s.UNSIGNED_INT&&(O=s.RGB32UI),M===s.BYTE&&(O=s.RGB8I),M===s.SHORT&&(O=s.RGB16I),M===s.INT&&(O=s.RGB32I)),b===s.RGBA_INTEGER&&(M===s.UNSIGNED_BYTE&&(O=s.RGBA8UI),M===s.UNSIGNED_SHORT&&(O=s.RGBA16UI),M===s.UNSIGNED_INT&&(O=s.RGBA32UI),M===s.BYTE&&(O=s.RGBA8I),M===s.SHORT&&(O=s.RGBA16I),M===s.INT&&(O=s.RGBA32I)),b===s.RGB&&(M===s.UNSIGNED_INT_5_9_9_9_REV&&(O=s.RGB9_E5),M===s.UNSIGNED_INT_10F_11F_11F_REV&&(O=s.R11F_G11F_B10F)),b===s.RGBA){const j=z?Or:oe.getTransfer(U);M===s.FLOAT&&(O=s.RGBA32F),M===s.HALF_FLOAT&&(O=s.RGBA16F),M===s.UNSIGNED_BYTE&&(O=j===ue?s.SRGB8_ALPHA8:s.RGBA8),M===s.UNSIGNED_SHORT_4_4_4_4&&(O=s.RGBA4),M===s.UNSIGNED_SHORT_5_5_5_1&&(O=s.RGB5_A1)}return(O===s.R16F||O===s.R32F||O===s.RG16F||O===s.RG32F||O===s.RGBA16F||O===s.RGBA32F)&&t.get("EXT_color_buffer_float"),O}function v(C,b){let M;return C?b===null||b===Ti||b===Bs?M=s.DEPTH24_STENCIL8:b===xn?M=s.DEPTH32F_STENCIL8:b===Os&&(M=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ti||b===Bs?M=s.DEPTH_COMPONENT24:b===xn?M=s.DEPTH_COMPONENT32F:b===Os&&(M=s.DEPTH_COMPONENT16),M}function R(C,b){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ye&&C.minFilter!==bn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function A(C){const b=C.target;b.removeEventListener("dispose",A),L(b),b.isVideoTexture&&h.delete(b)}function E(C){const b=C.target;b.removeEventListener("dispose",E),y(b)}function L(C){const b=n.get(C);if(b.__webglInit===void 0)return;const M=C.source,U=f.get(M);if(U){const z=U[b.__cacheKey];z.usedTimes--,z.usedTimes===0&&S(C),Object.keys(U).length===0&&f.delete(M)}n.remove(C)}function S(C){const b=n.get(C);s.deleteTexture(b.__webglTexture);const M=C.source,U=f.get(M);delete U[b.__cacheKey],o.memory.textures--}function y(C){const b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(b.__webglFramebuffer[U]))for(let z=0;z<b.__webglFramebuffer[U].length;z++)s.deleteFramebuffer(b.__webglFramebuffer[U][z]);else s.deleteFramebuffer(b.__webglFramebuffer[U]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[U])}else{if(Array.isArray(b.__webglFramebuffer))for(let U=0;U<b.__webglFramebuffer.length;U++)s.deleteFramebuffer(b.__webglFramebuffer[U]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let U=0;U<b.__webglColorRenderbuffer.length;U++)b.__webglColorRenderbuffer[U]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[U]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const M=C.textures;for(let U=0,z=M.length;U<z;U++){const O=n.get(M[U]);O.__webglTexture&&(s.deleteTexture(O.__webglTexture),o.memory.textures--),n.remove(M[U])}n.remove(C)}let P=0;function N(){P=0}function F(){const C=P;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),P+=1,C}function X(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function G(C,b){const M=n.get(C);if(C.isVideoTexture&&_t(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&M.__version!==C.version){const U=C.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(M,C,b);return}}else C.isExternalTexture&&(M.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,M.__webglTexture,s.TEXTURE0+b)}function V(C,b){const M=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&M.__version!==C.version){Z(M,C,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,M.__webglTexture,s.TEXTURE0+b)}function $(C,b){const M=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&M.__version!==C.version){Z(M,C,b);return}e.bindTexture(s.TEXTURE_3D,M.__webglTexture,s.TEXTURE0+b)}function W(C,b){const M=n.get(C);if(C.version>0&&M.__version!==C.version){et(M,C,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,M.__webglTexture,s.TEXTURE0+b)}const tt={[zs]:s.REPEAT,[Si]:s.CLAMP_TO_EDGE,[sa]:s.MIRRORED_REPEAT},at={[Ye]:s.NEAREST,[yu]:s.NEAREST_MIPMAP_NEAREST,[js]:s.NEAREST_MIPMAP_LINEAR,[bn]:s.LINEAR,[jr]:s.LINEAR_MIPMAP_NEAREST,[wi]:s.LINEAR_MIPMAP_LINEAR},rt={[bu]:s.NEVER,[Pu]:s.ALWAYS,[Tu]:s.LESS,[nh]:s.LEQUAL,[Eu]:s.EQUAL,[Cu]:s.GEQUAL,[Au]:s.GREATER,[Ru]:s.NOTEQUAL};function dt(C,b){if(b.type===xn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===bn||b.magFilter===jr||b.magFilter===js||b.magFilter===wi||b.minFilter===bn||b.minFilter===jr||b.minFilter===js||b.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,tt[b.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,tt[b.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,tt[b.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,at[b.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,at[b.minFilter]),b.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,rt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ye||b.minFilter!==js&&b.minFilter!==wi||b.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const M=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,M.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Pt(C,b){let M=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",A));const U=b.source;let z=f.get(U);z===void 0&&(z={},f.set(U,z));const O=X(b);if(O!==C.__cacheKey){z[O]===void 0&&(z[O]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,M=!0),z[O].usedTimes++;const j=z[C.__cacheKey];j!==void 0&&(z[C.__cacheKey].usedTimes--,j.usedTimes===0&&S(b)),C.__cacheKey=O,C.__webglTexture=z[O].texture}return M}function Gt(C,b,M){return Math.floor(Math.floor(C/M)/b)}function It(C,b,M,U){const O=C.updateRanges;if(O.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,M,U,b.data);else{O.sort((ot,vt)=>ot.start-vt.start);let j=0;for(let ot=1;ot<O.length;ot++){const vt=O[j],Ft=O[ot],Tt=vt.start+vt.count,xt=Gt(Ft.start,b.width,4),qt=Gt(vt.start,b.width,4);Ft.start<=Tt+1&&xt===qt&&Gt(Ft.start+Ft.count-1,b.width,4)===xt?vt.count=Math.max(vt.count,Ft.start+Ft.count-vt.start):(++j,O[j]=Ft)}O.length=j+1;const Q=s.getParameter(s.UNPACK_ROW_LENGTH),mt=s.getParameter(s.UNPACK_SKIP_PIXELS),Mt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let ot=0,vt=O.length;ot<vt;ot++){const Ft=O[ot],Tt=Math.floor(Ft.start/4),xt=Math.ceil(Ft.count/4),qt=Tt%b.width,B=Math.floor(Tt/b.width),ut=xt,yt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,qt),s.pixelStorei(s.UNPACK_SKIP_ROWS,B),e.texSubImage2D(s.TEXTURE_2D,0,qt,B,ut,yt,M,U,b.data)}C.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Q),s.pixelStorei(s.UNPACK_SKIP_PIXELS,mt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Mt)}}function Z(C,b,M){let U=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(U=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(U=s.TEXTURE_3D);const z=Pt(C,b),O=b.source;e.bindTexture(U,C.__webglTexture,s.TEXTURE0+M);const j=n.get(O);if(O.version!==j.__version||z===!0){e.activeTexture(s.TEXTURE0+M);const Q=oe.getPrimaries(oe.workingColorSpace),mt=b.colorSpace===$n?null:oe.getPrimaries(b.colorSpace),Mt=b.colorSpace===$n||Q===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let ot=_(b.image,!1,i.maxTextureSize);ot=Xt(b,ot);const vt=r.convert(b.format,b.colorSpace),Ft=r.convert(b.type);let Tt=x(b.internalFormat,vt,Ft,b.colorSpace,b.isVideoTexture);dt(U,b);let xt;const qt=b.mipmaps,B=b.isVideoTexture!==!0,ut=j.__version===void 0||z===!0,yt=O.dataReady,Ct=R(b,ot);if(b.isDepthTexture)Tt=v(b.format===Hs,b.type),ut&&(B?e.texStorage2D(s.TEXTURE_2D,1,Tt,ot.width,ot.height):e.texImage2D(s.TEXTURE_2D,0,Tt,ot.width,ot.height,0,vt,Ft,null));else if(b.isDataTexture)if(qt.length>0){B&&ut&&e.texStorage2D(s.TEXTURE_2D,Ct,Tt,qt[0].width,qt[0].height);for(let ht=0,st=qt.length;ht<st;ht++)xt=qt[ht],B?yt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,xt.width,xt.height,vt,Ft,xt.data):e.texImage2D(s.TEXTURE_2D,ht,Tt,xt.width,xt.height,0,vt,Ft,xt.data);b.generateMipmaps=!1}else B?(ut&&e.texStorage2D(s.TEXTURE_2D,Ct,Tt,ot.width,ot.height),yt&&It(b,ot,vt,Ft)):e.texImage2D(s.TEXTURE_2D,0,Tt,ot.width,ot.height,0,vt,Ft,ot.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){B&&ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ct,Tt,qt[0].width,qt[0].height,ot.depth);for(let ht=0,st=qt.length;ht<st;ht++)if(xt=qt[ht],b.format!==vn)if(vt!==null)if(B){if(yt)if(b.layerUpdates.size>0){const Dt=tc(xt.width,xt.height,b.format,b.type);for(const Yt of b.layerUpdates){const pe=xt.data.subarray(Yt*Dt/xt.data.BYTES_PER_ELEMENT,(Yt+1)*Dt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,Yt,xt.width,xt.height,1,vt,pe)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,xt.width,xt.height,ot.depth,vt,xt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ht,Tt,xt.width,xt.height,ot.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?yt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,xt.width,xt.height,ot.depth,vt,Ft,xt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ht,Tt,xt.width,xt.height,ot.depth,0,vt,Ft,xt.data)}else{B&&ut&&e.texStorage2D(s.TEXTURE_2D,Ct,Tt,qt[0].width,qt[0].height);for(let ht=0,st=qt.length;ht<st;ht++)xt=qt[ht],b.format!==vn?vt!==null?B?yt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ht,0,0,xt.width,xt.height,vt,xt.data):e.compressedTexImage2D(s.TEXTURE_2D,ht,Tt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?yt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,xt.width,xt.height,vt,Ft,xt.data):e.texImage2D(s.TEXTURE_2D,ht,Tt,xt.width,xt.height,0,vt,Ft,xt.data)}else if(b.isDataArrayTexture)if(B){if(ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ct,Tt,ot.width,ot.height,ot.depth),yt)if(b.layerUpdates.size>0){const ht=tc(ot.width,ot.height,b.format,b.type);for(const st of b.layerUpdates){const Dt=ot.data.subarray(st*ht/ot.data.BYTES_PER_ELEMENT,(st+1)*ht/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,st,ot.width,ot.height,1,vt,Ft,Dt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,vt,Ft,ot.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Tt,ot.width,ot.height,ot.depth,0,vt,Ft,ot.data);else if(b.isData3DTexture)B?(ut&&e.texStorage3D(s.TEXTURE_3D,Ct,Tt,ot.width,ot.height,ot.depth),yt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,vt,Ft,ot.data)):e.texImage3D(s.TEXTURE_3D,0,Tt,ot.width,ot.height,ot.depth,0,vt,Ft,ot.data);else if(b.isFramebufferTexture){if(ut)if(B)e.texStorage2D(s.TEXTURE_2D,Ct,Tt,ot.width,ot.height);else{let ht=ot.width,st=ot.height;for(let Dt=0;Dt<Ct;Dt++)e.texImage2D(s.TEXTURE_2D,Dt,Tt,ht,st,0,vt,Ft,null),ht>>=1,st>>=1}}else if(qt.length>0){if(B&&ut){const ht=Vt(qt[0]);e.texStorage2D(s.TEXTURE_2D,Ct,Tt,ht.width,ht.height)}for(let ht=0,st=qt.length;ht<st;ht++)xt=qt[ht],B?yt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,vt,Ft,xt):e.texImage2D(s.TEXTURE_2D,ht,Tt,vt,Ft,xt);b.generateMipmaps=!1}else if(B){if(ut){const ht=Vt(ot);e.texStorage2D(s.TEXTURE_2D,Ct,Tt,ht.width,ht.height)}yt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt,Ft,ot)}else e.texImage2D(s.TEXTURE_2D,0,Tt,vt,Ft,ot);g(b)&&p(U),j.__version=O.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function et(C,b,M){if(b.image.length!==6)return;const U=Pt(C,b),z=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+M);const O=n.get(z);if(z.version!==O.__version||U===!0){e.activeTexture(s.TEXTURE0+M);const j=oe.getPrimaries(oe.workingColorSpace),Q=b.colorSpace===$n?null:oe.getPrimaries(b.colorSpace),mt=b.colorSpace===$n||j===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Mt=b.isCompressedTexture||b.image[0].isCompressedTexture,ot=b.image[0]&&b.image[0].isDataTexture,vt=[];for(let st=0;st<6;st++)!Mt&&!ot?vt[st]=_(b.image[st],!0,i.maxCubemapSize):vt[st]=ot?b.image[st].image:b.image[st],vt[st]=Xt(b,vt[st]);const Ft=vt[0],Tt=r.convert(b.format,b.colorSpace),xt=r.convert(b.type),qt=x(b.internalFormat,Tt,xt,b.colorSpace),B=b.isVideoTexture!==!0,ut=O.__version===void 0||U===!0,yt=z.dataReady;let Ct=R(b,Ft);dt(s.TEXTURE_CUBE_MAP,b);let ht;if(Mt){B&&ut&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,qt,Ft.width,Ft.height);for(let st=0;st<6;st++){ht=vt[st].mipmaps;for(let Dt=0;Dt<ht.length;Dt++){const Yt=ht[Dt];b.format!==vn?Tt!==null?B?yt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt,0,0,Yt.width,Yt.height,Tt,Yt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt,qt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt,0,0,Yt.width,Yt.height,Tt,xt,Yt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt,qt,Yt.width,Yt.height,0,Tt,xt,Yt.data)}}}else{if(ht=b.mipmaps,B&&ut){ht.length>0&&Ct++;const st=Vt(vt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,qt,st.width,st.height)}for(let st=0;st<6;st++)if(ot){B?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,vt[st].width,vt[st].height,Tt,xt,vt[st].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,qt,vt[st].width,vt[st].height,0,Tt,xt,vt[st].data);for(let Dt=0;Dt<ht.length;Dt++){const pe=ht[Dt].image[st].image;B?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt+1,0,0,pe.width,pe.height,Tt,xt,pe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt+1,qt,pe.width,pe.height,0,Tt,xt,pe.data)}}else{B?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Tt,xt,vt[st]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,qt,Tt,xt,vt[st]);for(let Dt=0;Dt<ht.length;Dt++){const Yt=ht[Dt];B?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt+1,0,0,Tt,xt,Yt.image[st]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt+1,qt,Tt,xt,Yt.image[st])}}}g(b)&&p(s.TEXTURE_CUBE_MAP),O.__version=z.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function wt(C,b,M,U,z,O){const j=r.convert(M.format,M.colorSpace),Q=r.convert(M.type),mt=x(M.internalFormat,j,Q,M.colorSpace),Mt=n.get(b),ot=n.get(M);if(ot.__renderTarget=b,!Mt.__hasExternalTextures){const vt=Math.max(1,b.width>>O),Ft=Math.max(1,b.height>>O);z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?e.texImage3D(z,O,mt,vt,Ft,b.depth,0,j,Q,null):e.texImage2D(z,O,mt,vt,Ft,0,j,Q,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),lt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,U,z,ot.__webglTexture,0,ct(b)):(z===s.TEXTURE_2D||z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,U,z,ot.__webglTexture,O),e.bindFramebuffer(s.FRAMEBUFFER,null)}function St(C,b,M){if(s.bindRenderbuffer(s.RENDERBUFFER,C),b.depthBuffer){const U=b.depthTexture,z=U&&U.isDepthTexture?U.type:null,O=v(b.stencilBuffer,z),j=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=ct(b);lt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Q,O,b.width,b.height):M?s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,O,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,O,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,C)}else{const U=b.textures;for(let z=0;z<U.length;z++){const O=U[z],j=r.convert(O.format,O.colorSpace),Q=r.convert(O.type),mt=x(O.internalFormat,j,Q,O.colorSpace),Mt=ct(b);M&&lt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Mt,mt,b.width,b.height):lt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Mt,mt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,mt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function gt(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const U=n.get(b.depthTexture);U.__renderTarget=b,(!U.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G(b.depthTexture,0);const z=U.__webglTexture,O=ct(b);if(b.depthTexture.format===ks)lt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,z,0,O):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,z,0);else if(b.depthTexture.format===Hs)lt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,z,0,O):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,z,0);else throw new Error("Unknown depthTexture format")}function Ot(C){const b=n.get(C),M=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const U=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),U){const z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,U.removeEventListener("dispose",z)};U.addEventListener("dispose",z),b.__depthDisposeCallback=z}b.__boundDepthTexture=U}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(M)throw new Error("target.depthTexture not supported in Cube render targets");const U=C.texture.mipmaps;U&&U.length>0?gt(b.__webglFramebuffer[0],C):gt(b.__webglFramebuffer,C)}else if(M){b.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[U]),b.__webglDepthbuffer[U]===void 0)b.__webglDepthbuffer[U]=s.createRenderbuffer(),St(b.__webglDepthbuffer[U],C,!1);else{const z=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,O=b.__webglDepthbuffer[U];s.bindRenderbuffer(s.RENDERBUFFER,O),s.framebufferRenderbuffer(s.FRAMEBUFFER,z,s.RENDERBUFFER,O)}}else{const U=C.texture.mipmaps;if(U&&U.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),St(b.__webglDepthbuffer,C,!1);else{const z=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,O=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,O),s.framebufferRenderbuffer(s.FRAMEBUFFER,z,s.RENDERBUFFER,O)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Zt(C,b,M){const U=n.get(C);b!==void 0&&wt(U.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),M!==void 0&&Ot(C)}function I(C){const b=C.texture,M=n.get(C),U=n.get(b);C.addEventListener("dispose",E);const z=C.textures,O=C.isWebGLCubeRenderTarget===!0,j=z.length>1;if(j||(U.__webglTexture===void 0&&(U.__webglTexture=s.createTexture()),U.__version=b.version,o.memory.textures++),O){M.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps&&b.mipmaps.length>0){M.__webglFramebuffer[Q]=[];for(let mt=0;mt<b.mipmaps.length;mt++)M.__webglFramebuffer[Q][mt]=s.createFramebuffer()}else M.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){M.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)M.__webglFramebuffer[Q]=s.createFramebuffer()}else M.__webglFramebuffer=s.createFramebuffer();if(j)for(let Q=0,mt=z.length;Q<mt;Q++){const Mt=n.get(z[Q]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&lt(C)===!1){M.__webglMultisampledFramebuffer=s.createFramebuffer(),M.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,M.__webglMultisampledFramebuffer);for(let Q=0;Q<z.length;Q++){const mt=z[Q];M.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,M.__webglColorRenderbuffer[Q]);const Mt=r.convert(mt.format,mt.colorSpace),ot=r.convert(mt.type),vt=x(mt.internalFormat,Mt,ot,mt.colorSpace,C.isXRRenderTarget===!0),Ft=ct(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft,vt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,M.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(M.__webglDepthRenderbuffer=s.createRenderbuffer(),St(M.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(O){e.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture),dt(s.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps&&b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)wt(M.__webglFramebuffer[Q][mt],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt);else wt(M.__webglFramebuffer[Q],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);g(b)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(j){for(let Q=0,mt=z.length;Q<mt;Q++){const Mt=z[Q],ot=n.get(Mt);let vt=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(vt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(vt,ot.__webglTexture),dt(vt,Mt),wt(M.__webglFramebuffer,C,Mt,s.COLOR_ATTACHMENT0+Q,vt,0),g(Mt)&&p(vt)}e.unbindTexture()}else{let Q=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,U.__webglTexture),dt(Q,b),b.mipmaps&&b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)wt(M.__webglFramebuffer[mt],C,b,s.COLOR_ATTACHMENT0,Q,mt);else wt(M.__webglFramebuffer,C,b,s.COLOR_ATTACHMENT0,Q,0);g(b)&&p(Q),e.unbindTexture()}C.depthBuffer&&Ot(C)}function nt(C){const b=C.textures;for(let M=0,U=b.length;M<U;M++){const z=b[M];if(g(z)){const O=w(C),j=n.get(z).__webglTexture;e.bindTexture(O,j),p(O),e.unbindTexture()}}}const it=[],J=[];function K(C){if(C.samples>0){if(lt(C)===!1){const b=C.textures,M=C.width,U=C.height;let z=s.COLOR_BUFFER_BIT;const O=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=n.get(C),Q=b.length>1;if(Q)for(let Mt=0;Mt<b.length;Mt++)e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,j.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer);const mt=C.texture.mipmaps;mt&&mt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,j.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let Mt=0;Mt<b.length;Mt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(z|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(z|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,j.__webglColorRenderbuffer[Mt]);const ot=n.get(b[Mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ot,0)}s.blitFramebuffer(0,0,M,U,0,0,M,U,z,s.NEAREST),l===!0&&(it.length=0,J.length=0,it.push(s.COLOR_ATTACHMENT0+Mt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(it.push(O),J.push(O),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,J)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let Mt=0;Mt<b.length;Mt++){e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,j.__webglColorRenderbuffer[Mt]);const ot=n.get(b[Mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,j.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,ot,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const b=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function ct(C){return Math.min(i.maxSamples,C.samples)}function lt(C){const b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function _t(C){const b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Xt(C,b){const M=C.colorSpace,U=C.format,z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||M!==ss&&M!==$n&&(oe.getTransfer(M)===ue?(U!==vn||z!==An)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",M)),b}function Vt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.setTexture2D=G,this.setTexture2DArray=V,this.setTexture3D=$,this.setTextureCube=W,this.rebindTextures=Zt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=lt}function Xg(s,t){function e(n,i=$n){let r;const o=oe.getTransfer(i);if(n===An)return s.UNSIGNED_BYTE;if(n===Ha)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Zc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Kc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yc)return s.BYTE;if(n===$c)return s.SHORT;if(n===Os)return s.UNSIGNED_SHORT;if(n===ka)return s.INT;if(n===Ti)return s.UNSIGNED_INT;if(n===xn)return s.FLOAT;if(n===Ys)return s.HALF_FLOAT;if(n===Jc)return s.ALPHA;if(n===jc)return s.RGB;if(n===vn)return s.RGBA;if(n===ks)return s.DEPTH_COMPONENT;if(n===Hs)return s.DEPTH_STENCIL;if(n===qr)return s.RED;if(n===Va)return s.RED_INTEGER;if(n===Qc)return s.RG;if(n===Wa)return s.RG_INTEGER;if(n===Xa)return s.RGBA_INTEGER;if(n===Lr||n===Dr||n===Ir||n===Ur)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ra||n===oa||n===aa||n===la)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===la)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ca||n===ha||n===ua)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ca||n===ha)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ua)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fa||n===da||n===pa||n===ma||n===ga||n===_a||n===xa||n===va||n===Ma||n===ya||n===Sa||n===wa||n===ba||n===Ta)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===da)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ma)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ga)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_a)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===va)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ma)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ya)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ba)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ta)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ea||n===Aa||n===Ra)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ea)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Aa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ra)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ca||n===Pa||n===La||n===Da)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ca)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Da)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yg=`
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

}`;class $g{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new _h(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Rn({vertexShader:qg,fragmentShader:Yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new At(new Xe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zg extends ls{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null;const _=typeof XRWebGLBinding<"u",g=new $g,p={},w=e.getContextAttributes();let x=null,v=null;const R=[],A=[],E=new pt;let L=null;const S=new rn;S.viewport=new fe;const y=new rn;y.viewport=new fe;const P=[S,y],N=new gd;let F=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let et=R[Z];return et===void 0&&(et=new yo,R[Z]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Z){let et=R[Z];return et===void 0&&(et=new yo,R[Z]=et),et.getGripSpace()},this.getHand=function(Z){let et=R[Z];return et===void 0&&(et=new yo,R[Z]=et),et.getHandSpace()};function G(Z){const et=A.indexOf(Z.inputSource);if(et===-1)return;const wt=R[et];wt!==void 0&&(wt.update(Z.inputSource,Z.frame,c||o),wt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",$);for(let Z=0;Z<R.length;Z++){const et=A[Z];et!==null&&(A[Z]=null,R[Z].disconnect(et))}F=null,X=null,g.reset();for(const Z in p)delete p[Z];t.setRenderTarget(x),d=null,f=null,u=null,i=null,v=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(x=t.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",V),i.addEventListener("inputsourceschange",$),w.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,St=null,gt=null;w.depth&&(gt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=w.stencil?Hs:ks,St=w.stencil?Bs:Ti);const Ot={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ot),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Ei(f.textureWidth,f.textureHeight,{format:vn,type:An,depthTexture:new gh(f.textureWidth,f.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const wt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,wt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Ei(d.framebufferWidth,d.framebufferHeight,{format:vn,type:An,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),It.setContext(i),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(Z){for(let et=0;et<Z.removed.length;et++){const wt=Z.removed[et],St=A.indexOf(wt);St>=0&&(A[St]=null,R[St].disconnect(wt))}for(let et=0;et<Z.added.length;et++){const wt=Z.added[et];let St=A.indexOf(wt);if(St===-1){for(let Ot=0;Ot<R.length;Ot++)if(Ot>=A.length){A.push(wt),St=Ot;break}else if(A[Ot]===null){A[Ot]=wt,St=Ot;break}if(St===-1)break}const gt=R[St];gt&&gt.connect(wt)}}const W=new D,tt=new D;function at(Z,et,wt){W.setFromMatrixPosition(et.matrixWorld),tt.setFromMatrixPosition(wt.matrixWorld);const St=W.distanceTo(tt),gt=et.projectionMatrix.elements,Ot=wt.projectionMatrix.elements,Zt=gt[14]/(gt[10]-1),I=gt[14]/(gt[10]+1),nt=(gt[9]+1)/gt[5],it=(gt[9]-1)/gt[5],J=(gt[8]-1)/gt[0],K=(Ot[8]+1)/Ot[0],ct=Zt*J,lt=Zt*K,_t=St/(-J+K),Xt=_t*-J;if(et.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Xt),Z.translateZ(_t),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),gt[10]===-1)Z.projectionMatrix.copy(et.projectionMatrix),Z.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Vt=Zt+_t,C=I+_t,b=ct-Xt,M=lt+(St-Xt),U=nt*I/C*Vt,z=it*I/C*Vt;Z.projectionMatrix.makePerspective(b,M,U,z,Vt,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function rt(Z,et){et===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(et.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let et=Z.near,wt=Z.far;g.texture!==null&&(g.depthNear>0&&(et=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),N.near=y.near=S.near=et,N.far=y.far=S.far=wt,(F!==N.near||X!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),F=N.near,X=N.far),N.layers.mask=Z.layers.mask|6,S.layers.mask=N.layers.mask&3,y.layers.mask=N.layers.mask&5;const St=Z.parent,gt=N.cameras;rt(N,St);for(let Ot=0;Ot<gt.length;Ot++)rt(gt[Ot],St);gt.length===2?at(N,S,y):N.projectionMatrix.copy(S.projectionMatrix),dt(Z,N,St)};function dt(Z,et,wt){wt===null?Z.matrix.copy(et.matrixWorld):(Z.matrix.copy(wt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(et.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(et.projectionMatrix),Z.projectionMatrixInverse.copy(et.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Gs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(Z){return p[Z]};let Pt=null;function Gt(Z,et){if(h=et.getViewerPose(c||o),m=et,h!==null){const wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let St=!1;wt.length!==N.cameras.length&&(N.cameras.length=0,St=!0);for(let I=0;I<wt.length;I++){const nt=wt[I];let it=null;if(d!==null)it=d.getViewport(nt);else{const K=u.getViewSubImage(f,nt);it=K.viewport,I===0&&(t.setRenderTargetTextures(v,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(v))}let J=P[I];J===void 0&&(J=new rn,J.layers.enable(I),J.viewport=new fe,P[I]=J),J.matrix.fromArray(nt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(nt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(it.x,it.y,it.width,it.height),I===0&&(N.matrix.copy(J.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),St===!0&&N.cameras.push(J)}const gt=i.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const I=u.getDepthInformation(wt[0]);I&&I.isValid&&I.texture&&g.init(I,i.renderState)}if(gt&&gt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let I=0;I<wt.length;I++){const nt=wt[I].camera;if(nt){let it=p[nt];it||(it=new _h,p[nt]=it);const J=u.getCameraImage(nt);it.sourceTexture=J}}}}for(let wt=0;wt<R.length;wt++){const St=A[wt],gt=R[wt];St!==null&&gt!==void 0&&gt.update(St,et,c||o)}Pt&&Pt(Z,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),m=null}const It=new Ph;It.setAnimationLoop(Gt),this.setAnimationLoop=function(Z){Pt=Z},this.dispose=function(){}}}const ui=new an,Kg=new ee;function Jg(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ch(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,w,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,w,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===qe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===qe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const w=t.get(p),x=w.envMap,v=w.envMapRotation;x&&(g.envMap.value=x,ui.copy(v),ui.x*=-1,ui.y*=-1,ui.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),g.envMapRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(ui)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,w,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const w=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function jg(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,x){const v=x.program;n.uniformBlockBinding(w,v)}function c(w,x){let v=i[w.id];v===void 0&&(m(w),v=h(w),i[w.id]=v,w.addEventListener("dispose",g));const R=x.program;n.updateUBOMapping(w,R);const A=t.render.frame;r[w.id]!==A&&(f(w),r[w.id]=A)}function h(w){const x=u();w.__bindingPointIndex=x;const v=s.createBuffer(),R=w.__size,A=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,R,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,v),v}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const x=i[w.id],v=w.uniforms,R=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let A=0,E=v.length;A<E;A++){const L=Array.isArray(v[A])?v[A]:[v[A]];for(let S=0,y=L.length;S<y;S++){const P=L[S];if(d(P,A,S,R)===!0){const N=P.__offset,F=Array.isArray(P.value)?P.value:[P.value];let X=0;for(let G=0;G<F.length;G++){const V=F[G],$=_(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,N+X,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,X),X+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(w,x,v,R){const A=w.value,E=x+"_"+v;if(R[E]===void 0)return typeof A=="number"||typeof A=="boolean"?R[E]=A:R[E]=A.clone(),!0;{const L=R[E];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return R[E]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function m(w){const x=w.uniforms;let v=0;const R=16;for(let E=0,L=x.length;E<L;E++){const S=Array.isArray(x[E])?x[E]:[x[E]];for(let y=0,P=S.length;y<P;y++){const N=S[y],F=Array.isArray(N.value)?N.value:[N.value];for(let X=0,G=F.length;X<G;X++){const V=F[X],$=_(V),W=v%R,tt=W%$.boundary,at=W+tt;v+=tt,at!==0&&R-at<$.storage&&(v+=R-at),N.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=$.storage}}}const A=v%R;return A>0&&(v+=R-A),w.__size=v,w.__cache={},this}function _(w){const x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function g(w){const x=w.target;x.removeEventListener("dispose",g);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const w in i)s.deleteBuffer(i[w]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}class Qg{constructor(t={}){const{canvas:e=$u(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const w=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let R=!1;this._outputColorSpace=Ke;let A=0,E=0,L=null,S=-1,y=null;const P=new fe,N=new fe;let F=null;const X=new zt(0);let G=0,V=e.width,$=e.height,W=1,tt=null,at=null;const rt=new fe(0,0,V,$),dt=new fe(0,0,V,$);let Pt=!1;const Gt=new Ka;let It=!1,Z=!1;const et=new ee,wt=new D,St=new fe,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ot=!1;function Zt(){return L===null?W:1}let I=n;function nt(T,k){return e.getContext(T,k)}try{const T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ba}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",ht,!1),I===null){const k="webgl2";if(I=nt(k,T),I===null)throw nt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let it,J,K,ct,lt,_t,Xt,Vt,C,b,M,U,z,O,j,Q,mt,Mt,ot,vt,Ft,Tt,xt,qt;function B(){it=new cm(I),it.init(),Tt=new Xg(I,it),J=new nm(I,it,t,Tt),K=new Vg(I,it),J.reversedDepthBuffer&&f&&K.buffers.depth.setReversed(!0),ct=new fm(I),lt=new Pg,_t=new Wg(I,it,K,lt,J,Tt,ct),Xt=new sm(v),Vt=new lm(v),C=new xd(I),xt=new tm(I,C),b=new hm(I,C,ct,xt),M=new pm(I,b,C,ct),ot=new dm(I,J,_t),Q=new im(lt),U=new Cg(v,Xt,Vt,it,J,xt,Q),z=new Jg(v,lt),O=new Dg,j=new Og(it),Mt=new Q0(v,Xt,Vt,K,M,d,l),mt=new Hg(v,M,J),qt=new jg(I,ct,J,K),vt=new em(I,it,ct),Ft=new um(I,it,ct),ct.programs=U.programs,v.capabilities=J,v.extensions=it,v.properties=lt,v.renderLists=O,v.shadowMap=mt,v.state=K,v.info=ct}B();const ut=new Zg(v,I);this.xr=ut,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const T=it.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=it.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(V,$,!1))},this.getSize=function(T){return T.set(V,$)},this.setSize=function(T,k,q=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,$=k,e.width=Math.floor(T*W),e.height=Math.floor(k*W),q===!0&&(e.style.width=T+"px",e.style.height=k+"px"),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(V*W,$*W).floor()},this.setDrawingBufferSize=function(T,k,q){V=T,$=k,W=q,e.width=Math.floor(T*q),e.height=Math.floor(k*q),this.setViewport(0,0,T,k)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(rt)},this.setViewport=function(T,k,q,Y){T.isVector4?rt.set(T.x,T.y,T.z,T.w):rt.set(T,k,q,Y),K.viewport(P.copy(rt).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(dt)},this.setScissor=function(T,k,q,Y){T.isVector4?dt.set(T.x,T.y,T.z,T.w):dt.set(T,k,q,Y),K.scissor(N.copy(dt).multiplyScalar(W).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(T){K.setScissorTest(Pt=T)},this.setOpaqueSort=function(T){tt=T},this.setTransparentSort=function(T){at=T},this.getClearColor=function(T){return T.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,q=!0){let Y=0;if(T){let H=!1;if(L!==null){const ft=L.texture.format;H=ft===Xa||ft===Wa||ft===Va}if(H){const ft=L.texture.type,Et=ft===An||ft===Ti||ft===Os||ft===Bs||ft===Ha||ft===Ga,Lt=Mt.getClearColor(),Rt=Mt.getClearAlpha(),Ht=Lt.r,Wt=Lt.g,Bt=Lt.b;Et?(m[0]=Ht,m[1]=Wt,m[2]=Bt,m[3]=Rt,I.clearBufferuiv(I.COLOR,0,m)):(_[0]=Ht,_[1]=Wt,_[2]=Bt,_[3]=Rt,I.clearBufferiv(I.COLOR,0,_))}else Y|=I.COLOR_BUFFER_BIT}k&&(Y|=I.DEPTH_BUFFER_BIT),q&&(Y|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Mt.dispose(),O.dispose(),j.dispose(),lt.dispose(),Xt.dispose(),Vt.dispose(),M.dispose(),xt.dispose(),qt.dispose(),U.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Mn),ut.removeEventListener("sessionend",ol),si.stop()};function yt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const T=ct.autoReset,k=mt.enabled,q=mt.autoUpdate,Y=mt.needsUpdate,H=mt.type;B(),ct.autoReset=T,mt.enabled=k,mt.autoUpdate=q,mt.needsUpdate=Y,mt.type=H}function ht(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function st(T){const k=T.target;k.removeEventListener("dispose",st),Dt(k)}function Dt(T){Yt(T),lt.remove(T)}function Yt(T){const k=lt.get(T).programs;k!==void 0&&(k.forEach(function(q){U.releaseProgram(q)}),T.isShaderMaterial&&U.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,q,Y,H,ft){k===null&&(k=gt);const Et=H.isMesh&&H.matrixWorld.determinant()<0,Lt=Hh(T,k,q,Y,H);K.setMaterial(Y,Et);let Rt=q.index,Ht=1;if(Y.wireframe===!0){if(Rt=b.getWireframeAttribute(q),Rt===void 0)return;Ht=2}const Wt=q.drawRange,Bt=q.attributes.position;let te=Wt.start*Ht,he=(Wt.start+Wt.count)*Ht;ft!==null&&(te=Math.max(te,ft.start*Ht),he=Math.min(he,(ft.start+ft.count)*Ht)),Rt!==null?(te=Math.max(te,0),he=Math.min(he,Rt.count)):Bt!=null&&(te=Math.max(te,0),he=Math.min(he,Bt.count));const be=he-te;if(be<0||be===1/0)return;xt.setup(H,Y,Lt,q,Rt);let me,de=vt;if(Rt!==null&&(me=C.get(Rt),de=Ft,de.setIndex(me)),H.isMesh)Y.wireframe===!0?(K.setLineWidth(Y.wireframeLinewidth*Zt()),de.setMode(I.LINES)):de.setMode(I.TRIANGLES);else if(H.isLine){let kt=Y.linewidth;kt===void 0&&(kt=1),K.setLineWidth(kt*Zt()),H.isLineSegments?de.setMode(I.LINES):H.isLineLoop?de.setMode(I.LINE_LOOP):de.setMode(I.LINE_STRIP)}else H.isPoints?de.setMode(I.POINTS):H.isSprite&&de.setMode(I.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Vs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))de.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const kt=H._multiDrawStarts,xe=H._multiDrawCounts,ie=H._multiDrawCount,je=Rt?C.get(Rt).bytesPerElement:1,Pi=lt.get(Y).currentProgram.getUniforms();for(let Qe=0;Qe<ie;Qe++)Pi.setValue(I,"_gl_DrawID",Qe),de.render(kt[Qe]/je,xe[Qe])}else if(H.isInstancedMesh)de.renderInstances(te,be,H.count);else if(q.isInstancedBufferGeometry){const kt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,xe=Math.min(q.instanceCount,kt);de.renderInstances(te,be,xe)}else de.render(te,be)};function pe(T,k,q){T.transparent===!0&&T.side===Ae&&T.forceSinglePass===!1?(T.side=qe,T.needsUpdate=!0,Js(T,k,q),T.side=ei,T.needsUpdate=!0,Js(T,k,q),T.side=Ae):Js(T,k,q)}this.compile=function(T,k,q=null){q===null&&(q=T),p=j.get(q),p.init(k),x.push(p),q.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),T!==q&&T.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const Y=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ft=H.material;if(ft)if(Array.isArray(ft))for(let Et=0;Et<ft.length;Et++){const Lt=ft[Et];pe(Lt,q,H),Y.add(Lt)}else pe(ft,q,H),Y.add(ft)}),p=x.pop(),Y},this.compileAsync=function(T,k,q=null){const Y=this.compile(T,k,q);return new Promise(H=>{function ft(){if(Y.forEach(function(Et){lt.get(Et).currentProgram.isReady()&&Y.delete(Et)}),Y.size===0){H(T);return}setTimeout(ft,10)}it.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let ae=null;function Pn(T){ae&&ae(T)}function Mn(){si.stop()}function ol(){si.start()}const si=new Ph;si.setAnimationLoop(Pn),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(T){ae=T,ut.setAnimationLoop(T),T===null?si.stop():si.start()},ut.addEventListener("sessionstart",Mn),ut.addEventListener("sessionend",ol),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(k),k=ut.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,k,L),p=j.get(T,x.length),p.init(k),x.push(p),et.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Gt.setFromProjectionMatrix(et,Tn,k.reversedDepth),Z=this.localClippingEnabled,It=Q.init(this.clippingPlanes,Z),g=O.get(T,w.length),g.init(),w.push(g),ut.enabled===!0&&ut.isPresenting===!0){const ft=v.xr.getDepthSensingMesh();ft!==null&&Kr(ft,k,-1/0,v.sortObjects)}Kr(T,k,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(tt,at),Ot=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Ot&&Mt.addToRenderList(g,T),this.info.render.frame++,It===!0&&Q.beginShadows();const q=p.state.shadowsArray;mt.render(q,T,k),It===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,H=g.transmissive;if(p.setupLights(),k.isArrayCamera){const ft=k.cameras;if(H.length>0)for(let Et=0,Lt=ft.length;Et<Lt;Et++){const Rt=ft[Et];ll(Y,H,T,Rt)}Ot&&Mt.render(T);for(let Et=0,Lt=ft.length;Et<Lt;Et++){const Rt=ft[Et];al(g,T,Rt,Rt.viewport)}}else H.length>0&&ll(Y,H,T,k),Ot&&Mt.render(T),al(g,T,k);L!==null&&E===0&&(_t.updateMultisampleRenderTarget(L),_t.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(v,T,k),xt.resetDefaultState(),S=-1,y=null,x.pop(),x.length>0?(p=x[x.length-1],It===!0&&Q.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function Kr(T,k,q,Y){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Gt.intersectsSprite(T)){Y&&St.setFromMatrixPosition(T.matrixWorld).applyMatrix4(et);const Et=M.update(T),Lt=T.material;Lt.visible&&g.push(T,Et,Lt,q,St.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Gt.intersectsObject(T))){const Et=M.update(T),Lt=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),St.copy(T.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),St.copy(Et.boundingSphere.center)),St.applyMatrix4(T.matrixWorld).applyMatrix4(et)),Array.isArray(Lt)){const Rt=Et.groups;for(let Ht=0,Wt=Rt.length;Ht<Wt;Ht++){const Bt=Rt[Ht],te=Lt[Bt.materialIndex];te&&te.visible&&g.push(T,Et,te,q,St.z,Bt)}}else Lt.visible&&g.push(T,Et,Lt,q,St.z,null)}}const ft=T.children;for(let Et=0,Lt=ft.length;Et<Lt;Et++)Kr(ft[Et],k,q,Y)}function al(T,k,q,Y){const H=T.opaque,ft=T.transmissive,Et=T.transparent;p.setupLightsView(q),It===!0&&Q.setGlobalState(v.clippingPlanes,q),Y&&K.viewport(P.copy(Y)),H.length>0&&Ks(H,k,q),ft.length>0&&Ks(ft,k,q),Et.length>0&&Ks(Et,k,q),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function ll(T,k,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Ei(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Ys:An,minFilter:wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const ft=p.state.transmissionRenderTarget[Y.id],Et=Y.viewport||P;ft.setSize(Et.z*v.transmissionResolutionScale,Et.w*v.transmissionResolutionScale);const Lt=v.getRenderTarget(),Rt=v.getActiveCubeFace(),Ht=v.getActiveMipmapLevel();v.setRenderTarget(ft),v.getClearColor(X),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),Ot&&Mt.render(q);const Wt=v.toneMapping;v.toneMapping=Qn;const Bt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),It===!0&&Q.setGlobalState(v.clippingPlanes,Y),Ks(T,q,Y),_t.updateMultisampleRenderTarget(ft),_t.updateRenderTargetMipmap(ft),it.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let he=0,be=k.length;he<be;he++){const me=k[he],de=me.object,kt=me.geometry,xe=me.material,ie=me.group;if(xe.side===Ae&&de.layers.test(Y.layers)){const je=xe.side;xe.side=qe,xe.needsUpdate=!0,cl(de,q,Y,kt,xe,ie),xe.side=je,xe.needsUpdate=!0,te=!0}}te===!0&&(_t.updateMultisampleRenderTarget(ft),_t.updateRenderTargetMipmap(ft))}v.setRenderTarget(Lt,Rt,Ht),v.setClearColor(X,G),Bt!==void 0&&(Y.viewport=Bt),v.toneMapping=Wt}function Ks(T,k,q){const Y=k.isScene===!0?k.overrideMaterial:null;for(let H=0,ft=T.length;H<ft;H++){const Et=T[H],Lt=Et.object,Rt=Et.geometry,Ht=Et.group;let Wt=Et.material;Wt.allowOverride===!0&&Y!==null&&(Wt=Y),Lt.layers.test(q.layers)&&cl(Lt,k,q,Rt,Wt,Ht)}}function cl(T,k,q,Y,H,ft){T.onBeforeRender(v,k,q,Y,H,ft),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(v,k,q,Y,T,ft),H.transparent===!0&&H.side===Ae&&H.forceSinglePass===!1?(H.side=qe,H.needsUpdate=!0,v.renderBufferDirect(q,k,Y,H,T,ft),H.side=ei,H.needsUpdate=!0,v.renderBufferDirect(q,k,Y,H,T,ft),H.side=Ae):v.renderBufferDirect(q,k,Y,H,T,ft),T.onAfterRender(v,k,q,Y,H,ft)}function Js(T,k,q){k.isScene!==!0&&(k=gt);const Y=lt.get(T),H=p.state.lights,ft=p.state.shadowsArray,Et=H.state.version,Lt=U.getParameters(T,H.state,ft,k,q),Rt=U.getProgramCacheKey(Lt);let Ht=Y.programs;Y.environment=T.isMeshStandardMaterial?k.environment:null,Y.fog=k.fog,Y.envMap=(T.isMeshStandardMaterial?Vt:Xt).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Ht===void 0&&(T.addEventListener("dispose",st),Ht=new Map,Y.programs=Ht);let Wt=Ht.get(Rt);if(Wt!==void 0){if(Y.currentProgram===Wt&&Y.lightsStateVersion===Et)return ul(T,Lt),Wt}else Lt.uniforms=U.getUniforms(T),T.onBeforeCompile(Lt,v),Wt=U.acquireProgram(Lt,Rt),Ht.set(Rt,Wt),Y.uniforms=Lt.uniforms;const Bt=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Bt.clippingPlanes=Q.uniform),ul(T,Lt),Y.needsLights=Vh(T),Y.lightsStateVersion=Et,Y.needsLights&&(Bt.ambientLightColor.value=H.state.ambient,Bt.lightProbe.value=H.state.probe,Bt.directionalLights.value=H.state.directional,Bt.directionalLightShadows.value=H.state.directionalShadow,Bt.spotLights.value=H.state.spot,Bt.spotLightShadows.value=H.state.spotShadow,Bt.rectAreaLights.value=H.state.rectArea,Bt.ltc_1.value=H.state.rectAreaLTC1,Bt.ltc_2.value=H.state.rectAreaLTC2,Bt.pointLights.value=H.state.point,Bt.pointLightShadows.value=H.state.pointShadow,Bt.hemisphereLights.value=H.state.hemi,Bt.directionalShadowMap.value=H.state.directionalShadowMap,Bt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Bt.spotShadowMap.value=H.state.spotShadowMap,Bt.spotLightMatrix.value=H.state.spotLightMatrix,Bt.spotLightMap.value=H.state.spotLightMap,Bt.pointShadowMap.value=H.state.pointShadowMap,Bt.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=Wt,Y.uniformsList=null,Wt}function hl(T){if(T.uniformsList===null){const k=T.currentProgram.getUniforms();T.uniformsList=Nr.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function ul(T,k){const q=lt.get(T);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function Hh(T,k,q,Y,H){k.isScene!==!0&&(k=gt),_t.resetTextureUnits();const ft=k.fog,Et=Y.isMeshStandardMaterial?k.environment:null,Lt=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ss,Rt=(Y.isMeshStandardMaterial?Vt:Xt).get(Y.envMap||Et),Ht=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Wt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Bt=!!q.morphAttributes.position,te=!!q.morphAttributes.normal,he=!!q.morphAttributes.color;let be=Qn;Y.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(be=v.toneMapping);const me=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,de=me!==void 0?me.length:0,kt=lt.get(Y),xe=p.state.lights;if(It===!0&&(Z===!0||T!==y)){const Ge=T===y&&Y.id===S;Q.setState(Y,T,Ge)}let ie=!1;Y.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==xe.state.version||kt.outputColorSpace!==Lt||H.isBatchedMesh&&kt.batching===!1||!H.isBatchedMesh&&kt.batching===!0||H.isBatchedMesh&&kt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&kt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&kt.instancing===!1||!H.isInstancedMesh&&kt.instancing===!0||H.isSkinnedMesh&&kt.skinning===!1||!H.isSkinnedMesh&&kt.skinning===!0||H.isInstancedMesh&&kt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&kt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&kt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&kt.instancingMorph===!1&&H.morphTexture!==null||kt.envMap!==Rt||Y.fog===!0&&kt.fog!==ft||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==Q.numPlanes||kt.numIntersection!==Q.numIntersection)||kt.vertexAlphas!==Ht||kt.vertexTangents!==Wt||kt.morphTargets!==Bt||kt.morphNormals!==te||kt.morphColors!==he||kt.toneMapping!==be||kt.morphTargetsCount!==de)&&(ie=!0):(ie=!0,kt.__version=Y.version);let je=kt.currentProgram;ie===!0&&(je=Js(Y,k,H));let Pi=!1,Qe=!1,hs=!1;const ve=je.getUniforms(),ln=kt.uniforms;if(K.useProgram(je.program)&&(Pi=!0,Qe=!0,hs=!0),Y.id!==S&&(S=Y.id,Qe=!0),Pi||y!==T){K.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ve.setValue(I,"projectionMatrix",T.projectionMatrix),ve.setValue(I,"viewMatrix",T.matrixWorldInverse);const $e=ve.map.cameraPosition;$e!==void 0&&$e.setValue(I,wt.setFromMatrixPosition(T.matrixWorld)),J.logarithmicDepthBuffer&&ve.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ve.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,Qe=!0,hs=!0)}if(H.isSkinnedMesh){ve.setOptional(I,H,"bindMatrix"),ve.setOptional(I,H,"bindMatrixInverse");const Ge=H.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),ve.setValue(I,"boneTexture",Ge.boneTexture,_t))}H.isBatchedMesh&&(ve.setOptional(I,H,"batchingTexture"),ve.setValue(I,"batchingTexture",H._matricesTexture,_t),ve.setOptional(I,H,"batchingIdTexture"),ve.setValue(I,"batchingIdTexture",H._indirectTexture,_t),ve.setOptional(I,H,"batchingColorTexture"),H._colorsTexture!==null&&ve.setValue(I,"batchingColorTexture",H._colorsTexture,_t));const cn=q.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&ot.update(H,q,je),(Qe||kt.receiveShadow!==H.receiveShadow)&&(kt.receiveShadow=H.receiveShadow,ve.setValue(I,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(ln.envMap.value=Rt,ln.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&k.environment!==null&&(ln.envMapIntensity.value=k.environmentIntensity),Qe&&(ve.setValue(I,"toneMappingExposure",v.toneMappingExposure),kt.needsLights&&Gh(ln,hs),ft&&Y.fog===!0&&z.refreshFogUniforms(ln,ft),z.refreshMaterialUniforms(ln,Y,W,$,p.state.transmissionRenderTarget[T.id]),Nr.upload(I,hl(kt),ln,_t)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Nr.upload(I,hl(kt),ln,_t),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ve.setValue(I,"center",H.center),ve.setValue(I,"modelViewMatrix",H.modelViewMatrix),ve.setValue(I,"normalMatrix",H.normalMatrix),ve.setValue(I,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Ge=Y.uniformsGroups;for(let $e=0,Jr=Ge.length;$e<Jr;$e++){const ri=Ge[$e];qt.update(ri,je),qt.bind(ri,je)}}return je}function Gh(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function Vh(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,k,q){const Y=lt.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),lt.get(T.texture).__webglTexture=k,lt.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){const q=lt.get(T);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0};const Wh=I.createFramebuffer();this.setRenderTarget=function(T,k=0,q=0){L=T,A=k,E=q;let Y=!0,H=null,ft=!1,Et=!1;if(T){const Rt=lt.get(T);if(Rt.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(I.FRAMEBUFFER,null),Y=!1;else if(Rt.__webglFramebuffer===void 0)_t.setupRenderTarget(T);else if(Rt.__hasExternalTextures)_t.rebindTextures(T,lt.get(T.texture).__webglTexture,lt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Bt=T.depthTexture;if(Rt.__boundDepthTexture!==Bt){if(Bt!==null&&lt.has(Bt)&&(T.width!==Bt.image.width||T.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(T)}}const Ht=T.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Et=!0);const Wt=lt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Wt[k])?H=Wt[k][q]:H=Wt[k],ft=!0):T.samples>0&&_t.useMultisampledRTT(T)===!1?H=lt.get(T).__webglMultisampledFramebuffer:Array.isArray(Wt)?H=Wt[q]:H=Wt,P.copy(T.viewport),N.copy(T.scissor),F=T.scissorTest}else P.copy(rt).multiplyScalar(W).floor(),N.copy(dt).multiplyScalar(W).floor(),F=Pt;if(q!==0&&(H=Wh),K.bindFramebuffer(I.FRAMEBUFFER,H)&&Y&&K.drawBuffers(T,H),K.viewport(P),K.scissor(N),K.setScissorTest(F),ft){const Rt=lt.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+k,Rt.__webglTexture,q)}else if(Et){const Rt=k;for(let Ht=0;Ht<T.textures.length;Ht++){const Wt=lt.get(T.textures[Ht]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ht,Wt.__webglTexture,q,Rt)}}else if(T!==null&&q!==0){const Rt=lt.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Rt.__webglTexture,q)}S=-1},this.readRenderTargetPixels=function(T,k,q,Y,H,ft,Et,Lt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(Rt=Rt[Et]),Rt){K.bindFramebuffer(I.FRAMEBUFFER,Rt);try{const Ht=T.textures[Lt],Wt=Ht.format,Bt=Ht.type;if(!J.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-Y&&q>=0&&q<=T.height-H&&(T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Lt),I.readPixels(k,q,Y,H,Tt.convert(Wt),Tt.convert(Bt),ft))}finally{const Ht=L!==null?lt.get(L).__webglFramebuffer:null;K.bindFramebuffer(I.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(T,k,q,Y,H,ft,Et,Lt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(Rt=Rt[Et]),Rt)if(k>=0&&k<=T.width-Y&&q>=0&&q<=T.height-H){K.bindFramebuffer(I.FRAMEBUFFER,Rt);const Ht=T.textures[Lt],Wt=Ht.format,Bt=Ht.type;if(!J.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const te=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,te),I.bufferData(I.PIXEL_PACK_BUFFER,ft.byteLength,I.STREAM_READ),T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Lt),I.readPixels(k,q,Y,H,Tt.convert(Wt),Tt.convert(Bt),0);const he=L!==null?lt.get(L).__webglFramebuffer:null;K.bindFramebuffer(I.FRAMEBUFFER,he);const be=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Zu(I,be,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,te),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ft),I.deleteBuffer(te),I.deleteSync(be),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,q=0){const Y=Math.pow(2,-q),H=Math.floor(T.image.width*Y),ft=Math.floor(T.image.height*Y),Et=k!==null?k.x:0,Lt=k!==null?k.y:0;_t.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,q,0,0,Et,Lt,H,ft),K.unbindTexture()};const Xh=I.createFramebuffer(),qh=I.createFramebuffer();this.copyTextureToTexture=function(T,k,q=null,Y=null,H=0,ft=null){ft===null&&(H!==0?(Vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=H,H=0):ft=0);let Et,Lt,Rt,Ht,Wt,Bt,te,he,be;const me=T.isCompressedTexture?T.mipmaps[ft]:T.image;if(q!==null)Et=q.max.x-q.min.x,Lt=q.max.y-q.min.y,Rt=q.isBox3?q.max.z-q.min.z:1,Ht=q.min.x,Wt=q.min.y,Bt=q.isBox3?q.min.z:0;else{const cn=Math.pow(2,-H);Et=Math.floor(me.width*cn),Lt=Math.floor(me.height*cn),T.isDataArrayTexture?Rt=me.depth:T.isData3DTexture?Rt=Math.floor(me.depth*cn):Rt=1,Ht=0,Wt=0,Bt=0}Y!==null?(te=Y.x,he=Y.y,be=Y.z):(te=0,he=0,be=0);const de=Tt.convert(k.format),kt=Tt.convert(k.type);let xe;k.isData3DTexture?(_t.setTexture3D(k,0),xe=I.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(_t.setTexture2DArray(k,0),xe=I.TEXTURE_2D_ARRAY):(_t.setTexture2D(k,0),xe=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);const ie=I.getParameter(I.UNPACK_ROW_LENGTH),je=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Pi=I.getParameter(I.UNPACK_SKIP_PIXELS),Qe=I.getParameter(I.UNPACK_SKIP_ROWS),hs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,me.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,me.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ht),I.pixelStorei(I.UNPACK_SKIP_ROWS,Wt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Bt);const ve=T.isDataArrayTexture||T.isData3DTexture,ln=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){const cn=lt.get(T),Ge=lt.get(k),$e=lt.get(cn.__renderTarget),Jr=lt.get(Ge.__renderTarget);K.bindFramebuffer(I.READ_FRAMEBUFFER,$e.__webglFramebuffer),K.bindFramebuffer(I.DRAW_FRAMEBUFFER,Jr.__webglFramebuffer);for(let ri=0;ri<Rt;ri++)ve&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,lt.get(T).__webglTexture,H,Bt+ri),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,lt.get(k).__webglTexture,ft,be+ri)),I.blitFramebuffer(Ht,Wt,Et,Lt,te,he,Et,Lt,I.DEPTH_BUFFER_BIT,I.NEAREST);K.bindFramebuffer(I.READ_FRAMEBUFFER,null),K.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||lt.has(T)){const cn=lt.get(T),Ge=lt.get(k);K.bindFramebuffer(I.READ_FRAMEBUFFER,Xh),K.bindFramebuffer(I.DRAW_FRAMEBUFFER,qh);for(let $e=0;$e<Rt;$e++)ve?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,cn.__webglTexture,H,Bt+$e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,cn.__webglTexture,H),ln?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ge.__webglTexture,ft,be+$e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ge.__webglTexture,ft),H!==0?I.blitFramebuffer(Ht,Wt,Et,Lt,te,he,Et,Lt,I.COLOR_BUFFER_BIT,I.NEAREST):ln?I.copyTexSubImage3D(xe,ft,te,he,be+$e,Ht,Wt,Et,Lt):I.copyTexSubImage2D(xe,ft,te,he,Ht,Wt,Et,Lt);K.bindFramebuffer(I.READ_FRAMEBUFFER,null),K.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ln?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(xe,ft,te,he,be,Et,Lt,Rt,de,kt,me.data):k.isCompressedArrayTexture?I.compressedTexSubImage3D(xe,ft,te,he,be,Et,Lt,Rt,de,me.data):I.texSubImage3D(xe,ft,te,he,be,Et,Lt,Rt,de,kt,me):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ft,te,he,Et,Lt,de,kt,me.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ft,te,he,me.width,me.height,de,me.data):I.texSubImage2D(I.TEXTURE_2D,ft,te,he,Et,Lt,de,kt,me);I.pixelStorei(I.UNPACK_ROW_LENGTH,ie),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,je),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Pi),I.pixelStorei(I.UNPACK_SKIP_ROWS,Qe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,hs),ft===0&&k.generateMipmaps&&I.generateMipmap(xe),K.unbindTexture()},this.initRenderTarget=function(T){lt.get(T).__webglFramebuffer===void 0&&_t.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?_t.setTextureCube(T,0):T.isData3DTexture?_t.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?_t.setTexture2DArray(T,0):_t.setTexture2D(T,0),K.unbindTexture()},this.resetState=function(){A=0,E=0,L=null,K.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}const Nt=2.2,Ze=-.55,Fo=.35,On=3.05,Tc=.12,t_=.6,Ec=.9,Kn=.55,nn=4,Rs=1,Fs=Rs*Kn,Fr=3.2,e_=2.7,Nh=.12,Fh=-3.2,rl=4.3,zh=.6,zo=.36,n_=2.2,i_=8,fi=3,Ac=100,s_=25,r_=5,o_=150,a_=5,Rc=10,Oo=.88,Bo=.82,l_=27,c_=2,h_=16,ko=12,Oh="tidepost_best_v1";function u_(s){const t=Math.max(1,Math.floor(s)),e=t<=2?3:4,n=3*e+1,i=t<=1?3:t===2||t===3?4:t===4||t===5?5:6,r=t===1?1:t<=4?2:3,o=t===1?0:t<=4?1:2,a=t<=2?0:t<=4?1:t===5||t===6?2:t%2===0?3:2,l=t<=2?1.8:t<=4?1.35:t<=6?1.25:Math.max(1.08,1.2-(t-6)*.025),c=t<=2?10:t<=4?7:t<=6?6:5,h=t<=2?38:t<=4?44:46,u=t<=2?50:t<=4?56:54,f=Math.max(h_,l_-(t-1)*c_);return{night:t,B:e,N:n,letters:i,trenches:r,stones:o,broken:a,lowFactor:l,lowBase:c,minLow:h,maxLow:u,surge:f}}function f_(s){let t=1779033703^s.length;for(let e=0;e<s.length;e++)t=Math.imul(t^s.charCodeAt(e),3432918353),t=t<<13|t>>>19;return function(){return t=Math.imul(t^t>>>16,2246822507),t=Math.imul(t^t>>>13,3266489909),(t^=t>>>16)>>>0}}function Ue(s){let t=(typeof s=="number"?s:f_(String(s))())>>>0;const e=function(){t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.int=n=>Math.floor(e()*n),e.range=(n,i)=>n+(i-n)*e(),e.pick=n=>n[Math.floor(e()*n.length)],e.chance=n=>e()<n,e.shuffle=n=>{const i=n.slice();for(let r=i.length-1;r>0;r--){const o=Math.floor(e()*(r+1));[i[r],i[o]]=[i[o],i[r]]}return i},e}function ti(...s){let t=2166136261;for(const e of s){let n=(e|0)>>>0;for(let i=0;i<4;i++)t^=n>>>i*8&255,t=Math.imul(t,16777619)>>>0}return t>>>0}function Cc(s,t){return ti(s|0,t*7919+13)}const d_=new Set(["street","dock","bridge","stones","plaza","terrace"]),Yn=[{dx:0,dz:-1},{dx:1,dz:0},{dx:0,dz:1},{dx:-1,dz:0}];function Ce(s){return d_.has(s)}function se(s,t,e){return t<0||e<0||t>=s.N||e>=s.N?null:s.cells[e*s.N+t]}function on(s,t,e){const n=(s.N-1)/2;return{x:(t-n)*Nt,z:(e-n)*Nt}}function Cs(s,t,e){const n=(s.N-1)/2;return{x:Math.floor(t/Nt+n+.5),z:Math.floor(e/Nt+n+.5)}}function Zn(s,t,e){const n=s.N,i=new Int32Array(n*n).fill(-1);if(t<0||t>=n*n||!e(s.cells[t]))return i;const r=new Int32Array(n*n);let o=0,a=0;for(i[t]=0,r[a++]=t;o<a;){const l=r[o++],c=l%n,h=(l-c)/n,u=i[l]+1;for(const{dx:f,dz:d}of Yn){const m=c+f,_=h+d;if(m<0||_<0||m>=n||_>=n)continue;const g=_*n+m;i[g]===-1&&e(s.cells[g])&&(i[g]=u,r[a++]=g)}}return i}function sn(s,t){return s.z*t.N+s.x}function Ho(s,t,e){const n=Zn(s,s.startIdx,i=>Ce(i.kind));for(const i of s.cells)if(Ce(i.kind)&&n[sn(i,s)]<0)return!1;if(e>0){const i=new Array(e).fill(0);for(const r of t)r.trenchId>=0&&(r.kind==="bridge"||r.kind==="stones")&&i[r.trenchId]++;for(let r=0;r<e;r++)if(i[r]<2)return!1}return!0}function p_(s,t,e){const n=1<<s,i=1e9,r=new Float64Array(n*s).fill(i),o=new Int32Array(n*s).fill(-1);for(let d=0;d<s;d++)r[(1<<d)*s+d]=t[d];for(let d=1;d<n;d++)for(let m=0;m<s;m++){if(!(d&1<<m))continue;const _=r[d*s+m];if(!(_>=i))for(let g=0;g<s;g++){if(d&1<<g)continue;const p=d|1<<g,w=_+e[m][g];w<r[p*s+g]&&(r[p*s+g]=w,o[p*s+g]=m)}}let a=i,l=-1;const c=n-1;for(let d=0;d<s;d++){const m=r[c*s+d];m<a&&(a=m,l=d)}const h=[];let u=c,f=l;for(;f!==-1;){h.push(f);const d=o[u*s+f];u^=1<<f,f=d}return h.reverse(),{length:a,order:h}}function Pc(s){return s?s.kind==="terrace"||s.kind==="tower"?s.tier*Kn:s.floor:null}let Bh="";function zr(s,t,e,n=!1){const i=M=>(Bh=M,null),r=Ue(e),{B:o,N:a}=t,l=new Array(a*a);for(let M=0;M<a;M++)for(let U=0;U<a;U++)l[M*a+U]={x:U,z:M,kind:U%3===0||M%3===0?"street":"house",floor:0,tier:0,trenchId:-1,bridgeAxis:null,pass:!0,interior:!1,door:null};const c=3*Math.ceil(o/2),h=a-1,u=h*a+c,f=c,d=1,m={N:a,startIdx:u,cells:l},_=[];for(let M=1;M<o;M++)3*M!==c&&_.push({axis:"v",line:3*M});const g=[];for(let M=1;M<o;M++)g.push({axis:"h",line:3*M});const p=r.shuffle(_),w=r.shuffle(g),x=[];p.length&&x.push(p[0]);const v=r.shuffle([...p.slice(1),...w]);for(const M of v){if(x.length>=t.trenches)break;x.push(M)}x.length=Math.min(x.length,t.trenches);const R=x.length,A=[];for(let M=0;M<x.length;M++){const U=x[M];if(A.push({axis:U.axis,line:U.line,id:M}),U.axis==="v")for(let z=0;z<a;z++){const O=l[z*a+U.line];O.kind="trench",O.trenchId=M}else for(let z=0;z<a;z++){const O=l[U.line*a+z];O.kind="trench",O.trenchId=M}}const E=l[d*a+f];if(E.kind!=="street")return i("tower-site");E.kind="tower";for(const[M,U]of[[-1,0],[1,0],[0,-1],[0,1]]){const z=se(m,f+M,d+U);if(!z||!["street","house"].includes(z.kind))return i("terrace-site");z.kind="terrace"}const L=new Set(A.filter(M=>M.axis==="v").map(M=>M.line)),S=new Set(A.filter(M=>M.axis==="h").map(M=>M.line)),y=[];for(const M of A)if(M.axis==="v")for(let U=0;U<a;U+=3){if(S.has(U))continue;const z=l[U*a+M.line],O=se(m,z.x-1,z.z),j=se(m,z.x+1,z.z);!O||!j||["tower","terrace"].includes(O.kind)||["tower","terrace"].includes(j.kind)||(z.kind="bridge",z.bridgeAxis="x",z.trenchId=M.id,z.interior=U>0&&U<a-1,y.push(z))}else for(let U=0;U<a;U+=3){if(L.has(U))continue;const z=l[M.line*a+U],O=se(m,z.x,z.z-1),j=se(m,z.x,z.z+1);!O||!j||["tower","terrace"].includes(O.kind)||["tower","terrace"].includes(j.kind)||(z.kind="bridge",z.bridgeAxis="z",z.trenchId=M.id,z.interior=U>0&&U<a-1,y.push(z))}const P=(M,U)=>{let z=0;for(let O=0;O<U;O++){const j=r.shuffle(y.filter(Mt=>Mt.kind==="bridge"&&Mt.trenchId>=0)),Q=[...j.filter(Mt=>Mt.interior),...j.filter(Mt=>!Mt.interior)];let mt=!1;for(const Mt of Q){const ot=Mt.kind;if(Mt.kind=M,Ho(m,y,R)){mt=!0,z++;break}Mt.kind=ot}if(!mt)break}return z},N=n?Math.max(0,t.broken-1):t.broken,F=n?Math.max(0,t.stones-1):t.stones;if(P("broken",N)<N)return i("broken");if(P("stones",F)<F)return i("stones");const X=n?0:o===3?.34:.3,G=n?0:Math.round(o*o*.8);let V=0;const $=r.shuffle(l.filter(M=>{if(M.kind!=="street"||M.x===0||M.z===0||M.x===a-1||M.z===a-1)return!1;const U=M.x%3===0&&M.z%3!==0,z=M.z%3===0&&M.x%3!==0;if(!U&&!z||Math.abs(M.x-c)+Math.abs(M.z-h)<=2||Math.abs(M.x-f)<=1&&Math.abs(M.z-d)<=2)return!1;for(const{dx:O,dz:j}of Yn){const Q=se(m,M.x+O,M.z+j);if(Q&&["bridge","broken","stones","trench","terrace","tower","plaza"].includes(Q.kind))return!1}return!0}));for(const M of $){if(V>=G)break;r.chance(X)&&(M.kind="house",Ho(m,y,R)?V++:M.kind="street")}const W=a*.8,tt=r()*Math.PI*2,at=new Float32Array(a*a);for(let M=0;M<a*a;M++)at[M]=(r()-.5)*.55;for(const M of l){const U=M.x-f,z=(M.z-d)*1.06;let O=Math.hypot(U,z);if(O>.01){const Q=Math.atan2(z,U);O+=Math.sin(Q*3+tt)*.5+Math.sin(Q*2-tt*.7)*.32}O=Math.max(0,O+at[sn(M,m)]);const j=O/W;M.tier=j<.2?nn:j<.4?nn-1:j<.6?nn-2:j<.8?1:0}l[u].kind="dock",l[u].tier=Rs;for(const[M,U]of[[-1,0],[1,0],[0,-1]]){const z=se(m,c+M,h+U);z&&(z.tier=Rs)}const rt=new Set;for(const M of y){const U=M.bridgeAxis==="x"?1:0,z=M.bridgeAxis==="z"?1:0;for(const O of[-1,1]){const j=se(m,M.x+O*U,M.z+O*z);if(!j||!Ce(j.kind))return i("bank-kind");rt.add(sn(j,m)),j.tier>nn-1&&(j.tier=nn-1)}}for(let M=-2;M<=2;M++)for(let U=-2;U<=2;U++){const z=se(m,f+U,d+M);z&&(["trench","bridge","broken","stones"].includes(z.kind)||rt.has(sn(z,m))||(z.tier=nn))}const dt=M=>{for(let U=0;U<8;U++){let z=!1;for(const O of l){let j=O.tier;for(const{dx:Q,dz:mt}of Yn){const Mt=se(m,O.x+Q,O.z+mt);Mt&&(j=M?Math.max(j,Mt.tier):Math.min(j,Mt.tier))}M&&j-O.tier>1&&(O.tier=j-1,z=!0),!M&&O.tier-j>1&&(O.tier=j+1,z=!0)}if(!z)break}};dt(!0),dt(!1),dt(!0),dt(!1),l[u].tier=Rs;for(const[M,U]of[[-1,0],[1,0]]){const z=se(m,c+M,h+U);z&&(z.tier=Rs)}E.tier=nn;for(const{dx:M,dz:U}of Yn){const z=se(m,f+M,d+U);z&&z.kind==="terrace"&&(z.tier=nn)}for(const M of l)for(const{dx:U,dz:z}of Yn){const O=se(m,M.x+U,M.z+z);if(O&&Math.abs(M.tier-O.tier)>1)return i("terrain-step")}for(const M of rt)if(l[M].tier>=nn)return i("bank-tier");for(const M of l)M.floor=M.tier*Kn;for(const M of l)M.kind==="trench"?M.floor=Fh:M.kind==="stones"?M.floor=Nh:M.kind==="broken"?M.floor=-99:M.kind==="tower"||M.kind==="terrace"?M.floor=Fr:M.kind==="dock"?M.floor=Fs:M.kind==="plaza"&&(M.floor=M.tier*Kn);for(const M of y){if(M.kind!=="bridge")continue;const U=M.bridgeAxis==="x"?1:0,z=M.bridgeAxis==="z"?1:0,O=se(m,M.x-U,M.z-z),j=se(m,M.x+U,M.z+z);if(!O||!j||!Ce(O.kind)||!Ce(j.kind))return i("bank");const Q=Pc(O),mt=Pc(j);if(Q===null||mt===null)return i("bank-floor");M.floor=Math.max(Q,mt)+Kn}if(E.floor<=Fr-.01)return i("tower-low");if(!Ho(m,y,R))return i("conn2");const Pt=Zn(m,u,M=>Ce(M.kind)),Gt=[];for(const M of l){if(M.kind!=="house")continue;const U=[];for(const{dx:j,dz:Q}of Yn){const mt=se(m,M.x+j,M.z+Q);mt&&mt.kind==="street"&&Pt[sn(mt,m)]>=0&&U.push({dx:j,dz:Q,tile:mt})}if(!U.length)continue;const z=r.pick(U),O=Pt[sn(z.tile,m)];O<5||Gt.push({house:M,door:z,dist:O})}if(Gt.length<t.letters)return i("cands "+Gt.length);const It=[],Z=new Set;let et=null,wt=-1/0;for(const M of Gt){const U=M.dist+M.house.tier*.45+r()*3.5;U>wt&&(wt=U,et=M)}It.push(et),Z.add(et.house.z*a+et.house.x);const St=[Zn(m,sn(et.door.tile,m),M=>Ce(M.kind))];for(;It.length<t.letters;){let M=null,U=-1/0;for(let z=0;z<2&&!M;z++){const O=z===0?3:0;for(const j of Gt){if(Z.has(j.house.z*a+j.house.x))continue;let Q=1/0;for(const Mt of St){const ot=Mt[sn(j.door.tile,m)];ot>=0&&ot<Q&&(Q=ot)}if(Q===1/0&&(Q=0),Q<O)continue;const mt=Q*1+j.dist*.28+j.house.tier*.4+r()*2.2;mt>U&&(U=mt,M=j)}}if(!M)return i("pick");It.push(M),Z.add(M.house.z*a+M.house.x),St.push(Zn(m,sn(M.door.tile,m),z=>Ce(z.kind)))}if(!It.some(M=>M.house.tier>=3)){let M=null,U=-1/0,z=null;for(let j=0;j<2&&!M;j++){const Q=j===0?2:0;for(const mt of Gt){if(mt.house.tier<3)continue;const Mt=mt.house.z*a+mt.house.x;if(Z.has(Mt))continue;const ot=sn(mt.door.tile,m);let vt=1/0;for(let Tt=0;Tt<It.length-1;Tt++){const xt=St[Tt][ot];xt>=0&&xt<vt&&(vt=xt)}if(vt===1/0&&(vt=0),vt<Q)continue;const Ft=vt+mt.dist*.25+r()*2;Ft>U&&(M=mt,U=Ft,z=Zn(m,ot,Tt=>Ce(Tt.kind)))}}if(!M)return i("high-target");const O=It[It.length-1];Z.delete(O.house.z*a+O.house.x),Z.add(M.house.z*a+M.house.x),It[It.length-1]=M,St[St.length-1]=z}const gt=It.length,Ot=[],Zt=[];for(let M=0;M<gt;M++){const U=sn(It[M].door.tile,m);Ot.push(Pt[U]);const z=Zn(m,U,j=>Ce(j.kind)),O=[];for(let j=0;j<gt;j++){const Q=z[sn(It[j].door.tile,m)];if(Q<0)return i("dist");O.push(Q)}Zt.push(O)}if(Ot.some(M=>M<0))return i("distStart");const I=p_(gt,Ot,Zt),nt=I.length,it=nt*Nt/rl,J=Math.min(t.maxLow,Math.max(t.minLow,Math.round(it*t.lowFactor+t.lowBase))),K=It.map((M,U)=>{M.house.awaitingIndex=U,M.house.door={dx:M.door.dx,dz:M.door.dz,x:M.door.tile.x,z:M.door.tile.z,floor:M.door.tile.floor};const z=on(m,M.house.x,M.house.z),O=on(m,M.door.tile.x,M.door.tile.z);return{index:U,house:M.house,doorTile:M.door.tile,door:M.house.door,bx:z.x,bz:z.z,x:z.x+M.door.dx*Nt*.5,z:z.z+M.door.dz*Nt*.5,streetX:O.x,streetZ:O.z,floor:M.house.floor}});for(const M of l)if(M.kind==="house"&&!(M.awaitingIndex>=0)){for(const{dx:U,dz:z}of Yn){const O=se(m,M.x+U,M.z+z);if(O&&["street","plaza","terrace"].includes(O.kind)){M.face={dx:U,dz:z};break}}M.face||(M.face={dx:0,dz:1})}for(const M of l)M.awaitingIndex=M.awaitingIndex??-1;const ct=[],lt=(a-1)/2,_t=new Set(K.map(M=>M.doorTile.x+","+M.doorTile.z));for(const M of l){if(M.kind!=="street"||Math.abs(M.x-c)+Math.abs(M.z-h)<=2||rt.has(sn(M,m)))continue;const z=_t.has(M.x+","+M.z),O=M.x%3===0&&M.z%3===0,j=(M.x-lt)*Nt,Q=(M.z-lt)*Nt,mt=M.floor,Mt=Nt*.5-.3,ot=()=>({x:(r()<.5?-1:1)*Mt,z:(r()<.5?-1:1)*Mt}),vt=ot();let Ft=!1;if(!z&&r()<.16){const Tt=.34+r()*.08,xt=r()<.45,qt=xt?Tt*.75:0,B=xt?(r()-.5)*.1:0,ut=xt?(r()-.5)*.1:0;ct.push({type:"crate",shape:"box",x:j+vt.x,z:Q+vt.z,hx:Tt/2+.015,hz:Tt/2+.015,s:Tt,stacked:xt,s2:qt,ox2:B,oz2:ut,floor:mt,cellX:M.x,cellZ:M.z}),Ft=!0}if(!z&&r()<.09){const Tt=Ft?{x:-vt.x,z:-vt.z}:ot();ct.push({type:"barrel",shape:"circle",x:j+Tt.x,z:Q+Tt.z,r:.21,floor:mt,cellX:M.x,cellZ:M.z})}if(O&&r()<.62){const Tt=(r()<.5?-1:1)*(Nt*.5-.24),xt=(r()<.5?-1:1)*(Nt*.5-.24);ct.push({type:"lamp",shape:"circle",x:j+Tt,z:Q+xt,r:.12,floor:mt,dir:Tt>0?-1:1,cellX:M.x,cellZ:M.z})}}for(const M of y){if(M.kind!=="bridge")continue;const U=(M.x-lt)*Nt,z=(M.z-lt)*Nt,O=(Nt+1.05)/2,j=.75,Q=.08;M.bridgeAxis==="x"?(ct.push({type:"rail",shape:"box",x:U,z:z-j,hx:O,hz:Q,floor:M.floor,cellX:M.x,cellZ:M.z}),ct.push({type:"rail",shape:"box",x:U,z:z+j,hx:O,hz:Q,floor:M.floor,cellX:M.x,cellZ:M.z})):(ct.push({type:"rail",shape:"box",x:U-j,z,hx:Q,hz:O,floor:M.floor,cellX:M.x,cellZ:M.z}),ct.push({type:"rail",shape:"box",x:U+j,z,hx:Q,hz:O,floor:M.floor,cellX:M.x,cellZ:M.z}))}const Xt=new Array(nn+1).fill(0);for(const M of l)Xt[M.tier]++;let Vt=0;const C=new Set(["street","dock","plaza","terrace"]);for(const M of l)if(C.has(M.kind))for(const[U,z]of[[1,0],[0,1]]){const O=se(m,M.x+U,M.z+z);O&&C.has(O.kind)&&Math.abs(O.floor-M.floor)>=.3&&Vt++}const b=on(m,f,d);return{ok:!0,night:s,B:o,N:a,sx:c,sz:h,startIdx:u,sumX:f,sumZ:d,seed:e,spec:t,cells:l,crossings:y,lines:A,trenchCount:R,awaiting:K,obstacles:ct,lowDuration:J,surgeDuration:t.surge,optTiles:nt,optSeconds:it,optOrder:I.order,removals:V,brokenCount:y.filter(M=>M.kind==="broken").length,stoneCount:y.filter(M=>M.kind==="stones").length,bridgeCount:y.filter(M=>M.kind==="bridge").length,relaxed:n,tower:{x:f,z:d,wx:b.x,wz:b.z,floor:Fr,plazaFloor:nn*Kn,safeRadius:e_,cells:[[f-1,d],[f+1,d],[f,d-1],[f,d+1]]},tierHistogram:Xt,stairEdges:Vt,maxTier:nn,cellAt:(M,U)=>se(m,M,U)}}globalThis.__tryGenerate=zr;function Lc(s,t){const e=u_(s);for(let i=0;i<70;i++){const r=ti(t|0,i*2654435761+101),o=zr(s,e,r,!1);if(o)return o.attempts=i+1,o}for(let i=0;i<40;i++){const r=ti(t|0,i*40503+7919),o=zr(s,e,r,!0);if(o)return o.attempts=100+i,o}const n={...e,trenches:1,broken:0,stones:0};for(let i=0;i<200;i++){const r=ti(t|0,i*97+31337),o=zr(s,n,r,!0);if(o)return o.attempts=500+i,o.relaxed=!0,o}throw new Error("town generation failed for seed "+t+" last="+Bh)}function ke(s,t){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function He(s,{repeat:t=!0,srgb:e=!0}={}){const n=new Cf(s);return e&&(n.colorSpace=Ke),t&&(n.wrapS=zs,n.wrapT=zs),n.anisotropy=4,n.needsUpdate=!0,n}function as(s,t,e,n,i,r){s.beginPath(),s.moveTo(t+r,e),s.arcTo(t+n,e,t+n,e+i,r),s.arcTo(t+n,e+i,t,e+i,r),s.arcTo(t,e+i,t,e,r),s.arcTo(t,e,t+n,e,r),s.closePath()}function Wr(s,t,e){const n=[parseInt(s.slice(1,3),16),parseInt(s.slice(3,5),16),parseInt(s.slice(5,7),16)],i=[parseInt(t.slice(1,3),16),parseInt(t.slice(3,5),16),parseInt(t.slice(5,7),16)],r=n.map((o,a)=>Math.round(o+(i[a]-o)*e));return`rgb(${r[0]},${r[1]},${r[2]})`}function m_(){const t=ke(256,256),e=t.getContext("2d"),n=Ue(4242);e.fillStyle="#1c2736",e.fillRect(0,0,256,256);const i=6,r=7,o=256/i,a=256/r,l=["#5f748b","#566a82","#69809a","#4d6179","#5a6f86","#63768c","#516579"];for(let c=-1;c<=r;c++)for(let h=-1;h<=i;h++){const u=c%2===0?0:o*.5,f=o*(.78+n()*.14),d=a*(.7+n()*.16),m=h*o+u+o*.5+(n()-.5)*5,_=c*a+a*.5+(n()-.5)*5,g=n()<.1?"#787a74":l[Math.floor(n()*l.length)],p=e.createLinearGradient(m-f/2,_-d/2,m+f/2,_+d/2);p.addColorStop(0,Wr(g,"#c7d6e6",.28)),p.addColorStop(.45,g),p.addColorStop(1,Wr(g,"#0d1622",.32)),e.fillStyle=p,as(e,m-f/2,_-d/2,f,d,7+n()*4),e.fill(),e.strokeStyle="rgba(210,232,255,0.16)",e.lineWidth=1.5,e.beginPath(),e.moveTo(m-f*.32,_-d*.3),e.lineTo(m+f*.2,_-d*.34),e.stroke()}for(let c=0;c<90;c++){const h=n()*256,u=n()*256;e.fillStyle=n()<.5?"rgba(60,104,88,0.22)":"rgba(12,20,32,0.22)",e.beginPath(),e.ellipse(h,u,2+n()*8,1.5+n()*4,n()*3,0,Math.PI*2),e.fill()}return He(t)}function g_(){const t=ke(128,128),e=t.getContext("2d"),n=Ue(919);e.fillStyle="#f0ede6",e.fillRect(0,0,128,128);for(let r=0;r<260;r++){const o=n()*128,a=n()*128,l=3+n()*16,c=n()<.55;e.fillStyle=c?`rgba(120,120,130,${.03+n()*.05})`:`rgba(255,255,255,${.05+n()*.08})`,e.beginPath(),e.ellipse(o,a,l,l*(.4+n()*.8),n()*3,0,Math.PI*2),e.fill()}for(let r=0;r<12;r++){const o=n()*128;e.fillStyle=`rgba(90,100,115,${.04+n()*.05})`,e.fillRect(o,n()*30,1+n()*2,40+n()*70)}const i=e.createLinearGradient(0,128*.72,0,128);return i.addColorStop(0,"rgba(70,110,100,0)"),i.addColorStop(1,"rgba(60,105,95,0.32)"),e.fillStyle=i,e.fillRect(0,128*.72,128,128*.28),He(t)}function __(){const t=ke(256,256),e=t.getContext("2d"),n=Ue(1717);e.fillStyle="#1b2533",e.fillRect(0,0,256,256);const i=5,r=256/i;for(let a=0;a<i;a++){let c=-(a%2===0?0:30)-n()*20;for(;c<256;){const h=42+n()*38,u=["#5a6c84","#52647b","#63768e","#4b5d74","#5d6f82"][Math.floor(n()*5)],f=e.createLinearGradient(c,a*r,c,a*r+r);f.addColorStop(0,Wr(u,"#c3d4e6",.2)),f.addColorStop(.5,u),f.addColorStop(1,Wr(u,"#0a121c",.35)),e.fillStyle=f,as(e,c+2,a*r+2,h-4,r-4,4),e.fill(),c+=h}}for(let a=0;a<70;a++)e.fillStyle=n()<.6?"rgba(56,102,84,0.3)":"rgba(180,200,220,0.1)",e.beginPath(),e.ellipse(n()*256,n()*256,3+n()*12,2+n()*6,n()*3,0,Math.PI*2),e.fill();const o=e.createLinearGradient(0,256*.55,0,256);return o.addColorStop(0,"rgba(8,18,28,0)"),o.addColorStop(1,"rgba(8,18,28,0.45)"),e.fillStyle=o,e.fillRect(0,256*.55,256,256*.45),He(t)}function x_(){const t=ke(128,128),e=t.getContext("2d"),n=Ue(515);e.fillStyle="#b9bec6",e.fillRect(0,0,128,128);const i=5,r=5,o=128/i,a=128/r;for(let l=i;l>=-1;l--)for(let c=-1;c<=r;c++){const h=l%2===0?0:a*.5,u=c*a+h,f=l*o,d=.82+n()*.18,m=Math.round(205*d),_=e.createLinearGradient(u,f,u,f+o*1.25);_.addColorStop(0,`rgb(${m+22},${m+24},${m+26})`),_.addColorStop(1,`rgb(${Math.round(m*.72)},${Math.round(m*.74)},${Math.round(m*.78)})`),e.fillStyle=_,e.beginPath(),e.moveTo(u,f),e.lineTo(u+a,f),e.lineTo(u+a,f+o*.72),e.quadraticCurveTo(u+a*.5,f+o*1.3,u,f+o*.72),e.closePath(),e.fill(),e.strokeStyle="rgba(30,36,46,0.5)",e.lineWidth=2,e.stroke(),e.strokeStyle="rgba(255,255,255,0.14)",e.lineWidth=1,e.beginPath(),e.moveTo(u+4,f+3),e.lineTo(u+a-4,f+3),e.stroke()}for(let l=0;l<26;l++)e.fillStyle=n()<.5?"rgba(70,110,90,0.28)":"rgba(40,48,60,0.2)",e.beginPath(),e.ellipse(n()*128,n()*128,4+n()*10,2+n()*5,n()*3,0,Math.PI*2),e.fill();return He(t)}function v_(){const t=ke(128,128),e=t.getContext("2d"),n=Ue(808);e.fillStyle="#c8b08d",e.fillRect(0,0,128,128);const i=4,r=128/i;for(let o=0;o<i;o++){const a=o*r,l=.86+n()*.2;e.fillStyle=`rgba(${Math.round(200*l)},${Math.round(176*l)},${Math.round(140*l)},0.9)`,e.fillRect(0,a+1,128,r-2);for(let c=0;c<12;c++){const h=a+5+n()*(r-10);e.strokeStyle=`rgba(80,55,35,${.08+n()*.16})`,e.lineWidth=1+n(),e.beginPath(),e.moveTo(n()*30,h),e.bezierCurveTo(128*.3,h+(n()-.5)*5,128*.6,h+(n()-.5)*5,128,h+(n()-.5)*3),e.stroke()}e.fillStyle="rgba(35,24,18,0.85)",e.fillRect(0,a,128,2.5),e.fillStyle="rgba(40,40,46,0.8)",e.beginPath(),e.arc(12+n()*8,a+r*.5,2,0,6.3),e.fill(),e.beginPath(),e.arc(116-n()*8,a+r*.5,2,0,6.3),e.fill()}return He(t)}function M_(){const s=ke(128,128),t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,255,255,0.72)"),e.addColorStop(.45,"rgba(255,255,255,0.24)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),He(s,{repeat:!1})}function y_(){const t=ke(128,128),e=t.getContext("2d"),n=Ue(606);e.clearRect(0,0,128,128),e.lineCap="round";for(let i=0;i<2;i++){e.strokeStyle=`rgba(255,255,255,${.2-i*.08})`,e.lineWidth=7-i*2.5,e.setLineDash([10+n()*14,5+n()*9]);const r=15+i*4;e.beginPath(),e.moveTo(r+8,r),e.lineTo(128-r-8,r),e.quadraticCurveTo(128-r,r,128-r,r+8),e.lineTo(128-r,128-r-8),e.quadraticCurveTo(128-r,128-r,128-r-8,128-r),e.lineTo(r+8,128-r),e.quadraticCurveTo(r,128-r,r,128-r-8),e.lineTo(r,r+8),e.quadraticCurveTo(r,r,r+8,r),e.closePath(),e.stroke()}e.setLineDash([]);for(let i=0;i<38;i++){const r=Math.floor(n()*4);let o,a;const l=18+n()*92,c=16+(n()-.5)*16;r===0?(o=l,a=c):r===1?(o=128-c,a=l):r===2?(o=l,a=128-c):(o=c,a=l),e.fillStyle=`rgba(255,255,255,${.12+n()*.22})`,e.beginPath(),e.arc(o,a,1+n()*2.6,0,Math.PI*2),e.fill()}return He(t,{repeat:!1})}function S_(){const s=ke(16,128),t=s.getContext("2d"),e=t.createLinearGradient(0,128,0,0);return e.addColorStop(0,"rgb(255,255,255)"),e.addColorStop(.12,"rgb(235,235,235)"),e.addColorStop(.4,"rgb(130,130,130)"),e.addColorStop(.75,"rgb(40,40,40)"),e.addColorStop(1,"rgb(0,0,0)"),t.fillStyle=e,t.fillRect(0,0,16,128),He(s,{repeat:!1,srgb:!1})}function w_(){const s=ke(16,128),t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,128);return e.addColorStop(0,"rgb(255,255,255)"),e.addColorStop(.25,"rgb(190,190,190)"),e.addColorStop(.65,"rgb(70,70,70)"),e.addColorStop(1,"rgb(0,0,0)"),t.fillStyle=e,t.fillRect(0,0,16,128),He(s,{repeat:!1,srgb:!1})}function b_(){const e=ke(64,96),n=e.getContext("2d"),i=n.createRadialGradient(64*.5,96*.52,2,64*.5,96*.55,96*.62);return i.addColorStop(0,"#fff7d6"),i.addColorStop(.35,"#ffdf94"),i.addColorStop(.75,"#ffb147"),i.addColorStop(1,"#e07d24"),n.fillStyle=i,n.fillRect(0,0,64,96),n.fillStyle="rgba(255,240,200,0.55)",n.beginPath(),n.moveTo(0,0),n.lineTo(17,0),n.quadraticCurveTo(7,96*.4,12,96),n.lineTo(0,96),n.closePath(),n.fill(),n.beginPath(),n.moveTo(64,0),n.lineTo(47,0),n.quadraticCurveTo(57,96*.4,52,96),n.lineTo(64,96),n.closePath(),n.fill(),n.strokeStyle="#2a1a10",n.lineWidth=7,n.strokeRect(2,2,60,92),n.lineWidth=4.5,n.beginPath(),n.moveTo(64/2,0),n.lineTo(64/2,96),n.moveTo(0,96*.46),n.lineTo(64,96*.46),n.stroke(),n.strokeStyle="rgba(255,255,255,0.35)",n.lineWidth=1.5,n.strokeRect(5,5,54,86),He(e,{repeat:!1})}function T_(){const t=ke(64,64),e=t.getContext("2d");e.clearRect(0,0,64,64);const n=e.createRadialGradient(32,32,2,32,32,30);return n.addColorStop(0,"rgba(190,235,255,0.95)"),n.addColorStop(.55,"rgba(95,185,240,0.85)"),n.addColorStop(1,"rgba(60,130,210,0)"),e.fillStyle=n,e.beginPath(),e.arc(32,32,30,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(225,246,255,0.9)",e.lineWidth=2.5,e.beginPath(),e.arc(32,32,19,0,Math.PI*2),e.stroke(),e.fillStyle="#e9f6ff",e.fillRect(21,26,22,15),e.strokeStyle="#2f6ea0",e.lineWidth=2,e.beginPath(),e.moveTo(21,26),e.lineTo(32,35),e.lineTo(43,26),e.stroke(),He(t,{repeat:!1})}function E_(){const t=ke(256,256),e=t.getContext("2d"),n=Ue(313),i=e.createRadialGradient(256*.42,256*.4,10,256*.5,256*.5,256*.5);i.addColorStop(0,"#fffef9"),i.addColorStop(.55,"#fff4dd"),i.addColorStop(.86,"#eeddbb"),i.addColorStop(1,"#d3c29f"),e.fillStyle=i,e.beginPath(),e.arc(256/2,256/2,256/2-2,0,Math.PI*2),e.fill(),e.save(),e.beginPath(),e.arc(256/2,256/2,256/2-2,0,Math.PI*2),e.clip();for(let r=0;r<14;r++){const o=n()*Math.PI*2,a=n()*256*.34,l=256/2+Math.cos(o)*a,c=256/2+Math.sin(o)*a,h=8+n()*26,u=e.createRadialGradient(l,c,0,l,c,h);u.addColorStop(0,`rgba(160,142,112,${.1+n()*.1})`),u.addColorStop(1,"rgba(160,142,112,0)"),e.fillStyle=u,e.beginPath(),e.ellipse(l,c,h*(1+n()*.5),h*(.6+n()*.4),n()*3,0,Math.PI*2),e.fill()}return e.restore(),He(t,{repeat:!1})}function A_(){const e=ke(256,128),n=e.getContext("2d"),i=Ue(2025);for(let r=0;r<26;r++){const o=30+i()*196,a=128*.55+(i()-.5)*128*.35,l=18+i()*34,c=n.createRadialGradient(o,a,0,o,a,l);c.addColorStop(0,"rgba(255,255,255,0.34)"),c.addColorStop(.6,"rgba(255,255,255,0.14)"),c.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=c,n.beginPath(),n.ellipse(o,a,l*1.5,l*.7,0,0,Math.PI*2),n.fill()}return He(e,{repeat:!1})}function R_(s,{fg:t="#fff1cf",bg:e="#1d3a5c",border:n="#e7c37a",size:i=128,font:r='bold 84px "LXGW WenKai Lite", "Noto Serif CJK SC", "Songti SC", serif'}={}){const o=ke(i,i),a=o.getContext("2d");return a.fillStyle=e,as(a,4,4,i-8,i-8,16),a.fill(),a.strokeStyle=n,a.lineWidth=6,as(a,9,9,i-18,i-18,12),a.stroke(),a.fillStyle=t,a.font=r,a.textAlign="center",a.textBaseline="middle",a.fillText(s,i/2,i/2+4),He(o,{repeat:!1})}function C_(){const t=ke(64,64),e=t.getContext("2d");e.clearRect(0,0,64,64);const n=e.createRadialGradient(32,32,2,32,32,30);n.addColorStop(0,"#d8ecff"),n.addColorStop(1,"#7fa8cc"),e.fillStyle=n,e.beginPath(),e.arc(32,32,27,0,6.3),e.fill(),e.strokeStyle="#20344c",e.lineWidth=4,e.beginPath(),e.arc(32,32,27,0,6.3),e.stroke(),e.lineWidth=3,e.lineCap="round",e.beginPath(),e.moveTo(32,32),e.lineTo(32,16),e.moveTo(32,32),e.lineTo(43,37),e.stroke();for(let i=0;i<12;i++){const r=i/12*Math.PI*2;e.fillStyle="#20344c",e.beginPath(),e.arc(32+Math.cos(r)*22,32+Math.sin(r)*22,1.7,0,6.3),e.fill()}return He(t,{repeat:!1})}function P_(){const t=ke(128,128),e=t.getContext("2d");e.clearRect(0,0,128,128);const n=e.createRadialGradient(64,64,6,64,64,62);return n.addColorStop(0,"rgba(255,255,255,0.2)"),n.addColorStop(.75,"rgba(255,255,255,0.08)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,as(e,12,12,104,104,22),e.fill(),e.strokeStyle="rgba(255,255,255,0.9)",e.lineWidth=4.5,as(e,14,14,100,100,22),e.stroke(),e.strokeStyle="rgba(255,255,255,0.55)",e.lineWidth=2.6,e.beginPath(),e.moveTo(64,26),e.lineTo(102,64),e.lineTo(64,102),e.lineTo(26,64),e.closePath(),e.stroke(),e.fillStyle="rgba(255,255,255,0.95)",e.beginPath(),e.moveTo(50,82),e.lineTo(78,82),e.lineTo(78,77),e.quadraticCurveTo(71,74,70,66),e.quadraticCurveTo(69,55,64,49),e.quadraticCurveTo(59,55,58,66),e.quadraticCurveTo(57,74,50,77),e.closePath(),e.fill(),e.beginPath(),e.arc(64,86,4.2,0,Math.PI*2),e.fill(),He(t,{repeat:!1})}function L_(){return{cobble:m_(),plaster:g_(),stone:__(),roof:x_(),planks:v_(),glow:M_(),foam:y_(),beacon:S_(),beam:w_(),windowLit:b_(),seal:T_(),pad:P_(),moon:E_(),cloud:A_(),clock:C_(),sign:R_("邮")}}function _n(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new _e;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Dc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);const m=Dc(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Dc(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new we(o,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){const _=h.getComponent(f,m);a.setComponent(f+u,m,_)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}const D_=`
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
`,I_=`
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
`,Ic=new zt("#041927"),Uc=new zt("#0e3a55"),U_=new zt("#031220"),N_=new zt("#0b2c46"),Nc=new zt("#3f86a3"),F_=new zt("#356f8f"),Fc=new zt("#9fc0e2"),z_=new zt("#7ea3c8");class O_{constructor(t,e,n,i,r={}){const o=r.segments||88;this.geometry=new Xe(220,220,o,o),this.geometry.rotateX(-Math.PI/2),this.uniforms={uTime:{value:0},uSwell:{value:1},uDeep:{value:Ic.clone()},uShallow:{value:Uc.clone()},uGlow:{value:Nc.clone()},uSpec:{value:Fc.clone()},uFogColor:{value:new zt(n)},uFogDensity:{value:i},uMoonDir:{value:new D(-.38,.62,-.68).normalize()}},this.material=new Rn({uniforms:this.uniforms,vertexShader:D_,fragmentShader:I_,transparent:!0,depthWrite:!1}),this.mesh=new At(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,t.add(this.mesh),this.foamGeo=new Xe(1,1),this.foamGeo.rotateX(-Math.PI/2),this.foamMat=new Me({map:e.foam,transparent:!0,blending:ge,depthWrite:!1,toneMapped:!1,fog:!1}),this.foamMesh=null,this.foamCells=[],this._dummy=new Te,this._color=new zt,this.level=Ze}buildFoam(t){this.foamMesh&&(this.foamMesh.parent?.remove(this.foamMesh),this.foamMesh.dispose(),this.foamMesh=null);const e=[],n=(t.N-1)/2;for(const r of t.cells)Ce(r.kind)&&e.push({x:(r.x-n)*Nt,z:(r.z-n)*Nt,floor:r.floor,phase:(r.x*1.7+r.z*2.3)%6.28,scale:r.kind==="bridge"||r.kind==="stones"?.95:1.08});this.foamCells=e;const i=new ph(this.foamGeo,this.foamMat,e.length);i.frustumCulled=!1,i.renderOrder=3,i.instanceMatrix.setUsage(Lu);for(let r=0;r<e.length;r++)i.setColorAt(r,this._color.setRGB(0,0,0));this.foamMesh=i,this.foamMesh.userData.owner=this,this._foamParent=null}addFoamTo(t){this.foamMesh&&this.foamMesh.parent!==t&&t.add(this.foamMesh),this._foamParent=t}update(t,e,n){this.level=e;const i=Qr.clamp((e-Ze)/(On-Ze),0,1);this.mesh.position.y=e;const r=this.uniforms;r.uTime.value=t,r.uSwell.value=.7+i*1.1,r.uDeep.value.copy(Ic).lerp(U_,i*.85),r.uShallow.value.copy(Uc).lerp(N_,i*.8),r.uGlow.value.copy(Nc).lerp(F_,i),r.uSpec.value.copy(Fc).lerp(z_,i);const o=this.foamMesh;if(o){const a=this._dummy,l=this._color;for(let c=0;c<this.foamCells.length;c++){const h=this.foamCells[c],u=e-h.floor;let f=0;if(u>-.34&&u<.72){const d=Qr.clamp((u+.34)/.22,0,1),m=Qr.clamp(1-(u-.16)/.56,0,1);f=d*m}if(f*=(.72+.28*Math.sin(t*1.8+h.phase))*.17,f>.01){a.position.set(h.x,e+.07,h.z);const d=Nt*h.scale*(1+.02*Math.sin(t*1.3+h.phase));a.scale.set(d,1,d),a.rotation.set(0,0,0)}else a.position.set(h.x,e+.07,h.z),a.scale.set(1e-4,1e-4,1e-4),a.rotation.set(0,0,0);a.updateMatrix(),o.setMatrixAt(c,a.matrix),l.setRGB(f*.42,f*.66,f*.8),o.setColorAt(c,l)}o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)}}}const Go="#0a1f36",zc=.0108,B_=new zt,k_=new zt;function Qt(s=0,t=0,e=0,n=0,i=0,r=0,o=1,a=1,l=1){return new ee().compose(new D(s,t,e),new ni().setFromEuler(new an(n,i,r)),new D(o,a,l))}function Oc(s,t,e){const n=s/2,i=e/2,r=[],o=[],a=[],l=(f,d,m,_)=>{for(const g of[f,d,m])r.push(g[0],g[1],g[2]),o.push(_[0],_[1],_[2]);a.push(0,0,1,0,.5,1)},c=(f,d,m,_,g)=>{const p=[f,d,m,f,m,_],w=[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]];for(let x=0;x<6;x++)r.push(p[x][0],p[x][1],p[x][2]),o.push(g[0],g[1],g[2]),a.push(w[x][0],w[x][1])};l([-n,0,i],[n,0,i],[0,t,i],[0,0,1]),l([n,0,-i],[-n,0,-i],[0,t,-i],[0,0,-1]);let h=new D(-t,n,0).normalize();c([-n,0,i],[0,t,i],[0,t,-i],[-n,0,-i],[h.x,h.y,h.z]),h=new D(t,n,0).normalize(),c([n,0,i],[n,0,-i],[0,t,-i],[0,t,i],[h.x,h.y,h.z]);const u=new _e;return u.setAttribute("position",new ne(r,3)),u.setAttribute("normal",new ne(o,3)),u.setAttribute("uv",new ne(a,2)),u}class H_{constructor(){this.buckets=new Map,this.parent=new ee,this.stack=[],this.houseId=-1,this.houseKeys=new Set}push(t){this.stack.push(this.parent),this.parent=this.parent.clone().multiply(t)}pop(){this.parent=this.stack.pop()}add(t,e,n=null){let i=e;e.index&&(i=e.toNonIndexed(),e.dispose());const r=n?new ee().multiplyMatrices(this.parent,n):this.parent.clone();i.applyMatrix4(r);const o=i.attributes.position.count,a=new Float32Array(o);a.fill(this.houseId),i.setAttribute("aHouseId",new we(a,1)),this.houseId>=0&&this.houseKeys.add(t);let l=this.buckets.get(t);l||(l=[],this.buckets.set(t,l)),l.push(i)}box(t,e,n,i,r,o,a,l=0,c=0,h=0){this.add(t,new Re(e,n,i),Qt(r,o,a,l,c,h))}cyl(t,e,n,i,r,o,a,l,c=0,h=0,u=0,f=!1){this.add(t,new ye(e,n,i,r,1,f),Qt(o,a,l,c,h,u))}cone(t,e,n,i,r,o,a,l=0,c=0,h=0){this.add(t,new Je(e,n,i),Qt(r,o,a,l,c,h))}finish(t,e){const n=e.mats;for(const[i,r]of this.buckets){const o=n[i];if(!o){console.warn("[world] missing material",i);continue}const a=_n(r,!1);if(!a){console.warn("[world] merge failed",i);continue}const l=new At(a,o);if(l.castShadow=o.userData.cast!==!1,l.receiveShadow=o.userData.receive!==!1,l.castShadow&&e.fadeDepthMat&&(l.customDepthMaterial=e.fadeDepthMat),l.matrixAutoUpdate=!1,t.add(l),r.forEach(c=>c.dispose()),this.houseKeys.has(i)&&!e.noFadeKeys.has(i)){const c=e.getFadeMaterial(i);if(c){const h=new At(a,c);h.castShadow=!1,h.receiveShadow=!1,h.matrixAutoUpdate=!1,h.userData.sharedGeo=!0,h.visible=!1,h.renderOrder=1,t.add(h),e.fadeMeshes.push(h)}}}this.buckets.clear()}}function jt(s,t={}){return Object.assign(new il(s),t)}const G_=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,V_=`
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
}`,Bc=new D(.34,.098,-.94).normalize();class W_{constructor(t,e,n={}){this.scene=t,this.lowFx=!!n.lowFx,this.T=e,this.time=0,this.awaiting=[],this.letters=[],this._dynMats=[],this.rand=Ue(1),this.maxHouses=96,this.fadeData=new Float32Array(this.maxHouses).fill(1),this.fadeTex=new dh(this.fadeData,this.maxHouses,1,qr,xn),this.fadeTex.minFilter=Ye,this.fadeTex.magFilter=Ye,this.fadeTex.generateMipmaps=!1,this.fadeTex.unpackAlignment=1,this.fadeTex.needsUpdate=!0,this.fadeUniform={value:this.fadeTex},this.fadeMats={},this.fadeMeshes=[],this.houseStates=[],this.noFadeKeys=new Set(["puddle","deepBed","sign","clock","lhGlow","mailbox","towerGlow"]),this.tower=null,this.farRocks=[],t.background=new zt("#071224"),t.fog=new Za(Go,zc);const i=e,r=u=>jt({map:i.plaster,color:u,roughness:.88,metalness:.02}),o=u=>jt({map:i.roof,color:u,roughness:.72,metalness:.1}),a=(u,f={})=>new Me({color:u,...f});this.mats={ground0:jt({map:i.cobble,color:"#8ea3bd",roughness:.6,metalness:.08}),ground1:jt({map:i.cobble,color:"#9fb2c8",roughness:.62,metalness:.08}),ground2:jt({map:i.cobble,color:"#b4bfce",roughness:.64,metalness:.07}),ground3:jt({map:i.cobble,color:"#c8c7c3",roughness:.66,metalness:.06}),ground4:jt({map:i.cobble,color:"#d6cab6",roughness:.68,metalness:.05}),terraceTop:jt({map:i.cobble,color:"#e9dcc4",roughness:.58,metalness:.06}),plazaTop:jt({map:i.cobble,color:"#d9cdb9",roughness:.64,metalness:.06}),cliff:jt({map:i.stone,color:"#c7d3e2",roughness:.88}),stairStone:jt({map:i.stone,color:"#d4dde8",roughness:.84}),towerStone:jt({map:i.stone,color:"#dde5f0",roughness:.8,emissive:"#2a3850",emissiveIntensity:.55}),towerGlow:a("#ffd58a",{toneMapped:!1,fog:!1}),base:jt({map:i.stone,color:"#a9b9cd",roughness:.86}),dockTop:jt({map:i.planks,color:"#b99a7a",roughness:.74}),wallA:r("#b8705f"),wallB:r("#6f9d90"),wallC:r("#d2c2a3"),wallD:r("#5c7898"),wallE:r("#b48f57"),wallF:r("#9385ad"),wallG:r("#7fa2b0"),roofA:o("#69b5a5"),roofB:o("#6680ad"),roofC:o("#d18b77"),roofD:o("#917bae"),roofE:o("#7e9ab2"),trim:jt({color:"#3c2c26",roughness:.85}),frame:jt({color:"#d0c5ae",roughness:.8}),glass:jt({color:"#071224",roughness:.28,metalness:.35,emissive:"#030c1c",emissiveIntensity:.35}),door:jt({color:"#593927",roughness:.78}),doorAlt:jt({color:"#2f5a68",roughness:.78}),brass:jt({color:"#c99c4c",roughness:.35,metalness:.85}),metal:jt({color:"#2a3342",roughness:.6,metalness:.5}),wood:jt({map:i.planks,color:"#8e6f53",roughness:.82}),woodDark:jt({color:"#392b25",roughness:.85}),rock:jt({color:"#40506a",roughness:.94}),rockMoss:jt({color:"#3d6457",roughness:.94}),moss:jt({color:"#3f7058",roughness:.9}),weed:jt({color:"#2f6c4e",roughness:.85}),coral:jt({color:"#bb6c64",roughness:.8}),buoyRed:jt({color:"#bd4c3f",roughness:.6}),buoyCream:jt({color:"#dfd2b3",roughness:.6}),shell:jt({color:"#e3cfc0",roughness:.6}),puddle:jt({color:"#143548",roughness:.05,metalness:.8,transparent:!0,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),deepBed:a("#04131f",{fog:!0}),mailbox:jt({color:"#2f6690",roughness:.5,metalness:.3}),postWall:r("#a9b9c9"),postTrim:jt({color:"#26384e",roughness:.7}),postRoof:o("#6d8fc4"),lighthouse:jt({color:"#d9dee6",roughness:.8}),lhRed:jt({color:"#b34a3e",roughness:.75}),lhGlow:a("#eaf6ff",{toneMapped:!1}),sign:a("#ffffff",{map:i.sign,toneMapped:!1,transparent:!1}),clock:a("#ffffff",{map:i.clock,toneMapped:!1,transparent:!0})};for(const u of["glass","puddle","deepBed","sign","clock","lhGlow","towerGlow"])this.mats[u].userData.cast=!1;for(const u of["puddle","deepBed","sign","clock","towerGlow"])this.mats[u].userData.receive=!1;for(const u of Object.keys(this.mats)){const f=this.mats[u];f.isMeshStandardMaterial&&!this.noFadeKeys.has(u)&&this._patchFade(f,"opaque")}this.fadeDepthMat=new Ah({depthPacking:th}),this._patchFade(this.fadeDepthMat,"opaque"),this.letterMat=a("#ffe4ad",{toneMapped:!1,side:Ae}),this.hemi=new hd("#8fb3ee","#152531",1.25),t.add(this.hemi),this.hemiBase=this.hemi.intensity,this.ambient=new md("#33497a",.5),t.add(this.ambient),this.moonLight=new pd("#c6d9ff",2.7),this.moonLight.position.set(-22,34,-20),this.moonLight.target.position.set(0,0,0),this.moonLight.castShadow=!0,this.moonLight.shadow.mapSize.set(1024,1024);const l=this.moonLight.shadow.camera;l.left=-23,l.right=23,l.top=23,l.bottom=-23,l.near=1,l.far=95,this.moonLight.shadow.bias=-6e-4,this.moonLight.shadow.normalBias=.05,t.add(this.moonLight),t.add(this.moonLight.target),this.root=new re,t.add(this.root),this.townRoot=new re,t.add(this.townRoot),this.water=new O_(t,i,Go,zc,{segments:this.lowFx?40:88}),this._buildEnvironment();const c=new Yr(.5,.66,32);c.rotateX(-Math.PI/2);const h=a("#ffd27a",{transparent:!0,opacity:.85,blending:ge,depthWrite:!1,toneMapped:!1,side:Ae,fog:!1});this.ring=new At(c,h),this.ring.visible=!1,this.ring.renderOrder=7,t.add(this.ring),this.group=null,this._motes=null,this.mists=null}_buildEnvironment(){const t=this.T,e=new Rn({uniforms:{uTop:{value:new zt("#030816")},uHorizon:{value:new zt("#1a3d63")},uGlow:{value:new zt("#5f86c4")},uGlowDir:{value:Bc.clone()}},vertexShader:G_,fragmentShader:V_,side:qe,depthWrite:!1,fog:!1}),n=new At(new Bn(175,32,16),e);n.renderOrder=-10,n.frustumCulled=!1,this.scene.add(n),this.sky=n;const i=Ue(777),r=520,o=new Float32Array(r*3);for(let tt=0;tt<r;tt++){const at=i()*2-1,rt=i()*Math.PI*2,dt=Math.abs(at)*.95+.04,Pt=Math.sqrt(Math.max(0,1-dt*dt));o[tt*3]=Math.cos(rt)*Pt*162,o[tt*3+1]=dt*162,o[tt*3+2]=Math.sin(rt)*Pt*162}const a=new _e;a.setAttribute("position",new we(o,3));const l=new ts({size:1.7,map:t.glow,color:"#d6e4ff",transparent:!0,opacity:.92,depthWrite:!1,blending:ge,sizeAttenuation:!0,fog:!1,toneMapped:!1}),c=new Ds(a,l);c.frustumCulled=!1,c.renderOrder=-8,this.scene.add(c),this.starMats=[l];const h=new Float32Array(138);for(let tt=0;tt<46;tt++){const at=i()*Math.PI*2,rt=.1+i()*.7,dt=Math.sqrt(Math.max(0,1-rt*rt));h[tt*3]=Math.cos(at)*dt*162,h[tt*3+1]=rt*162,h[tt*3+2]=Math.sin(at)*dt*162}const u=new _e;u.setAttribute("position",new we(h,3));const f=new ts({size:3.6,map:t.glow,color:"#f0f6ff",transparent:!0,opacity:.95,depthWrite:!1,blending:ge,sizeAttenuation:!0,fog:!1,toneMapped:!1}),d=new Ds(u,f);d.frustumCulled=!1,d.renderOrder=-8,this.scene.add(d),this.starMats.push(f);const m=Bc.clone().multiplyScalar(150),_=new mn({map:t.moon,transparent:!0,toneMapped:!1,fog:!1,depthWrite:!1}),g=new Sn(_);g.position.copy(m),g.scale.set(25,25,1),g.renderOrder=-7,this.scene.add(g);const p=new mn({map:t.glow,color:"#ffe3a8",transparent:!0,opacity:.5,blending:ge,depthWrite:!1,fog:!1,toneMapped:!1}),w=new Sn(p);w.position.copy(m).multiplyScalar(.99),w.scale.set(74,74,1),w.renderOrder=-9,this.scene.add(w),this.moon=g,this.moonGlow=w,this.clouds=[];const x=[{a:.4,rad:100,y:46,sx:66,sy:26,o:.26,sp:.012},{a:1.35,rad:118,y:58,sx:82,sy:30,o:.2,sp:.009},{a:2.2,rad:92,y:40,sx:58,sy:22,o:.24,sp:.014},{a:3.1,rad:122,y:64,sx:90,sy:32,o:.18,sp:.008},{a:4,rad:96,y:44,sx:62,sy:24,o:.24,sp:.013},{a:5,rad:112,y:54,sx:76,sy:28,o:.2,sp:.01},{a:5.8,rad:84,y:38,sx:54,sy:20,o:.22,sp:.015}];for(const tt of x){const at=new mn({map:t.cloud,color:"#86a8d8",transparent:!0,opacity:tt.o,depthWrite:!1,fog:!1,toneMapped:!1}),rt=new Sn(at);rt.scale.set(tt.sx,tt.sy,1),rt.userData={...tt},this.clouds.push(rt),this.scene.add(rt)}const v=new re,R=this.mats.rock,A=new At(new Je(9,6,9),R);A.position.y=-.5,A.scale.set(1.3,1,.9),v.add(A);const E=new At(new Je(5,4,7),R);E.position.set(7,-.8,2),v.add(E);const L=new At(new ye(1.25,1.8,11,14),this.mats.lighthouse);L.position.y=7.4,v.add(L);for(const[tt,at]of[[5.2,1.62],[9.4,1.36]]){const rt=new At(new ye(at,at+.12,2,14),this.mats.lhRed);rt.position.y=tt,v.add(rt)}const S=new At(new ye(2,1.9,.45,14),this.mats.postTrim);S.position.y=13.1,v.add(S);const y=new At(new ye(1.05,1.05,1.7,12),this.mats.lhGlow);y.position.y=14.2,v.add(y);const P=new At(new Je(1.5,1.7,14),this.mats.lhRed);P.position.y=15.9,v.add(P);const N=new mn({map:t.glow,color:"#d6efff",transparent:!0,opacity:.85,blending:ge,depthWrite:!1,fog:!1,toneMapped:!1}),F=new Sn(N);F.position.y=14.2,F.scale.set(11,11,1),v.add(F),v.position.set(-44,0,-52),this.scene.add(v),this.lighthouse=v;const X=new Je(4.6,34,18,1,!0);X.translate(0,-17,0),X.rotateZ(Math.PI/2);const G=new Me({color:"#bfe4ff",alphaMap:t.beam,transparent:!0,opacity:.3,blending:ge,depthWrite:!1,side:Ae,fog:!1,toneMapped:!1});this.lhBeamMat=G;const V=new re,$=new At(X,G),W=new At(X,G);W.rotation.y=Math.PI,V.add($,W),V.position.set(-44,14.2,-52),this.scene.add(V),this.lhBeam=V}clearTown(){this.letters.forEach(e=>{e.mesh.geometry.dispose(),this.scene.remove(e.mesh)}),this.letters.length=0,this.awaiting=[],(e=>{e.traverse(n=>{n.geometry&&!n.userData.sharedGeo&&n.geometry.dispose()}),e.clear()})(this.townRoot);for(const e of this._dynMats)e.dispose();this._dynMats=[],this.ring.visible=!1,this.scene.remove(this.townRoot),this.townRoot=new re,this.scene.add(this.townRoot),this.group=null,this._motes=null,this.awaiting=[],this.fadeMeshes=[],this.houseStates=[],this.tower=null,this.farRocks=[],this._fadeVisible=!1,this.fadeData.fill(1),this.fadeTex.needsUpdate=!0}dynMat(t){return this._dynMats.push(t),t}_patchFade(t,e){t.onBeforeCompile=n=>{n.uniforms.uFadeTex=this.fadeUniform,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aHouseId;
varying float vHouseId;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHouseId = aHouseId;`);let i=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uFadeTex;
varying float vHouseId;`);e==="opaque"?i=i.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vHouseId >= 0.0) { float fa = texelFetch(uFadeTex, ivec2(int(vHouseId + 0.5), 0), 0).r; if (fa < 0.985) discard; }`):(i=i.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
float fadeA = 0.0; if (vHouseId >= 0.0) { fadeA = texelFetch(uFadeTex, ivec2(int(vHouseId + 0.5), 0), 0).r; } if (vHouseId < 0.0 || fadeA >= 0.985) discard;`),i=i.replace("#include <opaque_fragment>","gl_FragColor = vec4( outgoingLight, diffuseColor.a * fadeA );")),n.fragmentShader=i},t.customProgramCacheKey=()=>"tide-fade-"+e,t.needsUpdate=!0}getFadeMaterial(t){if(this.fadeMats[t])return this.fadeMats[t];const e=this.mats[t];if(!e||!e.isMeshStandardMaterial||this.noFadeKeys.has(t))return null;const n=e.clone();return n.transparent=!0,n.depthWrite=!1,n.opacity=1,this._patchFade(n,"fade"),this.fadeMats[t]=n,n}dynGeo(t){const e=t.index?t.toNonIndexed():t,n=e.attributes.position.count,i=new Float32Array(n).fill(-1);return e.setAttribute("aHouseId",new we(i,1)),e}_updateFade(t,e,n){const i=this.houseStates;if(!i.length){this._fadeVisible=!1;return}let r=!1,o=!1;if(n&&e){const l=e.position.x,c=e.position.y,h=e.position.z,u=n.x-l,f=n.y-c,d=n.z-h,m=Math.hypot(u,f,d)||1,_=Math.max(0,m-.75);for(const g of i){let p=0,w=_,x=!0;for(const[v,R,A,E]of[[l,u,g.minX,g.maxX],[c,f,g.minY,g.maxY],[h,d,g.minZ,g.maxZ]]){if(Math.abs(R)<1e-6){if(v<A||v>E){x=!1;break}continue}let L=(A-v)/R,S=(E-v)/R;if(L>S){const y=L;L=S,S=y}if(p=Math.max(p,L),w=Math.min(w,S),p>w){x=!1;break}}g.target=x?.16:1}}else for(const l of i)l.target=1;const a=1-Math.exp(-9*t);for(const l of i)l.alpha!==l.target&&(l.alpha+=(l.target-l.alpha)*a,Math.abs(l.alpha-l.target)<.004&&(l.alpha=l.target),l.alpha>1&&(l.alpha=1),l.alpha<.16&&(l.alpha=.16),this.fadeData[l.id]=l.alpha,r=!0),l.alpha<.985&&(o=!0);if(r&&(this.fadeTex.needsUpdate=!0),o!==this._fadeVisible){this._fadeVisible=o;for(const l of this.fadeMeshes)l.visible=o}}_fadeFactor(t){if(t===void 0||t<0||!this.houseStates[t])return 1;const e=this.houseStates[t].alpha;return Math.max(.05,Math.min(1,(e-.16)/.84))}ringBell(){this.tower&&(this.tower.bellT=1.6)}setTowerSafe(t){this.tower&&(this.tower.reached=!!t)}build(t){this.clearTown(),this.town=t,this.T;const e=new re;this.townRoot.add(e),this.group=e;const n=Ue((t.seed^1374496523)>>>0),i=Ue((t.seed^1065670069)>>>0),r=new H_,o=t.N,a=(o-1)/2,l=(x,v)=>({x:(x-a)*Nt,z:(v-a)*Nt}),c=o*Nt/2;new Set(t.awaiting.map(x=>x.doorTile.x+","+x.doorTile.z));const h=new Array(o*o);for(const x of t.cells){const v=l(x.x,x.z);if(x.kind==="street"||x.kind==="dock"||x.kind==="terrace"||x.kind==="plaza"){const R=x.kind==="dock"?"dockTop":x.kind==="terrace"?"terraceTop":x.kind==="plaza"?"plazaTop":"ground"+Math.max(0,Math.min(nn,x.tier));r.box(R,Nt,.2,Nt,v.x,x.floor-.1,v.z);const A=x.floor-.18,E=-3.05,L=A-E;if(r.box("base",Nt-.02,L,Nt-.02,v.x,E+L/2,v.z),x.kind==="dock"){for(const[S,y,P,N]of[[0,1.06,Nt+.1,.14],[0,-1.06,Nt+.1,.14],[1.06,0,.14,Nt+.1],[-1.06,0,.14,Nt+.1]])r.box("woodDark",P,.24,N,v.x+S,x.floor-.08,v.z+y);for(const[S,y]of[[-.86,-.86],[.86,-.86],[.86,.86]])r.cyl("woodDark",.12,.15,.55,8,v.x+S,x.floor+.22,v.z+y),r.cyl("brass",.14,.14,.06,8,v.x+S,x.floor+.51,v.z+y)}}else x.kind==="trench"&&r.box("deepBed",Nt+.2,.3,Nt+.2,v.x,Fh-.15,v.z)}this._addTerraceEdges(r,t,l);const u=["wallA","wallB","wallC","wallD","wallE","wallF","wallG"],f=["roofA","roofB","roofC","roofD","roofE"],d=(x,v)=>v===1?0:x===1?1:v===-1?2:3;let m=0;for(const x of t.cells){if(x.kind!=="house")continue;const v=m++,R=l(x.x,x.z),A=x.floor,E=x.awaitingIndex>=0,L=E?x.door:x.face||{dx:0,dz:1},S=d(L.dx,L.dz),y=n()<.5?-1:1,P=u[Math.floor(n()*u.length)],N=f[Math.floor(n()*f.length)],F=2.55+n()*1.05,X=.85+n()*.35,G=1.84,V=1.78,$=(n()-.5)*.08,W=(n()-.5)*.05,tt=(n()-.5)*.05,at=n()<.5,rt=n()<.6,dt=n()<.72,Pt=n()<.5?-1:1,Gt=(n()-.5)*.38,It=n()<.5,Z=n()<.5?"door":"doorAlt",et=Qt(R.x+W,A,R.z+tt,0,$,0);h[x.z*o+x.x]={H:et,id:v,x:R.x+W,z:R.z+tt,floor:A,yaw:$,h:F,roofH:X,W:G,D:V,doorFace:S,doorSign:y};const wt=A+F+X+.4;if(this.houseStates.push({id:v,x:R.x+W,z:R.z+tt,floor:A,top:wt,minX:R.x+W-1.02,maxX:R.x+W+1.02,minZ:R.z+tt-1.02,maxZ:R.z+tt+1.02,minY:A-.2,maxY:wt,alpha:1,target:1}),r.houseId=v,r.push(et),r.box(P,G,F+2.2,V,0,(F-2.2)/2,0),It&&r.box("base",G+.08,.22,V+.08,0,.05,0),rt){const J=G/2-.015,K=V/2-.015;for(const lt of[-1,1])for(const _t of[-1,1])r.box("trim",.09,F-.1,.09,lt*J,F/2,_t*K);const ct=F-1.12;r.box("trim",G+.05,.09,.07,0,ct,V/2+.005),r.box("trim",G+.05,.09,.07,0,ct,-V/2-.005),r.box("trim",.07,.09,V+.05,G/2+.005,ct,0),r.box("trim",.07,.09,V+.05,-G/2-.005,ct,0)}const St=V/2;for(let J=0;J<4;J++){r.push(Qt(0,0,0,0,J*Math.PI/2,0));for(const K of[-.42,.42])this._staticWindow(r,K,F-.72,St);if(J===S)this._staticWindow(r,-y*.44,.98,St),this._staticDoor(r,y*.4,St,Z);else for(const K of[-.42,.42])this._staticWindow(r,K,.98,St);if(n()<.35){const K=(n()<.5?-1:1)*.42;r.box("wood",.4,.12,.14,K,1.36,St+.1),r.box("moss",.34,.08,.1,K,1.45,St+.1)}r.pop()}this._decorate(r,i,{cell:x,h:F,Wd:G,Dd:V,wallKey:P,doorFace:S,doorSign:y,isAwait:E}),r.push(Qt(0,F,0,0,at?Math.PI/2:0,0));const gt=at?V:G,Ot=at?G:V;r.add(P,Oc(gt,X,Ot),Qt(0,-.02,0));const Zt=.15,I=gt/2+Zt,nt=Math.atan2(X,I),it=Math.hypot(I,X)+.07;for(const J of[-1,1])r.box(N,it,.1,Ot+Zt*2,J*I*.5,X*.5+.05,0,0,0,-J*nt);r.box(N,.17,.11,Ot+Zt*2+.05,0,X+.09,0),dt&&(r.box("base",.3,.95,.3,Pt*gt*.24,X*.62+.1,Gt*Ot),r.box("trim",.38,.09,.38,Pt*gt*.24,X*.62+.6,Gt*Ot)),this._decorateRoof(r,i,{cell:x,roofKey:N,wallKey:P,roofH:X,half:I,rd:Ot,ang:nt}),r.pop(),r.pop(),r.houseId=-1}const _=this.houseStates.length,g=t.tower;this.houseStates.push({id:_,x:g.wx,z:g.wz,floor:g.floor,top:g.floor+11,minX:g.wx-.95,maxX:g.wx+.95,minZ:g.wz-.95,maxZ:g.wz+.95,minY:g.floor+.05,maxY:g.floor+11,alpha:1,target:1}),r.houseId=_,this._towerStatic(r,t),r.houseId=-1;for(const x of t.crossings){const v=l(x.x,x.z),R=x.bridgeAxis==="z";if(x.kind==="bridge")r.push(Qt(v.x,x.floor,v.z,0,R?Math.PI/2:0,0)),this._bridge(r,n,!1,n()*.3),r.pop();else if(x.kind==="broken"){const A=x.bridgeAxis==="x"?1:0,E=x.bridgeAxis==="z"?1:0,L=se(t,x.x-A,x.z-E),S=se(t,x.x+A,x.z+E);let y=.4;L&&S&&Ce(L.kind)&&Ce(S.kind)&&(y=Math.max(L.floor,S.floor)+Kn),r.push(Qt(v.x,y,v.z,0,R?Math.PI/2:0,0)),this._bridge(r,n,!0,.4),r.pop()}else if(x.kind==="stones"){r.push(Qt(v.x,0,v.z,0,R?Math.PI/2:0,0));for(let A=0;A<5;A++){const E=-1.18+A*.59+(n()-.5)*.1,L=(A%2===0?-1:1)*(.1+n()*.12),S=.27+n()*.07,y=n()<.45?"rockMoss":"rock";r.add(y,new ye(S*.88,S*1.22,.32,7),Qt(E,Nh-.16,L,0,n()*3,0,1.08,1,.92))}r.pop()}}const p=l(t.sx,t.sz);for(const x of t.cells){if(x.kind!=="street")continue;const v=l(x.x,x.z),R=x.floor;if(Math.abs(x.x-t.sx)+Math.abs(x.z-t.sz)<=2)continue;const E=(n()<.5?-1:1)*(Nt*.5-.36),L=(n()<.5?-1:1)*(Nt*.5-.36);if(n()<.3&&r.add("puddle",new $s(1,16),Qt(v.x+(n()-.5)*.7,R+.028,v.z+(n()-.5)*.7,-Math.PI/2,0,0,.26+n()*.32,.17+n()*.2,1)),n()<.34)for(let y=0;y<3;y++){const P=.28+n()*.3;r.cone("weed",.05,P,5,v.x+E+(n()-.5)*.16,R+P/2,v.z+L+(n()-.5)*.16,(n()-.5)*.4,0,(n()-.5)*.4)}}for(const x of t.obstacles)x.type==="crate"?(r.box("wood",x.s,x.s,x.s,x.x,x.floor+x.s/2,x.z),x.stacked&&r.box("wood",x.s2,x.s2,x.s2,x.x+x.ox2,x.floor+x.s+x.s2/2,x.z+x.oz2)):x.type==="barrel"?(r.cyl("wood",.16,.19,.42,10,x.x,x.floor+.21,x.z),r.cyl("metal",.17,.17,.05,10,x.x,x.floor+.36,x.z)):x.type==="lamp"&&(r.cyl("metal",.045,.065,2.05,6,x.x,x.floor+1.025,x.z),r.box("metal",.34,.05,.05,x.x+x.dir*.15,x.floor+2.04,x.z),r.box("glass",.15,.22,.15,x.x+x.dir*.3,x.floor+1.86,x.z),r.box("metal",.2,.045,.2,x.x+x.dir*.3,x.floor+1.99,x.z),r.box("metal",.18,.04,.18,x.x+x.dir*.3,x.floor+1.73,x.z));this.farRocks=[];let w=0;for(;this.farRocks.length<8&&w<500;){w++;const x=n()*Math.PI*2,v=c+9+n()*10,R=Math.cos(x)*v,A=Math.sin(x)*v,E=.45+n()*.9,L=E*1.25+.4,S=Math.abs(R)-L>c+5,y=Math.abs(A)-L>c+5;if(!S&&!y||A>0&&Math.abs(R-(p.x-1.6))<7.5&&A<c+12||this.farRocks.some(N=>Math.hypot(N.x-R,N.z-A)<N.r+E*1.25+1.4))continue;this.farRocks.push({x:R,z:A,r:E*1.25});const P=n()<.4?"rockMoss":"rock";if(r.add(P,new Is(E,0),Qt(R,-.35+n()*.55,A,n()*3,n()*3,n()*3,1.15,.62+n()*.35,.95)),n()<.45)for(let N=0;N<2;N++){const F=.6+n()*.8;r.cone("weed",.07,F,5,R+(n()-.5)*1,.1+F/2,A+(n()-.5)*1,(n()-.5)*.5,0,(n()-.5)*.5)}}this._postOffice(r,n,p.x,p.z,c),r.finish(e,this),this._buildAwaiting(t,e,h),this._buildTowerDyn(e,t,n),this._buildAllPanes(e,h),this.water.buildFoam(t),this.water.addFoamTo(this.scene),this._buildAtmosphere(e,t,c,n)}_addTerraceEdges(t,e,n){const i={street:1,dock:1,terrace:1,plaza:1,house:1},r={street:1,dock:1,terrace:1,plaza:1};for(const o of e.cells)if(!(!i[o.kind]||o.floor<=-50))for(const[a,l]of[[1,0],[0,1]]){const c=se(e,o.x+a,o.z+l);if(!c||!i[c.kind]||c.floor<=-50)continue;const h=c.floor-o.floor,u=Math.abs(h);if(u<.3)continue;const f=h>0?c:o,d=h>0?o:c,m=n(f.x,f.z),_=n(d.x,d.z),g=(m.x+_.x)/2,p=(m.z+_.z)/2,w=Math.sign(m.x-_.x),x=Math.sign(m.z-_.z),v=a===1,R=f.floor+.014,A=d.floor-.16,E=R-A,L=(R+A)/2;if(v?t.box("cliff",.22,E,Nt,g+w*.11,L,p):t.box("cliff",Nt,E,.22,g,L,p+x*.11),r[o.kind]&&r[c.kind]&&u<=1.2){const S=Math.max(3,Math.min(5,Math.round(u/.2))),y=.9,P=1.56,N=y/S;for(let F=0;F<S;F++){const X=d.floor+u*(F+1)/S,G=d.floor-.2,V=X-G,$=(X+G)/2,W=-y/2+(F+.5)*N;v?t.box("stairStone",N+.035,V,P,g+w*W,$,p):t.box("stairStone",P,V,N+.035,g,$,p+x*W)}}}}_towerStatic(t,e){const n=e.tower.floor,i=e.tower.wx,r=e.tower.wz;t.push(Qt(i,0,r,0,0,0)),t.box("terraceTop",Nt,.2,Nt,0,n-.1,0);const o=n-1.8;t.box("cliff",Nt-.04,n-.18-o,Nt-.04,0,(n-.18+o)/2,0),t.box("towerStone",1.9,.9,1.9,0,n+.45,0),t.box("postTrim",2.02,.12,2.02,0,n+.93,0),t.box("door",.62,.98,.08,0,n+.5,.975),t.box("postTrim",.82,.12,.1,0,n+1.04,.97),t.box("cliff",1,.14,.36,0,n+.07,1.08);const a=n+.99,l=n+5.25;t.box("towerStone",1.56,l-a,1.56,0,(a+l)/2,0);for(const d of[n+2.35,n+4.35])t.box("postTrim",1.7,.14,1.7,0,d,0);for(const d of[-1,1])for(const m of[-1,1])t.box("postTrim",.15,l-a,.15,d*.72,(a+l)/2,m*.72);for(let d=0;d<4;d++){t.push(Qt(0,0,0,0,d*Math.PI/2,0));for(const m of[n+3.2,n+4.95])t.box("frame",.36,.62,.06,0,m,.79),t.box("towerGlow",.24,.5,.05,0,m,.815),t.box("postTrim",.44,.08,.1,0,m-.37,.8),t.box("postTrim",.04,.5,.03,0,m,.85);t.pop()}const c=l+.07,h=l+1.45;t.box("towerStone",1.86,h-c,1.86,0,(c+h)/2,0),t.box("postTrim",2,.14,2,0,c+.02,0),t.box("postTrim",2.06,.16,2.06,0,h,0);for(let d=0;d<4;d++)t.push(Qt(0,0,0,0,d*Math.PI/2,0)),t.add("clock",new Xe(1.08,1.08),Qt(0,(c+h)/2+.03,.945)),t.box("postTrim",1.2,.07,.06,0,(c+h)/2+.62,.93),t.box("postTrim",1.2,.07,.06,0,(c+h)/2-.56,.93),t.box("postTrim",.07,1.25,.06,-.565,(c+h)/2+.03,.93),t.box("postTrim",.07,1.25,.06,.565,(c+h)/2+.03,.93),t.pop();const u=h+.08,f=u+1.78;t.box("postTrim",1.96,.14,1.96,0,u+.05,0);for(const d of[-1,1])for(const m of[-1,1])t.box("towerStone",.26,f-u,.26,d*.72,(u+f)/2,m*.72);for(let d=0;d<4;d++)t.push(Qt(0,0,0,0,d*Math.PI/2,0)),t.box("towerStone",1.56,.42,.12,0,u+.3,.74),t.box("postTrim",1.56,.07,.16,0,u+.54,.74),t.box("towerStone",.28,.26,.14,-.64,f-.1,.74),t.box("towerStone",.28,.26,.14,.64,f-.1,.74),t.pop();t.box("postTrim",2.04,.18,2.04,0,f+.08,0),t.box("postTrim",1.3,.1,.1,0,f-.12,0),t.cyl("postRoof",.02,1.42,2.85,4,0,f+.17+1.42,0,0,Math.PI/4,0),t.box("postRoof",2.04,.12,2.04,0,f+.2,0),t.cyl("brass",.035,.05,1,6,0,f+3.6,0),t.box("brass",.5,.05,.05,.08,f+3.85,0),t.add("brass",new Bn(.11,8,6),Qt(0,f+3.3,0)),t.pop()}_buildTowerDyn(t,e,n){const i=this.T,r=e.tower.floor,o=e.tower.wx,a=e.tower.wz,l=r+6.78,c=l+1.78,h=new re;t.add(h);const u=this.dynMat(new Me({color:"#ffd996",toneMapped:!1,fog:!1})),f=new At(this.dynGeo(new ye(.3,.34,1,10)),u);f.position.set(o,l+.95,a),h.add(f);const d=this.dynMat(new mn({map:i.glow,color:"#ffe2a6",transparent:!0,opacity:.55,blending:ge,depthWrite:!1,fog:!1,toneMapped:!1})),m=new Sn(d);m.position.set(o,l+1,a),m.scale.set(9.2,9.2,1),m.renderOrder=7,h.add(m);const _=this.dynMat(new mn({map:i.glow,color:"#ffc978",transparent:!0,opacity:.5,blending:ge,depthWrite:!1,fog:!1,toneMapped:!1})),g=new Sn(_);g.position.set(o,r+1.35,a+1.2),g.scale.set(2.3,2.3,1),g.renderOrder=6,h.add(g);const p=this.dynMat(new Me({color:"#ffd27a",toneMapped:!1,fog:!1})),w=new At(this.dynGeo(new Re(.16,.22,.16)),p);w.position.set(o,r+1.38,a+1.03),h.add(w);const x=new re;x.position.set(o,c-.1,a);const v=jt({color:"#d9a94c",roughness:.32,metalness:.85}),R=new At(new ye(.17,.42,.62,12,1,!1),v);R.position.y=-.4;const A=new At(new ye(.46,.46,.1,12),v);A.position.y=-.74;const E=new At(new Bn(.09,8,6),this.mats.postTrim);E.geometry=this.dynGeo(E.geometry),E.position.y=-.86,x.add(R,A,E),h.add(x);const L=this.dynMat(new Me({color:"#ffe3ad",alphaMap:i.beacon,transparent:!0,opacity:.28,blending:ge,depthWrite:!1,side:Ae,fog:!1,toneMapped:!1})),S=new ye(.3,.85,14,14,1,!0);S.translate(0,7,0);const y=new At(S,L);y.position.set(o,c-.6,a),y.renderOrder=6,h.add(y);const P=this.dynMat(new Me({color:"#ffe6b8",alphaMap:i.beam,transparent:!0,opacity:.2,blending:ge,depthWrite:!1,side:Ae,fog:!1,toneMapped:!1})),N=new Je(3.2,30,16,1,!0);N.translate(0,-15,0),N.rotateZ(Math.PI/2);const F=new re;F.position.set(o,l+1,a);const X=new At(N,P),G=new At(N,P);G.rotation.y=Math.PI,F.add(X,G),h.add(F);const V=this.dynMat(new Me({map:i.pad,color:"#ffd27a",transparent:!0,opacity:.36,blending:ge,depthWrite:!1,toneMapped:!1,fog:!1,side:Ae})),$=[],W=(e.N-1)/2;for(const[at,rt]of e.tower.cells){const dt=new Xe(1.45,1.45);dt.rotateX(-Math.PI/2),dt.translate((at-W)*Nt,r+.02,(rt-W)*Nt),$.push(dt)}const tt=new At(_n($,!1),V);$.forEach(at=>at.dispose()),tt.renderOrder=3,h.add(tt),this.tower={fadeId:this.houseStates.length-1,group:h,halo:m,haloMat:d,coreMat:u,doorHalo:g,doorHaloMat:_,doorLampMat:p,bellPivot:x,bellMat:v,shaftMat:L,beamMat:P,beamGroup:F,padMat:V,padMesh:tt,reached:!1,bellT:0,phase:n()*6.28,x:o,z:a,y:l+1}}_staticWindow(t,e,n,i){t.box("frame",.46,.56,.05,e,n,i+.022),t.box("glass",.35,.45,.05,e,n,i+.05),t.box("frame",.52,.05,.1,e,n-.305,i+.05)}_staticDoor(t,e,n,i){t.box("frame",.64,.1,.08,e,.99,n+.04),t.box("frame",.08,.94,.08,e-.3,.47,n+.04),t.box("frame",.08,.94,.08,e+.3,.47,n+.04),t.box(i,.52,.9,.07,e,.45,n+.035),t.box("brass",.05,.05,.05,e+.17,.47,n+.085),t.box("base",.78,.13,.46,e,-.035,n+.25)}_bridge(t,e,n,i){const r=Nt+1.05,o=1.6,a=9,l=r/a;for(let c=0;c<a;c++){const h=-r/2+l*(c+.5);n&&c>=3&&c<=5||t.box("wood",l-.035,.11,o+(e()-.5)*.08,h,-.055+(e()-.5)*.025,(e()-.5)*.03,(e()-.5)*.03,0,(e()-.5)*.025)}if(n){t.box("wood",l*.9,.1,o*.8,-l*.95,-.32,.1,0,.1,.85),t.box("wood",l*.8,.1,o*.75,l*1.2,-.5,-.05,.1,-.15,-1),t.box("woodDark",r*.3,.13,.13,-r*.35,-.19,o/2-.14),t.box("woodDark",r*.3,.13,.13,r*.35,-.19,-o/2+.14),t.box("woodDark",r*.32,.13,.13,-r*.33,-.19,-o/2+.14,0,0,-.25),t.box("woodDark",r*.22,.13,.13,r*.4,-.19,o/2-.14,0,0,.3);for(const c of[-r*.42,-r*.16,r*.16,r*.42])for(const h of[-1,1])t.box("woodDark",.09,.52,.09,c,.52/2-.05,h*(o/2-.04),0,0,c>0&&h>0?.5:0);t.box("woodDark",r*.3,.07,.07,-r*.29,.46,-.76),t.box("woodDark",r*.28,.07,.07,r*.3,.46,o/2-.04,0,0,-.3);return}for(const c of[-1,1]){const h=c*(o/2-.05);t.box("woodDark",r*1,.13,.13,0,-.18,h*.82);for(const u of[-r*.42,-r*.14,r*.14,r*.42])t.box("woodDark",.085,.62,.085,u,.25,h),t.box("metal",.1,.04,.1,u,.57,h);t.box("woodDark",r*.98,.065,.075,0,.5,h),t.box("woodDark",r*.98,.05,.055,0,.24,h)}for(const c of[-1,1])t.box("base",.34,.34,o+.26,c*(r/2-.1),-.2,0);t.box("metal",.07,.72,.07,-r/2+.02,.28,-.75),t.box("metal",.07,.72,.07,r/2-.02,.28,o/2-.05)}_postOffice(t,e,n,i,r){const a=n-1.62,l=r-.35,c=r+2.75,h=(l+c)/2,u=Fs-.02;t.box("dockTop",3,.26,c-l,a,u-.13,h);for(const[A,E]of[[a-1.35,l+.2],[a+1.35,l+.2],[a-1.35,c-.2],[a+1.35,c-.2],[a-1.35,h],[a+1.35,h]])t.cyl("woodDark",.14,.17,4.2,8,A,u-2.1,E),t.cyl("base",.2,.22,.22,8,A,u+.08,E);t.box("woodDark",3+.12,.16,.16,a,u-.02,c),t.box("woodDark",.16,.16,c-l,a-3/2,u-.02,h),t.box("dockTop",.9,.16,1.1,n-.86,u-.08,r-.08);const f=2.34,d=1.92,m=2.5,_=a,g=r+1.5;t.push(Qt(_,u,g,0,0,0)),t.box("postWall",f,m+1,d,0,(m-1)/2,0),t.box("base",f+.1,.3,d+.1,0,.04,0),this._staticDoor(t,-.25,d/2,"doorAlt"),this._staticWindow(t,.55,1.55,d/2),this._staticWindow(t,-.72,1.55,d/2),t.push(Qt(0,0,0,0,Math.PI/2,0)),this._staticWindow(t,0,1.5,f/2),t.pop(),t.push(Qt(0,m,0,0,Math.PI/2,0)),t.add("postWall",Oc(d,.95,f),Qt(0,-.02,0));const p=d/2+.18,w=Math.atan2(.95,p),x=Math.hypot(p,.95)+.08;for(const A of[-1,1])t.box("postRoof",x,.12,f+.42,A*p*.5,.95*.5+.06,0,0,0,-A*w);t.box("postRoof",.2,.13,f+.46,0,1.03,0),t.pop();const v=.78,R=.12;t.box("postWall",.86,4.3,.86,v,2.15,R),t.box("postTrim",.98,.16,.98,v,3.2,R),t.box("postTrim",.98,.18,.98,v,4.3,R),t.cyl("postRoof",.02,.78,1.15,4,v,4.96,R,0,Math.PI/4,0),t.box("brass",.05,.5,.05,v,5.72,R),t.add("sign",new Xe(.74,.74),Qt(-.68,2.16,d/2+.1)),t.box("postTrim",.82,.82,.06,-.68,2.16,d/2+.055),t.add("clock",new Xe(.56,.56),Qt(v,3.75,R+.445)),t.add("clock",new Xe(.44,.44),Qt(v-.445,3.75,R,0,-Math.PI/2,0)),t.pop()}_buildAwaiting(t,e,n){const i=this.T,r=new re;r.name="awaiting",e.add(r);const o=t.N;for(const a of t.awaiting){const l=n[a.house.z*o+a.house.x],c=l.H,h=gt=>c.clone().multiply(Qt(0,0,0,0,gt*Math.PI/2,0)),u=[];for(let gt=0;gt<4;gt++){const Ot=h(gt),Zt=[[-.42,l.h-.72],[.42,l.h-.72]];gt===l.doorFace?Zt.push([-l.doorSign*.44,.98]):Zt.push([-.42,.98],[.42,.98]);for(const[I,nt]of Zt){const it=new Xe(.38,.48);it.applyMatrix4(Ot.clone().multiply(Qt(I,nt,l.D/2+.082))),u.push(it)}}const f=_n(u,!1);u.forEach(gt=>gt.dispose());const d=this.dynMat(new Me({map:i.windowLit,transparent:!0,opacity:1,toneMapped:!1,fog:!1,depthWrite:!1,side:Ae})),m=new At(f,d);m.renderOrder=5,r.add(m);const _=h(l.doorFace),g=new D(l.doorSign*.4,.5,l.D/2+.3).applyMatrix4(_),p=new D(l.doorSign*.4,1.52,l.D/2+.2).applyMatrix4(_),w=new D(l.doorSign*.4,1.1,l.D/2+.6).applyMatrix4(_),x=new D(0,l.h*.55,.5).applyMatrix4(c),v=this.dynMat(new Me({color:"#ffd88a",toneMapped:!1,transparent:!0,fog:!1})),R=new At(new Re(.15,.21,.15),v);R.position.copy(p),R.renderOrder=5,r.add(R);const A=new At(this.dynGeo(new Re(.21,.05,.21)),this.mats.metal);A.position.copy(p).add(new D(0,.135,0)),A.rotation.y=l.yaw+l.doorFace*Math.PI/2,r.add(A);const E=new At(this.dynGeo(new Re(.06,.06,.26)),this.mats.metal);E.position.copy(p).add(new D(0,.19,0)),E.rotation.y=l.yaw+l.doorFace*Math.PI/2,r.add(E);const L=[],S=(gt,Ot,Zt)=>{const I=this.dynMat(new mn({map:i.glow,color:"#ffc36a",transparent:!0,opacity:Zt,blending:ge,depthWrite:!1,fog:!1,toneMapped:!1})),nt=new Sn(I);nt.position.copy(gt),nt.scale.set(Ot,Ot,1),nt.renderOrder=6,nt.userData.baseScale=Ot,nt.userData.baseOpacity=Zt,r.add(nt),L.push(nt)};S(x,3.9,.2),S(w,1.75,.5);const y=new D(-l.doorSign*.62,0,l.D/2+.43).applyMatrix4(_),P=new re;P.position.copy(y),P.rotation.y=l.yaw+l.doorFace*Math.PI/2;const N=new At(this.dynGeo(new Re(.085,.92,.085)),this.mats.woodDark);N.position.y=.41,P.add(N);const F=new At(new Re(.27,.21,.35),this.mats.mailbox);F.position.y=.92,P.add(F);const X=new At(this.dynGeo(new Re(.31,.05,.39)),this.mats.metal);X.position.y=1.045,P.add(X);const G=new At(this.dynGeo(new Re(.2,.035,.03)),this.mats.woodDark);G.position.set(0,.97,.178),P.add(G);const V=new re;V.position.set(.155,.93,.02),V.rotation.z=Math.PI;const $=new At(this.dynGeo(new Re(.03,.26,.03)),this.mats.brass);$.position.y=.13,V.add($);const W=new At(this.dynGeo(new Re(.14,.09,.025)),this.mats.buoyRed);W.position.set(.07,.23,0),V.add(W),P.add(V),r.add(P);const tt=y.clone().add(new D(0,.96,0)),at=this.dynMat(new Me({color:"#ffc264",alphaMap:i.beacon,transparent:!0,opacity:.5,blending:ge,depthWrite:!1,side:Ae,fog:!1,toneMapped:!1})),rt=new ye(.09,.4,Rc+1.5,14,1,!0);rt.translate(0,Rc/2,0);const dt=new At(rt,at);dt.renderOrder=6;const Pt=new re;Pt.position.set(l.x,l.floor+l.h+l.roofH+.55,l.z),Pt.add(dt);const Gt=this.dynMat(new mn({map:i.glow,color:"#ffbe62",transparent:!0,opacity:.7,blending:ge,depthWrite:!1,fog:!1,toneMapped:!1})),It=new Sn(Gt);It.position.y=.25,It.scale.set(1.9,1.9,1),Pt.add(It),r.add(Pt);const Z=this.dynMat(new mn({map:i.seal,transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!1})),et=new Sn(Z);et.position.copy(g).add(new D(0,.55,0)),et.scale.set(.8,.8,1),et.visible=!1,et.renderOrder=7,r.add(et);const wt=new D(l.doorSign*.4,0,l.D/2+.78).applyMatrix4(_),St=a.doorTile.floor;this.awaiting.push({index:a.index,houseId:l.id,info:l,panes:m,winMat:d,lanternMat:v,halos:L,beamGroup:Pt,beamMesh:dt,beamMat:at,bSpriteMat:Gt,seal:et,sealMat:Z,flagPivot:V,doorPos:g,mailPos:tt,ringPos:wt,ringFloor:St,phase:a.index*1.73+l.x*.13,deliveredAt:-1,lit:!0})}}_buildAtmosphere(t,e,n,i){const r=this.T,o=110,a=new Float32Array(o*3),l=new Float32Array(o*3),c=new Float32Array(o);for(let d=0;d<o;d++){const m=i()*Math.PI*2,_=Math.sqrt(i())*(n+5);a[d*3]=Math.cos(m)*_,a[d*3+1]=i()*2.2,a[d*3+2]=Math.sin(m)*_,c[d]=i()*6.28,l[d*3]=a[d*3],l[d*3+1]=a[d*3+1],l[d*3+2]=a[d*3+2]}const h=new _e;h.setAttribute("position",new we(l,3));const u=this.dynMat(new ts({size:.2,map:r.glow,color:"#9be8e2",transparent:!0,opacity:.6,blending:ge,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1})),f=new Ds(h,u);f.frustumCulled=!1,f.renderOrder=4,t.add(f),this._motes={points:f,base:a,phases:c,count:o},this.mists=[]}_decorate(t,e,{cell:n,h:i,Wd:r,Dd:o,wallKey:a,doorFace:l,doorSign:c}){const h=o/2;t.push(Qt(0,0,0,0,l*Math.PI/2,0));const u=c*.4;if(e.chance(.42)){const d=e.chance(.5)?"buoyRed":"mailbox";for(let m=0;m<6;m++)t.box(m%2?"buoyCream":d,.14,.03,.46,u-.35+m*.14,1.2,h+.22,.42);for(const m of[-1,1])t.box("metal",.025,.025,.44,u+m*.4,1.12,h+.2)}if(e.chance(.34)){const d=-c*.8,m=1.72;t.box("metal",.04,.04,.42,d,m+.24,h+.2),t.box("wood",.05,.3,.34,d,m,h+.24),t.cyl("brass",.08,.08,.06,8,d,m,h+.24,0,0,Math.PI/2)}if(e.chance(.26)&&i>2.9){const d=i-1.12;t.box("wood",1.3,.07,.34,0,d,h+.18),t.box("woodDark",1.3,.04,.04,0,d+.34,h+.33);for(let m=0;m<6;m++)t.box("woodDark",.03,.32,.03,-.62+m*.248,d+.18,h+.33);e.chance(.6)&&t.add("moss",new Is(.12,0),Qt(e.range(-.45,.45),d+.14,h+.2))}if(t.pop(),n.tier>2)return;const f=n.tier===0?1:n.tier===1?.7:.35;for(let d=0;d<4;d++){t.push(Qt(0,0,0,0,d*Math.PI/2,0));const m=d%2?r/2:h;if(e.chance(.4*f)&&this._starfish(t,e,e.range(-.7,.7),e.range(.3,i-.5),m+.02),e.chance(.55*f)){const _=e.range(-.7,.7),g=e.range(.1,.7);for(let p=0;p<5;p++)t.cone(e.chance(.5)?"shell":"base",.05+e()*.03,.07,6,_+(e()-.5)*.28,g+(e()-.5)*.24,m+.03,Math.PI/2)}if(e.chance(.5*f)){const _=e.range(-.6,.6);for(let g=0;g<4;g++){const p=.3+e()*.5;t.cone("weed",.045,p,4,_+(g-1.5)*.1,i-p/2-.02,m+.06,Math.PI,0,(e()-.5)*.2)}}t.pop()}}_starfish(t,e,n,i,r){const o=e()*6,a=.1+e()*.06,l=[];for(let c=0;c<10;c++){const h=o+c/10*Math.PI*2,u=c%2?a*.42:a;l.push(new pt(Math.cos(h)*u,Math.sin(h)*u))}t.add(e.chance(.5)?"coral":"buoyRed",new Qa(new Sh(l),{depth:.03,bevelEnabled:!1}),Qt(n,i,r))}_decorateRoof(t,e,{cell:n,roofKey:i,wallKey:r,roofH:o,half:a,rd:l,ang:c}){if(e.chance(.36)){const h=e.chance(.5)?1:-1,u=h*a*.5,f=o*.5+.1,d=e.range(-.3,.3)*l;t.box(r,.46,.36,.42,u,f+.06,d),t.box("frame",.03,.26,.28,u+h*.235,f+.08,d),t.box("glass",.03,.2,.22,u+h*.245,f+.08,d),t.box(i,.56,.05,.3,u,f+.3,d-.12,-.5),t.box(i,.56,.05,.3,u,f+.3,d+.12,.5)}else if(e.chance(.22)){t.cyl("metal",.018,.018,.5,5,0,o+.38,0);const h=e()*3;t.push(Qt(0,o+.62,0,0,h,0)),t.add("brass",new Bn(.1,7,5),Qt(0,0,0,0,0,0,1.7,.75,.35)),t.cone("brass",.09,.13,4,-.2,0,0,0,0,-Math.PI/2),t.pop()}if(n.tier<=1&&e.chance(.5)){const h=e.chance(.5)?1:-1,u=.3+e()*.4;t.add(e.chance(.5)?"moss":"coral",new Is(.13,0),Qt(h*a*u,o*(1-u)+.12,e.range(-.6,.6),0,0,-h*c,1.5,.45,1.3))}}_buildAllPanes(t,e){const n=[],i=[],r=new Set(this.awaiting.map(l=>l.houseId));for(const l of e){if(!l||r.has(l.id))continue;const c=Math.min(1,Math.hypot(l.x-this.tower.x,l.z-this.tower.z)/26);for(let h=0;h<4;h++){const u=[[-.42,l.h-.72],[.42,l.h-.72]];h===l.doorFace?u.push([-l.doorSign*.44,.98]):u.push([-.42,.98],[.42,.98]);for(const[f,d]of u){const m=new Xe(.38,.48);m.applyMatrix4(l.H.clone().multiply(Qt(0,0,0,0,h*Math.PI/2,0)).multiply(Qt(f,d,l.D/2+.082))),n.push(m);for(let _=0;_<4;_++)i.push(1-c)}}}if(!n.length)return;const o=_n(n,!1);n.forEach(l=>l.dispose()),o.setAttribute("aWait",new ne(i,1));const a=this.dynMat(new Me({map:this.T.windowLit,transparent:!0,toneMapped:!1,fog:!1,depthWrite:!1,side:Ae}));this.panesUniform={value:0},a.onBeforeCompile=l=>{l.uniforms.uOn=this.panesUniform,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute float aWait;
varying float vWait;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWait = aWait;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform float uOn;
varying float vWait;`).replace("#include <opaque_fragment>",`diffuseColor.a *= smoothstep(0.0, 0.12, uOn * 1.15 - vWait);
#include <opaque_fragment>`)},this.allPanes=new At(o,a),this.allPanes.visible=!1,this.allPanes.renderOrder=5,t.add(this.allPanes)}setAllLit(t){this.allPanes&&(this.allPanes.visible=t>0,this.panesUniform.value=t)}setSky(t,e=0){if(this._skyKey===t+"|"+e)return;this._skyKey=t+"|"+e;const n=this.sky.material.uniforms,i=(o,a)=>B_.set(o).lerp(k_.set(a),t);n.uTop.value.copy(i(e?"#071230":"#030816","#4a78b4")),n.uHorizon.value.copy(i(e?"#28507d":"#1a3d63","#ff9f63")),n.uGlow.value.copy(i(e?"#8fb2e8":"#5f86c4","#ffd9a0")),this.scene.fog.color.copy(i(Go,"#d39a86")),this.water.uniforms.uFogColor.value.copy(this.scene.fog.color),this.dawn=t,this.hemiBase=1.25+e*.3+t*1.15,this.hemi.color.copy(i("#8fb3ee","#ffd9b4")),this.moonLight.intensity=2.7+e*.8+t*.4,this.moonLight.color.copy(i("#c6d9ff","#ffc99a")),this.starMats.forEach(o=>{o.opacity=.92*(1-t)}),this.moon.material.color.copy(i("#ffffff","#fff1c4")),this.moonGlow.material.color.copy(i("#ffe3a8","#ff8a3d")),this.moonGlow.material.opacity=.5+t*.2;const r=74+t*66;this.moonGlow.scale.set(r,r,1)}update(t,e,n,i,r=null){this.time=e,this.water.update(e,n),this._updateFade(t,i,r);for(const a of this.awaiting){const l=this._fadeFactor(a.houseId);if(a.deliveredAt>=0){const c=Math.max(0,e-a.deliveredAt),h=Math.min(1,c/.85),u=1-h;a.winMat.opacity=.96*u*u*l,a.lanternMat.opacity=u*l;for(const d of a.halos)d.material.opacity=d.userData.baseOpacity*u*u*l;a.beamMat.opacity=.55*u*l,a.bSpriteMat.opacity=.72*u*l;const f=Math.min(1,c/.38);if(a.flagPivot.rotation.z=Math.PI*Math.pow(1-f,2),h>=1){a.panes.visible=!1,a.beamGroup.visible=!1;for(const m of a.halos)m.visible=!1;a.seal.visible=!0,a.sealMat.opacity=(.78+.22*Math.sin(e*2.6+a.phase))*l;const d=.74+.06*Math.sin(e*2.6+a.phase);a.seal.scale.set(d,d,1)}}else{const c=a.phase,h=Math.sin(e*2.1+c);a.winMat.opacity=(.93+.07*Math.sin(e*5.3+c*2))*l,a.lanternMat.opacity=(.92+.08*Math.sin(e*6.1+c))*l,a.beamMat.opacity=(a.express?.5+.22*Math.sin(e*6):.3+.12*h)*l;const u=.9+.12*Math.sin(e*1.7+c);a.beamGroup.scale.set(u,1,u),a.bSpriteMat.opacity=(.48+.18*Math.sin(e*2.4+c))*l;for(const f of a.halos){const d=.9+.1*Math.sin(e*3.1+c*1.7);f.material.opacity=f.userData.baseOpacity*d*l;const m=f.userData.baseScale*(.97+.05*Math.sin(e*2.2+c));f.scale.set(m,m,1)}}}const o=this.tower;if(o){const a=.5+.5*Math.sin(e*2+o.phase),l=this._fadeFactor(o.fadeId);o.haloMat.opacity=(.46+.18*a)*l;const c=8.8+1.4*a;o.halo.scale.set(c,c,1),o.beamMat.opacity=(.15+.06*a)*(1-(this.dawn||0))*l,o.beamGroup.rotation.y=e*.34,o.shaftMat.opacity=(.2+.1*a)*(1-(this.dawn||0))*l,o.doorHaloMat.opacity=.42+.14*Math.sin(e*4.3+o.phase),o.coreMat.color.set(o.reached?"#fff2cf":"#ffd48c"),o.haloMat.color.set(o.reached?"#fff1c8":"#ffe2a6");let h=0;o.bellT>0&&(o.bellT=Math.max(0,o.bellT-t),h=Math.sin(e*15)*.5*Math.min(1,o.bellT/.5)),o.bellPivot.rotation.z=h,o.padMat.opacity=(o.reached?.78:.34)+.14*Math.sin(e*3.1+o.phase),o.padMat.color.set(o.reached?"#b8f0c8":"#ffd27a")}if(this.ring.visible){const a=1+.08*Math.sin(e*5.5);this.ring.scale.set(a,1,a),this.ring.material.opacity=.72+.22*Math.sin(e*5.5)}if(this._motes){const a=this._motes,l=a.points.geometry.attributes.position.array;for(let c=0;c<a.count;c++){const h=a.phases[c];l[c*3]=a.base[c*3]+Math.sin(e*.35+h)*.6,l[c*3+1]=n+.35+a.base[c*3+1]*.6+Math.sin(e*.7+h)*.22,l[c*3+2]=a.base[c*3+2]+Math.cos(e*.3+h*1.3)*.6}a.points.geometry.attributes.position.needsUpdate=!0}for(let a=this.letters.length-1;a>=0;a--){const l=this.letters[a];l.t+=t;const c=Math.min(1,l.t/l.dur),h=c*c*(3-2*c);l.mesh.position.lerpVectors(l.from,l.to,h),l.mesh.position.y+=Math.sin(c*Math.PI)*l.arc,i&&l.mesh.quaternion.copy(i.quaternion),l.mesh.rotateZ(c*7.5+l.spin);const u=1+Math.sin(c*Math.PI)*.5;l.mesh.scale.set(u,u,u),c>=1&&(this.scene.remove(l.mesh),l.mesh.geometry.dispose(),this.letters.splice(a,1),l.onArrive&&l.onArrive())}}updateAmbient(t,e){if(this.lhBeam&&(this.lhBeam.rotation.y=e*.32),this.clouds)for(const n of this.clouds){const i=n.userData,r=i.a+e*i.sp;n.position.set(Math.cos(r)*i.rad,i.y,Math.sin(r)*i.rad)}}flyLetter(t,e,n,i=.42){const r=new Xe(.36,.24),o=new At(r,this.letterMat);o.position.copy(t),o.renderOrder=8,o.material.toneMapped=!1,this.scene.add(o),this.letters.push({mesh:o,from:t.clone(),to:e.clone(),t:0,dur:i,arc:1.3,onArrive:n,spin:Math.random()*6})}deliverVisual(t,e){const n=this.awaiting.find(i=>i.index===t);n&&n.deliveredAt<0&&(n.deliveredAt=e)}setExpress(t,e){const n=this.awaiting.find(i=>i.index===t);n&&(n.express=e,n.beamMat.color.set(e?"#ff6d52":"#ffc264"),n.bSpriteMat.color.set(e?"#ff7a5c":"#ffbe62"))}setRing(t,e){if(!t){this.ring.visible=!1;return}this.ring.visible=!0,this.ring.position.set(t.x,t.y+.06,t.z)}}function Ie(s,t={}){return new il({color:s,roughness:.82,metalness:.02,...t})}class X_{constructor(t,e){this.scene=t,this.textures=e,this.pos=new D,this.vel=new pt,this.yaw=Math.PI,this.walkT=0,this.amp=0,this.stepAccum=0,this.sweeping=-1,this.depth=0,this.wading=!1,this.tileX=0,this.tileZ=0,this.speedMul=1,this.wadeMul=zh,this.lightMul=1,this.boost=0,this._build(e.glow)}_build(t){const e=new re;this.root=e,this.scene.add(e);const n=new re;n.scale.setScalar(1.2),e.add(n),this.model=n;const i=Ie("#2d4a80"),r=Ie("#22375f"),o=Ie("#1f2c4e"),a=Ie("#75492a"),l=Ie("#54321d"),c=Ie("#f2c59c",{roughness:.7}),h=Ie("#e2573f"),u=Ie("#c44833"),f=Ie("#20345c"),d=Ie("#172746"),m=Ie("#1c1a22"),_=Ie("#d3a44f",{metalness:.8,roughness:.3}),g=Ie("#15151d"),p=Ie("#2a303c",{metalness:.6,roughness:.45}),w=(rt,dt,Pt,Gt,It,Z,et,wt=n)=>{const St=new At(new Re(rt,dt,Pt),Gt);return St.position.set(It,Z,et),St.castShadow=!0,wt.add(St),St},x=(rt,dt,Pt,Gt,It,Z=n,et=1,wt=1,St=1)=>{const gt=new At(new Bn(rt,12,9),dt);return gt.position.set(Pt,Gt,It),gt.scale.set(et,wt,St),gt.castShadow=!0,Z.add(gt),gt};this.legL=new re,this.legL.position.set(-.11,.47,0),n.add(this.legL),w(.16,.4,.19,o,0,-.2,0,this.legL),w(.19,.13,.27,m,0,-.42,.035,this.legL),this.legR=new re,this.legR.position.set(.11,.47,0),n.add(this.legR),w(.16,.4,.19,o,0,-.2,0,this.legR),w(.19,.13,.27,m,0,-.42,.035,this.legR);const v=new At(new ye(.235,.325,.64,10),i);v.position.y=.79,v.castShadow=!0,n.add(v);const R=new At(new ye(.3,.325,.075,10),l);R.position.y=.665,n.add(R),w(.09,.065,.03,_,0,.665,.318),w(.3,.12,.05,r,0,.51,.295),x(.028,_,.07,.88,.292),x(.028,_,.07,.78,.305),w(.27,.25,.11,a,.3,.68,.05),w(.28,.1,.12,l,.3,.765,.06),x(.022,_,.3,.71,.112);const A=w(.05,.72,.03,l,.04,.85,.27);A.rotation.z=.62,A.rotation.x=-.08;const E=w(.05,.72,.03,l,.04,.85,-.26);E.rotation.z=-.62,E.rotation.x=.08;const L=new At(new ye(.235,.265,.13,10),h);L.position.y=1.085,L.castShadow=!0,n.add(L),this.scarfTail=new re,this.scarfTail.position.set(-.12,1.05,-.2),n.add(this.scarfTail),w(.115,.36,.055,u,0,-.18,0,this.scarfTail),w(.115,.08,.06,h,0,-.37,0,this.scarfTail);const S=new re;S.position.y=1.27,n.add(S),this.head=S,x(.218,c,0,0,0,S,1,.96,.98),x(.2,Ie("#3a2a25"),0,.015,-.065,S,1.03,.9,.95),x(.027,g,-.078,.02,.192,S),x(.027,g,.078,.02,.192,S),x(.032,Ie("#e58f80",{roughness:.9}),-.135,-.045,.165,S,1,.7,.4),x(.032,Ie("#e58f80",{roughness:.9}),.135,-.045,.165,S,1,.7,.4),x(.026,Ie("#e6ae86",{roughness:.7}),0,-.012,.213,S);const y=new At(new ye(.236,.244,.115,12),f);y.position.set(0,.155,-.005),y.castShadow=!0,S.add(y);const P=new At(new ye(.252,.236,.05,12),f);P.position.set(0,.225,-.005),P.castShadow=!0,S.add(P);const N=w(.37,.035,.22,d,0,.118,.205,S);N.rotation.x=.16,x(.04,_,0,.2,.226,S,1,1,.5),w(.09,.025,.02,_,0,.165,.235,S),this.armR=new re,this.armR.position.set(.285,.99,0),n.add(this.armR),this.armR.rotation.z=.12,w(.115,.36,.13,i,0,-.17,0,this.armR),w(.12,.08,.135,r,0,-.32,0,this.armR),x(.06,c,0,-.39,0,this.armR),this.armL=new re,this.armL.position.set(-.285,.99,0),n.add(this.armL),this.armL.rotation.x=-.95,this.armL.rotation.z=-.08,w(.115,.34,.13,i,0,-.17,0,this.armL),w(.12,.08,.135,r,0,-.32,0,this.armL),x(.06,c,0,-.375,0,this.armL);const F=new re;F.position.set(0,-.39,.02),this.armL.add(F),this.lantern=F,w(.022,.13,.022,p,0,-.055,0,F);const X=new At(new Je(.105,.085,8),p);X.position.y=-.145,F.add(X);const G=new At(new ye(.095,.095,.03,8),p);G.position.y=-.195,F.add(G),this.lanternCoreMat=new Me({color:"#ffd98f",toneMapped:!1,fog:!1});const V=new At(new ye(.068,.082,.17,8),this.lanternCoreMat);V.position.y=-.295,F.add(V);const $=new At(new ye(.095,.075,.045,8),p);$.position.y=-.4,F.add($);for(let rt=0;rt<4;rt++){const dt=rt/4*Math.PI*2+Math.PI/4,Pt=new At(new Re(.018,.18,.018),p);Pt.position.set(Math.cos(dt)*.082,-.295,Math.sin(dt)*.082),F.add(Pt)}this.light=new fd("#ffb057",26,13,1.8),this.light.position.set(0,-.28,0),F.add(this.light),this.haloMat=new mn({map:t,color:"#ffbf69",transparent:!0,opacity:.5,blending:ge,depthWrite:!1,fog:!1,toneMapped:!1});const W=new Sn(this.haloMat);W.position.set(0,-.28,0),W.scale.set(2,2,1),W.renderOrder=6,F.add(W),this.halo=W;const tt=new Me({color:"#02060c",transparent:!0,opacity:.34,depthWrite:!1}),at=new At(new $s(.46,20),tt);at.rotation.x=-Math.PI/2,at.position.y=.035,at.renderOrder=3,e.add(at),this.blob=at,this.root.visible=!1}resetAt(t,e,n){this.pos.set(t,n,e),this.root.position.copy(this.pos),this.root.rotation.set(0,Math.PI,0),this.model.rotation.set(0,0,0),this.model.position.set(0,0,0),this.yaw=Math.PI,this.sweeping=-1,this.walkT=0,this.amp=0,this.stepAccum=0,this.depth=0,this.wading=!1,this.root.visible=!0,this.root.scale.setScalar(1),this._applyPose(0,0)}resetPose(){this.model.rotation.set(0,0,0),this.root.scale.setScalar(1),this.sweeping=-1}startSweep(){this.sweeping=0,this._sweepT=0}_tilesBlocked(t,e,n,i,r){const o=(i.N-1)/2,a=zo,l=Math.floor((t-a)/Nt+o+.5),c=Math.floor((t+a)/Nt+o+.5),h=Math.floor((e-a)/Nt+o+.5),u=Math.floor((e+a)/Nt+o+.5),f=Nt/2;for(let _=h;_<=u;_++)for(let g=l;g<=c;g++){const p=se(i,g,_);if(p&&Ce(p.kind)||n.x===g&&n.z===_)continue;const w=t-(g-o)*Nt,x=e-(_-o)*Nt,v=Math.max(-f,Math.min(f,w)),R=Math.max(-f,Math.min(f,x)),A=w-v,E=x-R;if(A*A+E*E<a*a)return!0}const d=Cs(i,t,e),m=se(i,d.x,d.z);return(!m||!Ce(m.kind)||r-m.floor>t_)&&!(d.x===n.x&&d.z===n.z)}_overlapsObstacle(t,e,n){const i=zo,r=t-n.x,o=e-n.z;if(n.shape==="circle"){const u=n.r+i;return r*r+o*o<u*u}const a=Math.max(-n.hx,Math.min(n.hx,r)),l=Math.max(-n.hz,Math.min(n.hz,o)),c=r-a,h=o-l;return c*c+h*h<i*i}_blockedAt(t,e,n,i,r){if(this._tilesBlocked(t,e,n,i,r))return!0;const o=i.obstacles;if(o){for(let a=0;a<o.length;a++)if(this._overlapsObstacle(t,e,o[a]))return!0}return!1}_resolveObstacles(t,e,n){const i=n.obstacles;if(!i||!i.length)return{x:t,z:e};const r=zo;let o=t,a=e;for(let l=0;l<4;l++){let c=!1;for(let h=0;h<i.length;h++){const u=i[h],f=o-u.x,d=a-u.z;if(u.shape==="circle"){const m=u.r+r,_=f*f+d*d;if(_<m*m){const g=Math.sqrt(_);if(g<1e-5)o+=m+.002;else{const p=m-g+.002;o+=f/g*p,a+=d/g*p}c=!0}}else{const m=Math.max(-u.hx,Math.min(u.hx,f)),_=Math.max(-u.hz,Math.min(u.hz,d)),g=f-m,p=d-_,w=g*g+p*p;if(w<r*r){if(w>1e-10){const x=Math.sqrt(w),v=r-x+.002;o+=g/x*v,a+=p/x*v}else{const x=u.hx+r-Math.abs(f),v=u.hz+r-Math.abs(d);x<=v?o=u.x+(f>=0?1:-1)*(u.hx+r+.002):a=u.z+(d>=0?1:-1)*(u.hz+r+.002)}c=!0}}}if(!c)break}return{x:o,z:a}}update(t,e,n,i,r,o){const a={moved:!1,stepped:!1,wading:!1,depth:0,moving:!1,cell:null},l=this.root;if(this.sweeping>=0){this._sweepT+=t;const rt=Math.min(1,this._sweepT/.95);return this.model.rotation.x=rt*5.2,this.model.rotation.z=Math.sin(rt*9)*.3,l.position.y=this.pos.y-rt*1.1,l.rotation.y+=t*14,this.light.intensity=26*(1-rt*.8),a}let c=e.x,h=e.z;const u=Math.hypot(c,h);u>1&&(c/=u,h/=u);const f=Math.hypot(c,h)>.05,d=-Math.sin(n),m=-Math.cos(n),_=Math.cos(n),g=-Math.sin(n);let p=_*c+d*h,w=g*c+m*h;const x=Math.hypot(p,w);x>1&&(p/=x,w/=x);const v=Cs(i,this.pos.x,this.pos.z),R=se(i,v.x,v.z),A=R&&Ce(R.kind)?R.floor:this.pos.y,E=r-A,L=E>Tc;this.boost>0&&(this.boost=Math.max(0,this.boost-t));const S=rl*this.speedMul*(this.boost>0?1.4:1)*(L?this.wadeMul:1)*(E>.4&&this.wadeMul<1?.86:1),y=p*S*t,P=w*S*t;let N=this.pos.x,F=this.pos.z;if(f){y!==0&&!this._tilesBlocked(N+y,F,v,i,r)&&(N+=y);const rt=Cs(i,N,this.pos.z);P!==0&&!this._tilesBlocked(N,F+P,rt,i,r)&&(F+=P);const dt=this._resolveObstacles(N,F,i);if(dt.x!==N||dt.z!==F){const Pt=(Gt,It)=>!this._tilesBlocked(Gt,It,v,i,r);Pt(dt.x,dt.z)?(N=dt.x,F=dt.z):Pt(dt.x,F)?N=dt.x:Pt(N,dt.z)?F=dt.z:(N=this.pos.x,F=this.pos.z)}}const X=Math.hypot(N-this.pos.x,F-this.pos.z);this.pos.x=N,this.pos.z=F;const G=Cs(i,N,F),V=se(i,G.x,G.z),$=V&&Ce(V.kind)?V.floor:A,W=r-$;if(this.tileX=G.x,this.tileZ=G.z,this.pos.y+=($-this.pos.y)*(1-Math.exp(-16*t)),this.depth=W,this.wading=W>Tc,a.depth=W,a.cell=V,a.wading=this.wading,f){let dt=Math.atan2(p,w)-this.yaw;for(;dt>Math.PI;)dt-=Math.PI*2;for(;dt<-Math.PI;)dt+=Math.PI*2;this.yaw+=dt*(1-Math.exp(-14*t))}const tt=f&&X>5e-4;a.moving=tt,a.moved=tt,this.amp+=((tt?1:0)-this.amp)*(1-Math.exp(-10*t)),tt&&(this.walkT+=t*(this.wading?7.2:9.6)*(.75+.25*Math.min(1,X/(S*t+1e-6)))),this.stepAccum+=X;const at=this.wading?1.1:.86;return this.stepAccum>at&&(this.stepAccum=0,a.stepped=!0),this._applyPose(o,this.amp),l.position.set(this.pos.x,this.pos.y,this.pos.z),l.rotation.y=this.yaw,this.blob.position.y=.035+Math.max(-.02,this.pos.y-$),a}_applyPose(t,e){const n=this.walkT,i=Math.sin(n)*e;this.legL.rotation.x=i*.72,this.legR.rotation.x=-i*.72,this.armR.rotation.x=-i*.62,this.armL.rotation.x=-.95+Math.sin(n*2)*.035*e+Math.sin(t*1.6)*.025,this.armL.rotation.z=-.08+Math.sin(t*1.3)*.02,this.model.position.y=Math.abs(Math.sin(n))*.045*e+Math.sin(t*2.1)*.008,this.model.rotation.z=i*.035,this.model.rotation.x=.05*e+(this.wading?.05:0),this.head.rotation.y=Math.sin(t*.7)*.12*(1-e*.6),this.head.rotation.x=Math.sin(n*2)*.025*e,this.scarfTail.rotation.x=.5+Math.sin(n*2+.6)*.16*e+Math.sin(t*1.8)*.1+e*.25,this.scarfTail.rotation.z=Math.sin(n+.8)*.12*e,this.lantern.rotation.x=Math.sin(n*2+.4)*.16*e+Math.sin(t*1.5)*.04-this.model.rotation.x*.6,this.lantern.rotation.z=Math.sin(n+.3)*.1*e;const r=this.lightMul*(this.boost>0?1.5:1);this.light.intensity=(25+Math.sin(t*9.3)*1.6+Math.sin(t*23.7)*1.1)*r,this.light.distance=13*Math.sqrt(r),this.haloMat.color.set(this.boost>0?"#c9a8ff":"#ffbf69"),this.haloMat.opacity=.48+Math.sin(t*8.7)*.05}}const Fn=[293.66,349.23,392,440,523.25,587.33,659.25,698.46,783.99],q_=[{ch:[50,57,65],me:[[0,74],[1,77],[2,81]]},{ch:[46,58,65],me:[[0,82],[1.5,81,1],[2,77]]},{ch:[53,60,69],me:[[0,79],[1,77,1],[2,72]]},{ch:[48,60,64],me:[[0,76],[2,72,1]]},{ch:[50,57,65],me:[[0,74],[1,77],[2,81]]},{ch:[43,58,62],me:[[0,86],[1.5,84,1],[2,82]]},{ch:[45,57,64],me:[[0,81],[1,76,1],[2,73]]},{ch:[50,57,65],me:[[0,74]]},{ch:[53,60,69],me:[[0,84],[1,81,1],[2,77]]},{ch:[48,60,64],me:[[0,79],[1,76,1],[2,72]]},{ch:[43,58,62],me:[[0,82],[1,79,1],[2,74]]},{ch:[50,57,65],me:[[0,81],[2,77,1]]},{ch:[46,58,65],me:[[0,74],[1,77],[2,82]]},{ch:[53,60,69],me:[[0,81],[1,77,1],[2,72]]},{ch:[45,57,61],me:[[0,79],[1,76,1],[2,73]]},{ch:[50,57,65],me:[[0,74],[2.5,69,1]]}],Y_=[{ch:[53,60,69],me:[[0,77],[1,81],[2,84]]},{ch:[48,60,67],me:[[0,86],[1.5,84,1],[2,79]]},{ch:[50,57,65],me:[[0,81],[1,77,1],[2,74]]},{ch:[46,58,65],me:[[0,82],[1,81,1],[2,77]]},{ch:[53,60,69],me:[[0,77],[1,81],[2,84]]},{ch:[48,60,64],me:[[0,89],[2,88,1]]},{ch:[46,58,62],me:[[0,86],[1,82,1],[2,79]]},{ch:[53,60,69],me:[[0,77]]}];class $_{constructor(){this.ctx=null,this.started=!1,this.muted=!1,this._tide=0,this.musicMode="calm",this._beat=0,this._nextBeat=0,this._musicTimer=null,this._stepFlip=!1}init(){if(this.started){this.resume();return}try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.started=!0,this.master=e.createGain(),this.master.gain.value=this.muted?0:.85;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=18,n.ratio.value=4,n.attack.value=.006,n.release.value=.25,this.master.connect(n),n.connect(e.destination),this.sfxBus=e.createGain(),this.sfxBus.gain.value=.95,this.sfxBus.connect(this.master),this.musicBus=e.createGain(),this.musicBus.gain.value=.55;const i=e.createDelay(1);i.delayTime.value=.37;const r=e.createGain();r.gain.value=.3;const o=e.createGain();o.gain.value=.34,this.musicBus.connect(this.master),this.musicBus.connect(i),i.connect(r),r.connect(i),i.connect(o),o.connect(this.master);const a=e.sampleRate*2,l=e.createBuffer(1,a,e.sampleRate),c=l.getChannelData(0);for(let h=0;h<a;h++)c[h]=Math.random()*2-1;this.noiseBuf=l,this._startOcean(),this._musicTimer=setInterval(()=>this._musicScheduler(),250)}catch(t){console.warn("[audio] init failed",t),this.started=!1}}_now(){return this.ctx?this.ctx.currentTime:0}_startOcean(){const t=this.ctx,e=(n,i,r,o,a,l)=>{const c=t.createBufferSource();c.buffer=this.noiseBuf,c.loop=!0;const h=t.createBiquadFilter();h.type=n,h.frequency.value=i,h.Q.value=r;const u=t.createGain();if(u.gain.value=o,c.connect(h),h.connect(u),u.connect(this.master),c.start(),a){const f=t.createOscillator();f.frequency.value=a;const d=t.createGain();d.gain.value=l,f.connect(d),d.connect(u.gain),f.start()}return{src:c,flt:h,g:u,base:o}};this.oceanLow=e("lowpass",360,.6,.2,.085,.07),this.oceanHigh=e("bandpass",1150,.7,.028,.13,.018),this.oceanRumble=e("lowpass",90,.8,0,.21,.03)}setTide(t){if(this._tide=t,!this.ctx)return;const e=this.ctx.currentTime,n=this.oceanLow.g.gain,i=this.oceanHigh.g.gain,r=this.oceanRumble.g.gain;n.setTargetAtTime(.18+t*.16,e,.25),i.setTargetAtTime(.026+t*.075,e,.25),r.setTargetAtTime(t*.11,e,.3)}setMuted(t){this.muted=t,this.ctx&&this.master.gain.setTargetAtTime(t?0:.85,this.ctx.currentTime,.05)}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{})}resume(){this.ctx&&this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}_tone({freq:t,type:e="sine",at:n=0,dur:i=.3,gain:r=.15,bus:o=null,attack:a=.006,sweepTo:l=null,hold:c=0}){if(!this.ctx)return;const h=this.ctx,u=h.currentTime+n,f=h.createOscillator();f.type=e,f.frequency.setValueAtTime(t,u),l&&f.frequency.exponentialRampToValueAtTime(Math.max(20,l),u+i);const d=h.createGain();d.gain.setValueAtTime(1e-4,u),d.gain.linearRampToValueAtTime(r,u+a),c>0&&d.gain.setValueAtTime(r,u+a+c),d.gain.exponentialRampToValueAtTime(1e-4,u+i),f.connect(d),d.connect(o||this.sfxBus),f.start(u),f.stop(u+i+.05)}_noise({at:t=0,dur:e=.2,gain:n=.2,type:i="bandpass",freq:r=800,q:o=.8,sweepTo:a=null,attack:l=.006,hold:c=0,bus:h=null}){if(!this.ctx)return;const u=this.ctx,f=u.currentTime+t,d=u.createBufferSource();d.buffer=this.noiseBuf,d.loop=!0;const m=u.createBiquadFilter();m.type=i,m.frequency.setValueAtTime(r,f),a&&m.frequency.exponentialRampToValueAtTime(Math.max(30,a),f+e),m.Q.value=o;const _=u.createGain();_.gain.setValueAtTime(1e-4,f),_.gain.linearRampToValueAtTime(n,f+l),c>0&&_.gain.setValueAtTime(n,f+l+c),_.gain.exponentialRampToValueAtTime(1e-4,f+e),d.connect(m),m.connect(_),_.connect(h||this.sfxBus),d.start(f,Math.random()*1.5),d.stop(f+e+.05)}_bell(t,e=0,n=.16,i=.9,r=null){this._tone({freq:t,type:"sine",at:e,dur:i,gain:n,bus:r}),this._tone({freq:t*2.01,type:"sine",at:e,dur:i*.55,gain:n*.32,bus:r}),this._tone({freq:t*3,type:"triangle",at:e,dur:i*.3,gain:n*.12,bus:r})}setMusic(t){this.musicMode!==t&&(this.musicMode=t,t!=="calm"&&(this._beat=0,this._nextBeat=0))}_musicScheduler(){if(!this.ctx||this.ctx.state!=="running")return;const t=this.ctx.currentTime;for(this._nextBeat<t&&(this._nextBeat=t+.06);this._nextBeat<t+.9;){const e=this.musicMode==="surge"?.36:this.musicMode==="dawn"?.62:.68;this._playBeat(this._beat,this._nextBeat-t,e),this._nextBeat+=e,this._beat++}}_playBeat(t,e,n){const i=this.musicMode,r=i==="dawn"?Y_:q_,o=Math.floor(t/3)%r.length,a=t%3,l=Math.floor(t/3/r.length),{ch:c,me:h}=r[o],u=f=>440*Math.pow(2,(f-69)/12);if(i==="surge"){this._tone({freq:u(c[0]-12),type:"triangle",at:e,dur:.3,gain:.13,bus:this.musicBus}),this._noise({at:e,dur:.05,gain:a===0?.07:.035,type:"highpass",freq:5200,bus:this.musicBus}),this._noise({at:e+n/2,dur:.03,gain:.025,type:"highpass",freq:6400,bus:this.musicBus}),a===0&&this._noise({at:e,dur:.16,gain:.16,type:"lowpass",freq:160,q:1,bus:this.musicBus}),this._musicBox(u(c[a]+12),e,.045);return}if(a===0){this._tone({freq:u(c[0]-12),type:"sine",at:e,dur:n*2.6,gain:.075,attack:.03,bus:this.musicBus});for(const f of c)this._tone({freq:u(f),type:"triangle",at:e,dur:n*3.1,gain:i==="dawn"?.022:.013,attack:.35,bus:this.musicBus})}else this._musicBox(u(c[a]),e,.024);if(!(i!=="dawn"&&l%3===2&&o<8))for(const[f,d,m]of h)Math.floor(f)===a&&this._musicBox(u(d),e+f%1*n,m?.045:.066)}_musicBox(t,e,n){this._tone({freq:t,type:"sine",at:e,dur:1.7,gain:n,bus:this.musicBus,attack:.008}),this._tone({freq:t*2,type:"sine",at:e,dur:.7,gain:n*.3,bus:this.musicBus,attack:.006}),this._tone({freq:t*5.1,type:"sine",at:e,dur:.09,gain:n*.1,bus:this.musicBus,attack:.002})}setWeather(t){if(this.ctx){if(!this.rainGain){const e=this.ctx.createBufferSource(),n=this.ctx.createBiquadFilter();e.buffer=this.noiseBuf,e.loop=!0,n.type="highpass",n.frequency.value=2600,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=0,e.connect(n),n.connect(this.rainGain),this.rainGain.connect(this.master),e.start()}this.rainGain.gain.setTargetAtTime(t==="rain"?.045:0,this.ctx.currentTime,.8)}}lampOn(){this._bell(Fn[2+Math.floor(Math.random()*5)]*2,0,.045,.7,this.musicBus)}glass(t){this._bell(1174.66*Math.pow(1.1225,t%5),0,.09,.8),this._bell(2349.3,.05,.03,.5)}starFall(){this._tone({freq:1900,dur:1,gain:.05,sweepTo:520,attack:.1,bus:this.musicBus})}jelly(){[523.25,659.25,783.99].forEach((t,e)=>this._tone({freq:t,at:e*.05,dur:.5,gain:.08,sweepTo:t*1.5}))}meow(t=1){if(!this.ctx)return;const e=this.ctx,n=e.currentTime,i=e.createOscillator(),r=e.createBiquadFilter(),o=e.createGain(),a=.92+Math.random()*.2;i.type="sawtooth",i.frequency.setValueAtTime(560*a,n),i.frequency.linearRampToValueAtTime(840*a,n+.12),i.frequency.linearRampToValueAtTime(500*a,n+.46),r.type="bandpass",r.Q.value=2.4,r.frequency.setValueAtTime(900,n),r.frequency.linearRampToValueAtTime(2100,n+.15),r.frequency.linearRampToValueAtTime(800,n+.46),o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(.17*t,n+.07),o.gain.exponentialRampToValueAtTime(1e-4,n+.5),i.connect(r),r.connect(o),o.connect(this.sfxBus),i.start(n),i.stop(n+.55)}purr(){for(let t=0;t<9;t++)this._noise({at:t*.055,dur:.05,gain:.09,type:"lowpass",freq:190,q:2})}hammer(){for(let t=0;t<3;t++)this._noise({at:.08+t*.13,dur:.07,gain:.26,type:"bandpass",freq:420,q:2}),this._tone({freq:190,at:.08+t*.13,dur:.08,gain:.13,sweepTo:90})}whale(){this._tone({freq:130,dur:2.6,gain:.16,attack:.5,sweepTo:240,bus:this.musicBus}),this._tone({freq:230,at:1.9,dur:2.4,gain:.13,attack:.4,sweepTo:104,bus:this.musicBus}),this._tone({freq:66,dur:3.4,gain:.12,attack:.8,bus:this.musicBus})}paper(){this._noise({dur:.14,gain:.08,type:"highpass",freq:3200,sweepTo:5200}),this._noise({at:.09,dur:.1,gain:.05,type:"highpass",freq:4e3})}perk(){[587.33,880,1174.66].forEach((t,e)=>this._bell(t,e*.09,.1,.9))}uiClick(){this._tone({freq:720,type:"sine",dur:.09,gain:.08,sweepTo:900,bus:this.musicBus})}startNight(){this._bell(392,0,.12,.9,this.musicBus),this._bell(587.33,.16,.1,.9,this.musicBus),this._noise({at:0,dur:.5,gain:.05,type:"highpass",freq:2400,bus:this.musicBus})}step(t){this._stepFlip=!this._stepFlip;const e=this._stepFlip?1:.86;t?(this._noise({dur:.22,gain:.13,type:"bandpass",freq:980*e,q:.9,sweepTo:420}),this._tone({freq:260*e,type:"sine",dur:.09,gain:.045,sweepTo:130})):(this._noise({dur:.075,gain:.075,type:"bandpass",freq:620*e,q:1.4,sweepTo:280}),this._noise({at:.01,dur:.035,gain:.03,type:"highpass",freq:3e3}))}deliver(t){const e=Math.max(1,t),n=Math.min(Fn.length-4,(e-1)%5+2);[Fn[n],Fn[n+1],Fn[n+2],Fn[n+2]*1.5].forEach((r,o)=>this._bell(r,o*.065,.15,.85)),this._noise({at:0,dur:.16,gain:.07,type:"highpass",freq:2600,sweepTo:4200}),e>=2&&this._bell(Fn[Math.min(Fn.length-1,n+3)],.28,.1+Math.min(.08,e*.015),1)}mailLand(){this._bell(1046.5,0,.05,.5),this._noise({dur:.1,gain:.05,type:"bandpass",freq:1800,q:1.2})}fullClear(){[587.33,739.99,880,1174.66,1479.98,1760].forEach((e,n)=>this._bell(e,n*.085,.14,1.3)),this._tone({freq:146.83,type:"triangle",dur:2,gain:.09,attack:.05}),this._tone({freq:220,type:"sine",at:.1,dur:2,gain:.07,attack:.08}),this._noise({at:0,dur:1.2,gain:.04,type:"highpass",freq:3e3})}surgeWarn(){this._tone({freq:61.7,type:"sawtooth",dur:2.4,gain:.13,attack:.5,hold:.3,sweepTo:82}),this._tone({freq:92.5,type:"sawtooth",dur:2.2,gain:.07,attack:.6,hold:.2,sweepTo:110}),this._noise({dur:2.4,gain:.16,type:"lowpass",freq:300,q:.7,sweepTo:900,attack:.6,hold:.2}),this._bell(196,.15,.09,2.2),this._bell(261.63,.4,.07,2)}sweep(){this._noise({dur:1.5,gain:.42,type:"lowpass",freq:1700,q:.8,sweepTo:160,attack:.04,hold:.1}),this._tone({freq:110,type:"sine",dur:.9,gain:.2,sweepTo:42}),this._tone({freq:300,type:"triangle",dur:.35,gain:.08,sweepTo:120})}flameOut(){this._tone({freq:660,type:"triangle",dur:.35,gain:.12,sweepTo:330}),this._noise({dur:.4,gain:.12,type:"highpass",freq:1800,sweepTo:500})}floodIn(){this._noise({dur:1.6,gain:.36,type:"lowpass",freq:220,q:.7,sweepTo:1500,attack:.5,hold:.15}),this._tone({freq:73.4,type:"sine",dur:1.6,gain:.14,attack:.5})}recede(){this._noise({dur:2.6,gain:.22,type:"lowpass",freq:1300,q:.6,sweepTo:220,attack:.2,hold:.5});for(let t=0;t<6;t++)this._bell(Fn[t+2]*(t%2?2:1),.2+t*.22,.055,1.4,this.musicBus)}gameOver(){[440,349.23,293.66,220,164.81].forEach((e,n)=>{this._tone({freq:e,type:"triangle",at:n*.24,dur:1.1,gain:.14}),this._bell(e/2,n*.24,.1,1.6)}),this._tone({freq:55,type:"sine",at:.9,dur:2.2,gain:.16,attack:.1})}towerBell(){if(!this.ctx)return;const t=293.66,e=[[.5,.16,3.6],[1,.2,2.8],[2,.085,1.9],[2.4,.06,1.6],[3,.045,1.3],[4.2,.025,1]];for(const[n,i,r]of e)this._tone({freq:t*n,type:"sine",dur:r,gain:i,attack:.006});this._noise({dur:.35,gain:.05,type:"lowpass",freq:520,q:.7})}summary(){this._bell(523.25,0,.1,1.2,this.musicBus),this._bell(659.25,.12,.08,1.2,this.musicBus)}}const di=new ee().makeScale(0,0,0),Z_=new ee,K_=new ni,J_=new D,j_=new D,Q_=new an,pi=new zt,Ss=(s,t,e)=>Math.max(t,Math.min(e,s)),mi=(s,t,e,n=1,i=n,r=n,o=0,a=0,l=0)=>Z_.compose(J_.set(s,t,e),K_.setFromEuler(Q_.set(a,o,l)),j_.set(n,i,r));function Ut(s,t,e=0,n=0,i=0,r=0,o=0,a=0,l=1,c=1,h=1){const u=s.index?s.toNonIndexed():s;u.deleteAttribute("uv"),u.applyMatrix4(new ee().compose(new D(e,n,i),new ni().setFromEuler(new an(r,o,a)),new D(l,c,h)));const f=new zt(t),d=u.attributes.position.count,m=new Float32Array(d*3);for(let _=0;_<d;_++)m[_*3]=f.r,m[_*3+1]=f.g,m[_*3+2]=f.b;return u.setAttribute("color",new we(m,3)),u}const Oe=(s,t,e)=>new Re(s,t,e),le=(s,t=10,e=8)=>new Bn(s,t,e),yi=(s,t,e,n=9)=>new ye(s,t,e,n);function tx(s){const t="#f0c29a",e="#17151c",n=s.wide||1,i=[];i.push(Ut(yi(.17,.3,.72,10),s.coat,0,.42,0,0,0,0,n,1,n)),i.push(Ut(Oe(.12,.09,.2),e,-.1,.045,.04),Ut(Oe(.12,.09,.2),e,.1,.045,.04)),i.push(Ut(Oe(.1,.36,.11),s.coat,-.23*n,.58,.03,0,0,-.18),Ut(le(.052,7,5),t,-.27*n,.38,.04)),s.apron&&i.push(Ut(Oe(.3*n,.42,.04),s.apron,0,.38,.24*n,-.16)),i.push(Ut(le(.2),t,0,.94,0)),i.push(Ut(le(.024,6,5),e,-.072,.96,.18),Ut(le(.024,6,5),e,.072,.96,.18)),i.push(Ut(le(.03,6,5),"#e58f80",-.125,.9,.155,0,0,0,1,.7,.4),Ut(le(.03,6,5),"#e58f80",.125,.9,.155,0,0,0,1,.7,.4));const r=s.style;if(r!=="bald"?i.push(Ut(le(.205),s.hair,0,.985,-.045,0,0,0,1.03,.95,.98)):i.push(Ut(yi(.2,.205,.09,10),s.hair,0,.89,-.03)),r==="bun"&&i.push(Ut(le(.095,8,6),s.hair,0,1.2,-.08)),r==="pigtail")for(const a of[-1,1])i.push(Ut(le(.075,7,6),s.hair,a*.22,.98,-.05),Ut(new Je(.06,.2,6),s.hair,a*.27,.86,-.05,Math.PI,0,a*.3),Ut(Oe(.05,.05,.05),"#e2573f",a*.23,.95,-.05));if(r==="cap"&&i.push(Ut(yi(.2,.215,.1,10),"#27344d",0,1.12,-.02),Ut(Oe(.28,.03,.16),"#1b2538",0,1.08,.18)),r==="captain"&&i.push(Ut(yi(.25,.215,.11,12),"#f3f1e8",0,1.15,-.02),Ut(yi(.216,.216,.05,12),"#1a2a48",0,1.09,-.02),Ut(Oe(.28,.03,.14),"#101a2e",0,1.065,.19),Ut(le(.035,6,5),"#d3a44f",0,1.13,.2)),r==="kerchief"&&i.push(Ut(le(.213),"#c8443a",0,1.03,-.03,0,0,0,1.02,.72,1),Ut(new Je(.07,.2,5),"#c8443a",0,.95,-.25,-.9)),s.beard&&i.push(Ut(le(.12,8,6),s.beard,0,.835,.11,0,0,0,1.15,.85,.7)),s.glasses)for(const a of[-1,1])i.push(Ut(new nl(.055,.011,5,10),"#20202a",a*.075,.96,.195));const o=_n(i,!1);return i.forEach(a=>a.dispose()),o}function ex(s){const t=[Ut(Oe(.1,.34,.11),s.coat,0,.15,0),Ut(le(.056,7,5),"#f0c29a",0,.35,0)],e=_n(t,!1);return t.forEach(n=>n.dispose()),e}class nx{constructor(t,e,n,{lowFx:i=!1}={}){this.scene=t,this.T=e,this.world=n,this.lowFx=i,this.root=new re,t.add(this.root),this.vmat=new il({vertexColors:!0,roughness:.82,emissive:"#ffffff",emissiveIntensity:0}),this.vmat.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vColor.rgb * 0.22;`)},this._crabGeo=this._makeCrab(),this._jellyGeo=this._makeJelly(),this._makeWhale(),this._makeRain(),this._makeStreaks(),this._makeRipples(),this.night=null,this.fogK=0,this.clearAll()}clearAll(){this.group&&(this.group.traverse(t=>{t.geometry&&!t.userData.keep&&t.geometry.dispose(),t.userData.own&&t.material.dispose(),t.isInstancedMesh&&t.dispose()}),this.scene.remove(this.group)),this.group=new re,this.scene.add(this.group),this.people=[],this.lamps=[],this.glass=[],this.stars=[],this.jellies=[],this.crabs=[],this.cat=null,this.planks=[],this.trail=[]}glowPoints(t,e,n=1){const i=new _e;i.setAttribute("position",new we(new Float32Array(t*3),3)),i.setAttribute("color",new we(new Float32Array(t*3),3));const r=new ts({size:e,map:this.T.glow,vertexColors:!0,transparent:!0,opacity:n,blending:ge,depthWrite:!1,toneMapped:!1,fog:!1}),o=new Ds(i,r);return o.frustumCulled=!1,o.renderOrder=6,o.userData.own=!0,this.group.add(o),o}inst(t,e,n,i=!1){const r=new ph(t,e,Math.max(1,n));r.frustumCulled=!1,r.userData.own=!0,r.userData.keep=i;for(let o=0;o<Math.max(1,n);o++)r.setMatrixAt(o,di);return this.group.add(r),r}build(t,e,n){this.clearAll(),this.town=t,this.spawn=e,this.weather=e.weather,this.rng=Ue((t.seed^747796405)>>>0),this.startAt=this.world.time,this.whalePause=0,this._buildPeople(n),this._buildLamps(t),this._buildPickups(e),this._buildCrabs(e),this._buildLines(e),this._buildSmoke(),this._buildSeaJellies(t),e.cat&&this._buildCat(e.cat),this.rain.visible=this.weather==="rain",this.whaleT=this.rng()*6,this.edge=t.N*Nt/2}_buildPeople(t){this.world.awaiting.forEach((e,n)=>{const i=t&&t[n];if(!i)return;const r=i.resident.look,o=e.info,a=new re,l=new D(o.doorSign*.4,0,o.D/2+.3);l.applyAxisAngle(new D(0,1,0),o.doorFace*Math.PI/2).applyMatrix4(o.H),a.position.set(l.x,e.ringFloor,l.z);const c=o.yaw+o.doorFace*Math.PI/2;a.rotation.y=c,a.scale.setScalar(r.scale);const h=new At(tx(r),this.vmat),u=new At(ex(r),this.vmat);u.position.set(.23*(r.wide||1),.68,.03),h.castShadow=!0,a.add(h,u),this.group.add(a),this.people.push({g:a,arm:u,aw:e,face:c,base:e.ringFloor,scale:r.scale,phase:n*1.9,gone:0,letter:i})})}_buildLamps(t){const e=t.obstacles.filter(r=>r.type==="lamp");this.lamps=e.map(r=>({x:r.x+r.dir*.3,z:r.z,floor:r.floor,y:r.floor+1.86,on:!1,k:0,t:0}));const n=this.lamps.length;this.lampBox=this.inst(Oe(.13,.19,.13),new Me({color:"#ffdf9c",toneMapped:!1,fog:!1}),n);const i=new $s(1,24);i.rotateX(-Math.PI/2),this.lampPool=this.inst(i,new Me({map:this.T.glow,color:"#ffb861",transparent:!0,blending:ge,depthWrite:!1,toneMapped:!1,fog:!1}),n),this.lampPool.renderOrder=4;for(let r=0;r<n;r++)this.lampPool.setColorAt(r,pi.setRGB(0,0,0));this.lampHalo=this.glowPoints(Math.max(1,n),2.5,.9),this.lamps.forEach((r,o)=>this.lampHalo.geometry.attributes.position.setXYZ(o,r.x,r.y,r.z))}_buildPickups(t){const e=["#7fe3d2","#8ed0ff","#b9f08f","#ffd3a1","#d7b5ff"];this.glass=t.glass.map((i,r)=>({...i,color:e[r%e.length],got:0,phase:r*1.3}));const n=this.glass.length;this.glassMesh=this.inst(new el(.17,0),new Me({color:"#ffffff",transparent:!0,opacity:.92,toneMapped:!1,fog:!1}),n),this.glassHalo=this.glowPoints(Math.max(1,n),1.35,.75),this.glass.forEach((i,r)=>{this.glassMesh.setColorAt(r,pi.set(i.color))}),this.stars=t.stars.map(i=>({...i,state:0,t:0})),this.starMesh=this.inst(new tl(.2,0),new Me({color:"#fff2c4",toneMapped:!1,fog:!1}),this.stars.length),this.starHalo=this.glowPoints(Math.max(1,this.stars.length),3.2,.95),this.jellies=t.jellies.map((i,r)=>({...i,got:0,phase:r*2.1})),this.jellyMesh=this.inst(this._jellyGeo,this._jellyMat("#c6a4ff",.62),this.jellies.length,!0),this.jellyHalo=this.glowPoints(Math.max(1,this.jellies.length),2.6,.55)}_makeCrab(){const t=[Ut(le(.13,8,6),"#d9583f",0,.1,0,0,0,0,1.35,.62,1)];for(const n of[-1,1]){t.push(Ut(le(.055,6,5),"#e8735a",n*.19,.12,.12,0,0,0,1,.8,1.3),Ut(le(.02,5,4),"#1a1218",n*.05,.2,.08));for(let i=0;i<3;i++)t.push(Ut(Oe(.13,.025,.03),"#b8432f",n*.21,.06,.05-i*.07,0,0,n*-.45))}const e=_n(t,!1);return t.forEach(n=>n.dispose()),e}_buildCrabs(t){this.crabs=t.crabs.map((e,n)=>({...e,hx:e.x,hz:e.z,x:e.x+.6,z:e.z+.5,a:n,v:0,phase:n*1.7})),this.crabMesh=this.inst(this._crabGeo,this.vmat,this.crabs.length,!0),this.crabMesh.userData.own=!1}_makeJelly(){const t=[],e=new Bn(.34,14,8,0,Math.PI*2,0,Math.PI*.56);t.push(e.toNonIndexed());for(let n=0;n<6;n++){const i=n/6*Math.PI*2,r=new Je(.022,.62+n%2*.2,4);r.rotateX(Math.PI),r.translate(Math.cos(i)*.18,-.36,Math.sin(i)*.18),t.push(r.toNonIndexed())}return t.forEach(n=>n.deleteAttribute("uv")),_n(t,!1)}_jellyMat(t,e){return new Me({color:t,transparent:!0,opacity:e,blending:ge,depthWrite:!1,side:Ae,toneMapped:!1,fog:!1})}_buildSeaJellies(t){const e=[];for(const i of this.rng.shuffle(t.cells.filter(r=>r.kind==="trench"))){if(e.length>=6)break;const r=on(t,i.x,i.z);e.push({x:r.x,z:r.z,s:.8})}const n=t.N*Nt/2;for(let i=0;i<12;i++){const r=i/12*Math.PI*2+this.rng()*.4,o=n*1.25+3+this.rng()*9;e.push({x:Math.cos(r)*o,z:Math.sin(r)*o,s:.9+this.rng()*1.2})}this.sea=e.map((i,r)=>({...i,phase:r*1.37})),this.seaMesh=this.inst(this._jellyGeo,this._jellyMat("#7fd6ff",.4),this.sea.length,!0),this.seaMesh.renderOrder=5}_buildLines(t){if(!t.lines.length)return;const e=[],n=["#e9dcc0","#c96f5c","#6fa3a0","#d9b25f","#8d9ccb"],i=(o,a,l,c,h,u=0)=>{const f=o.x+(o.axis==="x"?c:0),d=o.z+(o.axis==="z"?c:0);e.push(Ut(a,l,f,o.y+2.35+h,d,0,o.axis==="x"?0:Math.PI/2,u))};for(const o of t.lines){i(o,Oe(Nt+.3,.018,.018),"#cfc4ad",0,0);let a=-.8;for(let l=0;l<4;l++){const c=.24+this.rng()*.14,h=.26+this.rng()*.2;i(o,Oe(c,h,.02),this.rng.pick(n),a+c/2,-h/2,(this.rng()-.5)*.12),a+=c+.1}}const r=new At(_n(e,!1),this.vmat);e.forEach(o=>o.dispose()),this.group.add(r)}_buildSmoke(){const t=this.world.awaiting.length*5;this.smoke=this.glowPoints(Math.max(1,t),1.5,.5)}_buildCat(t){const e="#f7f1e6",n="#e8a24a",i=new re,r=[Ut(le(.17),e,0,.24,0,0,0,0,.92,.88,1.45),Ut(le(.13),n,.03,.31,-.08,0,0,0,1,.7,1.2),Ut(le(.15),e,0,.42,.24),Ut(le(.1),n,.06,.49,.21,0,0,0,1,.75,1),Ut(le(.02,5,4),"#1b1720",-.055,.44,.375),Ut(le(.02,5,4),"#1b1720",.055,.44,.375),Ut(le(.018,5,4),"#e58f80",0,.4,.39),Ut(new Je(.055,.11,4),e,-.085,.57,.22,0,0,.2),Ut(new Je(.055,.11,4),n,.085,.57,.22,0,0,-.2),Ut(yi(.085,.1,.05,9),"#d8523f",0,.33,.19,.5)],o=new At(_n(r,!1),this.vmat);r.forEach(u=>u.dispose()),o.castShadow=!0;const a=[];for(const[u,f]of[[-.08,.14],[.08,.14],[-.08,-.15],[.08,-.15]]){const d=new At(Ut(Oe(.06,.17,.06),e,0,-.08,0),this.vmat);d.position.set(u,.17,f),i.add(d),a.push(d)}const l=new re;l.position.set(0,.28,-.22);let c=l;const h=[];for(let u=0;u<4;u++){const f=new At(Ut(yi(.028,.032,.12,6),u%2?n:e,0,.055,0),this.vmat);u&&(f.position.y=.11),c.add(f),c=f,h.push(f)}i.add(o,l),i.scale.setScalar(1.25),i.position.set(t.x,t.y,t.z),this.group.add(i),this.cat={g:i,body:o,legs:a,tail:l,seg:h,x:t.x,y:t.y,z:t.z,yaw:0,state:"wait",walk:0,meow:2}}catFollow(t,e,n){this.cat&&(this.cat.state="follow",this.trail=[{x:this.cat.x,y:this.cat.y,z:this.cat.z},{x:t,y:e,z:n}])}catTo(t,e,n){!this.cat||this.cat.state==="wait"||(Object.assign(this.cat,{x:t,y:e,z:n}),this.trail=[{x:t,y:e,z:n}])}_makeWhale(){const t="#2c5478",e="#a9c6d4",n=[Ut(le(1,16,12),t,0,0,0,0,0,0,1.5,1.25,4.4),Ut(le(1,14,10),e,0,-.3,.5,0,0,0,1.32,1.05,3.7),Ut(le(.8,10,8),t,0,.1,-4.3,0,0,0,.7,.55,2.2),Ut(le(.13,6,5),"#0b1420",-1.34,.12,2.6),Ut(le(.13,6,5),"#0b1420",1.34,.12,2.6)];for(const r of[-1,1])n.push(Ut(le(1,8,6),t,r*1.9,-.5,1.3,0,r*.6,r*-.35,1.3,.14,.5)),n.push(Ut(le(1,8,6),t,r*.95,.15,-6.1,0,r*-.5,0,1.15,.13,.6));this.whale=new At(_n(n,!1),this.vmat),n.forEach(r=>r.dispose()),this.whale.visible=!1,this.scene.add(this.whale);const i=new _e;i.setAttribute("position",new we(new Float32Array(72),3)),this.spout=new Ds(i,new ts({size:.9,map:this.T.glow,color:"#cfeaff",transparent:!0,opacity:.6,depthWrite:!1,blending:ge,fog:!1})),this.spout.frustumCulled=!1,this.spout.visible=!1,this.scene.add(this.spout)}_updateWhale(t,e,n,i){if(this.whale.visible=i,this.spout.visible=i,!i)return;const r=this.weather==="whale"?4.5:11;this.whaleT+=t*(this.weather==="whale"?.19:.12);const o=this.whaleT,a=this.edge*1.2+r,l=Math.sin(e*.55);this.whale.position.set(Math.cos(o)*a,n-.25+l*.75,Math.sin(o)*a),this.whale.rotation.set(-Math.cos(e*.55)*.16,-o,Math.sin(e*.4)*.08,"YXZ");const c=this.spout.geometry.attributes.position,h=-Math.sin(o),u=Math.cos(o),f=this.whale.position.x+h*1.8,d=this.whale.position.z+u*1.8;for(let m=0;m<24;m++){const _=(e*.75+m/24)%1,g=l>.1?1:0;c.setXYZ(m,f+Math.cos(m*2.4)*_*.9,g?this.whale.position.y+1.3+Math.sin(_*Math.PI)*2.6:-50,d+Math.sin(m*2.4)*_*.9)}c.needsUpdate=!0}_makeRain(){const t=this.lowFx?160:420,e=Ue(99),n=new Float32Array(t*12);for(let r=0;r<t;r++){const o=(e()-.5)*34,a=e()*16,l=(e()-.5)*34;for(const[c,h]of[[0,0],[6,16]])n.set([o,a+h,l,o+.05,a+h+.55,l],r*12+c)}const i=new _e;i.setAttribute("position",new we(n,3)),this.rain=new Rf(i,new mh({color:"#a9cdf2",transparent:!0,opacity:.34,depthWrite:!1,fog:!1})),this.rain.frustumCulled=!1,this.rain.visible=!1,this.scene.add(this.rain)}_makeStreaks(){const t=new Xe(16,.22);this.streaks=[0,1,2].map(e=>{const n=new At(t,new Me({map:this.T.glow,color:"#e9f3ff",transparent:!0,opacity:0,blending:ge,depthWrite:!1,side:Ae,toneMapped:!1,fog:!1}));return n.renderOrder=-6,n.userData={next:1+e*1.7,t:-1},this.scene.add(n),n})}_updateStreaks(t){for(const e of this.streaks){const n=e.userData;if(n.t<0){if(n.next-=t,this.weather!=="meteor"||n.next>0){e.material.opacity=0;continue}n.t=0;const r=Math.PI+(Math.random()-.5)*2.4;n.p=new D(Math.sin(r)*120,40+Math.random()*40,Math.cos(r)*120),n.v=new D(Math.cos(r),-.45,-Math.sin(r)).multiplyScalar(Math.random()<.5?60:-60),n.v.y=-26}n.t+=t;const i=n.t/.9;e.position.copy(n.p).addScaledVector(n.v,n.t),e.lookAt(0,0,0),e.rotateZ(Math.atan2(-26,60)*(n.v.x*Math.cos(e.rotation.y)>0?1:-1)),e.material.opacity=Math.sin(Math.min(1,i)*Math.PI)*.9,i>=1&&(n.t=-1,n.next=1+Math.random()*2.6)}}_updateFog(t,e,n){const i=this.world,r=this.weather==="fog"&&n;this.fogK+=((r?1:0)-this.fogK)*(1-Math.exp(-1.6*t));const o=this.fogK*Math.pow(Math.abs(Math.cos(e*.32+.868)),14);this.sweep=o;const a=.0108+this.fogK*.02*(1-o*.9);i.scene.fog.density=a,i.water.uniforms.uFogDensity.value=a,i.hemi.intensity=i.hemiBase*(1+o*.55),i.lhBeamMat&&(i.lhBeamMat.opacity=(.3+o*.35)*(1-(i.dawn||0))),this.seaMesh&&(this.seaMesh.material.opacity=.4*(1-.8*(i.dawn||0)))}_makeRipples(){const t=new Yr(.86,1,28);t.rotateX(-Math.PI/2),this.ripples=[];for(let e=0;e<6;e++){const n=new At(t,new Me({color:"#8fe0ee",transparent:!0,opacity:0,depthWrite:!1,blending:ge,fog:!1}));n.visible=!1,n.renderOrder=5,this.scene.add(n),this.ripples.push({m:n,t:1})}this._rip=0}ripple(t,e,n){const i=this.ripples[this._rip++%this.ripples.length];i.t=0,i.m.position.set(t,e+.05,n),i.m.visible=!0}addPlanks(t){const e=on(this.town,t.x,t.z),n=new re,i=Nt+1.05,r=i/9;n.position.set(e.x,t.floor,e.z),n.rotation.y=t.bridgeAxis==="z"?Math.PI/2:0;const o="#b98d5f";for(let a=3;a<=5;a++){const l=new At(Ut(Oe(r-.03,.12,1.62),a%2?o:"#a67c52",0,0,0),this.vmat);l.position.set(-i/2+r*(a+.5),1.4,0),l.userData.drop=(a-3)*.09,l.castShadow=!0,n.add(l),this.planks.push({m:l,t:0})}for(const a of[-1,1]){const l=new At(Ut(Oe(i*.98,.07,.08),"#7a5a3e",0,.5,a*.75),this.vmat);n.add(l);for(const c of[-.45,.45])n.add(new At(Ut(Oe(.08,.6,.08),"#7a5a3e",c,.22,a*.75),this.vmat))}this.group.add(n)}lampPos(t){return this.lamps[t]}update(t,e,n,i){if(!this.town)return;const{px:r,py:o,pz:a,water:l,active:c}=n;this._updatePeople(t,e,n),this._updateLamps(t,e,n,i),this._updatePickups(t,e,n,i),this._updateCrabs(t,e,n),this._updateCat(t,e,n,i),this._updateWhale(t,e,l,l>.2||this.weather==="whale"),this._updateStreaks(t),this._updateFog(t,e,n.follow),this.sea.forEach((f,d)=>{const m=Math.sin(e*1.5+f.phase),_=l+.75+Math.sin(e*.5+f.phase)*.35;this.seaMesh.setMatrixAt(d,mi(f.x+Math.sin(e*.2+f.phase),_,f.z+Math.cos(e*.17+f.phase),f.s*(1+m*.08),f.s*(1-m*.14),f.s*(1+m*.08),e*.2))}),this.seaMesh.instanceMatrix.needsUpdate=!0,this.rain.visible&&this.rain.position.set(r,o-2-e*17%16,a);for(const f of this.ripples){if(f.t>=1){f.m.visible=!1;continue}f.t=Math.min(1,f.t+t*1.5),f.m.scale.setScalar(.25+f.t*.75),f.m.material.opacity=.5*(1-f.t)}for(const f of this.planks){if(f.t>1)continue;f.t+=t;const d=Ss((f.t-f.m.userData.drop)/.28,0,1);f.m.position.y=1.4*(1-d*d)-.05}const h=this.smoke.geometry.attributes,u=this.world.awaiting;for(let f=0;f<u.length;f++)for(let d=0;d<5;d++){const m=(e*.16+d/5+f*.13)%1,_=f*5+d,g=u[f].info;h.position.setXYZ(_,g.x+.35+Math.sin(e*.8+d)*.12+m*.7,g.floor+g.h+g.roofH+.35+m*2.1,g.z+m*.3);const p=u[f].deliveredAt>=0?0:Math.sin(m*Math.PI)*.2;h.color.setXYZ(_,p,p*.92,p*.86)}h.position.needsUpdate=!0,h.color.needsUpdate=!0,c&&this.whalePause>0&&(this.whalePause=Math.max(0,this.whalePause-t))}_updatePeople(t,e,{px:n,pz:i}){for(const r of this.people){const o=n-r.g.position.x,a=i-r.g.position.z,l=Math.hypot(o,a),c=r.aw.deliveredAt>=0,h=c?e-r.aw.deliveredAt:0;let u=r.face;if(l<9&&!(c&&h>3)){u=Math.atan2(o,a);const g=1.15;let p=u-r.face;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;u=r.face+Ss(p,-g,g)}r.g.rotation.y+=(u-r.g.rotation.y)*(1-Math.exp(-6*t));const f=!c&&l<9,d=c?h<3?2:.3:f?2.55+Math.sin(e*9+r.phase)*.35:3+Math.sin(e*1.4+r.phase)*.04;r.arm.rotation.z+=((c?-.4:f?-(Math.PI-d):-2.95)-r.arm.rotation.z)*(1-Math.exp(-9*t)),r.arm.rotation.x=c&&h<3?.9:0;const m=c&&h<1.3?Math.abs(Math.sin(h*7.2))*.2*(1-h/1.3):0;r.g.position.y=r.base+m;const _=c?Ss((h-3.6)/.5,0,1):0;r.g.visible=_<1,r.g.scale.setScalar(r.scale*(1-_)+.001)}}_updateLamps(t,e,{px:n,pz:i,active:r},o){const{lampBox:a,lampPool:l,lampHalo:c}=this;let h=!1;this.lamps.forEach((u,f)=>{r&&!u.on&&(u.x-n)**2+(u.z-i)**2<2.1*2.1&&(u.on=!0,u.t=0,o.lamp(u)),u.on&&(u.t+=t,this.weather==="rain"&&u.t>16&&(u.on=!1));const d=u.k+((u.on?1:0)-u.k)*(1-Math.exp(-6*t));if(Math.abs(d-u.k)<1e-4&&!u.on)return;u.k=d,h=!0;const m=d*(.92+.08*Math.sin(e*7+f*2.2));a.setMatrixAt(f,d>.03?mi(u.x,u.y,u.z,d):di),l.setMatrixAt(f,d>.03?mi(u.x,u.floor+.045,u.z,1.9):di),l.setColorAt(f,pi.setRGB(m*.55,m*.55,m*.55)),c.geometry.attributes.color.setXYZ(f,m*.95,m*.66,m*.32)}),h&&(a.instanceMatrix.needsUpdate=!0,l.instanceMatrix.needsUpdate=!0,l.instanceColor.needsUpdate=!0,c.geometry.attributes.color.needsUpdate=!0)}_updatePickups(t,e,{px:n,py:i,pz:r,active:o,clock:a,water:l},c){const h=(f,d)=>o&&(f.x-n)**2+(f.z-r)**2<d*d&&Math.abs(f.y-i)<1.2,u=this.glassHalo.geometry.attributes;if(this.glass.forEach((f,d)=>{!f.got&&h(f,.85)&&(f.got=1e-6,c.glass(f)),f.got&&(f.got=Math.min(1,f.got+t*3));const m=1-f.got,_=Math.max(f.y,l)+.42+Math.sin(e*2+f.phase)*.07+f.got*.9;this.glassMesh.setMatrixAt(d,m>.01?mi(f.x,_,f.z,m,m*1.35,m,e*1.4+f.phase):di),pi.set(f.color).multiplyScalar(m*.75),u.position.setXYZ(d,f.x,_,f.z),u.color.setXYZ(d,pi.r,pi.g,pi.b)}),this.glassMesh.instanceMatrix.needsUpdate=!0,u.position.needsUpdate=!0,u.color.needsUpdate=!0,this.stars.length){const f=this.starHalo.geometry.attributes;this.stars.forEach((d,m)=>{d.state===0&&o&&a>=d.at&&(d.state=1,d.t=0,c.starFall(d)),d.state===1&&(d.t+=t/1.1,d.t>=1&&(d.state=2,c.starLand(d))),d.state===2&&h(d,.95)&&(d.state=3,c.star(d));const _=d.state===1?1-d.t:0,g=d.state===1||d.state===2?1:0,p=d.x+_*14,w=Math.max(d.y,l)+.5+_*22,x=d.z-_*9;this.starMesh.setMatrixAt(m,g?mi(p,w,x,1,1,1,e*2,e):di),f.position.setXYZ(m,p,w,x);const v=g*(.8+.2*Math.sin(e*6+m));f.color.setXYZ(m,v,v*.88,v*.5)}),this.starMesh.instanceMatrix.needsUpdate=!0,f.position.needsUpdate=!0,f.color.needsUpdate=!0}if(this.jellies.length){const f=this.jellyHalo.geometry.attributes;this.jellies.forEach((d,m)=>{!d.got&&h(d,.95)&&(d.got=1e-6,c.jelly(d)),d.got&&(d.got=Math.min(1,d.got+t*1.2));const _=Math.sin(e*2.2+d.phase),g=1-d.got,p=Math.max(d.y,l)+1.05+Math.sin(e*.9+d.phase)*.15+d.got*3.5;this.jellyMesh.setMatrixAt(m,g>.01?mi(d.x,p,d.z,g*(1+_*.09),g*(1-_*.15),g*(1+_*.09),e*.4):di),f.position.setXYZ(m,d.x,p,d.z),f.color.setXYZ(m,.5*g,.38*g,.8*g)}),this.jellyMesh.instanceMatrix.needsUpdate=!0,f.position.needsUpdate=!0,f.color.needsUpdate=!0}}_updateCrabs(t,e,{px:n,pz:i,water:r}){this.crabs.forEach((o,a)=>{const l=o.x-n,c=o.z-i,h=l*l+c*c<2.6*2.6;h?o.a=Math.atan2(c,l):Math.sin(e*.6+o.phase)>.93&&(o.a+=t*4);const u=h?2.6:Math.max(0,Math.sin(e*.9+o.phase))*.35;o.x=Ss(o.x+Math.cos(o.a)*u*t,o.hx-.82,o.hx+.82),o.z=Ss(o.z+Math.sin(o.a)*u*t,o.hz-.82,o.hz+.82);const f=r-o.y>.25;this.crabMesh.setMatrixAt(a,f?di:mi(o.x,o.y+Math.abs(Math.sin(e*16+o.phase))*.03*Math.min(1,u),o.z,1.15,1.15,1.15,-o.a+Math.PI/2+Math.PI/2))}),this.crabMesh.instanceMatrix.needsUpdate=!0}_updateCat(t,e,{px:n,py:i,pz:r,active:o},a){const l=this.cat;if(!l)return;const c=Math.hypot(n-l.x,r-l.z);let h=0;if(l.state==="wait")l.meow-=t,o&&c<10&&l.meow<=0&&(l.meow=3.4,a.meow(l,c)),o&&c<1.25&&Math.abs(i-l.y)<1&&a.cat(l),c<8&&(l.yaw=Math.atan2(n-l.x,r-l.z));else{const f=this.trail[this.trail.length-1];(!f||Math.hypot(n-f.x,r-f.z)>.12)&&this.trail.push({x:n,y:i,z:r});let d=t*(c>3?9:5.6);for(;this.trail.length>9&&d>0;){const m=this.trail[0],_=Math.hypot(m.x-l.x,m.z-l.z);if(_<.02){this.trail.shift();continue}const g=Math.min(d,_);l.yaw=Math.atan2(m.x-l.x,m.z-l.z),l.x+=(m.x-l.x)/_*g,l.z+=(m.z-l.z)/_*g,l.y+=(m.y-l.y)*(1-Math.exp(-14*t)),d-=g,h=1,g===_&&this.trail.shift()}}l.walk+=t*15*h,l.g.position.set(l.x,l.y+(h?Math.abs(Math.sin(l.walk))*.04:0),l.z);let u=l.yaw-l.g.rotation.y;for(;u>Math.PI;)u-=Math.PI*2;for(;u<-Math.PI;)u+=Math.PI*2;l.g.rotation.y+=u*(1-Math.exp(-10*t)),l.legs.forEach((f,d)=>{f.rotation.x=h?Math.sin(l.walk+(d===0||d===3?0:Math.PI))*.7:0}),l.tail.rotation.x=-.5,l.seg.forEach((f,d)=>{f.rotation.z=Math.sin(e*2.4-d*.7)*.28,d&&(f.rotation.x=.16)})}}const ix={clear:{name:"晴夜",tip:"走过的路灯会亮，认路就靠它们"},meteor:{name:"流星夜",tip:"有星星掉进巷子里，捡到加分"},fog:{name:"雾夜",tip:"看不远；灯塔扫过来的时候，抬头认路"},jelly:{name:"水母夜",tip:"碰到巷子里的水母，会走得飞快"},rain:{name:"雨夜",tip:"点亮的路灯过一阵会被雨打灭"},whale:{name:"鲸歌夜",tip:"涨潮时鲸鱼会帮你挡一下潮水"},moon:{name:"满月夜",tip:"月光很亮，海玻璃分数翻倍"}},Pr=["clear","meteor","fog","jelly","rain","whale","moon"];function sx(s,t){return s<=Pr.length?Pr[s-1]:Pr[1+ti(t,s)%(Pr.length-1)]}function kc(s,{night:t,weather:e,nearCat:n=!1}){const i=Ue(ti(s.seed,77001)),r=s.N,o=E=>E.z*r+E.x,a=E=>Ce(E.kind),l=Zn(s,s.startIdx,a),c=new Set(s.awaiting.map(E=>o(E.doorTile))),h=s.awaiting.map(E=>Zn(s,o(E.doorTile),a)),u=E=>({...on(s,E.x,E.z),y:E.floor,cx:E.x,cz:E.z,tier:E.tier}),f=s.cells.filter(E=>E.kind==="street"&&l[o(E)]>=3&&!c.has(o(E))),d=E=>Yn.reduce((L,S)=>{const y=se(s,E.x+S.dx,E.z+S.dz);return L+(y&&a(y)?1:0)},0),m=new Set,_=(E,L,S,y)=>{const P=E.filter(F=>!m.has(o(F))).map(F=>({c:F,s:y(F)+i()*3})).sort((F,X)=>X.s-F.s),N=[];for(const{c:F}of P){if(N.length>=L)break;N.some(X=>Math.abs(X.x-F.x)+Math.abs(X.z-F.z)<S)||(N.push(F),m.add(o(F)))}return N},g=_(f,5+Math.min(3,Math.floor(t/2)),3,E=>{const L=Math.min(...h.map(S=>S[o(E)]));return(d(E)===1?4:0)+Math.min(L,5)*.6});let p=null;if(t>=2){const E=n?[3,5]:[5,13],L=f.filter(y=>y.tier<=2&&l[o(y)]>=E[0]&&l[o(y)]<=E[1]),S=_(L.length?L:f,1,0,()=>0)[0];S&&(p=u(S))}let w=null;if(t>=3){const E=s.awaiting.map(y=>({i:y.index,d:l[o(y.doorTile)]})).sort((y,P)=>y.d-P.d),L=E[Math.floor(E.length/2)],S=Math.round(L.d*Nt/rl*2+9);w={index:L.i,limit:Math.min(S,s.lowDuration)}}const x=e==="meteor"?_(f,3,4,()=>0).map((E,L)=>({...u(E),at:5+L*9})):[],v=e==="jelly"?_(f,6,3,()=>0).map(u):[],R=_(s.cells.filter(E=>E.kind==="street"&&E.tier<=2&&l[o(E)]>=2),6,2,()=>0).map(u),A=[];for(const E of i.shuffle(f)){if(A.length>=5)break;const L=(y,P)=>se(s,E.x+y,E.z+P)?.kind==="house",S=L(-1,0)&&L(1,0)?"x":L(0,-1)&&L(0,1)?"z":null;!S||A.some(y=>Math.abs(y.cx-E.x)+Math.abs(y.cz-E.z)<3)||A.push({...u(E),axis:S})}return{glass:g.map(u),cat:p,express:w,stars:x,jellies:v,crabs:R,lines:A,weather:e}}function rx(s){return s.crossings.filter(t=>t.kind==="broken")}function ox(s,t){const e=t.bridgeAxis==="x"?1:0,n=1-e,i=se(s,t.x-e,t.z-n),r=se(s,t.x+e,t.z+n);t.kind="bridge",t.floor=Math.max(i.floor,r.floor)+Kn;const o=on(s,t.x,t.z),a=(Nt+1.05)/2,l=.75,c=.08;for(const h of[-1,1])s.obstacles.push({type:"rail",shape:"box",floor:t.floor,cellX:t.x,cellZ:t.z,x:o.x+(e?0:h*l),z:o.z+(e?h*l:0),hx:e?a:c,hz:e?c:a});return o}const bi=4,Vo=7,Jn=[{id:"oyster",name:"阿蚝婆",role:"卖了一辈子蚝",from:"孙子小满",look:{coat:"#96596c",apron:"#efe3c8",hair:"#c9ccd2",style:"bun",wide:1.08,scale:.92},letters:[{text:"婆婆，我照你说的摊蚝烙，糊了三张。锅没事，邻居有事，他报了火警。",say:"火太大！我讲过几遍了。"},{text:"第四张成了，就是咸。我跟他们说这是海的味道，他们信了。",say:"随我，会讲话。"},{text:"我租了个小铺面，八张凳子。招牌写的是你的名字，字是我自己写的，丑，但是大。",say:"大就好，大就看得见。"},{text:"今天坐满了。有个老人家吃完没走，问我这是不是镇上那家的味道。我说是。他哭了，我也哭了。蚝烙没糊。",say:"……没糊就好，没糊就好。"}]},{id:"clock",name:"钟叔",role:"守钟楼的",from:"钟表厂",look:{coat:"#3f5475",apron:null,hair:"#e6e6e6",style:"cap",beard:"#e6e6e6",wide:1,scale:1},letters:[{text:"敬启者：您报修的大钟，本厂查无此型号，也查无此镇。请问贵镇海拔多少？",say:"海拔？让我想想。"},{text:"来信收悉。海拔负十二米，本厂表示震惊，同时确认仍在保修期内。",say:"我就说买贵的没错。"},{text:"齿轮已寄出，防水。厂里的老师傅说，这口钟是他师父的师父装的，当年讲好要走一百年。",say:"一百年，一天没停过。"},{text:"查了账本，今年是第一百零一年。老师傅说，多出来的这一年，算送的。",say:"那我再守一年，也算送的。"}]},{id:"shell",name:"小螺",role:"七岁，会吹口哨",from:"山上的小树",look:{coat:"#e9a53d",apron:null,hair:"#2a2430",style:"pigtail",wide:.95,scale:.72},letters:[{text:"你好，我叫小树，住在山上，没见过海。老师说海很大。它是蓝的，还是咸的？",say:"都是！都是！"},{text:"你寄的贝壳我放在耳朵上听了一晚上。我弟弟说那是我自己脑袋里的声音。我和他吵了一架。",say:"是海！我作证！"},{text:"给你寄一片叶子。它是红的，不是坏了，是秋天。",say:"秋天长这样啊……"},{text:"我长高了，够得着车站的窗口了。我买了一张往海边的票。你在哪一站等我？",say:"最后一站！我来吹口哨！"}]},{id:"captain",name:"罗船长",role:"船在岸上，人在海里",from:"博物馆的夜班保安",look:{coat:"#27477a",apron:null,hair:"#f0f0ee",style:"captain",beard:"#f0f0ee",wide:1.12,scale:1.04},letters:[{text:"船长您好，您的船停在我们馆里，一切都好，就是游客老问它厕所在哪。",say:"船头左手边，讲过很多次。"},{text:"今天有个小孩抱着舵不肯走，他妈妈叫了四遍。我没有催。",say:"好苗子。"},{text:"昨晚我值班，听见船自己响了一声。我查过，馆里没有风。",say:"它在问潮水几点。"},{text:"馆里定了，以后每年放它下水一次，头一次就在下个大潮。可我们都不会开。您要是方便，在下面指个方向。",say:"左满舵。……我是说，方便。"}]},{id:"tailor",name:"阿棠",role:"裁缝，灯总是最晚关",from:"海那边的人",look:{coat:"#b04553",apron:null,hair:"#231c22",style:"bun",wide:.9,scale:.98},letters:[{text:"阿棠：我到了。这边的人不用我们那种扣子，早上我一个人扣了很久。",say:"笨。"},{text:"我学会做饭了。你别笑。你一笑，我这边看得见。",say:"我没笑。"},{text:"袖口磨破了，有人说帮我补，我没让。补了就不是你缝的了。",say:"破着穿，像什么样子。"},{text:"票买好了，单程的。门口那盏灯你别关，路我认得，我就是想看见它亮着。",say:"不关。哪天都没关过。"}]},{id:"fish",name:"福哥",role:"鱼档老板，嘴硬",from:"替他养猫的人",look:{coat:"#4b8c88",apron:"#e9ddc2",hair:"#2b2622",style:"bald",wide:1.22,scale:1},letters:[{text:"福哥，你托我养的三只猫都好。胖的更胖了，瘦的也胖了。",say:"谁托你养了，我是嫌它们烦。"},{text:"胖的那只学会开冰箱了。我换了把锁，它学会了坐在旁边等我开。",say:"……聪明，随我。"},{text:"瘦的生了四只。名字取好了：清蒸、红烧、白切、椒盐。你别生气，它们叫得应。",say:"取的什么名字！清蒸好听。"},{text:"清蒸不见了，我找了三天。它从小不怕水。你要是在下面看见一只白底黄斑的，麻烦喂它一口。",say:"早喂上了。胖着呢。"}]},{id:"teacher",name:"周老师",role:"教过半个镇的人写字",from:"坐最后一排的学生",look:{coat:"#7d8d5c",apron:null,hair:"#8b8f98",style:"short",glasses:!0,wide:.96,scale:1},letters:[{text:"周老师，我是坐最后一排那个。您说我的字像螃蟹爬。我现在靠写字吃饭，写春联的。",say:"螃蟹也有螃蟹的风骨。"},{text:"同学聚会来了九个。您的位子我们空着，菜也给您夹了，最后是我吃的。",say:"浪费粮食才要罚站。"},{text:"我女儿上学了，写字也像螃蟹。我跟她说不要紧，这是家传的。",say:"拿来我看看。"},{text:"我们翻出了当年的课表，周一第一节是您的课。明天就是周一，我们都会去坐着。",say:"那我得备课了。"}]},{id:"lamp",name:"姚姐",role:"修灯的，弟弟守灯塔",from:"灯塔上的弟弟",look:{coat:"#c97a39",apron:null,hair:"#3a2b26",style:"kerchief",wide:1,scale:.98},letters:[{text:"姐，灯塔通电了，不用人守了。他们叫我回家，我说我就在家。",say:"犟，跟我一样。"},{text:"我每晚还是上去看一圈。灯自己会转，我就陪它转。",say:"记得擦玻璃。"},{text:"昨晚雾大，我看见海底下有一点光在走，走走停停，像有人挨家挨户敲门。",say:"你看见的，是这位。"},{text:"我想明白那是谁了。姐，你跟提灯的那个人说，往后起雾，我把灯打低一点，给那盏灯照路。",say:"听见没？往后有人给你照路。"}]}];Object.fromEntries(Jn.map(s=>[s.id,s]));const ax=[{from:"自来水公司",text:"水费单：贵户本月用水量过大，本公司已放弃统计。",say:"这个月省着用了呀。"},{from:"楼上邻居",text:"投诉信：夜里总有人提着灯走来走去。（楼上是海。）",say:"让它们别看。"},{from:"供电局",text:"电费单：您家每晚只亮几分钟，是全市最省电的一户，奖状随信附上。",say:"贴墙上。"},{from:"城里的超市",text:"传单：雨伞第二把半价。看了一眼地址，好像也不太需要。",say:"拿来垫桌脚。"},{from:"不认识的人",text:"信封上只写着「海里最亮的那一家」。你站着想了想，应该就是这家。",say:"哎，是我家。"},{from:"远处的朋友",text:"明信片，背面只有一个字：好。",say:"好就行。"}],Wo={title:"给提灯的人",lines:["你来的第一晚，我们以为是月亮掉下来了。","信都收到了。其实信里那些事，海里早就传开了，鱼的嘴很碎。","我们每晚等的是另一件事：有一盏灯从码头慢慢走上来，停在门口。","今天换我们给你留灯。","慢点走。潮水那边，我们打过招呼了。"],sign:"全镇上下，和清蒸"};function lx(s,t,e){const n=e.shuffle(Jn.slice()),i=n.filter(l=>(t[l.id]||0)<bi).map((l,c)=>({r:l,i:c,p:t[l.id]||0})).sort((l,c)=>l.p-c.p||l.i-c.i).map(l=>l.r),r=n.filter(l=>(t[l.id]||0)>=bi),o=e.shuffle(ax.slice()),a=[];for(const l of[...i,...r].slice(0,s)){const c=t[l.id]||0;c<bi?a.push({resident:l,index:c,from:l.from,...l.letters[c]}):a.push({resident:l,index:-1,...o[a.length%o.length]})}return a}const kh=[{id:"shoes",mark:"鞋",name:"轻快鞋",desc:"走路快一点，可以叠",max:3},{id:"boots",mark:"靴",name:"长筒胶靴",desc:"蹚水不再变慢",max:1},{id:"plank",mark:"板",name:"两块木板",desc:"站在断桥边，能把桥补上",max:99},{id:"glass",mark:"漏",name:"沙漏",desc:"每晚退潮多 6 秒",max:3},{id:"wick",mark:"芯",name:"新灯芯",desc:"手里的灯照得更远",max:2},{id:"fish",mark:"鱼",name:"小鱼干",desc:"清蒸会在码头附近等你",max:1,from:2},{id:"rope",mark:"绳",name:"救生绳",desc:"下次没跑到钟楼，不灭灯",max:1},{id:"watch",mark:"表",name:"旧怀表",desc:"连送的间隔多给 5 秒",max:2},{id:"pouch",mark:"袋",name:"一袋海玻璃",desc:"五片换一盏灯，这里有三片",max:99},{id:"oil",mark:"油",name:"一壶灯油",desc:"补回一盏灯",max:99}];Object.fromEntries(kh.map(s=>[s.id,s]));function cx(s,{flames:t,maxFlames:e,night:n},i){const r=kh.filter(l=>(s[l.id]||0)<l.max&&n>=(l.from||1)),o=t<e?r.filter(l=>l.id==="oil"):[],a=i.shuffle(r.filter(l=>l.id!=="oil"));return i.shuffle([...o,...a].slice(0,3))}const Xo=s=>document.getElementById(s),Ne=(s,t,e)=>Math.max(t,Math.min(e,s)),ws={x:0,z:0},yn=new Set(["intro","play","surge","clear"]),bs=new D,Ts=new D,gi=new D,hx='<svg viewBox="0 0 28 21" width="27" height="20"><rect x="1.6" y="1.6" width="24.8" height="17.8" rx="3.2" fill="rgba(255,199,107,.16)" stroke="currentColor" stroke-width="2"/><path d="M2.8 4.2 L14 12.2 L25.2 4.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',ux='<svg viewBox="0 0 16 20" width="15" height="19"><path d="M8 1.2 C10.4 5 13.4 7.2 13.4 12 A5.4 5.4 0 0 1 2.6 12 C2.6 8.8 4.3 6.9 5.9 5.1 C6.3 7 6.9 7.9 8 8.3 C7.3 5.6 7.3 3.3 8 1.2 Z" fill="currentColor"/></svg>';function fx(s){const t=Math.max(0,Math.ceil(s));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}function dx(){try{return parseInt(localStorage.getItem(Oh)||"0",10)||0}catch{return 0}}function px(s){try{localStorage.setItem(Oh,String(s))}catch{}}function mx(){try{return localStorage.getItem("tidepost_muted")==="1"}catch{return!1}}function gx(s){try{localStorage.setItem("tidepost_muted",s?"1":"0")}catch{}}function _x(){try{const s=JSON.parse(localStorage.getItem("tidepost_story_v1")||"{}");return Object.fromEntries(Jn.map(t=>[t.id,Ne(s[t.id]|0,0,bi)]))}catch{return Object.fromEntries(Jn.map(s=>[s.id,0]))}}function xx(s){try{localStorage.setItem("tidepost_story_v1",JSON.stringify(s))}catch{}}const qo=5,vx=150,Mx=150,Hc=["有我的信吗？","这边，这边！","慢点，不急。","我就说你会来。","灯都给你留着呢。","今天路又换了吧？"];function yx(){try{const s=document.createElement("canvas"),t=s.getContext("webgl2")||s.getContext("webgl");if(!t)return!0;const e=t.getExtension("WEBGL_debug_renderer_info"),n=e?String(t.getParameter(e.UNMASKED_RENDERER_WEBGL)):"";return/swiftshader|llvmpipe|software|basic render/i.test(n)}catch{return!1}}class Sx{constructor(){const t=new URLSearchParams(location.search);this.urlSeed=t.has("seed")?parseInt(t.get("seed"),10)>>>0:null,this.forceTouch=t.get("touch")==="1",this.isTouch=this.forceTouch||window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0&&!window.matchMedia("(pointer: fine)").matches,this.isTouch&&document.body.classList.add("touch"),this.softwareGL=yx(),this.lowFx=t.get("fx")!=="1"&&(t.get("lowfx")==="1"||this.softwareGL),this.renderer=new Qg({antialias:!this.lowFx,powerPreference:"high-performance",alpha:!1}),this.resScale=Math.min(1,Math.max(.4,parseFloat(t.get("res")||"1")||1)),this.renderer.setPixelRatio((this.lowFx?1:Math.min(window.devicePixelRatio||1,2))*this.resScale),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!this.lowFx,this.renderer.shadowMap.type=Vc,this.renderer.toneMapping=Xc,this.renderer.toneMappingExposure=1.12,this.renderer.outputColorSpace=Ke,Xo("stage").appendChild(this.renderer.domElement),this.canvas=this.renderer.domElement,this.scene=new yf,this.camera=new rn(46,window.innerWidth/window.innerHeight,.1,420),this.camera.position.set(0,18,20),this.textures=L_(),this.world=new W_(this.scene,this.textures,{lowFx:this.lowFx}),this.player=new X_(this.scene,this.textures),this.extras=new nx(this.scene,this.textures,this.world,{lowFx:this.lowFx}),this.audio=new $_,this.muted=mx(),this.audio.muted=this.muted,this.state="title",this.prevState=null,this.animTime=0,this.gameClock=0,this.night=1,this.score=0,this.best=dx(),this.flames=fi,this.runDelivered=0,this.story=_x(),this._resetBag(),this.baseSeed=this.urlSeed??(Date.now()^Math.floor(Math.random()*2147483647))>>>0,this.town=null,this.lowDuration=60,this.surgeDuration=27,this.surgeHold=15,this.surgeRise=ko,this.timeLeft=72,this.waterLevel=Ze,this.nightDelivered=0,this.deliveredSet=new Set,this.comboCount=0,this.lastDeliverAt=-999,this.nightStats={letters:0,combo:0,full:0,total:0,flameBack:!1},this.targetIdx=-1,this.sweepTimer=0,this.sweepImmune=!1,this.sweepAnim=0,this.wet=0,this.deliverQueued=!1,this._hudKey="",this._hudRatio=-1,this._lastAudioTide=-1,this.reachedTower=!1,this.inTower=!1,this.sheltered=!1,this.finalSweep=!1,this.wipeShown=!1,this.floodTimer=0,this.cam={yaw:.3,pitch:Oo,zoom:Bo,mode:"title",orbitAngle:.72,inited:!1,shake:0,yawTween:null,pos:new D(6,16,18),look:new D(0,1.2,0)},this.keys=new Set,this.joy={x:0,y:0},this.drag=null,this.pinch=null,this.el={};for(const e of["hud","hud-night","hud-letters","hud-flames","hud-score","hud-best","combo-pill","btn-mute","btn-pause","btn-deliver","btn-cam","btn-start","btn-next","btn-restart","btn-resume","btn-quit","tide-card","tide-phase","tide-label","tide-fill","tide-marker","tower-chip","tower-chip-text","prompt","hint","banner","banner-title","banner-sub","intro-card","intro-night","intro-sub","floaters","wet-vignette","sweep-flash","flood-wipe","curtain","touch-controls","joy-zone","joy-base","joy-knob","screen-title","screen-summary","screen-gameover","screen-pause","title-best","sum-kicker","sum-title","sum-letters","sum-combo","sum-full","sum-full-row","sum-total","sum-score","sum-note","hud-bag","express-pill","intro-weather","bubble","bubble-name","bubble-text","deliver-label","prompt-text","sum-page","perk-page","perks","sum-mail","sum-extra","screen-box","box-list","box-kicker","box-count","btn-box","btn-box-close","btn-pause-box","screen-finale","finale-title","finale-lines","finale-actions","btn-finale-next","btn-finale-home","go-night","go-letters","go-score","go-best"])this.el[e]=Xo(e);this.el["btn-mute"].classList.toggle("muted",this.muted),this.el["title-best"].textContent=this.best.toLocaleString("en-US"),this.el["hud-best"].textContent=this.best.toLocaleString("en-US"),this._bindEvents(),this._enterTitle(),this._lastT=0,this._loop=this._loop.bind(this),requestAnimationFrame(this._loop),this._makeDebug()}_enterTitle(){this.state="title",this.town=Lc(2,Cc(this.baseSeed,2)),this.weather="clear",this.letters=[],this.world.build(this.town),this.extras.build(this.town,kc(this.town,{night:1,weather:"clear"}),null),this.world.setSky(0,0),this.el["box-count"].textContent=`${this._lettersRead()}/${Jn.length*bi}`,this.waterLevel=Ze,this.player.root.visible=!1,this.cam.mode="title",this.cam.orbitAngle=-.2,this.cam.inited=!1,this.el.hud.classList.add("hidden"),this.el["screen-title"].classList.add("show"),this.el["screen-summary"].classList.remove("show"),this.el["screen-gameover"].classList.remove("show"),this.el["screen-pause"].classList.remove("show"),this.el["screen-finale"].classList.remove("show"),document.body.classList.remove("playing")}_resetBag(){this.perks={},this.planks=0,this.rope=0,this.glassCount=0}_lettersRead(){return Jn.reduce((t,e)=>t+this.story[e.id],0)}startRun(){this.audio.init(),this.audio.uiClick(),this.baseSeed=this.urlSeed??(Date.now()^Math.floor(Math.random()*2147483647))>>>0,this.score=0,this.flames=fi,this.runDelivered=0,this.finaleSeen=!1,this._resetBag(),this.keys.clear(),this._hideScreens(),this.el.hud.classList.remove("hidden"),this.cam.mode="follow",this.cam.yaw=.3,this.cam.pitch=Oo,this.cam.zoom=Bo,this.cam.yawTween=null,this._loadNight(1,{}),this._setState("intro"),this.introTimer=0,this.showIntroCard(),this.audio.startNight(),this.audio.setTide(0),this._showHint(this.isTouch?"左下摇杆走动，往有光柱的人家走":"WASD 走动，往有光柱的人家走，按 E 送信",8)}_hideScreens(){for(const t of["screen-title","screen-summary","screen-gameover","screen-pause","screen-finale","screen-box"])this.el[t].classList.remove("show")}_loadNight(t,e={}){this.night=t,this.town=Lc(t,Cc(this.baseSeed,t)),this.weather=sx(t,this.baseSeed),this.spawn=kc(this.town,{night:t,weather:this.weather,nearCat:!!this.perks.fish}),this.letters=lx(this.town.awaiting.length,this.story,Ue(ti(this.town.seed,4401))),this.tonight=[],this.greeted=new Set,this.catState=this.spawn.cat?"out":"none",this.express=this.spawn.express?{...this.spawn.express}:null,this.action=null,this.whaleUsed=!1,this.roped=!1,this.world.build(this.town),this.extras.build(this.town,this.spawn,this.letters),this.world.setSky(0,this.weather==="moon"?1:0),this.express&&this.world.setExpress(this.express.index,!0),this.audio.setWeather(this.weather),this.audio.setMusic("calm");const n=on(this.town,this.town.sx,this.town.sz);this.player.resetAt(n.x,n.z,Fs),this.player.speedMul=1+.07*(this.perks.shoes||0),this.player.wadeMul=this.perks.boots?1:zh,this.player.lightMul=1+.45*(this.perks.wick||0),this.player.boost=0,this._hideBubble(),this.lowDuration=this.town.lowDuration+6*(this.perks.glass||0),this.surgeDuration=this.town.surgeDuration,this.surgeHold=Math.max(0,this.surgeDuration-ko),this.surgeRise=ko,this.timeLeft=this.lowDuration+this.surgeDuration,this.waterLevel=e.water??Ze,this.nightDelivered=0,this.deliveredSet=new Set,this.comboCount=0,this.lastDeliverAt=-999,this.gameClock=0,this.nightStats={letters:0,combo:0,extra:0,full:0,total:0,flameBack:!1},this.targetIdx=-2,this.sweepTimer=0,this.sweepImmune=!1,this.sweepAnim=0,this.wet=0,this.deliverQueued=!1,this.reachedTower=!1,this.inTower=!1,this.sheltered=!1,this.finalSweep=!1,this.wipeShown=!1,this.floodTimer=0,this.cam.shake=0,this.cam.yawTween=null,this._hudKey="",this._hudRatio=-1,this._lastAudioTide=-1,this.world.setRing(null),this.world.setTowerSafe(!1),this.el["wet-vignette"].style.opacity="0",this.el["btn-deliver"].classList.remove("ready"),this.el.prompt.classList.remove("show"),this.el["flood-wipe"].classList.remove("show"),this._buildHudLetters(),this._updateHud(!0),this._setTarget(-1)}_buildHudLetters(){const t=this.world.awaiting.length;let e='<span class="hud-cap">信</span>';for(let i=0;i<t;i++)e+=`<span class="env" data-i="${i}">${hx}</span>`;this.el["hud-letters"].innerHTML=e,this.envEls=[...this.el["hud-letters"].querySelectorAll(".env")],this.el["hud-night"].textContent=`第 ${this.night} 夜`;let n='<span class="hud-cap">灯油</span>';for(let i=0;i<fi;i++)n+=`<span class="flame ${i<this.flames?"on":""}" data-i="${i}">${ux}</span>`;this.el["hud-flames"].innerHTML=n,this.flameEls=[...this.el["hud-flames"].querySelectorAll(".flame")],this._updateBag()}_updateBag(){const t=[];(this.glassCount||this.night>1)&&t.push(`<span class="bag-glass"><i></i>${this.glassCount%qo}/${qo}</span>`),this.planks&&t.push(`<span>木板 ${this.planks}</span>`),this.rope&&t.push("<span>救生绳</span>"),this.catState==="with"&&t.push('<span class="bag-cat">清蒸跟着</span>'),this.catState==="home"&&t.push('<span class="bag-cat">清蒸到家了</span>'),this.el["hud-bag"].innerHTML=t.join("")}_gain(t,e,n=""){this.score+=t,this.nightStats.extra+=t,this.nightStats.total+=t,e&&this._floatText(new D(e.x,(e.y||0)+1.3,e.z),`+${t}`,n,!0),this._updateHud(!0)}_addGlass(){this.glassCount++,this.audio.glass(this.glassCount),this.glassCount%qo===0&&(this.flames<fi?(this.flames++,this.showBanner("灯又亮了一盏","五片海玻璃，换回一盏灯",2,"blue")):this._gain(100,this.player.pos,"攒够五片"),this._buildHudLetters()),this._updateBag()}_makeExtraHandlers(){return{lamp:()=>{this.audio.lampOn(),this._gain(5,null)},glass:t=>{this._gain(this.weather==="moon"?60:30,t,"海玻璃"),this._addGlass()},starFall:()=>this.audio.starFall(),starLand:t=>{this._active()&&this._floatText(new D(t.x,t.y+1,t.z),"星星掉这儿了","",!0)},star:t=>{this.audio.glass(4),this._gain(80,t,"星星")},jelly:t=>{this.player.boost=4,this.audio.jelly(),this._gain(20,t,"跑得飞快")},meow:(t,e)=>{this.audio.meow(Ne(1.2-e/12,.25,1)),this._floatText(new D(t.x,t.y+1,t.z),"喵","",!0)},cat:()=>{this.catState="with",this.extras.catFollow(this.player.pos.x,this.player.pos.y,this.player.pos.z),this.audio.meow(1),this.audio.purr(),this.showBanner("捡到清蒸了","带它一起去钟楼",1.9,"blue"),this._updateBag()}}}_catHome(){return this.catState!=="with"?!1:(this.catState="home",this.audio.purr(),this._gain(vx,this.player.pos,"清蒸到家了"),this._updateBag(),!0)}_say(t,e,n){const i=this.extras.people[t];i&&(this.bubble={p:i,left:n},this.el["bubble-name"].textContent=i.letter.resident.name,this.el["bubble-text"].textContent=e,this.el.bubble.classList.add("show"))}_hideBubble(){this.bubble=null,this.el.bubble.classList.remove("show")}_updateBubble(t){const e=this.bubble;if(!e)return;if(e.left-=t,e.left<=0||!(this._active()||this.state==="clear")){this._hideBubble();return}gi.set(e.p.g.position.x,e.p.base+1.55*e.p.scale,e.p.g.position.z).project(this.camera);const n=this.el.bubble,i=window.innerWidth,r=window.innerHeight,o=n.offsetWidth/2+8,a=Ne((gi.x*.5+.5)*i,o,i-o),l=Ne((-gi.y*.5+.5)*r,120,r-60);n.style.transform=`translate(${a.toFixed(1)}px, ${l.toFixed(1)}px) translate(-50%, -100%)`}_greet(){for(const t of this.extras.people)this.greeted.has(t.aw.index)||t.aw.deliveredAt>=0||this.bubble||Math.hypot(t.g.position.x-this.player.pos.x,t.g.position.z-this.player.pos.z)<5&&(this.greeted.add(t.aw.index),this._say(t.aw.index,Hc[(t.aw.index*5+this.night)%Hc.length],2.2))}_findAction(){if(!this.planks||this.targetIdx>=0)return null;for(const t of rx(this.town)){const e=on(this.town,t.x,t.z);if(Math.hypot(e.x-this.player.pos.x,e.z-this.player.pos.z)<1.95)return t}return null}_layPlank(t){this.planks--;const e=ox(this.town,t);this.extras.addPlanks(t),this.audio.hammer(),this._floatText(new D(e.x,t.floor+.9,e.z),"桥补好了","",!0),this._updateBag(),this._setAction(null)}_setAction(t){t!==this.action&&(this.action=t,this._refreshPrompt())}_refreshPrompt(){const t=this.targetIdx,e=t>=0||!!this.action;this.el.prompt.classList.toggle("show",e),this.el["btn-deliver"].classList.toggle("ready",e&&this._active()),this.el["deliver-label"].textContent=t<0&&this.action?"铺板":"送信",t>=0?this.el["prompt-text"].textContent=`把信交给${this.letters[t]?.resident.name||"他"}`:this.action&&(this.el["prompt-text"].textContent="铺上木板")}_setState(t){t!=="surge"&&document.body.classList.remove("surge"),this.state=t,document.body.classList.toggle("playing",yn.has(t))}_active(){return yn.has(this.state)}_loop(t){requestAnimationFrame(this._loop),this._lastT||(this._lastT=t);let e=(t-this._lastT)/1e3;if(this._lastT=t,e>0||(e=.016),e>.05&&(e=.05),this.state==="paused"||this.renderPaused)return;this.animTime+=e,this._update(e),this._updateCamera(e);const n=this.cam.mode==="follow"&&this.player.root.visible?{x:this.player.pos.x,y:this.player.pos.y+.85,z:this.player.pos.z}:null;this.world.update(e,this.animTime,this.waterLevel,this.camera,n),this.world.updateAmbient(e,this.animTime),this._stepExtras(e),this.renderer.render(this.scene,this.camera),this._updateHudFrame()}_stepExtras(t){this.extras.update(t,this.animTime,{px:this.player.pos.x,py:this.player.pos.y,pz:this.player.pos.z,water:this.waterLevel,active:this._active()&&this.sweepAnim<=0,clock:this.gameClock,follow:this.cam.mode==="follow"&&this._active()},this._extraOn||(this._extraOn=this._makeExtraHandlers())),this._updateBubble(t)}_update(t){switch(this.state){case"title":this.waterLevel=Ze;break;case"intro":case"play":case"surge":this._updateActive(t);break;case"clear":this._updateClear(t);break;case"flooding":this._updateFlooding(t);break;case"summary":this._updateSummary(t);break;case"recede":this._updateRecede(t);break;case"gameover":this._updateIdle(t);break;case"finale":this._updateFinale(t);break}}_updateIdle(t){this.player.update(t,ws,this.cam.yaw,this.town,this.waterLevel,this.animTime)}_computeWater(){const t=this.timeLeft;if(t>this.surgeDuration){const i=Ne(1-(t-this.surgeDuration)/this.lowDuration,0,1);return Ze+(Fo-Ze)*Math.pow(i,1.5)}const e=this.surgeDuration-t,n=Ne((e-this.surgeHold)/this.surgeRise,0,1);return Fo+(On-Fo)*Math.pow(n,1.35)}_inTowerZone(){const t=se(this.town,this.player.tileX,this.player.tileZ);return!!(t&&t.kind==="terrace")}_reachTower(){if(this.reachedTower)return;this.reachedTower=!0,this.world.setTowerSafe(!0),this.world.ringBell(),this.audio.towerBell();const t=this._catHome();this.showBanner("躲进钟楼！",t?"清蒸也上来了，正在舔毛":"潮水淹不到这里 · 等潮水退去",2.2,"blue"),this._updateHud(!0)}_updateActive(t){if(this.sweepAnim>0){this.sweepAnim-=t,this.player.update(t,ws,this.cam.yaw,this.town,this.waterLevel,this.animTime),this.sweepAnim<=0&&this._afterSweep();return}if(this.state==="intro"&&(this.introTimer+=t,this.introTimer>=3&&(this._hideIntroCard(),this._setState("play"))),this.state==="play"||this.state==="surge"){const a=this.timeLeft;if(this.extras.whalePause<=0&&(this.timeLeft=Math.max(0,this.timeLeft-t)),this.gameClock+=t,this.weather==="whale"&&this.state==="surge"&&!this.whaleUsed&&this.surgeDuration-this.timeLeft>this.surgeHold+3&&(this.whaleUsed=!0,this.extras.whalePause=5,this.audio.whale(),this.showBanner("鲸鱼挡住了潮水","多出五秒，快跑",2.2,"blue")),this.express&&this.gameClock>this.express.limit&&(this.world.setExpress(this.express.index,!1),this.express=null),this.state==="play"&&a>this.surgeDuration&&this.timeLeft<=this.surgeDuration&&this._enterSurge(),this.state==="surge"&&this.timeLeft<=0){this._endSurge();return}}this.waterLevel=this._computeWater();const e=this._buildMoveInput(),n=this.player.update(t,e,this.cam.yaw,this.town,this.waterLevel,this.animTime);n.stepped&&this.audio.step(n.wading),this.inTower=this._inTowerZone(),this.inTower&&this.state==="surge"&&!this.reachedTower&&this._reachTower(),this.inTower&&this._catHome(),n.stepped&&n.wading&&this.extras.ripple(this.player.pos.x,this.waterLevel,this.player.pos.z),this._greet();const i=!this.inTower&&n.depth>.02?Ne((n.depth+.05)/.55,0,1):0;if(this.wet+=(i-this.wet)*(1-Math.exp(-6*t)),this.el["wet-vignette"].style.opacity=(this.wet*.95).toFixed(2),!this.inTower&&n.depth>Ec&&!this.sweepImmune){if(this.sweepTimer+=t,this.sweepTimer>.13){this._triggerSweep();return}}else n.depth<Ec-.1&&(this.sweepTimer=0);const r=this.deliverQueued;this.deliverQueued=!1;const o=this._findTarget();if(o!==this.targetIdx&&this._setTarget(o),o>=0&&r){this._deliver(o);return}this._setAction(this._findAction()),this.action&&r&&this._layPlank(this.action)}_buildMoveInput(){let t=0,e=0;const n=this.keys;return(n.has("KeyD")||n.has("ArrowRight"))&&(t+=1),(n.has("KeyA")||n.has("ArrowLeft"))&&(t-=1),(n.has("KeyW")||n.has("ArrowUp"))&&(e+=1),(n.has("KeyS")||n.has("ArrowDown"))&&(e-=1),t+=this.joy.x,e+=-this.joy.y,{x:t,z:e}}_enterSurge(){this._setState("surge"),document.body.classList.add("surge"),this.audio.surgeWarn(),this.audio.towerBell(),this.world.ringBell(),this.audio.setMusic("surge"),this.showBanner("涨潮了！",this.catState==="with"?"抱紧清蒸，往山顶钟楼跑":"往山顶亮着的钟楼跑",2.8,"danger"),this._inTowerZone()&&this._reachTower()}_findTarget(){let t=-1,e=n_;const n=this.player.pos.x,i=this.player.pos.z;for(const r of this.world.awaiting){if(this.deliveredSet.has(r.index))continue;const o=Math.hypot(n-r.doorPos.x,i-r.doorPos.z);o<e&&(e=o,t=r.index)}return t}_setTarget(t){if(this.targetIdx=t,this.action=null,this._refreshPrompt(),t>=0){const e=this.world.awaiting[t];this.world.setRing({x:e.ringPos.x,y:e.ringFloor,z:e.ringPos.z},this.animTime)}else this.world.setRing(null)}_comboWindow(){return i_+5*(this.perks.watch||0)}_deliver(t){const e=this.world.awaiting[t];if(!e||this.deliveredSet.has(t))return;this.deliveredSet.add(t);const n=this.gameClock;n-this.lastDeliverAt<=this._comboWindow()?this.comboCount+=1:this.comboCount=1,this.lastDeliverAt=n;const i=Math.min(this.comboCount-1,r_)*s_,r=Ac+i;this.score+=r,this.nightDelivered+=1,this.runDelivered+=1,this.nightStats.letters+=Ac,this.nightStats.combo+=i,this.nightStats.total+=r;const o=this.letters[t];o&&(this.tonight.push(o),o.index>=0&&(this.story[o.resident.id]=Math.max(this.story[o.resident.id],o.index+1),xx(this.story)),this._say(t,o.say,3.8)),this.express&&this.express.index===t&&(this.express=null,this.world.setExpress(t,!1),this._gain(Mx,this.player.pos,"急件准时")),this.audio.deliver(this.comboCount);const a=new D(this.player.pos.x,this.player.pos.y+1.22,this.player.pos.z),l=e.mailPos.clone();this.world.flyLetter(a,l,()=>{this.world.deliverVisual(t,this.animTime),this.audio.mailLand()},.42);const c=e.doorPos.clone().add(new D(0,.85,0));this._floatText(c,`+${r}`,this.comboCount>1?`连送 ×${this.comboCount}`:""),this._updateHud(!0),this.nightDelivered>=this.world.awaiting.length?this._beginClear():this._setTarget(this._findTarget())}_floatText(t,e,n="",i=!1){if(gi.copy(t).project(this.camera),gi.z>1)return;const r=(gi.x*.5+.5)*window.innerWidth,o=(-gi.y*.5+.5)*window.innerHeight,a=document.createElement("div");a.className="floater"+(i?" plain":""),a.style.left=`${r.toFixed(1)}px`,a.style.top=`${o.toFixed(1)}px`,a.innerHTML=`<b>${e}</b>${n?`<small>${n}</small>`:""}`,this.el.floaters.appendChild(a),setTimeout(()=>a.remove(),1600)}_beginClear(){this._setState("clear"),this.clearTimer=0,this._catHome(),this.audio.setMusic("calm");const t=Math.max(0,this.timeLeft),e=o_+Math.round(t)*a_;let n=!1;this.flames<fi&&(this.flames+=1,n=!0),this.nightStats.full=e,this.nightStats.total+=e,this.nightStats.flameBack=n,this.score+=e,this._setTarget(-1),this.wet=0,this.el["wet-vignette"].style.opacity="0",this.audio.fullClear(),this.showBanner("满灯！",`全部 ${this.world.awaiting.length} 封都送到了 · 剩余 ${Math.ceil(t)} 秒`,1.9),this._buildHudLetters(),this._updateHud(!0),this._saveBest()}_updateClear(t){this.clearTimer+=t;const e=this._buildMoveInput(),n=this.player.update(t,e,this.cam.yaw,this.town,this.waterLevel,this.animTime);n.stepped&&this.audio.step(n.wading),this.clearTimer>=2&&this._showSummary(!0)}_endSurge(){if(this.timeLeft=0,this._setTarget(-1),this.deliverQueued=!1,this.inTower=this._inTowerZone(),this.sheltered=this.reachedTower||this.inTower,this.inTower&&(this.reachedTower=!0),this._setState("flooding"),this.floodTimer=0,this.wipeShown=!1,this.floodStartWater=this.waterLevel,this.wet=0,this.el["wet-vignette"].style.opacity="0",this._flashTowerChip(),this.sheltered)this.finalSweep=!1,this.audio.floodIn(),this.el["flood-wipe"].classList.add("show"),this.wipeShown=!0;else{this.finalSweep=!0,this.roped=this.rope>0,this.roped?this.rope--:this.flames=Math.max(0,this.flames-1),this._updateBag(),this.comboCount=0,this.lastDeliverAt=-999,this.player.startSweep(),this.cam.shake=.85,this.audio.sweep(),this.roped||this.audio.flameOut();const t=this.el["sweep-flash"];t.classList.remove("show"),t.offsetWidth,t.classList.add("show");for(const n of this.flameEls)n.classList.toggle("on",Number(n.dataset.i)<this.flames);const e=this.flameEls[this.flames];e&&!this.roped&&e.classList.add("lost"),this.showBanner("没跑到钟楼！",this.roped?"救生绳拉住了你，灯没灭":this.flames>0?`被潮水卷走 · 熄了一盏灯油（还剩 ${this.flames} 盏）`:"灯油熄尽了…",2,"danger")}this._updateHud(!0)}_updateFlooding(t){this.floodTimer+=t;let e;this.finalSweep?(this.floodTimer>=1&&!this.wipeShown&&(this.wipeShown=!0,this.el["flood-wipe"].classList.add("show"),this.audio.floodIn()),e=Ne((this.floodTimer-1)/1,0,1)):e=Ne(this.floodTimer/1,0,1);const n=1-Math.pow(1-e,3);this.waterLevel=this.floodStartWater+(On-this.floodStartWater)*n,this.player.update(t,ws,this.cam.yaw,this.town,this.waterLevel,this.animTime);const i=this.finalSweep?2.2:1.3;this.floodTimer>=i&&(this.el["flood-wipe"].classList.remove("show"),this.wipeShown=!1,this.finalSweep&&this.flames<=0?this._gameOver():this._showSummary(!1))}_triggerSweep(){this.sweepTimer=0,this.sweepImmune=!0,this.sweepAnim=.95,this.deliverQueued=!1,this.player.startSweep(),this.cam.shake=.8,this._setTarget(-1),this.audio.sweep();const t=this.el["sweep-flash"];t.classList.remove("show"),t.offsetWidth,t.classList.add("show"),this.showBanner("被浪冲回码头！","快往山顶亮着的钟楼跑——没到钟楼就会被潮水卷走",2,"danger"),this._updateHud(!0)}_afterSweep(){if(this.sweepAnim=0,this.state==="flooding"||this.state==="gameover"||this.state==="summary")return;const t=on(this.town,this.town.sx,this.town.sz);this.player.resetAt(t.x,t.z,Fs),this.extras.catTo(t.x+.6,Fs,t.z),this._snapCameraToPlayer(),this.wet=0,this.el["wet-vignette"].style.opacity="0",this.reachedTower&&this.showBanner("回到码头","你已到过钟楼，潮水不会卷走你 · 抓紧送信或回钟楼",1.9,"blue")}_tell(t){try{window.parent!==window&&window.parent.postMessage({type:"lan-game",text:t},"*")}catch{}}_showSummary(t){this._tell(`潮汐邮差第 ${this.night} 夜送到 ${this.deliveredSet.size}/${this.world.awaiting.length} 封，总分 ${this.score}`),this._setState("summary"),this.summaryTimer=0,this.summaryAt=performance.now(),this.summaryCleared=t,this.waterLevel=t?this.waterLevel:On,this._saveBest(),this.audio.summary();const e=this.nightStats,n=this.world.awaiting.length,i=this.el,r=!t&&this.sheltered;i["sum-kicker"].textContent=`第 ${this.night} 夜 · ${t?"满灯收工":r?"躲进钟楼":"没跑到钟楼"}`,i["sum-title"].textContent=t?`全部 ${n} 封都送到了！`:`送出了 ${this.nightDelivered} / ${n} 封`,i["sum-letters"].textContent=`+${e.letters}`,i["sum-combo"].textContent=`+${e.combo}`,i["sum-full"].textContent=`+${e.full}`,i["sum-extra"].textContent=`+${e.extra}`,i["sum-total"].textContent=`+${e.total}`,i["sum-score"].textContent=this.score.toLocaleString("en-US"),i["sum-full-row"].style.opacity=e.full>0?"1":"0.42";let o="";if(t)o=e.flameBack?"灯油回了一盏。":"";else{const a=n-this.nightDelivered,l=r?"你躲进了钟楼，潮水没有卷走你。":this.roped?"没跑到钟楼，救生绳把你拉了回来。":"没跑到钟楼，被潮水卷走，灭了一盏灯。",c=a>0?`剩下 ${a} 封先收着，下次再送。`:"";o=l+c}this.catState==="home"?o+="清蒸在钟楼里睡着了。":this.catState!=="none"&&(o+="清蒸自己找了个高屋顶。"),i["sum-note"].textContent=o,this._fillMail(),this.perksPicked=!1,i["sum-page"].hidden=!1,i["perk-page"].hidden=!0,i["btn-next"].textContent=this.night===Vo?"天快亮了":"收工",this.audio.setMusic("calm"),i["screen-summary"].classList.add("show")}_updateSummary(t){this.summaryTimer+=t,this._updateIdle(t)}_fillMail(){const t=this.el["sum-mail"];if(t.innerHTML="",!this.tonight.length)return;const e=document.createElement("div"),n=document.createElement("div");e.className="mail-tabs",n.className="paper";const i=(r,o)=>{[...e.children].forEach(a=>a.classList.toggle("on",a===o)),this._writePaper(n,r.resident.name,r.from,r.text)};this.tonight.forEach((r,o)=>{const a=document.createElement("button");a.textContent=r.resident.name,a.addEventListener("click",()=>{this.audio.paper(),i(r,a)}),e.appendChild(a),o===0&&i(r,a)}),t.append(e,n)}_writePaper(t,e,n,i){t.innerHTML='<div class="p-to"></div><p></p><div class="p-from"></div>',t.children[0].textContent=`${e} 收`,t.children[1].textContent=i,t.children[2].textContent=`—— ${n}`}_summaryNext(){if(!(this.state!=="summary"||this.summaryTimer<.35&&performance.now()-this.summaryAt<350)){if(!this.el["perk-page"].hidden){this._pickPerk(0);return}this.audio.uiClick(),this.night===Vo&&!this.finaleSeen?this._beginFinale():this._showPerks()}}_showPerks(){this.offer=cx(this.perks,{flames:this.flames,maxFlames:fi,night:this.night},Ue(ti(this.town.seed,9107)));const t=this.el.perks;t.innerHTML="",this.offer.forEach((e,n)=>{const i=document.createElement("button"),r=this.perks[e.id]||0;i.className="perk",i.innerHTML=`<i>${e.mark}</i><span><b>${e.name}${r&&e.max>1&&e.max<9?` ${r+1}`:""}</b><small>${e.desc}</small></span>`,i.addEventListener("click",()=>this._pickPerk(n)),t.appendChild(i)}),this.el["sum-page"].hidden=!0,this.el["perk-page"].hidden=!1,this.el["screen-summary"].scrollTop=0}_pickPerk(t){const e=this.offer&&this.offer[t];if(!(!e||this.state!=="summary"||this.perksPicked)){if(this.perksPicked=!0,this.audio.perk(),e.id==="oil"?this.flames=Math.min(fi,this.flames+1):this.perks[e.id]=(this.perks[e.id]||0)+1,e.id==="plank"&&(this.planks+=2),e.id==="pouch")for(let n=0;n<3;n++)this._addGlass();e.id==="rope"&&(this.rope=1,this.perks.rope=0),this._beginNextNight()}}_openBox(){this.audio.paper();const t=this.el["box-list"];t.innerHTML="",this.el["box-kicker"].textContent=`${this._lettersRead()} / ${Jn.length*bi} 封`;for(const e of Jn){const n=this.story[e.id],i=document.createElement("div"),r=document.createElement("button"),o=document.createElement("div");i.className="box-row"+(n?"":" none"),r.innerHTML="<span><b></b><small></small></span><em></em>",r.querySelector("b").textContent=e.name,r.querySelector("small").textContent=n?e.role:"还没送到过",r.querySelector("em").innerHTML=Array.from({length:bi},(a,l)=>`<i class="${l<n?"on":""}"></i>`).join(""),o.className="box-mail",o.hidden=!0,e.letters.slice(0,n).forEach(a=>{const l=document.createElement("div");l.className="paper",this._writePaper(l,e.name,e.from,a.text),o.appendChild(l)}),r.addEventListener("click",()=>{n&&(o.hidden=!o.hidden,this.audio.paper())}),i.append(r,o),t.appendChild(i)}this.el["screen-box"].classList.add("show")}_closeBox(){this.el["screen-box"].classList.remove("show")}_beginFinale(){this.finaleSeen=!0,this._tell(`潮汐邮差打到第七夜，天亮了，总分 ${this.score}`),this.el["screen-summary"].classList.remove("show"),this._setState("finale"),this.el.hud.classList.add("hidden"),this.finaleT=0,this.finaleWater=this.waterLevel,this.cam.mode="dawn",this.el.hint.classList.remove("show"),this.el["intro-card"].classList.remove("show");for(const e of this.world.awaiting)e.beamGroup.visible=!1;this.audio.setMusic("dawn"),this.audio.setTide(0),this.audio.setWeather("clear"),this.audio.recede(),this.extras.rain.visible=!1;const t=this.el["finale-lines"];this.el["finale-title"].textContent=Wo.title,t.innerHTML="";for(const e of[...Wo.lines,`—— ${Wo.sign}`]){const n=document.createElement("p");n.textContent=e,t.appendChild(n)}this.el["finale-title"].classList.remove("on"),this.el["finale-actions"].classList.remove("on"),this.el["screen-finale"].classList.add("show")}_updateFinale(t){this.finaleT+=t;const e=this.finaleT,n=Ne(e/5,0,1),i=n*n*(3-2*n);this.waterLevel=this.finaleWater+(Ze-this.finaleWater)*i,this.world.setAllLit(Ne((e-3)/9,0,1)),this.world.setSky(Math.round(Ne((e-7)/14,0,1)*200)/200,0),this._updateIdle(t),this.el["finale-title"].classList.toggle("on",e>4),[...this.el["finale-lines"].children].forEach((r,o)=>r.classList.toggle("on",e>6+o*3.1)),this.el["finale-actions"].classList.toggle("on",e>6+this.el["finale-lines"].children.length*3.1)}_finaleNext(){this.el["screen-finale"].classList.remove("show"),this.el.hud.classList.remove("hidden"),this._setState("summary"),this.summaryTimer=1,this.perksPicked=!1,this._showPerks(),this.el["screen-summary"].classList.add("show")}_beginNextNight(){if(this.state!=="summary")return;this.audio.uiClick(),this.el["screen-summary"].classList.remove("show"),this._hideIntroCard(),this._setState("recede");const t=this.night+1;this.recede={phase:"cover",t:0,nextNight:t},this.cam.mode="overview",this.cam.orbitAngle=.72,this.el.curtain.classList.add("show"),this.el["flood-wipe"].classList.remove("show")}_updateRecede(t){const e=this.recede;if(e.t+=t,e.phase==="cover"){this.player.update(t,ws,this.cam.yaw,this.town,this.waterLevel,this.animTime),e.t>=.62&&(e.phase="drain",e.t=0,this._loadNight(e.nextNight,{water:On}),this.waterLevel=On,this.audio.recede(),this.audio.setTide(1),this.el.curtain.classList.remove("show"),this.cam.mode="overview",this.cam.orbitAngle=.72,this.showBanner("潮水退了",`小镇换了副模样 · 今晚 ${this.world.awaiting.length} 盏灯亮着`,2.3,"blue"));return}const i=Math.min(1,e.t/3.8),r=i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;this.waterLevel=On+(Ze-On)*r,this.player.update(t,ws,this.cam.yaw,this.town,this.waterLevel,this.animTime),i>=1&&(this.waterLevel=Ze,this.cam.mode="follow",this.cam.yaw=.3,this.cam.pitch=Oo,this.cam.zoom=Bo,this.cam.yawTween=null,this._setState("intro"),this.introTimer=0,this.showIntroCard(),this.audio.startNight(),this.audio.setTide(0),this._updateHud(!0))}_snapCameraToPlayer(){this._followCameraTarget(this.cam.pos,this.cam.look),this.cam.mode="follow",this.cam.inited=!0,this.cam.yawTween=null}_alignCameraToPlayer(){let t=this.player.yaw+Math.PI-this.cam.yaw;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;if(Math.abs(t)<.012){this.cam.yawTween=null;return}this.cam.yawTween={target:this.cam.yaw+t}}_gameOver(){this.audio.setMusic("calm"),this._setState("gameover"),this._tell(`潮汐邮差灯油耗尽，停在第 ${this.night} 夜，总分 ${this.score}`),this._saveBest(),this.audio.gameOver(),this._setTarget(-1),this._hideIntroCard(),this.el["go-night"].textContent=`第 ${this.night} 夜`,this.el["go-letters"].textContent=`${this.runDelivered} 封`,this.el["go-score"].textContent=this.score.toLocaleString("en-US"),this.el["go-best"].textContent=this.best.toLocaleString("en-US"),this.el["screen-gameover"].classList.add("show")}restartRun(){this.audio.resume(),this.audio.uiClick(),this._hideScreens(),this.el["screen-pause"].classList.remove("show"),this.state="intro",this.startRun()}_saveBest(){this.score>this.best&&(this.best=this.score,px(this.best),this.el["hud-best"].textContent=this.best.toLocaleString("en-US"),this.el["title-best"].textContent=this.best.toLocaleString("en-US"))}togglePause(){if(this.state==="paused"){this.state=this.prevState,this.prevState=null,this._lastT=0,this.el["screen-pause"].classList.remove("show"),document.body.classList.toggle("playing",yn.has(this.state)),this.audio.resume();return}["intro","play","surge","clear"].includes(this.state)&&(this.prevState=this.state,this.state="paused",this.keys.clear(),this.joy.x=0,this.joy.y=0,this.el["joy-knob"].style.transform="translate(0px, 0px)",this.deliverQueued=!1,this._towerChipKey="",document.body.classList.remove("playing"),this.showBanner("","",.1),this.el["screen-pause"].classList.add("show"),this.audio.suspend(),this.audio.uiClick())}toggleMute(){this.muted=!this.muted,this.audio.setMuted(this.muted),this.el["btn-mute"].classList.toggle("muted",this.muted),gx(this.muted),this.audio.ctx&&this.audio.uiClick()}_aspectFactor(){const t=this.camera.aspect;return t<1?Math.min(1.72,.86+.58/t):1}_followCameraTarget(t,e){const n=this.cam,i=this.town?this.town.B:3,r=Ne((n.pitch-.42)/(1.25-.42),0,1),o=r*r*(3-2*r),a=n.zoom*this._aspectFactor()*(i===4?1.16:1),l=(21.5+(8.5-21.5)*o)*a,c=(8.4+(23.5-8.4)*o)*a,h=(5.2+(1.2-5.2)*o)*(i===4?1.08:1)*a,u=(2+-1*o)*a,f=-Math.sin(n.yaw),d=-Math.cos(n.yaw),m=this.player.pos.x,_=this.player.pos.y,g=this.player.pos.z;e.set(m+f*u,_+h,g+d*u),t.set(m+f*u+Math.sin(n.yaw)*l,_+c,g+d*u+Math.cos(n.yaw)*l)}_updateCamera(t){const e=this.cam,n=this.camera,i=this._aspectFactor(),r=this.town?this.town.B:3;let o=1;if(e.mode==="title"){const h=(r===4?29:26.4)*e.zoom*i,u=e.orbitAngle+Math.sin(this.animTime*.075)*.24,f=n.aspect>1.15?-3.6:0,d=Math.cos(u),m=-Math.sin(u),_=d*f,g=m*f;bs.set(_+Math.sin(u)*Math.cos(.262)*h,2.7+Math.sin(.262)*h,g+Math.cos(u)*Math.cos(.262)*h),Ts.set(_,2.7,g),o=e.inited?1-Math.exp(-2.4*t):1}else if(e.mode==="dawn"){const c=n.aspect<1.1&&window.innerHeight<620,h=(r===4?34:30)*i*(c?1.25:1),u=-.62+Math.sin(this.animTime*.05)*.12;bs.set(Math.sin(u)*Math.cos(.235)*h,1.2+Math.sin(.235)*h,Math.cos(u)*Math.cos(.235)*h),Ts.set(0,c?-5.2:n.aspect<1?-2.4:-2.2,0),o=e.inited?1-Math.exp(-1.1*t):1}else if(e.mode==="overview"){const h=(r===4?28:23.5)*e.zoom*i,u=e.orbitAngle+Math.sin(this.animTime*.06)*.35;bs.set(Math.sin(u)*Math.cos(.86)*h,1.6+Math.sin(.86)*h,Math.cos(u)*Math.cos(.86)*h),Ts.set(0,2.2,-.8),o=e.inited?1-Math.exp(-2.6*t):1}else{if(e.yawTween){const l=e.yawTween.target-e.yaw;e.yaw+=l*(1-Math.exp(-10*t)),Math.abs(l)<.008&&(e.yaw=e.yawTween.target,e.yawTween=null)}this._followCameraTarget(bs,Ts),o=e.inited?1-Math.exp(-6.5*t):1}e.pos.lerp(bs,o),e.look.lerp(Ts,o),e.inited=!0;const a=e.mode!=="follow"?52:50;Math.abs(n.fov-a)>.02&&(n.fov+=(a-n.fov)*(1-Math.exp(-2.5*t)),n.updateProjectionMatrix()),n.position.copy(e.pos),e.shake>.01&&(n.position.x+=(Math.random()-.5)*e.shake*.8,n.position.y+=(Math.random()-.5)*e.shake*.5,n.position.z+=(Math.random()-.5)*e.shake*.8,e.shake*=Math.exp(-4.2*t)),n.lookAt(e.look)}_updateHud(t=!1){this.el.hud&&(this.el["hud-score"].textContent=this.score.toLocaleString("en-US"),this.el["hud-best"].textContent=this.best.toLocaleString("en-US"),this.envEls&&this.envEls.forEach((e,n)=>e.classList.toggle("done",n<this.nightDelivered)),this.flameEls&&this.flameEls.forEach((e,n)=>e.classList.toggle("on",n<this.flames)),this._hudKey="")}_updateHudFrame(){if(this.state==="title"||this.state==="finale")return;const t=this.express&&(this.state==="play"||this.state==="surge"||this.state==="intro")?Math.max(0,Math.ceil(this.express.limit-this.gameClock)):-1;t!==this._exKey&&(this._exKey=t,this.el["express-pill"].classList.toggle("show",t>=0),t>=0&&(this.el["express-pill"].textContent=`急件 ${t} 秒`));const e=this.el["tide-card"],n=Ne((this.waterLevel-Ze)/(On-Ze),0,1);let i="",r="低潮",o="";const a=this.state==="paused"?this.prevState:this.state;if(a==="intro")r="退潮",i=`退潮约 ${Math.round(this.lowDuration)} 秒`,o="calm";else if(a==="play"){const _=Math.max(0,this.timeLeft-this.surgeDuration);r="低潮",i=`退潮剩 ${fx(Math.ceil(_))}`,_<=10&&(o="warn")}else a==="surge"?(r="涨潮",i=`涨潮！${Math.ceil(this.timeLeft)} 秒`,o="surge"):a==="clear"?(r="满灯",i="全部送达！",o="calm"):a==="flooding"?(r="涨潮",i="潮水来了",o="surge"):a==="recede"&&(r="退潮",i="潮水正在退去…",o="calm");const l=`${i}|${r}|${o}`;l!==this._hudKey&&(this._hudKey=l,this.el["tide-label"].textContent=i,this.el["tide-phase"].textContent=r,e.classList.toggle("warn",o==="warn"),e.classList.toggle("surge",o==="surge"),e.classList.toggle("calm",o==="calm"));const c=Math.round(n*500)/500;c!==this._hudRatio&&(this._hudRatio=c,this.el["tide-fill"].style.transform=`scaleX(${Math.max(.015,c)})`,this.el["tide-marker"].style.left=`${(c*100).toFixed(1)}%`);let h="",u="",f=!0;a==="intro"||a==="play"?(f=this.night===1,h="涨潮就跑去山顶钟楼"):a==="surge"?this.reachedTower?(h="已在钟楼 · 潮水淹不到",u="safe"):(h="涨潮！快跑向钟楼",u="alert"):a==="clear"?(h="满灯收工 · 不用躲了",u="safe"):a==="flooding"?this.sheltered?(h="钟楼里 · 安全",u="safe"):(h="没跑到钟楼 · 被卷走了",u="alert"):f=!1;const d=f?`${h}|${u}`:"hide";if(d!==this._towerChipKey){this._towerChipKey=d;const _=this.el["tower-chip"];_.classList.toggle("show",f),_.classList.toggle("alert",u==="alert"),_.classList.toggle("safe",u==="safe"),this.el["tower-chip-text"].textContent=f?h:""}const m=this.comboCount>=2&&(a==="play"||a==="surge")&&this.gameClock-this.lastDeliverAt<=this._comboWindow();if(this.el["combo-pill"].classList.toggle("show",m),m){const _=`连送 ×${this.comboCount}`;this.el["combo-pill"].textContent!==_&&(this.el["combo-pill"].textContent=_)}this.audio.ctx&&Math.abs(n-this._lastAudioTide)>.03&&(this._lastAudioTide=n,this.audio.setTide(n))}_flashTowerChip(){this._towerChipKey=""}showBanner(t,e="",n=2,i=""){const r=this.el.banner;if(!t){r.classList.remove("show");return}this.el["banner-title"].textContent=t,this.el["banner-sub"].textContent=e||"",r.classList.remove("danger","blue"),i&&r.classList.add(i),r.classList.add("show"),clearTimeout(this._bannerTimer),this._bannerTimer=setTimeout(()=>r.classList.remove("show"),n*1e3)}showIntroCard(){const t=this.world.awaiting.length;this.el["intro-night"].textContent=`第 ${this.night} 夜`,this.el["intro-sub"].innerHTML=`今晚 ${t} 封信 · 退潮约 ${Math.round(this.lowDuration)} 秒 · <b class="intro-surge">今晚涨潮 ${this.surgeDuration} 秒</b>`;const e=ix[this.weather];this.el["intro-weather"].innerHTML=`<b>${e.name}</b>${e.tip}${this.express?"<br>红光柱那家是急件，先送它":""}`,this.el["intro-card"].classList.add("show")}_hideIntroCard(){this.el["intro-card"].classList.remove("show")}_showHint(t,e=8){const n=this.el.hint;n.textContent=t,n.classList.add("show"),clearTimeout(this._hintTimer),this._hintTimer=setTimeout(()=>n.classList.remove("show"),e*1e3)}_bindEvents(){const t=(p,w)=>{const x=this.el[p]||Xo(p);x.addEventListener("click",v=>{v.preventDefault(),w(),x.blur&&x.blur()})};t("btn-start",()=>this.startRun()),t("btn-next",()=>this._summaryNext()),t("btn-box",()=>{this.audio.init(),this._openBox()}),t("btn-pause-box",()=>this._openBox()),t("btn-box-close",()=>this._closeBox()),t("btn-finale-next",()=>this._finaleNext()),t("btn-finale-home",()=>{this.audio.setMusic("calm"),this._enterTitle()}),t("btn-restart",()=>this.restartRun()),t("btn-resume",()=>this.togglePause()),t("btn-quit",()=>this.restartRun()),t("btn-pause",()=>this.togglePause()),t("btn-mute",()=>this.toggleMute()),window.addEventListener("keydown",p=>{const w=p.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(w)&&p.preventDefault(),!p.repeat){if(this.keys.add(w),w==="KeyM"){this.toggleMute();return}if(this.el["screen-box"].classList.contains("show")){["Escape","Enter","Space"].includes(w)&&this._closeBox();return}if(w==="Escape"||w==="KeyP"){this.togglePause();return}if(this.state==="summary"&&!this.el["perk-page"].hidden&&/^Digit[123]$/.test(w)){this._pickPerk(Number(w[5])-1);return}(w==="KeyE"||w==="Space"||w==="Enter")&&(this.state==="title"?w!=="KeyE"&&this.startRun():this.state==="summary"?this._summaryNext():this.state==="gameover"?this.restartRun():this.state==="intro"||this.state==="play"||this.state==="surge"?this.deliverQueued=!0:this.state==="paused"&&w==="Enter"&&this.togglePause())}}),window.addEventListener("keyup",p=>{this.keys.delete(p.code)}),window.addEventListener("blur",()=>{this.keys.clear(),yn.has(this.state)&&this.togglePause()}),document.addEventListener("visibilitychange",()=>{document.hidden&&yn.has(this.state)&&this.togglePause()});const e=this.canvas,n=new Map,i=()=>{const p=[...n.values()];return Math.max(10,Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y))};e.addEventListener("contextmenu",p=>p.preventDefault()),e.addEventListener("pointerdown",p=>{if(!(p.pointerType==="mouse"&&p.button!==0&&p.button!==2)&&yn.has(this.state)){this.cam.yawTween=null,n.set(p.pointerId,{x:p.clientX,y:p.clientY});try{e.setPointerCapture(p.pointerId)}catch{}n.size===1?(this.drag={id:p.pointerId,x:p.clientX,y:p.clientY},document.body.classList.add("dragging")):n.size===2&&(this.drag=null,this.pinch={dist:i(),zoom:this.cam.zoom})}}),e.addEventListener("pointermove",p=>{const w=n.get(p.pointerId);if(w){if(w.x=p.clientX,w.y=p.clientY,n.size>=2&&this.pinch){this.cam.zoom=Ne(this.pinch.zoom*(this.pinch.dist/i()),.6,1.5);return}if(this.drag&&p.pointerId===this.drag.id){const x=p.clientX-this.drag.x,v=p.clientY-this.drag.y;this.drag.x=p.clientX,this.drag.y=p.clientY,this.cam.yaw-=x*.0055,this.cam.pitch=Ne(this.cam.pitch+v*.0042,.42,1.25)}}});const r=p=>{if(n.has(p.pointerId))if(n.delete(p.pointerId),n.size<2&&(this.pinch=null),n.size===1){const[w,x]=[...n.entries()][0];this.drag={id:w,x:x.x,y:x.y}}else n.size===0&&(this.drag=null,document.body.classList.remove("dragging"))};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("wheel",p=>{yn.has(this.state)&&(p.preventDefault(),this.cam.zoom=Ne(this.cam.zoom*(1+p.deltaY*8e-4),.6,1.5))},{passive:!1});const o=this.el["joy-zone"],a=this.el["joy-base"],l=this.el["joy-knob"];let c=null,h={x:0,y:0};const u=p=>{let w=p.clientX-h.x,x=p.clientY-h.y;const v=Math.hypot(w,x),R=42;v>R&&(w*=R/v,x*=R/v),l.style.transform=`translate(${w.toFixed(1)}px, ${x.toFixed(1)}px)`,this.joy.x=w/R,this.joy.y=x/R};o.addEventListener("pointerdown",p=>{if(!yn.has(this.state))return;p.preventDefault(),p.stopPropagation(),c=p.pointerId;const w=a.getBoundingClientRect();h={x:w.left+w.width/2,y:w.top+w.height/2};try{o.setPointerCapture(p.pointerId)}catch{}u(p)}),o.addEventListener("pointermove",p=>{p.pointerId===c&&(p.preventDefault(),u(p))});const f=p=>{p.pointerId===c&&(c=null,this.joy.x=0,this.joy.y=0,l.style.transform="translate(0px, 0px)")};o.addEventListener("pointerup",f),o.addEventListener("pointercancel",f),this.el["btn-deliver"].addEventListener("pointerdown",p=>{p.preventDefault(),p.stopPropagation(),yn.has(this.state)&&(this.targetIdx>=0||this.action)&&(this.deliverQueued=!0)});const d=this.el["btn-cam"];let m=null,_=null;d.addEventListener("pointerdown",p=>{if(yn.has(this.state)){p.preventDefault(),p.stopPropagation(),m=p.pointerId,_={x:p.clientX,yaw:this.cam.yaw,moved:!1,t:performance.now()},this.cam.yawTween=null,d.classList.add("active");try{d.setPointerCapture(p.pointerId)}catch{}}}),d.addEventListener("pointermove",p=>{if(p.pointerId!==m||!_)return;p.preventDefault();const w=p.clientX-_.x;Math.abs(w)>5&&(_.moved=!0),_.moved&&(this.cam.yaw=_.yaw-w*.0042)});const g=p=>{if(p.pointerId!==m)return;d.classList.remove("active");const w=_;m=null,_=null,w&&!w.moved&&performance.now()-w.t<500&&this._alignCameraToPlayer()};d.addEventListener("pointerup",g),d.addEventListener("pointercancel",p=>{p.pointerId===m&&(d.classList.remove("active"),m=null,_=null)}),window.addEventListener("resize",()=>{const p=window.innerWidth,w=window.innerHeight;this.renderer.setPixelRatio((this.lowFx?1:Math.min(window.devicePixelRatio||1,2))*this.resScale),this.renderer.setSize(p,w),this.camera.aspect=p/w,this.camera.updateProjectionMatrix(),this.state==="paused"&&this.renderer.render(this.scene,this.camera)})}_makeDebug(){const t=this;this.debug={snapshot(){const e=t.town.tower;return{state:t.state,night:t.night,score:t.score,best:t.best,flames:t.flames,timeLeft:t.timeLeft,lowDuration:t.lowDuration,surgeDuration:t.surgeDuration,waterLevel:t.waterLevel,nightDelivered:t.nightDelivered,totalLetters:t.world.awaiting.length,targetIdx:t.targetIdx,delivered:[...t.deliveredSet],comboCount:t.comboCount,reachedTower:t.reachedTower,inTower:t.inTower,sheltered:t.sheltered,finalSweep:t.finalSweep,player:{x:t.player.pos.x,y:t.player.pos.y,z:t.player.pos.z,tileX:t.player.tileX,tileZ:t.player.tileZ,depth:t.player.depth,wading:t.player.wading},camYaw:t.cam.yaw,camPitch:t.cam.pitch,camZoom:t.cam.zoom,camMode:t.cam.mode,camYawTween:t.cam.yawTween?t.cam.yawTween.target:null,obstacleCount:t.town.obstacles.length,surgeHold:t.surgeHold,surgeRise:t.surgeRise,playerYaw:t.player.yaw,farRocks:(t.world.farRocks||[]).map(n=>({x:+n.x.toFixed(2),z:+n.z.toFixed(2),r:+n.r.toFixed(2)})),sceneEdge:t.town.N*2.2/2,tower:{x:e.wx,z:e.wz,tx:e.x,tz:e.z,floor:e.floor,plazaFloor:e.plazaFloor},fadingHouses:t.world.houseStates.filter(n=>n.alpha<.9).map(n=>({id:n.id,alpha:n.alpha,houseX:n.x,houseZ:n.z})),houseCount:t.world.houseStates.length,anomalies:t.town.awaiting.map(n=>({i:n.index,x:n.x,z:n.z,doorX:n.doorTile.x,doorZ:n.doorTile.z,floor:n.floor,tier:n.house.tier,ring:(()=>{const i=t.world.awaiting[n.index];return{x:i.ringPos.x,z:i.ringPos.z,doorWX:i.doorPos.x,doorWZ:i.doorPos.z,y:i.ringFloor}})()})),start:{x:on(t.town,t.town.sx,t.town.sz).x,z:on(t.town,t.town.sx,t.town.sz).z,tx:t.town.sx,tz:t.town.sz},townSeed:t.town.seed}},teleport(e,n,i=null){const r=Cs(t.town,e,n),o=se(t.town,r.x,r.z),a=i??(o&&Ce(o.kind)?o.floor:0);t.player.resetAt(e,n,a),t.player.yaw=Math.PI,t.sweepAnim=0,t._snapCameraToPlayer()},teleportToAwaiting(e,n=.55){const i=t.world.awaiting[e],r=i.ringPos.x-i.doorPos.x,o=i.ringPos.z-i.doorPos.z,a=Math.hypot(r,o)||1;this.teleport(i.ringPos.x+r/a*n,i.ringPos.z+o/a*n,i.ringFloor)},teleportToTower(){const e=t.town.tower,n=on(t.town,e.x,e.z+1);this.teleport(n.x,n.z,Fr)},skipIntro(){t.state==="intro"&&(t.introTimer=2.2)},setTimeLeft(e){t.timeLeft=e,t.gameClock=100},setScore(e){t.score=e,t._updateHud(!0)},deliver(){t.targetIdx>=0&&(t.deliverQueued=!0)},forceSweep(){t._triggerSweep()},failTide(){["intro","play","surge"].includes(t.state)&&(t.state!=="surge"&&(t.timeLeft=t.surgeDuration,t._enterSurge()),t.timeLeft=1,t.sweepImmune=!0,t.sweepAnim=0)},skipSummary(){t.summaryTimer=99,t.night===Vo&&(t.finaleSeen=!0),t.el["perk-page"].hidden&&t._summaryNext(),t._pickPerk(0)},step(e,n=.05){for(let i=0;i<e;i+=n){t.animTime+=n,t._update(n),t._updateCamera(n);const r=t.cam.mode==="follow"?{x:t.player.pos.x,y:t.player.pos.y+.85,z:t.player.pos.z}:null;t.world.update(n,t.animTime,t.waterLevel,t.camera,r),t._stepExtras(n)}t._updateHudFrame()},finale(){t._setState("summary"),t._beginFinale()},setFinaleT(e){t.finaleT=e},fastForward(e){t.timeLeft=Math.max(.01,t.timeLeft-e)},jumpNight(e){t._active()&&(t.night=Math.max(1,e-1),t._setState("summary"),t._beginNextNight())},setRes(e){t.resScale=e,t.renderer.setPixelRatio((t.lowFx?1:Math.min(window.devicePixelRatio||1,2))*e),t.renderer.setSize(window.innerWidth,window.innerHeight)},pauseRender(){t.renderPaused=!0},resumeRender(){t.renderPaused=!1,t._lastT=0}}}}async function wx(){try{await Promise.race([document.fonts.load('700 84px "LXGW WenKai Lite"',"邮潮汐"),new Promise(t=>setTimeout(t,900))])}catch{}const s=new Sx;window.__tide=s,window.__tideReady=!0}wx();
