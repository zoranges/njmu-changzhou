const Ct="srgb",ci="srgb-linear",vr="linear",lt="srgb";const Ds="300 es";class di{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Us=1234567;const Ti=Math.PI/180,Li=180/Math.PI;function zn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function hs(i,e){return(i%e+e)%e}function Ro(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Co(i,e,t){return i!==e?(t-i)/(e-i):0}function wi(i,e,t){return(1-t)*i+t*e}function Po(i,e,t,n){return wi(i,e,1-Math.exp(-t*n))}function Lo(i,e=1){return e-Math.abs(hs(i,e*2)-e)}function Do(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Uo(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Io(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Fo(i,e){return i+Math.random()*(e-i)}function No(i){return i*(.5-Math.random())}function Bo(i){i!==void 0&&(Us=i);let e=Us+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Oo(i){return i*Ti}function zo(i){return i*Li}function ko(i){return(i&i-1)===0&&i!==0}function Go(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Vo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ho(i,e,t,n,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),u=a((e+n)/2),h=s((e-n)/2),f=a((e-n)/2),p=s((n-e)/2),m=a((n-e)/2);switch(r){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*m,l*p,o*c);break;case"YXY":i.set(l*p,o*u,l*m,o*c);break;case"ZYZ":i.set(l*m,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function si(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function It(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Oa={DEG2RAD:Ti,RAD2DEG:Li,generateUUID:zn,clamp:Je,euclideanModulo:hs,mapLinear:Ro,inverseLerp:Co,lerp:wi,damp:Po,pingpong:Lo,smoothstep:Do,smootherstep:Uo,randInt:Io,randFloat:Fo,randFloatSpread:No,seededRandom:Bo,degToRad:Oo,radToDeg:zo,isPowerOfTwo:ko,ceilPowerOfTwo:Go,floorPowerOfTwo:Vo,setQuaternionFromProperEuler:Ho,normalize:It,denormalize:si};class Te{constructor(e=0,t=0){Te.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xt{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3];const f=s[a+0],p=s[a+1],m=s[a+2],v=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=m,e[t+3]=v;return}if(h!==v||l!==f||c!==p||u!==m){let g=1-o;const d=l*f+c*p+u*m+h*v,M=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){const L=Math.sqrt(S),A=Math.atan2(L,d*M);g=Math.sin(g*A)/L,o=Math.sin(o*A)/L}const x=o*M;if(l=l*g+f*x,c=c*g+p*x,u=u*g+m*x,h=h*g+v*x,g===1-o){const L=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=L,c*=L,u*=L,h*=L}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[a],f=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+u*h+l*p-c*f,e[t+1]=l*m+u*f+c*h-o*p,e[t+2]=c*m+u*p+o*f-l*h,e[t+3]=u*m-o*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),h=o(s/2),f=l(n/2),p=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=f*u*h+c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h-f*p*m;break;case"YXZ":this._x=f*u*h+c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h+f*p*m;break;case"ZXY":this._x=f*u*h-c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h-f*p*m;break;case"ZYX":this._x=f*u*h-c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h+f*p*m;break;case"YZX":this._x=f*u*h+c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h-f*p*m;break;case"XZY":this._x=f*u*h-c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h+f*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>h){const p=2*Math.sqrt(1+n-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-n-h);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(e=0,t=0,n=0){H.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Is.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Is.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ar.copy(this).projectOnVector(e),this.sub(Ar)}reflect(e){return this.sub(Ar.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ar=new H,Is=new Xt;class je{constructor(e,t,n,r,s,a,o,l,c){je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],m=n[8],v=r[0],g=r[3],d=r[6],M=r[1],S=r[4],x=r[7],L=r[2],A=r[5],E=r[8];return s[0]=a*v+o*M+l*L,s[3]=a*g+o*S+l*A,s[6]=a*d+o*x+l*E,s[1]=c*v+u*M+h*L,s[4]=c*g+u*S+h*A,s[7]=c*d+u*x+h*E,s[2]=f*v+p*M+m*L,s[5]=f*g+p*S+m*A,s[8]=f*d+p*x+m*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*s,p=c*s-a*l,m=t*h+n*f+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=h*v,e[1]=(r*c-u*n)*v,e[2]=(o*n-r*a)*v,e[3]=f*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Rr.makeScale(e,t)),this}rotate(e){return this.premultiply(Rr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Rr=new je;function za(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Di(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wo(){const i=Di("canvas");return i.style.display="block",i}const Fs={};function Ui(i){i in Fs||(Fs[i]=!0,console.warn(i))}function Xo(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Ns=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bs=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qo(){const i={enabled:!0,workingColorSpace:ci,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===lt&&(r.r=pn(r.r),r.g=pn(r.g),r.b=pn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(r.r=oi(r.r),r.g=oi(r.g),r.b=oi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?vr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ui("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ui("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ci]:{primaries:e,whitePoint:n,transfer:vr,toXYZ:Ns,fromXYZ:Bs,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:Ns,fromXYZ:Bs,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}const st=qo();function pn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function oi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Wn;class Yo{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Wn===void 0&&(Wn=Di("canvas")),Wn.width=e.width,Wn.height=e.height;const r=Wn.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Wn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Di("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=pn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pn(t[n]/255)*255):t[n]=pn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let jo=0;class fs{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jo++}),this.uuid=zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Cr(r[a].image)):s.push(Cr(r[a]))}else s=Cr(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Cr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zo=0;const Pr=new H;class Pt extends di{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=Pt.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zo++}),this.uuid=zn(),this.name="",this.source=new fs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pr).x}get height(){return this.source.getSize(Pr).y}get depth(){return this.source.getSize(Pr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=300;Pt.DEFAULT_ANISOTROPY=1;class gt{constructor(e=0,t=0,n=0,r=1){gt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],m=l[9],v=l[2],g=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,x=(p+1)/2,L=(d+1)/2,A=(u+f)/4,E=(h+v)/4,P=(m+g)/4;return S>x&&S>L?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=A/n,s=E/n):x>L?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=A/r,s=P/r):L<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),n=E/s,r=P/s),this.set(n,r,s,t),this}let M=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(h-v)/M,this.z=(f-u)/M,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ko extends di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new Pt(r);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new fs(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wt extends Ko{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ka extends Pt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jo extends Pt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kn{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Kt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Kt):Kt.fromBufferAttribute(s,a),Kt.applyMatrix4(e.matrixWorld),this.expandByPoint(Kt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vi.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vi.copy(n.boundingBox)),Vi.applyMatrix4(e.matrixWorld),this.union(Vi)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kt),Kt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xi),Hi.subVectors(this.max,xi),Xn.subVectors(e.a,xi),qn.subVectors(e.b,xi),Yn.subVectors(e.c,xi),gn.subVectors(qn,Xn),xn.subVectors(Yn,qn),Tn.subVectors(Xn,Yn);let t=[0,-gn.z,gn.y,0,-xn.z,xn.y,0,-Tn.z,Tn.y,gn.z,0,-gn.x,xn.z,0,-xn.x,Tn.z,0,-Tn.x,-gn.y,gn.x,0,-xn.y,xn.x,0,-Tn.y,Tn.x,0];return!Lr(t,Xn,qn,Yn,Hi)||(t=[1,0,0,0,1,0,0,0,1],!Lr(t,Xn,qn,Yn,Hi))?!1:(Wi.crossVectors(gn,xn),t=[Wi.x,Wi.y,Wi.z],Lr(t,Xn,qn,Yn,Hi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(on[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),on[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),on[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),on[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),on[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),on[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),on[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),on[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(on),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const on=[new H,new H,new H,new H,new H,new H,new H,new H],Kt=new H,Vi=new kn,Xn=new H,qn=new H,Yn=new H,gn=new H,xn=new H,Tn=new H,xi=new H,Hi=new H,Wi=new H,wn=new H;function Lr(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){wn.fromArray(i,s);const o=r.x*Math.abs(wn.x)+r.y*Math.abs(wn.y)+r.z*Math.abs(wn.z),l=e.dot(wn),c=t.dot(wn),u=n.dot(wn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const $o=new kn,vi=new H,Dr=new H;class Bi{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):$o.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vi.subVectors(e,this.center);const t=vi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(vi,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vi.copy(e.center).add(Dr)),this.expandByPoint(vi.copy(e.center).sub(Dr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ln=new H,Ur=new H,Xi=new H,vn=new H,Ir=new H,qi=new H,Fr=new H;class Qo{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ln)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ln.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ln.copy(this.origin).addScaledVector(this.direction,t),ln.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ur.copy(e).add(t).multiplyScalar(.5),Xi.copy(t).sub(e).normalize(),vn.copy(this.origin).sub(Ur);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Xi),o=vn.dot(this.direction),l=-vn.dot(Xi),c=vn.lengthSq(),u=Math.abs(1-a*a);let h,f,p,m;if(u>0)if(h=a*l-o,f=a*o-l,m=s*u,h>=0)if(f>=-m)if(f<=m){const v=1/u;h*=v,f*=v,p=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ur).addScaledVector(Xi,f),p}intersectSphere(e,t){ln.subVectors(e.center,this.origin);const n=ln.dot(this.direction),r=ln.dot(ln)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ln)!==null}intersectTriangle(e,t,n,r,s){Ir.subVectors(t,e),qi.subVectors(n,e),Fr.crossVectors(Ir,qi);let a=this.direction.dot(Fr),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;vn.subVectors(this.origin,e);const l=o*this.direction.dot(qi.crossVectors(vn,qi));if(l<0)return null;const c=o*this.direction.dot(Ir.cross(vn));if(c<0||l+c>a)return null;const u=-o*vn.dot(Fr);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class at{constructor(e,t,n,r,s,a,o,l,c,u,h,f,p,m,v,g){at.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,h,f,p,m,v,g)}set(e,t,n,r,s,a,o,l,c,u,h,f,p,m,v,g){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=m,d[11]=v,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new at().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/jn.setFromMatrixColumn(e,0).length(),s=1/jn.setFromMatrixColumn(e,1).length(),a=1/jn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=a*u,p=a*h,m=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+m*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,p=l*h,m=c*u,v=c*h;t[0]=f+v*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-m,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,p=l*h,m=c*u,v=c*h;t[0]=f-v*o,t[4]=-a*h,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*u,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,p=a*h,m=o*u,v=o*h;t[0]=l*u,t[4]=m*c-p,t[8]=f*c+v,t[1]=l*h,t[5]=v*c+f,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,p=a*c,m=o*l,v=o*c;t[0]=l*u,t[4]=v-f*h,t[8]=m*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+m,t[10]=f-v*h}else if(e.order==="XZY"){const f=a*l,p=a*c,m=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+v,t[5]=a*u,t[9]=p*h-m,t[2]=m*h-p,t[6]=o*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(el,e,tl)}lookAt(e,t,n){const r=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),_n.crossVectors(n,Gt),_n.lengthSq()===0&&(Math.abs(n.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),_n.crossVectors(n,Gt)),_n.normalize(),Yi.crossVectors(Gt,_n),r[0]=_n.x,r[4]=Yi.x,r[8]=Gt.x,r[1]=_n.y,r[5]=Yi.y,r[9]=Gt.y,r[2]=_n.z,r[6]=Yi.z,r[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],m=n[2],v=n[6],g=n[10],d=n[14],M=n[3],S=n[7],x=n[11],L=n[15],A=r[0],E=r[4],P=r[8],y=r[12],b=r[1],I=r[5],B=r[9],w=r[13],_=r[2],T=r[6],R=r[10],U=r[14],N=r[3],z=r[7],V=r[11],Q=r[15];return s[0]=a*A+o*b+l*_+c*N,s[4]=a*E+o*I+l*T+c*z,s[8]=a*P+o*B+l*R+c*V,s[12]=a*y+o*w+l*U+c*Q,s[1]=u*A+h*b+f*_+p*N,s[5]=u*E+h*I+f*T+p*z,s[9]=u*P+h*B+f*R+p*V,s[13]=u*y+h*w+f*U+p*Q,s[2]=m*A+v*b+g*_+d*N,s[6]=m*E+v*I+g*T+d*z,s[10]=m*P+v*B+g*R+d*V,s[14]=m*y+v*w+g*U+d*Q,s[3]=M*A+S*b+x*_+L*N,s[7]=M*E+S*I+x*T+L*z,s[11]=M*P+S*B+x*R+L*V,s[15]=M*y+S*w+x*U+L*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],m=e[3],v=e[7],g=e[11],d=e[15];return m*(+s*l*h-r*c*h-s*o*f+n*c*f+r*o*p-n*l*p)+v*(+t*l*p-t*c*f+s*a*f-r*a*p+r*c*u-s*l*u)+g*(+t*c*h-t*o*p-s*a*h+n*a*p+s*o*u-n*c*u)+d*(-r*o*u-t*l*h+t*o*f+r*a*h-n*a*f+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],m=e[12],v=e[13],g=e[14],d=e[15],M=h*g*c-v*f*c+v*l*p-o*g*p-h*l*d+o*f*d,S=m*f*c-u*g*c-m*l*p+a*g*p+u*l*d-a*f*d,x=u*v*c-m*h*c+m*o*p-a*v*p-u*o*d+a*h*d,L=m*h*l-u*v*l-m*o*f+a*v*f+u*o*g-a*h*g,A=t*M+n*S+r*x+s*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/A;return e[0]=M*E,e[1]=(v*f*s-h*g*s-v*r*p+n*g*p+h*r*d-n*f*d)*E,e[2]=(o*g*s-v*l*s+v*r*c-n*g*c-o*r*d+n*l*d)*E,e[3]=(h*l*s-o*f*s-h*r*c+n*f*c+o*r*p-n*l*p)*E,e[4]=S*E,e[5]=(u*g*s-m*f*s+m*r*p-t*g*p-u*r*d+t*f*d)*E,e[6]=(m*l*s-a*g*s-m*r*c+t*g*c+a*r*d-t*l*d)*E,e[7]=(a*f*s-u*l*s+u*r*c-t*f*c-a*r*p+t*l*p)*E,e[8]=x*E,e[9]=(m*h*s-u*v*s-m*n*p+t*v*p+u*n*d-t*h*d)*E,e[10]=(a*v*s-m*o*s+m*n*c-t*v*c-a*n*d+t*o*d)*E,e[11]=(u*o*s-a*h*s-u*n*c+t*h*c+a*n*p-t*o*p)*E,e[12]=L*E,e[13]=(u*v*r-m*h*r+m*n*f-t*v*f-u*n*g+t*h*g)*E,e[14]=(m*o*r-a*v*r-m*n*l+t*v*l+a*n*g-t*o*g)*E,e[15]=(a*h*r-u*o*r+u*n*l-t*h*l-a*n*f+t*o*f)*E,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,f=s*c,p=s*u,m=s*h,v=a*u,g=a*h,d=o*h,M=l*c,S=l*u,x=l*h,L=n.x,A=n.y,E=n.z;return r[0]=(1-(v+d))*L,r[1]=(p+x)*L,r[2]=(m-S)*L,r[3]=0,r[4]=(p-x)*A,r[5]=(1-(f+d))*A,r[6]=(g+M)*A,r[7]=0,r[8]=(m+S)*E,r[9]=(g-M)*E,r[10]=(1-(f+v))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=jn.set(r[0],r[1],r[2]).length();const a=jn.set(r[4],r[5],r[6]).length(),o=jn.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Jt.copy(this);const c=1/s,u=1/a,h=1/o;return Jt.elements[0]*=c,Jt.elements[1]*=c,Jt.elements[2]*=c,Jt.elements[4]*=u,Jt.elements[5]*=u,Jt.elements[6]*=u,Jt.elements[8]*=h,Jt.elements[9]*=h,Jt.elements[10]*=h,t.setFromRotationMatrix(Jt),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=2e3,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(n-r),f=(t+e)/(t-e),p=(n+r)/(n-r);let m,v;if(l)m=s/(a-s),v=a*s/(a-s);else if(o===2e3)m=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===2001)m=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=2e3,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),p=-(n+r)/(n-r);let m,v;if(l)m=1/(a-s),v=a/(a-s);else if(o===2e3)m=-2/(a-s),v=-(a+s)/(a-s);else if(o===2001)m=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const jn=new H,Jt=new at,el=new H(0,0,0),tl=new H(1,1,1),_n=new H,Yi=new H,Gt=new H,Os=new at,zs=new Xt;class Nt{constructor(e=0,t=0,n=0,r=Nt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Os.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Os,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zs.setFromEuler(this),this.setFromQuaternion(zs,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nt.DEFAULT_ORDER="XYZ";class Ga{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let nl=0;const ks=new H,Zn=new Xt,cn=new at,ji=new H,_i=new H,il=new H,rl=new Xt,Gs=new H(1,0,0),Vs=new H(0,1,0),Hs=new H(0,0,1),Ws={type:"added"},sl={type:"removed"},Kn={type:"childadded",child:null},Nr={type:"childremoved",child:null};class Rt extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nl++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rt.DEFAULT_UP.clone();const e=new H,t=new Nt,n=new Xt,r=new H(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new at},normalMatrix:{value:new je}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=Rt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zn.setFromAxisAngle(e,t),this.quaternion.multiply(Zn),this}rotateOnWorldAxis(e,t){return Zn.setFromAxisAngle(e,t),this.quaternion.premultiply(Zn),this}rotateX(e){return this.rotateOnAxis(Gs,e)}rotateY(e){return this.rotateOnAxis(Vs,e)}rotateZ(e){return this.rotateOnAxis(Hs,e)}translateOnAxis(e,t){return ks.copy(e).applyQuaternion(this.quaternion),this.position.add(ks.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gs,e)}translateY(e){return this.translateOnAxis(Vs,e)}translateZ(e){return this.translateOnAxis(Hs,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ji.copy(e):ji.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),_i.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cn.lookAt(_i,ji,this.up):cn.lookAt(ji,_i,this.up),this.quaternion.setFromRotationMatrix(cn),r&&(cn.extractRotation(r.matrixWorld),Zn.setFromRotationMatrix(cn),this.quaternion.premultiply(Zn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ws),Kn.child=e,this.dispatchEvent(Kn),Kn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sl),Nr.child=e,this.dispatchEvent(Nr),Nr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ws),Kn.child=e,this.dispatchEvent(Kn),Kn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_i,e,il),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_i,rl,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=r,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Rt.DEFAULT_UP=new H(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $t=new H,un=new H,Br=new H,hn=new H,Jn=new H,$n=new H,Xs=new H,Or=new H,zr=new H,kr=new H,Gr=new gt,Vr=new gt,Hr=new gt;class Qt{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),$t.subVectors(e,t),r.cross($t);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){$t.subVectors(r,t),un.subVectors(n,t),Br.subVectors(e,t);const a=$t.dot($t),o=$t.dot(un),l=$t.dot(Br),c=un.dot(un),u=un.dot(Br),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const f=1/h,p=(c*l-o*u)*f,m=(a*u-o*l)*f;return s.set(1-p-m,m,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,hn)===null?!1:hn.x>=0&&hn.y>=0&&hn.x+hn.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,hn.x),l.addScaledVector(a,hn.y),l.addScaledVector(o,hn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Gr.setScalar(0),Vr.setScalar(0),Hr.setScalar(0),Gr.fromBufferAttribute(e,t),Vr.fromBufferAttribute(e,n),Hr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Gr,s.x),a.addScaledVector(Vr,s.y),a.addScaledVector(Hr,s.z),a}static isFrontFacing(e,t,n,r){return $t.subVectors(n,t),un.subVectors(e,t),$t.cross(un).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $t.subVectors(this.c,this.b),un.subVectors(this.a,this.b),$t.cross(un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Qt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Qt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Qt.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Qt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Qt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;Jn.subVectors(r,n),$n.subVectors(s,n),Or.subVectors(e,n);const l=Jn.dot(Or),c=$n.dot(Or);if(l<=0&&c<=0)return t.copy(n);zr.subVectors(e,r);const u=Jn.dot(zr),h=$n.dot(zr);if(u>=0&&h<=u)return t.copy(r);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Jn,a);kr.subVectors(e,s);const p=Jn.dot(kr),m=$n.dot(kr);if(m>=0&&p<=m)return t.copy(s);const v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector($n,o);const g=u*m-p*h;if(g<=0&&h-u>=0&&p-m>=0)return Xs.subVectors(s,r),o=(h-u)/(h-u+(p-m)),t.copy(r).addScaledVector(Xs,o);const d=1/(g+v+f);return a=v*d,o=f*d,t.copy(n).addScaledVector(Jn,a).addScaledVector($n,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Va={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mn={h:0,s:0,l:0},Zi={h:0,s:0,l:0};function Wr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ze{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=st.workingColorSpace){if(e=hs(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Wr(a,s,e+1/3),this.g=Wr(a,s,e),this.b=Wr(a,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=Ct){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){const n=Va[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pn(e.r),this.g=pn(e.g),this.b=pn(e.b),this}copyLinearToSRGB(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return st.workingToColorSpace(Dt.copy(this),e),Math.round(Je(Dt.r*255,0,255))*65536+Math.round(Je(Dt.g*255,0,255))*256+Math.round(Je(Dt.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Dt.copy(this),t);const n=Dt.r,r=Dt.g,s=Dt.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=Ct){st.workingToColorSpace(Dt.copy(this),e);const t=Dt.r,n=Dt.g,r=Dt.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Mn),this.setHSL(Mn.h+e,Mn.s+t,Mn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mn),e.getHSL(Zi);const n=wi(Mn.h,Zi.h,t),r=wi(Mn.s,Zi.s,t),s=wi(Mn.l,Zi.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dt=new ze;ze.NAMES=Va;let al=0;class Gn extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:al++}),this.uuid=zn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Fn extends Gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const St=new H,Ki=new Te;let ol=0;class Ot{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ol++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ki.fromBufferAttribute(this,t),Ki.applyMatrix3(e),this.setXY(t,Ki.x,Ki.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=It(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),r=It(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),r=It(r,this.array),s=It(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}}class Ha extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Wa extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ke extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ll=0;const jt=new at,Xr=new Rt,Qn=new H,Vt=new kn,Mi=new kn,wt=new H;class Mt extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ll++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(za(e)?Wa:Ha)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jt.makeRotationFromQuaternion(e),this.applyMatrix4(jt),this}rotateX(e){return jt.makeRotationX(e),this.applyMatrix4(jt),this}rotateY(e){return jt.makeRotationY(e),this.applyMatrix4(jt),this}rotateZ(e){return jt.makeRotationZ(e),this.applyMatrix4(jt),this}translate(e,t,n){return jt.makeTranslation(e,t,n),this.applyMatrix4(jt),this}scale(e,t,n){return jt.makeScale(e,t,n),this.applyMatrix4(jt),this}lookAt(e){return Xr.lookAt(e),Xr.updateMatrix(),this.applyMatrix4(Xr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qn).negate(),this.translate(Qn.x,Qn.y,Qn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Vt.setFromBufferAttribute(s),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,Vt.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,Vt.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(Vt.min),this.boundingBox.expandByPoint(Vt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const n=this.boundingSphere.center;if(Vt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Mi.setFromBufferAttribute(o),this.morphTargetsRelative?(wt.addVectors(Vt.min,Mi.min),Vt.expandByPoint(wt),wt.addVectors(Vt.max,Mi.max),Vt.expandByPoint(wt)):(Vt.expandByPoint(Mi.min),Vt.expandByPoint(Mi.max))}Vt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)wt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(wt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)wt.fromBufferAttribute(o,c),l&&(Qn.fromBufferAttribute(e,c),wt.add(Qn)),r=Math.max(r,n.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new H,l[P]=new H;const c=new H,u=new H,h=new H,f=new Te,p=new Te,m=new Te,v=new H,g=new H;function d(P,y,b){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,y),h.fromBufferAttribute(n,b),f.fromBufferAttribute(s,P),p.fromBufferAttribute(s,y),m.fromBufferAttribute(s,b),u.sub(c),h.sub(c),p.sub(f),m.sub(f);const I=1/(p.x*m.y-m.x*p.y);isFinite(I)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-p.y).multiplyScalar(I),g.copy(h).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(I),o[P].add(v),o[y].add(v),o[b].add(v),l[P].add(g),l[y].add(g),l[b].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,y=M.length;P<y;++P){const b=M[P],I=b.start,B=b.count;for(let w=I,_=I+B;w<_;w+=3)d(e.getX(w+0),e.getX(w+1),e.getX(w+2))}const S=new H,x=new H,L=new H,A=new H;function E(P){L.fromBufferAttribute(r,P),A.copy(L);const y=o[P];S.copy(y),S.sub(L.multiplyScalar(L.dot(y))).normalize(),x.crossVectors(A,y);const I=x.dot(l[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,I)}for(let P=0,y=M.length;P<y;++P){const b=M[P],I=b.start,B=b.count;for(let w=I,_=I+B;w<_;w+=3)E(e.getX(w+0)),E(e.getX(w+1)),E(e.getX(w+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const r=new H,s=new H,a=new H,o=new H,l=new H,c=new H,u=new H,h=new H;if(e)for(let f=0,p=e.count;f<p;f+=3){const m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let p=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*u;for(let d=0;d<u;d++)f[m++]=c[p++]}return new Ot(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Mt,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qs=new at,An=new Qo,Ji=new Bi,Ys=new H,$i=new H,Qi=new H,er=new H,qr=new H,tr=new H,js=new H,nr=new H;class bt extends Rt{constructor(e=new Mt,t=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){tr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(qr.fromBufferAttribute(h,e),a?tr.addScaledVector(qr,u):tr.addScaledVector(qr.sub(t),u))}t.add(tr)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ji.copy(n.boundingSphere),Ji.applyMatrix4(s),An.copy(e.ray).recast(e.near),!(Ji.containsPoint(An.origin)===!1&&(An.intersectSphere(Ji,Ys)===null||An.origin.distanceToSquared(Ys)>(e.far-e.near)**2))&&(qs.copy(s).invert(),An.copy(e.ray).applyMatrix4(qs),!(n.boundingBox!==null&&An.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,An)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){const g=f[m],d=a[g.materialIndex],M=Math.max(g.start,p.start),S=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let x=M,L=S;x<L;x+=3){const A=o.getX(x),E=o.getX(x+1),P=o.getX(x+2);r=ir(this,d,e,n,c,u,h,A,E,P),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=m,d=v;g<d;g+=3){const M=o.getX(g),S=o.getX(g+1),x=o.getX(g+2);r=ir(this,a,e,n,c,u,h,M,S,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){const g=f[m],d=a[g.materialIndex],M=Math.max(g.start,p.start),S=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let x=M,L=S;x<L;x+=3){const A=x,E=x+1,P=x+2;r=ir(this,d,e,n,c,u,h,A,E,P),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=m,d=v;g<d;g+=3){const M=g,S=g+1,x=g+2;r=ir(this,a,e,n,c,u,h,M,S,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function cl(i,e,t,n,r,s,a,o){let l;if(e.side===1?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===0,o),l===null)return null;nr.copy(o),nr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(nr);return c<t.near||c>t.far?null:{distance:c,point:nr.clone(),object:i}}function ir(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,$i),i.getVertexPosition(l,Qi),i.getVertexPosition(c,er);const u=cl(i,e,t,n,$i,Qi,er,js);if(u){const h=new H;Qt.getBarycoord(js,$i,Qi,er,h),r&&(u.uv=Qt.getInterpolatedAttribute(r,o,l,c,h,new Te)),s&&(u.uv1=Qt.getInterpolatedAttribute(s,o,l,c,h,new Te)),a&&(u.normal=Qt.getInterpolatedAttribute(a,o,l,c,h,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new H,materialIndex:0};Qt.getNormal($i,Qi,er,f.normal),u.face=f,u.barycoord=h}return u}class Vn extends Mt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let f=0,p=0;m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,r,a,2),m("x","z","y",1,-1,e,n,-t,r,a,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(h,2));function m(v,g,d,M,S,x,L,A,E,P,y){const b=x/E,I=L/P,B=x/2,w=L/2,_=A/2,T=E+1,R=P+1;let U=0,N=0;const z=new H;for(let V=0;V<R;V++){const Q=V*I-w;for(let Z=0;Z<T;Z++){const ae=Z*b-B;z[v]=ae*M,z[g]=Q*S,z[d]=_,c.push(z.x,z.y,z.z),z[v]=0,z[g]=0,z[d]=A>0?1:-1,u.push(z.x,z.y,z.z),h.push(Z/E),h.push(1-V/P),U+=1}}for(let V=0;V<P;V++)for(let Q=0;Q<E;Q++){const Z=f+Q+T*V,ae=f+Q+T*(V+1),fe=f+(Q+1)+T*(V+1),ve=f+(Q+1)+T*V;l.push(Z,ae,ve),l.push(ae,fe,ve),N+=6}o.addGroup(p,N,y),p+=N,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ui(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Ft(i){const e={};for(let t=0;t<i.length;t++){const n=ui(i[t]);for(const r in n)e[r]=n[r]}return e}function ul(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xa(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const qa={clone:ui,merge:Ft};var hl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zt extends Gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hl,this.fragmentShader=fl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ui(e.uniforms),this.uniformsGroups=ul(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}let Ya=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};const yn=new H,Zs=new Te,Ks=new Te;class Ht extends Ya{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Li*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ti*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Li*2*Math.atan(Math.tan(Ti*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yn.x,yn.y).multiplyScalar(-e/yn.z),yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yn.x,yn.y).multiplyScalar(-e/yn.z)}getViewSize(e,t){return this.getViewBounds(e,Zs,Ks),t.subVectors(Ks,Zs)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ti*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ei=-90,ti=1;class ja extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ht(ei,ti,e,t);r.layers=this.layers,this.add(r);const s=new Ht(ei,ti,e,t);s.layers=this.layers,this.add(s);const a=new Ht(ei,ti,e,t);a.layers=this.layers,this.add(a);const o=new Ht(ei,ti,e,t);o.layers=this.layers,this.add(o);const l=new Ht(ei,ti,e,t);l.layers=this.layers,this.add(l);const c=new Ht(ei,ti,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Za extends Pt{constructor(e=[],t=301,n,r,s,a,o,l,c,u){super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ka extends Wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Za(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Vn(5,5,5),s=new Zt({name:"CubemapFromEquirect",uniforms:ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;const a=new bt(r,s),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new ja(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}class rr extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dl={type:"move"};class Yr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),d=this._getHandJoint(c,v);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dl)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new rr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class ds{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ze(e),this.density=t}clone(){return new ds(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class pl extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nt,this.environmentIntensity=1,this.environmentRotation=new Nt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ja extends Pt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=1003,u=1003,h,f){super(null,a,o,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Js extends Ot{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ni=new at,$s=new at,sr=[],Qs=new kn,ml=new at,yi=new bt,Si=new Bi;class $a extends bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Js(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,ml)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ni),Qs.copy(e.boundingBox).applyMatrix4(ni),this.boundingBox.union(Qs)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ni),Si.copy(e.boundingSphere).applyMatrix4(ni),this.boundingSphere.union(Si)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(yi.geometry=this.geometry,yi.material=this.material,yi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Si.copy(this.boundingSphere),Si.applyMatrix4(n),e.ray.intersectsSphere(Si)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ni),$s.multiplyMatrices(n,ni),yi.matrixWorld=$s,yi.raycast(e,sr);for(let a=0,o=sr.length;a<o;a++){const l=sr[a];l.instanceId=s,l.object=this,t.push(l)}sr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ja(new Float32Array(r*this.count),r,this.count,1028,1015));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const jr=new H,gl=new H,xl=new je;let Sn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=jr.subVectors(n,t).cross(gl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(jr),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||xl.getNormalMatrix(e),r=this.coplanarPoint(jr).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}};const Rn=new Bi,vl=new Te(.5,.5),ar=new H;class ps{constructor(e=new Sn,t=new Sn,n=new Sn,r=new Sn,s=new Sn,a=new Sn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],p=s[7],m=s[8],v=s[9],g=s[10],d=s[11],M=s[12],S=s[13],x=s[14],L=s[15];if(r[0].setComponents(c-a,p-u,d-m,L-M).normalize(),r[1].setComponents(c+a,p+u,d+m,L+M).normalize(),r[2].setComponents(c+o,p+h,d+v,L+S).normalize(),r[3].setComponents(c-o,p-h,d-v,L-S).normalize(),n)r[4].setComponents(l,f,g,x).normalize(),r[5].setComponents(c-l,p-f,d-g,L-x).normalize();else if(r[4].setComponents(c-l,p-f,d-g,L-x).normalize(),t===2e3)r[5].setComponents(c+l,p+f,d+g,L+x).normalize();else if(t===2001)r[5].setComponents(l,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rn)}intersectsSprite(e){Rn.center.set(0,0,0);const t=vl.distanceTo(e.center);return Rn.radius=.7071067811865476+t,Rn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rn)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(ar.x=r.normal.x>0?e.max.x:e.min.x,ar.y=r.normal.y>0?e.max.y:e.min.y,ar.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ar)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Nn extends Pt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ms extends Pt{constructor(e,t,n=1014,r,s,a,o=1003,l=1003,c,u=1026,h=1){if(u!==1026&&u!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Qa extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class gs extends Mt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new H,u=new Te;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const p=n+h/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class li extends Mt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],p=[];let m=0;const v=[],g=n/2;let d=0;M(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(p,2));function M(){const x=new H,L=new H;let A=0;const E=(t-e)/n;for(let P=0;P<=s;P++){const y=[],b=P/s,I=b*(t-e)+e;for(let B=0;B<=r;B++){const w=B/r,_=w*l+o,T=Math.sin(_),R=Math.cos(_);L.x=I*T,L.y=-b*n+g,L.z=I*R,h.push(L.x,L.y,L.z),x.set(T,E,R).normalize(),f.push(x.x,x.y,x.z),p.push(w,1-b),y.push(m++)}v.push(y)}for(let P=0;P<r;P++)for(let y=0;y<s;y++){const b=v[y][P],I=v[y+1][P],B=v[y+1][P+1],w=v[y][P+1];(e>0||y!==0)&&(u.push(b,I,w),A+=3),(t>0||y!==s-1)&&(u.push(I,B,w),A+=3)}c.addGroup(d,A,0),d+=A}function S(x){const L=m,A=new Te,E=new H;let P=0;const y=x===!0?e:t,b=x===!0?1:-1;for(let B=1;B<=r;B++)h.push(0,g*b,0),f.push(0,b,0),p.push(.5,.5),m++;const I=m;for(let B=0;B<=r;B++){const _=B/r*l+o,T=Math.cos(_),R=Math.sin(_);E.x=y*R,E.y=g*b,E.z=y*T,h.push(E.x,E.y,E.z),f.push(0,b,0),A.x=T*.5+.5,A.y=R*.5*b+.5,p.push(A.x,A.y),m++}for(let B=0;B<r;B++){const w=L+B,_=I+B;x===!0?u.push(_,_+1,w):u.push(_+1,_,w),P+=3}c.addGroup(d,P,x===!0?1:2),d+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xs extends Mt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],a=[];o(r),c(n),u(),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(s.slice(),3)),this.setAttribute("uv",new Ke(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const S=new H,x=new H,L=new H;for(let A=0;A<t.length;A+=3)p(t[A+0],S),p(t[A+1],x),p(t[A+2],L),l(S,x,L,M)}function l(M,S,x,L){const A=L+1,E=[];for(let P=0;P<=A;P++){E[P]=[];const y=M.clone().lerp(x,P/A),b=S.clone().lerp(x,P/A),I=A-P;for(let B=0;B<=I;B++)B===0&&P===A?E[P][B]=y:E[P][B]=y.clone().lerp(b,B/I)}for(let P=0;P<A;P++)for(let y=0;y<2*(A-P)-1;y++){const b=Math.floor(y/2);y%2===0?(f(E[P][b+1]),f(E[P+1][b]),f(E[P][b])):(f(E[P][b+1]),f(E[P+1][b+1]),f(E[P+1][b]))}}function c(M){const S=new H;for(let x=0;x<s.length;x+=3)S.x=s[x+0],S.y=s[x+1],S.z=s[x+2],S.normalize().multiplyScalar(M),s[x+0]=S.x,s[x+1]=S.y,s[x+2]=S.z}function u(){const M=new H;for(let S=0;S<s.length;S+=3){M.x=s[S+0],M.y=s[S+1],M.z=s[S+2];const x=g(M)/2/Math.PI+.5,L=d(M)/Math.PI+.5;a.push(x,1-L)}m(),h()}function h(){for(let M=0;M<a.length;M+=6){const S=a[M+0],x=a[M+2],L=a[M+4],A=Math.max(S,x,L),E=Math.min(S,x,L);A>.9&&E<.1&&(S<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),L<.2&&(a[M+4]+=1))}}function f(M){s.push(M.x,M.y,M.z)}function p(M,S){const x=M*3;S.x=e[x+0],S.y=e[x+1],S.z=e[x+2]}function m(){const M=new H,S=new H,x=new H,L=new H,A=new Te,E=new Te,P=new Te;for(let y=0,b=0;y<s.length;y+=9,b+=6){M.set(s[y+0],s[y+1],s[y+2]),S.set(s[y+3],s[y+4],s[y+5]),x.set(s[y+6],s[y+7],s[y+8]),A.set(a[b+0],a[b+1]),E.set(a[b+2],a[b+3]),P.set(a[b+4],a[b+5]),L.copy(M).add(S).add(x).divideScalar(3);const I=g(L);v(A,b+0,M,I),v(E,b+2,S,I),v(P,b+4,x,I)}}function v(M,S,x,L){L<0&&M.x===1&&(a[S]=M.x-1),x.x===0&&x.z===0&&(a[S]=L/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xs(e.vertices,e.indices,e.radius,e.details)}}class sn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);const u=n[r],f=n[r+1]-u,p=(a-u)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Te:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new H,r=[],s=[],a=[],o=new H,l=new at;for(let p=0;p<=e;p++){const m=p/e;r[p]=this.getTangentAt(m,new H)}s[0]=new H,a[0]=new H;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Je(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Je(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class vs extends sn{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Te){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class _l extends vs{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function _s(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,h){let f=(a-s)/c-(o-s)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,p*=u,r(a,o,f,p)},calc:function(s){const a=s*s,o=a*s;return i+e*s+t*a+n*o}}}const or=new H,Zr=new _s,Kr=new _s,Jr=new _s;class eo extends sn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){const n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(or.subVectors(r[0],r[1]).add(r[0]),c=or);const h=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(or.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=or),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(u),p);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Zr.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,v,g),Kr.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,v,g),Jr.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(Zr.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Kr.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Jr.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Zr.calc(l),Kr.calc(l),Jr.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ea(i,e,t,n,r){const s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function Ml(i,e){const t=1-i;return t*t*e}function yl(i,e){return 2*(1-i)*i*e}function Sl(i,e){return i*i*e}function Ai(i,e,t,n){return Ml(i,e)+yl(i,t)+Sl(i,n)}function bl(i,e){const t=1-i;return t*t*t*e}function El(i,e){const t=1-i;return 3*t*t*i*e}function Tl(i,e){return 3*(1-i)*i*i*e}function wl(i,e){return i*i*i*e}function Ri(i,e,t,n,r){return bl(i,e)+El(i,t)+Tl(i,n)+wl(i,r)}class to extends sn{constructor(e=new Te,t=new Te,n=new Te,r=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Te){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ri(e,r.x,s.x,a.x,o.x),Ri(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Al extends sn{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ri(e,r.x,s.x,a.x,o.x),Ri(e,r.y,s.y,a.y,o.y),Ri(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class no extends sn{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Rl extends sn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class io extends sn{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Ai(e,r.x,s.x,a.x),Ai(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cl extends sn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Ai(e,r.x,s.x,a.x),Ai(e,r.y,s.y,a.y),Ai(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ro extends sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){const n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return n.set(ea(o,l.x,c.x,u.x,h.x),ea(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new Te().fromArray(r))}return this}}var ta=Object.freeze({__proto__:null,ArcCurve:_l,CatmullRomCurve3:eo,CubicBezierCurve:to,CubicBezierCurve3:Al,EllipseCurve:vs,LineCurve:no,LineCurve3:Rl,QuadraticBezierCurve:io,QuadraticBezierCurve3:Cl,SplineCurve:ro});class Pl extends sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ta[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new ta[r.type]().fromJSON(r))}return this}}class na extends Pl{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new no(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new io(this.currentPoint.clone(),new Te(e,t),new Te(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){const o=new to(this.currentPoint.clone(),new Te(e,t),new Te(n,r),new Te(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new ro(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){const c=new vs(e,t,n,r,s,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class so extends na{constructor(e){super(e),this.uuid=zn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new na().fromJSON(r))}return this}}function Ll(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=ao(i,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=Nl(i,e,s,t)),i.length>80*t){o=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=t;f<r;f+=t){const p=i[f],m=i[f+1];p<o&&(o=p),m<l&&(l=m),p>u&&(u=p),m>h&&(h=m)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Ii(s,a,t,o,l,c,0),a}function ao(i,e,t,n,r){let s;if(r===Yl(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=ia(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=ia(a/n|0,i[a],i[a+1],s);return s&&hi(s,s.next)&&(Ni(s),s=s.next),s}function Bn(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(hi(t,t.next)||_t(t.prev,t,t.next)===0)){if(Ni(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ii(i,e,t,n,r,s,a){if(!i)return;!a&&s&&Gl(i,n,r,s);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?Ul(i,n,r,s):Dl(i)){e.push(l.i,i.i,c.i),Ni(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Il(Bn(i),e),Ii(i,e,t,n,r,s,2)):a===2&&Fl(i,e,t,n,r,s):Ii(Bn(i),e,t,n,r,s,1);break}}}function Dl(i){const e=i.prev,t=i,n=i.next;if(_t(e,t,n)>=0)return!1;const r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(r,s,a),h=Math.min(o,l,c),f=Math.max(r,s,a),p=Math.max(o,l,c);let m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=p&&bi(r,o,s,l,a,c,m.x,m.y)&&_t(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ul(i,e,t,n){const r=i.prev,s=i,a=i.next;if(_t(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,u=r.y,h=s.y,f=a.y,p=Math.min(o,l,c),m=Math.min(u,h,f),v=Math.max(o,l,c),g=Math.max(u,h,f),d=as(p,m,e,t,n),M=as(v,g,e,t,n);let S=i.prevZ,x=i.nextZ;for(;S&&S.z>=d&&x&&x.z<=M;){if(S.x>=p&&S.x<=v&&S.y>=m&&S.y<=g&&S!==r&&S!==a&&bi(o,u,l,h,c,f,S.x,S.y)&&_t(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=p&&x.x<=v&&x.y>=m&&x.y<=g&&x!==r&&x!==a&&bi(o,u,l,h,c,f,x.x,x.y)&&_t(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=d;){if(S.x>=p&&S.x<=v&&S.y>=m&&S.y<=g&&S!==r&&S!==a&&bi(o,u,l,h,c,f,S.x,S.y)&&_t(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=M;){if(x.x>=p&&x.x<=v&&x.y>=m&&x.y<=g&&x!==r&&x!==a&&bi(o,u,l,h,c,f,x.x,x.y)&&_t(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Il(i,e){let t=i;do{const n=t.prev,r=t.next.next;!hi(n,r)&&lo(n,t,t.next,r)&&Fi(n,r)&&Fi(r,n)&&(e.push(n.i,t.i,r.i),Ni(t),Ni(t.next),t=i=r),t=t.next}while(t!==i);return Bn(t)}function Fl(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Wl(a,o)){let l=co(a,o);a=Bn(a,a.next),l=Bn(l,l.next),Ii(a,e,t,n,r,s,0),Ii(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Nl(i,e,t,n){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,c=ao(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Hl(c))}r.sort(Bl);for(let s=0;s<r.length;s++)t=Ol(r[s],t);return t}function Bl(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Ol(i,e){const t=zl(i,e);if(!t)return e;const n=co(t,i);return Bn(n,n.next),Bn(t,t.next)}function zl(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,a;if(hi(i,t))return t;do{if(hi(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&oo(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){const h=Math.abs(r-t.y)/(n-t.x);Fi(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&kl(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function kl(i,e){return _t(i.prev,i,e.prev)<0&&_t(e.next,i,i.next)<0}function Gl(i,e,t,n){let r=i;do r.z===0&&(r.z=as(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Vl(r)}function Vl(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function as(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Hl(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function oo(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function bi(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&oo(i,e,t,n,r,s,a,o)}function Wl(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Xl(i,e)&&(Fi(i,e)&&Fi(e,i)&&ql(i,e)&&(_t(i.prev,i,e.prev)||_t(i,e.prev,e))||hi(i,e)&&_t(i.prev,i,i.next)>0&&_t(e.prev,e,e.next)>0)}function _t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function hi(i,e){return i.x===e.x&&i.y===e.y}function lo(i,e,t,n){const r=cr(_t(i,e,t)),s=cr(_t(i,e,n)),a=cr(_t(t,n,i)),o=cr(_t(t,n,e));return!!(r!==s&&a!==o||r===0&&lr(i,t,e)||s===0&&lr(i,n,e)||a===0&&lr(t,i,n)||o===0&&lr(t,e,n))}function lr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function cr(i){return i>0?1:i<0?-1:0}function Xl(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&lo(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Fi(i,e){return _t(i.prev,i,i.next)<0?_t(i,e,i.next)>=0&&_t(i,i.prev,e)>=0:_t(i,e,i.prev)<0||_t(i,i.next,e)<0}function ql(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function co(i,e){const t=os(i.i,i.x,i.y),n=os(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function ia(i,e,t,n){const r=os(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ni(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function os(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yl(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}class jl{static triangulate(e,t,n=2){return Ll(e,t,n)}}class Ci{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return Ci.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];ra(e),sa(n,e);let a=e.length;t.forEach(ra);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,sa(n,t[l]);const o=jl.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function ra(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function sa(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ms extends xs{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ms(e.radius,e.detail)}}class rn extends Mt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,h=e/o,f=t/l,p=[],m=[],v=[],g=[];for(let d=0;d<u;d++){const M=d*f-a;for(let S=0;S<c;S++){const x=S*h-s;m.push(x,-M,0),v.push(0,0,1),g.push(S/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<o;M++){const S=M+c*d,x=M+c*(d+1),L=M+1+c*(d+1),A=M+1+c*d;p.push(S,x,A),p.push(x,L,A)}this.setIndex(p),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rn(e.width,e.height,e.widthSegments,e.heightSegments)}}class ys extends Mt{constructor(e=new so([new Te(0,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],s=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(s,3)),this.setAttribute("uv",new Ke(a,2));function c(u){const h=r.length/3,f=u.extractPoints(t);let p=f.shape;const m=f.holes;Ci.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,d=m.length;g<d;g++){const M=m[g];Ci.isClockWise(M)===!0&&(m[g]=M.reverse())}const v=Ci.triangulateShape(p,m);for(let g=0,d=m.length;g<d;g++){const M=m[g];p=p.concat(M)}for(let g=0,d=p.length;g<d;g++){const M=p[g];r.push(M.x,M.y,0),s.push(0,0,1),a.push(M.x,M.y)}for(let g=0,d=v.length;g<d;g++){const M=v[g],S=M[0]+h,x=M[1]+h,L=M[2]+h;n.push(S,x,L),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Zl(t,e)}static fromJSON(e,t){const n=[];for(let r=0,s=e.shapes.length;r<s;r++){const a=t[e.shapes[r]];n.push(a)}return new ys(n,e.curveSegments)}}function Zl(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class fi extends Mt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new H,f=new H,p=[],m=[],v=[],g=[];for(let d=0;d<=n;d++){const M=[],S=d/n;let x=0;d===0&&a===0?x=.5/t:d===n&&l===Math.PI&&(x=-.5/t);for(let L=0;L<=t;L++){const A=L/t;h.x=-e*Math.cos(r+A*s)*Math.sin(a+S*o),h.y=e*Math.cos(a+S*o),h.z=e*Math.sin(r+A*s)*Math.sin(a+S*o),m.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(A+x,1-S),M.push(c++)}u.push(M)}for(let d=0;d<n;d++)for(let M=0;M<t;M++){const S=u[d][M+1],x=u[d][M],L=u[d+1][M],A=u[d+1][M+1];(d!==0||a>0)&&p.push(S,x,A),(d!==n-1||l<Math.PI)&&p.push(x,L,A)}this.setIndex(p),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ss extends Mt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const a=[],o=[],l=[],c=[],u=new H,h=new H,f=new H;for(let p=0;p<=n;p++)for(let m=0;m<=r;m++){const v=m/r*s,g=p/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),o.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(m/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=r;m++){const v=(r+1)*p+m-1,g=(r+1)*(p-1)+m-1,d=(r+1)*(p-1)+m,M=(r+1)*p+m;a.push(v,g,M),a.push(g,d,M)}this.setIndex(a),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ss(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Kl extends Gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class bn extends Gn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ze(16777215),this.specular=new ze(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class mn extends Gn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Jl extends Gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class $l extends Gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const $r={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Ql{constructor(e,t,n){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const p=c[h],m=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const ec=new Ql;class bs{constructor(e){this.manager=e!==void 0?e:ec,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}bs.DEFAULT_MATERIAL_NAME="__DEFAULT";const ii=new WeakMap;class tc extends bs{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=$r.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let h=ii.get(a);h===void 0&&(h=[],ii.set(a,h)),h.push({onLoad:t,onError:r})}return a}const o=Di("img");function l(){u(),t&&t(this);const h=ii.get(this)||[];for(let f=0;f<h.length;f++){const p=h[f];p.onLoad&&p.onLoad(this)}ii.delete(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),$r.remove(`image:${e}`);const f=ii.get(this)||[];for(let p=0;p<f.length;p++){const m=f[p];m.onError&&m.onError(h)}ii.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),$r.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class nc extends bs{constructor(e){super(e)}load(e,t,n,r){const s=new Pt,a=new tc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class uo extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ic extends uo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Qr=new at,aa=new H,oa=new H;class rc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;aa.setFromMatrixPosition(e.matrixWorld),t.position.copy(aa),oa.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(oa),t.updateMatrixWorld(),Qr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qr,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Sr extends Ya{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class sc extends rc{constructor(){super(new Sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ho extends uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new sc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ac extends Mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class oc extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function la(i,e,t,n){const r=lc(n);switch(t){case 1021:return i*e;case 1028:return i*e/r.components*r.byteLength;case 1029:return i*e/r.components*r.byteLength;case 1030:return i*e*2/r.components*r.byteLength;case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case 1023:return i*e*4/r.components*r.byteLength;case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 37496:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lc(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function fo(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function cc(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<h.length;p++){const m=h[f],v=h[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,h[f]=v)}h.length=f+1;for(let p=0,m=h.length;p<m;p++){const v=h[p];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var uc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hc=`#ifdef USE_ALPHAHASH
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
#endif`,fc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gc=`#ifdef USE_AOMAP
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
#endif`,xc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vc=`#ifdef USE_BATCHING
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
#endif`,_c=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bc=`#ifdef USE_IRIDESCENCE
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
#endif`,Ec=`#ifdef USE_BUMPMAP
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
#endif`,Tc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ac=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Uc=`#define PI 3.141592653589793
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
} // validated`,Ic=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fc=`vec3 transformedNormal = objectNormal;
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
#endif`,Nc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Oc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vc=`#ifdef USE_ENVMAP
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
#endif`,Hc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wc=`#ifdef USE_ENVMAP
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
#endif`,Xc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qc=`#ifdef USE_ENVMAP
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
#endif`,Yc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jc=`#ifdef USE_GRADIENTMAP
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
}`,$c=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tu=`uniform bool receiveShadow;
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
#endif`,nu=`#ifdef USE_ENVMAP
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
#endif`,iu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ru=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,su=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,au=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ou=`PhysicalMaterial material;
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
#endif`,lu=`struct PhysicalMaterial {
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
}`,cu=`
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
#endif`,uu=`#if defined( RE_IndirectDiffuse )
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
#endif`,hu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,du=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_u=`#if defined( USE_POINTS_UV )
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
#endif`,Mu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Su=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Eu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tu=`#ifdef USE_MORPHTARGETS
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
#endif`,wu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Au=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ru=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Du=`#ifdef USE_NORMALMAP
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
#endif`,Uu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Iu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ou=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ku=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ju=`float getShadowMask() {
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
}`,Zu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ku=`#ifdef USE_SKINNING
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
#endif`,Ju=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$u=`#ifdef USE_SKINNING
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
#endif`,Qu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,th=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ih=`#ifdef USE_TRANSMISSION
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
#endif`,rh=`#ifdef USE_TRANSMISSION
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
#endif`,sh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ah=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ch=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uh=`uniform sampler2D t2D;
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
}`,hh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fh=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ph=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mh=`#include <common>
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
}`,gh=`#if DEPTH_PACKING == 3200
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
}`,xh=`#define DISTANCE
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
}`,vh=`#define DISTANCE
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
}`,_h=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yh=`uniform float scale;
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
}`,Sh=`uniform vec3 diffuse;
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
}`,bh=`#include <common>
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
}`,Eh=`uniform vec3 diffuse;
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
}`,Th=`#define LAMBERT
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
}`,wh=`#define LAMBERT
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
}`,Ah=`#define MATCAP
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
}`,Rh=`#define MATCAP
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
}`,Ch=`#define NORMAL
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
}`,Ph=`#define NORMAL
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
}`,Lh=`#define PHONG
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
}`,Dh=`#define PHONG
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
}`,Uh=`#define STANDARD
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
}`,Ih=`#define STANDARD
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
}`,Fh=`#define TOON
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
}`,Nh=`#define TOON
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
}`,Bh=`uniform float size;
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
}`,Oh=`uniform vec3 diffuse;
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
}`,zh=`#include <common>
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
}`,kh=`uniform vec3 color;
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
}`,Gh=`uniform float rotation;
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
}`,Vh=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:uc,alphahash_pars_fragment:hc,alphamap_fragment:fc,alphamap_pars_fragment:dc,alphatest_fragment:pc,alphatest_pars_fragment:mc,aomap_fragment:gc,aomap_pars_fragment:xc,batching_pars_vertex:vc,batching_vertex:_c,begin_vertex:Mc,beginnormal_vertex:yc,bsdfs:Sc,iridescence_fragment:bc,bumpmap_pars_fragment:Ec,clipping_planes_fragment:Tc,clipping_planes_pars_fragment:wc,clipping_planes_pars_vertex:Ac,clipping_planes_vertex:Rc,color_fragment:Cc,color_pars_fragment:Pc,color_pars_vertex:Lc,color_vertex:Dc,common:Uc,cube_uv_reflection_fragment:Ic,defaultnormal_vertex:Fc,displacementmap_pars_vertex:Nc,displacementmap_vertex:Bc,emissivemap_fragment:Oc,emissivemap_pars_fragment:zc,colorspace_fragment:kc,colorspace_pars_fragment:Gc,envmap_fragment:Vc,envmap_common_pars_fragment:Hc,envmap_pars_fragment:Wc,envmap_pars_vertex:Xc,envmap_physical_pars_fragment:nu,envmap_vertex:qc,fog_vertex:Yc,fog_pars_vertex:jc,fog_fragment:Zc,fog_pars_fragment:Kc,gradientmap_pars_fragment:Jc,lightmap_pars_fragment:$c,lights_lambert_fragment:Qc,lights_lambert_pars_fragment:eu,lights_pars_begin:tu,lights_toon_fragment:iu,lights_toon_pars_fragment:ru,lights_phong_fragment:su,lights_phong_pars_fragment:au,lights_physical_fragment:ou,lights_physical_pars_fragment:lu,lights_fragment_begin:cu,lights_fragment_maps:uu,lights_fragment_end:hu,logdepthbuf_fragment:fu,logdepthbuf_pars_fragment:du,logdepthbuf_pars_vertex:pu,logdepthbuf_vertex:mu,map_fragment:gu,map_pars_fragment:xu,map_particle_fragment:vu,map_particle_pars_fragment:_u,metalnessmap_fragment:Mu,metalnessmap_pars_fragment:yu,morphinstance_vertex:Su,morphcolor_vertex:bu,morphnormal_vertex:Eu,morphtarget_pars_vertex:Tu,morphtarget_vertex:wu,normal_fragment_begin:Au,normal_fragment_maps:Ru,normal_pars_fragment:Cu,normal_pars_vertex:Pu,normal_vertex:Lu,normalmap_pars_fragment:Du,clearcoat_normal_fragment_begin:Uu,clearcoat_normal_fragment_maps:Iu,clearcoat_pars_fragment:Fu,iridescence_pars_fragment:Nu,opaque_fragment:Bu,packing:Ou,premultiplied_alpha_fragment:zu,project_vertex:ku,dithering_fragment:Gu,dithering_pars_fragment:Vu,roughnessmap_fragment:Hu,roughnessmap_pars_fragment:Wu,shadowmap_pars_fragment:Xu,shadowmap_pars_vertex:qu,shadowmap_vertex:Yu,shadowmask_pars_fragment:ju,skinbase_vertex:Zu,skinning_pars_vertex:Ku,skinning_vertex:Ju,skinnormal_vertex:$u,specularmap_fragment:Qu,specularmap_pars_fragment:eh,tonemapping_fragment:th,tonemapping_pars_fragment:nh,transmission_fragment:ih,transmission_pars_fragment:rh,uv_pars_fragment:sh,uv_pars_vertex:ah,uv_vertex:oh,worldpos_vertex:lh,background_vert:ch,background_frag:uh,backgroundCube_vert:hh,backgroundCube_frag:fh,cube_vert:dh,cube_frag:ph,depth_vert:mh,depth_frag:gh,distanceRGBA_vert:xh,distanceRGBA_frag:vh,equirect_vert:_h,equirect_frag:Mh,linedashed_vert:yh,linedashed_frag:Sh,meshbasic_vert:bh,meshbasic_frag:Eh,meshlambert_vert:Th,meshlambert_frag:wh,meshmatcap_vert:Ah,meshmatcap_frag:Rh,meshnormal_vert:Ch,meshnormal_frag:Ph,meshphong_vert:Lh,meshphong_frag:Dh,meshphysical_vert:Uh,meshphysical_frag:Ih,meshtoon_vert:Fh,meshtoon_frag:Nh,points_vert:Bh,points_frag:Oh,shadow_vert:zh,shadow_frag:kh,sprite_vert:Gh,sprite_frag:Vh},be={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},tn={basic:{uniforms:Ft([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Ft([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Ft([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Ft([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Ft([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Ft([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Ft([be.points,be.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Ft([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Ft([be.common,be.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Ft([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Ft([be.sprite,be.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Ft([be.common,be.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Ft([be.lights,be.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};tn.physical={uniforms:Ft([tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const ur={r:0,b:0,g:0},Cn=new Nt,Hh=new at;function Wh(i,e,t,n,r,s,a){const o=new ze(0);let l=s===!0?0:1,c,u,h=null,f=0,p=null;function m(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?t:e).get(x)),x}function v(S){let x=!1;const L=m(S);L===null?d(o,l):L&&L.isColor&&(d(L,1),x=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,x){const L=m(x);L&&(L.isCubeTexture||L.mapping===306)?(u===void 0&&(u=new bt(new Vn(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:ui(tn.backgroundCube.uniforms),vertexShader:tn.backgroundCube.vertexShader,fragmentShader:tn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Cn.copy(x.backgroundRotation),Cn.x*=-1,Cn.y*=-1,Cn.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Cn.y*=-1,Cn.z*=-1),u.material.uniforms.envMap.value=L,u.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Hh.makeRotationFromEuler(Cn)),u.material.toneMapped=st.getTransfer(L.colorSpace)!==lt,(h!==L||f!==L.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=L,f=L.version,p=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new bt(new rn(2,2),new Zt({name:"BackgroundMaterial",uniforms:ui(tn.background.uniforms),vertexShader:tn.background.vertexShader,fragmentShader:tn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=st.getTransfer(L.colorSpace)!==lt,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(h!==L||f!==L.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=L,f=L.version,p=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function d(S,x){S.getRGB(ur,Xa(i)),n.buffers.color.setClear(ur.r,ur.g,ur.b,x,a)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,x=1){o.set(S),l=x,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,d(o,l)},render:v,addToRenderList:g,dispose:M}}function Xh(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,a=!1;function o(b,I,B,w,_){let T=!1;const R=h(w,B,I);s!==R&&(s=R,c(s.object)),T=p(b,w,B,_),T&&m(b,w,B,_),_!==null&&e.update(_,i.ELEMENT_ARRAY_BUFFER),(T||a)&&(a=!1,x(b,I,B,w),_!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(_).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,I,B){const w=B.wireframe===!0;let _=n[b.id];_===void 0&&(_={},n[b.id]=_);let T=_[I.id];T===void 0&&(T={},_[I.id]=T);let R=T[w];return R===void 0&&(R=f(l()),T[w]=R),R}function f(b){const I=[],B=[],w=[];for(let _=0;_<t;_++)I[_]=0,B[_]=0,w[_]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:B,attributeDivisors:w,object:b,attributes:{},index:null}}function p(b,I,B,w){const _=s.attributes,T=I.attributes;let R=0;const U=B.getAttributes();for(const N in U)if(U[N].location>=0){const V=_[N];let Q=T[N];if(Q===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor)),V===void 0||V.attribute!==Q||Q&&V.data!==Q.data)return!0;R++}return s.attributesNum!==R||s.index!==w}function m(b,I,B,w){const _={},T=I.attributes;let R=0;const U=B.getAttributes();for(const N in U)if(U[N].location>=0){let V=T[N];V===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(V=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(V=b.instanceColor));const Q={};Q.attribute=V,V&&V.data&&(Q.data=V.data),_[N]=Q,R++}s.attributes=_,s.attributesNum=R,s.index=w}function v(){const b=s.newAttributes;for(let I=0,B=b.length;I<B;I++)b[I]=0}function g(b){d(b,0)}function d(b,I){const B=s.newAttributes,w=s.enabledAttributes,_=s.attributeDivisors;B[b]=1,w[b]===0&&(i.enableVertexAttribArray(b),w[b]=1),_[b]!==I&&(i.vertexAttribDivisor(b,I),_[b]=I)}function M(){const b=s.newAttributes,I=s.enabledAttributes;for(let B=0,w=I.length;B<w;B++)I[B]!==b[B]&&(i.disableVertexAttribArray(B),I[B]=0)}function S(b,I,B,w,_,T,R){R===!0?i.vertexAttribIPointer(b,I,B,_,T):i.vertexAttribPointer(b,I,B,w,_,T)}function x(b,I,B,w){v();const _=w.attributes,T=B.getAttributes(),R=I.defaultAttributeValues;for(const U in T){const N=T[U];if(N.location>=0){let z=_[U];if(z===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(z=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(z=b.instanceColor)),z!==void 0){const V=z.normalized,Q=z.itemSize,Z=e.get(z);if(Z===void 0)continue;const ae=Z.buffer,fe=Z.type,ve=Z.bytesPerElement,q=fe===i.INT||fe===i.UNSIGNED_INT||z.gpuType===1013;if(z.isInterleavedBufferAttribute){const J=z.data,se=J.stride,pe=z.offset;if(J.isInstancedInterleavedBuffer){for(let ce=0;ce<N.locationSize;ce++)d(N.location+ce,J.meshPerAttribute);b.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ce=0;ce<N.locationSize;ce++)g(N.location+ce);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let ce=0;ce<N.locationSize;ce++)S(N.location+ce,Q/N.locationSize,fe,V,se*ve,(pe+Q/N.locationSize*ce)*ve,q)}else{if(z.isInstancedBufferAttribute){for(let J=0;J<N.locationSize;J++)d(N.location+J,z.meshPerAttribute);b.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let J=0;J<N.locationSize;J++)g(N.location+J);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let J=0;J<N.locationSize;J++)S(N.location+J,Q/N.locationSize,fe,V,Q*ve,Q/N.locationSize*J*ve,q)}}else if(R!==void 0){const V=R[U];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(N.location,V);break;case 3:i.vertexAttrib3fv(N.location,V);break;case 4:i.vertexAttrib4fv(N.location,V);break;default:i.vertexAttrib1fv(N.location,V)}}}}M()}function L(){P();for(const b in n){const I=n[b];for(const B in I){const w=I[B];for(const _ in w)u(w[_].object),delete w[_];delete I[B]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;const I=n[b.id];for(const B in I){const w=I[B];for(const _ in w)u(w[_].object),delete w[_];delete I[B]}delete n[b.id]}function E(b){for(const I in n){const B=n[I];if(B[b.id]===void 0)continue;const w=B[b.id];for(const _ in w)u(w[_].object),delete w[_];delete B[b.id]}}function P(){y(),a=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:y,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function qh(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let m=0;m<h;m++)p+=u[m];t.update(p,n,1)}function l(c,u,h,f){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)a(c[m],u[m],f[m]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v]*f[v];t.update(m,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Yh(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(E){return!(E!==1023&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const P=E===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==1009&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==1015&&!P)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:L,maxSamples:A}}function jh(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new Sn,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||n!==0||r;return r=f,n=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){const m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,d=i.get(h);if(!r||m===null||m.length===0||s&&!g)s?u(null):c();else{const M=s?0:n,S=M*4;let x=d.clippingState||null;l.value=x,x=u(m,f,S,p);for(let L=0;L!==S;++L)x[L]=t[L];d.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,m){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const d=p+v*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<d)&&(g=new Float32Array(d));for(let S=0,x=p;S!==v;++S,x+=4)a.copy(h[S]).applyMatrix4(M,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Zh(i){let e=new WeakMap;function t(a,o){return o===303?a.mapping=301:o===304&&(a.mapping=302),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===303||o===304)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Ka(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const ai=4,ca=[.125,.215,.35,.446,.526,.582],Dn=20,es=new Sr,ua=new ze;let ts=null,ns=0,is=0,rs=!1;const Ln=(1+Math.sqrt(5))/2,ri=1/Ln,ha=[new H(-Ln,ri,0),new H(Ln,ri,0),new H(-ri,0,Ln),new H(ri,0,Ln),new H(0,Ln,-ri),new H(0,Ln,ri),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Kh=new H;class fa{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=Kh}=s;ts=this._renderer.getRenderTarget(),ns=this._renderer.getActiveCubeFace(),is=this._renderer.getActiveMipmapLevel(),rs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ma(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pa(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ts,ns,is),this._renderer.xr.enabled=rs,e.scissorTest=!1,hr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ts=this._renderer.getRenderTarget(),ns=this._renderer.getActiveCubeFace(),is=this._renderer.getActiveMipmapLevel(),rs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:ci,depthBuffer:!1},r=da(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=da(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jh(s)),this._blurMaterial=$h(s,e,t)}return r}_compileMaterial(e){const t=new bt(this._lodPlanes[0],e);this._renderer.compile(t,es)}_sceneToCubeUV(e,t,n,r,s){const l=new Ht(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(ua),h.toneMapping=0,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const v=new Fn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),g=new bt(new Vn,v);let d=!1;const M=e.background;M?M.isColor&&(v.color.copy(M),e.background=null,d=!0):(v.color.copy(ua),d=!0);for(let S=0;S<6;S++){const x=S%3;x===0?(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[S],s.y,s.z)):x===1?(l.up.set(0,0,c[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[S],s.z)):(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[S]));const L=this._cubeSize;hr(r,x*L,S>2?L:0,L,L),h.setRenderTarget(r),d&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=f,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ma()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pa());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new bt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;hr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,es)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ha[(r-s-1)%ha.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new bt(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Dn-1),v=s/m,g=isFinite(s)?1+Math.floor(u*v):Dn;g>Dn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Dn}`);const d=[];let M=0;for(let E=0;E<Dn;++E){const P=E/v,y=Math.exp(-P*P/2);d.push(y),E===0?M+=y:E<g&&(M+=2*y)}for(let E=0;E<d.length;E++)d[E]=d[E]/M;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:S}=this;f.dTheta.value=m,f.mipInt.value=S-n;const x=this._sizeLods[r],L=3*x*(r>S-ai?r-S+ai:0),A=4*(this._cubeSize-x);hr(t,L,A,3*x,2*x),l.setRenderTarget(t),l.render(h,es)}}function Jh(i){const e=[],t=[],n=[];let r=i;const s=i-ai+1+ca.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>i-ai?l=ca[a-i+ai-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,m=6,v=3,g=2,d=1,M=new Float32Array(v*m*p),S=new Float32Array(g*m*p),x=new Float32Array(d*m*p);for(let A=0;A<p;A++){const E=A%3*2/3-1,P=A>2?0:-1,y=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];M.set(y,v*m*A),S.set(f,g*m*A);const b=[A,A,A,A,A,A];x.set(b,d*m*A)}const L=new Mt;L.setAttribute("position",new Ot(M,v)),L.setAttribute("uv",new Ot(S,g)),L.setAttribute("faceIndex",new Ot(x,d)),e.push(L),r>ai&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function da(i,e,t){const n=new Wt(i,e,t);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hr(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function $h(i,e,t){const n=new Float32Array(Dn),r=new H(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:Dn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Es(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function pa(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Es(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ma(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Es(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Es(){return`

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
	`}function Qh(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===303||l===304,u=l===301||l===302;if(c||u){let h=e.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new fa(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const p=o.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new fa(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function ef(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Ui("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function tf(i,e,t,n){const r={},s=new WeakMap;function a(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete r[f.id];const p=s.get(f);p&&(e.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(h){const f=[],p=h.index,m=h.attributes.position;let v=0;if(p!==null){const M=p.array;v=p.version;for(let S=0,x=M.length;S<x;S+=3){const L=M[S+0],A=M[S+1],E=M[S+2];f.push(L,A,A,E,E,L)}}else if(m!==void 0){const M=m.array;v=m.version;for(let S=0,x=M.length/3-1;S<x;S+=3){const L=S+0,A=S+1,E=S+2;f.push(L,A,A,E,E,L)}}else return;const g=new(za(f)?Wa:Ha)(f,1);g.version=v;const d=s.get(h);d&&e.remove(d),s.set(h,g)}function u(h){const f=s.get(h);if(f){const p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function nf(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,s,f*a),t.update(p,n,1)}function c(f,p,m){m!==0&&(i.drawElementsInstanced(n,p,s,f*a,m),t.update(p,n,m))}function u(f,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,m);let g=0;for(let d=0;d<m;d++)g+=p[d];t.update(g,n,1)}function h(f,p,m,v){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],v[d]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,v,0,m);let d=0;for(let M=0;M<m;M++)d+=p[M]*v[M];t.update(d,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function rf(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function sf(i,e,t){const n=new WeakMap,r=new gt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let b=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",b)};var p=b;f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let x=0;m===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let L=o.attributes.position.count*x,A=1;L>e.maxTextureSize&&(A=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const E=new Float32Array(L*A*4*h),P=new ka(E,L,A,h);P.type=1015,P.needsUpdate=!0;const y=x*4;for(let I=0;I<h;I++){const B=d[I],w=M[I],_=S[I],T=L*A*4*I;for(let R=0;R<B.count;R++){const U=R*y;m===!0&&(r.fromBufferAttribute(B,R),E[T+U+0]=r.x,E[T+U+1]=r.y,E[T+U+2]=r.z,E[T+U+3]=0),v===!0&&(r.fromBufferAttribute(w,R),E[T+U+4]=r.x,E[T+U+5]=r.y,E[T+U+6]=r.z,E[T+U+7]=0),g===!0&&(r.fromBufferAttribute(_,R),E[T+U+8]=r.x,E[T+U+9]=r.y,E[T+U+10]=r.z,E[T+U+11]=_.itemSize===4?r.w:1)}}f={count:h,texture:P,size:new Te(L,A)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function af(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const po=new Pt,ga=new ms(1,1),mo=new ka,go=new Jo,xo=new Za,xa=[],va=[],_a=new Float32Array(16),Ma=new Float32Array(9),ya=new Float32Array(4);function pi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=xa[r];if(s===void 0&&(s=new Float32Array(r),xa[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Et(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function br(i,e){let t=va[e];t===void 0&&(t=new Int32Array(e),va[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function of(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2fv(this.addr,e),Tt(t,e)}}function cf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;i.uniform3fv(this.addr,e),Tt(t,e)}}function uf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4fv(this.addr,e),Tt(t,e)}}function hf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;ya.set(n),i.uniformMatrix2fv(this.addr,!1,ya),Tt(t,n)}}function ff(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;Ma.set(n),i.uniformMatrix3fv(this.addr,!1,Ma),Tt(t,n)}}function df(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;_a.set(n),i.uniformMatrix4fv(this.addr,!1,_a),Tt(t,n)}}function pf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function mf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2iv(this.addr,e),Tt(t,e)}}function gf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3iv(this.addr,e),Tt(t,e)}}function xf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4iv(this.addr,e),Tt(t,e)}}function vf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _f(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2uiv(this.addr,e),Tt(t,e)}}function Mf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3uiv(this.addr,e),Tt(t,e)}}function yf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4uiv(this.addr,e),Tt(t,e)}}function Sf(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(ga.compareFunction=515,s=ga):s=po,t.setTexture2D(e||s,r)}function bf(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||go,r)}function Ef(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||xo,r)}function Tf(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||mo,r)}function wf(i){switch(i){case 5126:return of;case 35664:return lf;case 35665:return cf;case 35666:return uf;case 35674:return hf;case 35675:return ff;case 35676:return df;case 5124:case 35670:return pf;case 35667:case 35671:return mf;case 35668:case 35672:return gf;case 35669:case 35673:return xf;case 5125:return vf;case 36294:return _f;case 36295:return Mf;case 36296:return yf;case 35678:case 36198:case 36298:case 36306:case 35682:return Sf;case 35679:case 36299:case 36307:return bf;case 35680:case 36300:case 36308:case 36293:return Ef;case 36289:case 36303:case 36311:case 36292:return Tf}}function Af(i,e){i.uniform1fv(this.addr,e)}function Rf(i,e){const t=pi(e,this.size,2);i.uniform2fv(this.addr,t)}function Cf(i,e){const t=pi(e,this.size,3);i.uniform3fv(this.addr,t)}function Pf(i,e){const t=pi(e,this.size,4);i.uniform4fv(this.addr,t)}function Lf(i,e){const t=pi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Df(i,e){const t=pi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Uf(i,e){const t=pi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function If(i,e){i.uniform1iv(this.addr,e)}function Ff(i,e){i.uniform2iv(this.addr,e)}function Nf(i,e){i.uniform3iv(this.addr,e)}function Bf(i,e){i.uniform4iv(this.addr,e)}function Of(i,e){i.uniform1uiv(this.addr,e)}function zf(i,e){i.uniform2uiv(this.addr,e)}function kf(i,e){i.uniform3uiv(this.addr,e)}function Gf(i,e){i.uniform4uiv(this.addr,e)}function Vf(i,e,t){const n=this.cache,r=e.length,s=br(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),Tt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||po,s[a])}function Hf(i,e,t){const n=this.cache,r=e.length,s=br(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),Tt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||go,s[a])}function Wf(i,e,t){const n=this.cache,r=e.length,s=br(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),Tt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||xo,s[a])}function Xf(i,e,t){const n=this.cache,r=e.length,s=br(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),Tt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||mo,s[a])}function qf(i){switch(i){case 5126:return Af;case 35664:return Rf;case 35665:return Cf;case 35666:return Pf;case 35674:return Lf;case 35675:return Df;case 35676:return Uf;case 5124:case 35670:return If;case 35667:case 35671:return Ff;case 35668:case 35672:return Nf;case 35669:case 35673:return Bf;case 5125:return Of;case 36294:return zf;case 36295:return kf;case 36296:return Gf;case 35678:case 36198:case 36298:case 36306:case 35682:return Vf;case 35679:case 36299:case 36307:return Hf;case 35680:case 36300:case 36308:case 36293:return Wf;case 36289:case 36303:case 36311:case 36292:return Xf}}class Yf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wf(t.type)}}class jf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qf(t.type)}}class Zf{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const ss=/(\w+)(\])?(\[|\.)?/g;function Sa(i,e){i.seq.push(e),i.map[e.id]=e}function Kf(i,e,t){const n=i.name,r=n.length;for(ss.lastIndex=0;;){const s=ss.exec(n),a=ss.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Sa(t,c===void 0?new Yf(o,i,e):new jf(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Zf(o),Sa(t,h)),t=h}}}class gr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Kf(s,a,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function ba(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Jf=37297;let $f=0;function Qf(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Ea=new je;function ed(i){st._getMatrix(Ea,st.workingColorSpace,i);const e=`mat3( ${Ea.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case vr:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ta(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Qf(i.getShaderSource(e),o)}else return s}function td(i,e){const t=ed(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function nd(i,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const fr=new H;function id(){st.getLuminanceCoefficients(fr);const i=fr.x.toFixed(4),e=fr.y.toFixed(4),t=fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rd(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ei).join(`
`)}function sd(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ad(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ei(i){return i!==""}function wa(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Aa(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const od=/^[ \t]*#include +<([\w\d./]+)>/gm;function ls(i){return i.replace(od,cd)}const ld=new Map;function cd(i,e){let t=Ye[e];if(t===void 0){const n=ld.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ls(t)}const ud=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ra(i){return i.replace(ud,hd)}function hd(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ca(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function fd(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===1?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===2?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===3&&(e="SHADOWMAP_TYPE_VSM"),e}function dd(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case 301:case 302:e="ENVMAP_TYPE_CUBE";break;case 306:e="ENVMAP_TYPE_CUBE_UV";break}return e}function pd(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===302&&(e="ENVMAP_MODE_REFRACTION"),e}function md(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case 0:e="ENVMAP_BLENDING_MULTIPLY";break;case 1:e="ENVMAP_BLENDING_MIX";break;case 2:e="ENVMAP_BLENDING_ADD";break}return e}function gd(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function xd(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=fd(t),c=dd(t),u=pd(t),h=md(t),f=gd(t),p=rd(t),m=sd(s),v=r.createProgram();let g,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ei).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ei).join(`
`),d.length>0&&(d+=`
`)):(g=[Ca(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ei).join(`
`),d=[Ca(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Ye.tonemapping_pars_fragment:"",t.toneMapping!==0?nd("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,td("linearToOutputTexel",t.outputColorSpace),id(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ei).join(`
`)),a=ls(a),a=wa(a,t),a=Aa(a,t),o=ls(o),o=wa(o,t),o=Aa(o,t),a=Ra(a),o=Ra(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",t.glslVersion===Ds?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ds?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const S=M+g+a,x=M+d+o,L=ba(r,r.VERTEX_SHADER,S),A=ba(r,r.FRAGMENT_SHADER,x);r.attachShader(v,L),r.attachShader(v,A),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(I){if(i.debug.checkShaderErrors){const B=r.getProgramInfoLog(v)||"",w=r.getShaderInfoLog(L)||"",_=r.getShaderInfoLog(A)||"",T=B.trim(),R=w.trim(),U=_.trim();let N=!0,z=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,L,A);else{const V=Ta(r,L,"vertex"),Q=Ta(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+T+`
`+V+`
`+Q)}else T!==""?console.warn("THREE.WebGLProgram: Program Info Log:",T):(R===""||U==="")&&(z=!1);z&&(I.diagnostics={runnable:N,programLog:T,vertexShader:{log:R,prefix:g},fragmentShader:{log:U,prefix:d}})}r.deleteShader(L),r.deleteShader(A),P=new gr(r,v),y=ad(r,v)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(v,Jf)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$f++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=A,this}let vd=0;class _d{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Md(e),t.set(e,n)),n}}class Md{constructor(e){this.id=vd++,this.code=e,this.usedTimes=0}}function yd(i,e,t,n,r,s,a){const o=new Ga,l=new _d,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let p=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,b,I,B,w){const _=B.fog,T=w.geometry,R=y.isMeshStandardMaterial?B.environment:null,U=(y.isMeshStandardMaterial?t:e).get(y.envMap||R),N=U&&U.mapping===306?U.image.height:null,z=m[y.type];y.precision!==null&&(p=r.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const V=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,Q=V!==void 0?V.length:0;let Z=0;T.morphAttributes.position!==void 0&&(Z=1),T.morphAttributes.normal!==void 0&&(Z=2),T.morphAttributes.color!==void 0&&(Z=3);let ae,fe,ve,q;if(z){const We=tn[z];ae=We.vertexShader,fe=We.fragmentShader}else ae=y.vertexShader,fe=y.fragmentShader,l.update(y),ve=l.getVertexShaderID(y),q=l.getFragmentShaderID(y);const J=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),pe=w.isInstancedMesh===!0,ce=w.isBatchedMesh===!0,he=!!y.map,Ce=!!y.matcap,F=!!U,Le=!!y.aoMap,De=!!y.lightMap,ue=!!y.bumpMap,oe=!!y.normalMap,Be=!!y.displacementMap,ye=!!y.emissiveMap,Fe=!!y.metalnessMap,qe=!!y.roughnessMap,Ze=y.anisotropy>0,O=y.clearcoat>0,C=y.dispersion>0,j=y.iridescence>0,re=y.sheen>0,le=y.transmission>0,ie=Ze&&!!y.anisotropyMap,we=O&&!!y.clearcoatMap,ge=O&&!!y.clearcoatNormalMap,Re=O&&!!y.clearcoatRoughnessMap,Pe=j&&!!y.iridescenceMap,de=j&&!!y.iridescenceThicknessMap,_e=re&&!!y.sheenColorMap,Ne=re&&!!y.sheenRoughnessMap,Ie=!!y.specularMap,Se=!!y.specularColorMap,Xe=!!y.specularIntensityMap,W=le&&!!y.transmissionMap,k=le&&!!y.thicknessMap,G=!!y.gradientMap,K=!!y.alphaMap,$=y.alphaTest>0,te=!!y.alphaHash,xe=!!y.extensions;let Me=0;y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Me=i.toneMapping);const Ve={shaderID:z,shaderType:y.type,shaderName:y.name,vertexShader:ae,fragmentShader:fe,defines:y.defines,customVertexShaderID:ve,customFragmentShaderID:q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:ce,batchingColor:ce&&w._colorsTexture!==null,instancing:pe,instancingColor:pe&&w.instanceColor!==null,instancingMorph:pe&&w.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ci,alphaToCoverage:!!y.alphaToCoverage,map:he,matcap:Ce,envMap:F,envMapMode:F&&U.mapping,envMapCubeUVHeight:N,aoMap:Le,lightMap:De,bumpMap:ue,normalMap:oe,displacementMap:f&&Be,emissiveMap:ye,normalMapObjectSpace:oe&&y.normalMapType===1,normalMapTangentSpace:oe&&y.normalMapType===0,metalnessMap:Fe,roughnessMap:qe,anisotropy:Ze,anisotropyMap:ie,clearcoat:O,clearcoatMap:we,clearcoatNormalMap:ge,clearcoatRoughnessMap:Re,dispersion:C,iridescence:j,iridescenceMap:Pe,iridescenceThicknessMap:de,sheen:re,sheenColorMap:_e,sheenRoughnessMap:Ne,specularMap:Ie,specularColorMap:Se,specularIntensityMap:Xe,transmission:le,transmissionMap:W,thicknessMap:k,gradientMap:G,opaque:y.transparent===!1&&y.blending===1&&y.alphaToCoverage===!1,alphaMap:K,alphaTest:$,alphaHash:te,combine:y.combine,mapUv:he&&v(y.map.channel),aoMapUv:Le&&v(y.aoMap.channel),lightMapUv:De&&v(y.lightMap.channel),bumpMapUv:ue&&v(y.bumpMap.channel),normalMapUv:oe&&v(y.normalMap.channel),displacementMapUv:Be&&v(y.displacementMap.channel),emissiveMapUv:ye&&v(y.emissiveMap.channel),metalnessMapUv:Fe&&v(y.metalnessMap.channel),roughnessMapUv:qe&&v(y.roughnessMap.channel),anisotropyMapUv:ie&&v(y.anisotropyMap.channel),clearcoatMapUv:we&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:ge&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:de&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&v(y.sheenRoughnessMap.channel),specularMapUv:Ie&&v(y.specularMap.channel),specularColorMapUv:Se&&v(y.specularColorMap.channel),specularIntensityMapUv:Xe&&v(y.specularIntensityMap.channel),transmissionMapUv:W&&v(y.transmissionMap.channel),thicknessMapUv:k&&v(y.thicknessMap.channel),alphaMapUv:K&&v(y.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(oe||Ze),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!T.attributes.uv&&(he||K),fog:!!_,useFog:y.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:se,skinning:w.isSkinnedMesh===!0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:Z,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:he&&y.map.isVideoTexture===!0&&st.getTransfer(y.map.colorSpace)===lt,decodeVideoTextureEmissive:ye&&y.emissiveMap.isVideoTexture===!0&&st.getTransfer(y.emissiveMap.colorSpace)===lt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===2,flipSided:y.side===1,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:xe&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&y.extensions.multiDraw===!0||ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function d(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const I in y.defines)b.push(I),b.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(M(b,y),S(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function M(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function S(y,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){const b=m[y.type];let I;if(b){const B=tn[b];I=qa.clone(B.uniforms)}else I=y.uniforms;return I}function L(y,b){let I;for(let B=0,w=u.length;B<w;B++){const _=u[B];if(_.cacheKey===b){I=_,++I.usedTimes;break}}return I===void 0&&(I=new xd(i,b,y,s),u.push(I)),I}function A(y){if(--y.usedTimes===0){const b=u.indexOf(y);u[b]=u[u.length-1],u.pop(),y.destroy()}}function E(y){l.remove(y)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:x,acquireProgram:L,releaseProgram:A,releaseShaderCache:E,programs:u,dispose:P}}function Sd(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function bd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Pa(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function La(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h,f,p,m,v,g){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},i[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=m,d.renderOrder=h.renderOrder,d.z=v,d.group=g),e++,d}function o(h,f,p,m,v,g){const d=a(h,f,p,m,v,g);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):t.push(d)}function l(h,f,p,m,v,g){const d=a(h,f,p,m,v,g);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||bd),n.length>1&&n.sort(f||Pa),r.length>1&&r.sort(f||Pa)}function u(){for(let h=e,f=i.length;h<f;h++){const p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function Ed(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new La,i.set(n,[a])):r>=s.length?(a=new La,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Td(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new ze};break;case"SpotLight":t={position:new H,direction:new H,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function wd(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Ad=0;function Rd(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Cd(i){const e=new Td,t=wd(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);const r=new H,s=new at,a=new at;function o(c){let u=0,h=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,m=0,v=0,g=0,d=0,M=0,S=0,x=0,L=0,A=0,E=0;c.sort(Rd);for(let y=0,b=c.length;y<b;y++){const I=c[y],B=I.color,w=I.intensity,_=I.distance,T=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=B.r*w,h+=B.g*w,f+=B.b*w;else if(I.isLightProbe){for(let R=0;R<9;R++)n.probe[R].addScaledVector(I.sh.coefficients[R],w);E++}else if(I.isDirectionalLight){const R=e.get(I);if(R.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const U=I.shadow,N=t.get(I);N.shadowIntensity=U.intensity,N.shadowBias=U.bias,N.shadowNormalBias=U.normalBias,N.shadowRadius=U.radius,N.shadowMapSize=U.mapSize,n.directionalShadow[p]=N,n.directionalShadowMap[p]=T,n.directionalShadowMatrix[p]=I.shadow.matrix,M++}n.directional[p]=R,p++}else if(I.isSpotLight){const R=e.get(I);R.position.setFromMatrixPosition(I.matrixWorld),R.color.copy(B).multiplyScalar(w),R.distance=_,R.coneCos=Math.cos(I.angle),R.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),R.decay=I.decay,n.spot[v]=R;const U=I.shadow;if(I.map&&(n.spotLightMap[L]=I.map,L++,U.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[v]=U.matrix,I.castShadow){const N=t.get(I);N.shadowIntensity=U.intensity,N.shadowBias=U.bias,N.shadowNormalBias=U.normalBias,N.shadowRadius=U.radius,N.shadowMapSize=U.mapSize,n.spotShadow[v]=N,n.spotShadowMap[v]=T,x++}v++}else if(I.isRectAreaLight){const R=e.get(I);R.color.copy(B).multiplyScalar(w),R.halfWidth.set(I.width*.5,0,0),R.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=R,g++}else if(I.isPointLight){const R=e.get(I);if(R.color.copy(I.color).multiplyScalar(I.intensity),R.distance=I.distance,R.decay=I.decay,I.castShadow){const U=I.shadow,N=t.get(I);N.shadowIntensity=U.intensity,N.shadowBias=U.bias,N.shadowNormalBias=U.normalBias,N.shadowRadius=U.radius,N.shadowMapSize=U.mapSize,N.shadowCameraNear=U.camera.near,N.shadowCameraFar=U.camera.far,n.pointShadow[m]=N,n.pointShadowMap[m]=T,n.pointShadowMatrix[m]=I.shadow.matrix,S++}n.point[m]=R,m++}else if(I.isHemisphereLight){const R=e.get(I);R.skyColor.copy(I.color).multiplyScalar(w),R.groundColor.copy(I.groundColor).multiplyScalar(w),n.hemi[d]=R,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==p||P.pointLength!==m||P.spotLength!==v||P.rectAreaLength!==g||P.hemiLength!==d||P.numDirectionalShadows!==M||P.numPointShadows!==S||P.numSpotShadows!==x||P.numSpotMaps!==L||P.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+L-A,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,P.directionalLength=p,P.pointLength=m,P.spotLength=v,P.rectAreaLength=g,P.hemiLength=d,P.numDirectionalShadows=M,P.numPointShadows=S,P.numSpotShadows=x,P.numSpotMaps=L,P.numLightProbes=E,n.version=Ad++)}function l(c,u){let h=0,f=0,p=0,m=0,v=0;const g=u.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){const S=c[d];if(S.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),h++}else if(S.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),p++}else if(S.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),a.identity(),s.copy(S.matrixWorld),s.premultiply(g),a.extractRotation(s),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(S.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function Da(i){const e=new Cd(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Pd(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Da(i),e.set(r,[o])):s>=a.length?(o=new Da(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Ld=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dd=`uniform sampler2D shadow_pass;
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
}`;function Ud(i,e,t){let n=new ps;const r=new Te,s=new Te,a=new gt,o=new Jl({depthPacking:3201}),l=new $l,c={},u=t.maxTextureSize,h={0:1,1:0,2:2},f=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:Ld,fragmentShader:Dd}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const m=new Mt;m.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new bt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let d=this.type;this.render=function(A,E,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const y=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),B=i.state;B.setBlending(0),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const w=d!==3&&this.type===3,_=d===3&&this.type!==3;for(let T=0,R=A.length;T<R;T++){const U=A[T],N=U.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);const z=N.getFrameExtents();if(r.multiply(z),s.copy(N.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/z.x),r.x=s.x*z.x,N.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/z.y),r.y=s.y*z.y,N.mapSize.y=s.y)),N.map===null||w===!0||_===!0){const Q=this.type!==3?{minFilter:1003,magFilter:1003}:{};N.map!==null&&N.map.dispose(),N.map=new Wt(r.x,r.y,Q),N.map.texture.name=U.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();const V=N.getViewportCount();for(let Q=0;Q<V;Q++){const Z=N.getViewport(Q);a.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),B.viewport(a),N.updateMatrices(U,Q),n=N.getFrustum(),x(E,P,N.camera,U,this.type)}N.isPointLightShadow!==!0&&this.type===3&&M(N,P),N.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(y,b,I)};function M(A,E){const P=e.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Wt(r.x,r.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(E,null,P,f,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(E,null,P,p,v,null)}function S(A,E,P,y){let b=null;const I=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)b=I;else if(b=P.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const B=b.uuid,w=E.uuid;let _=c[B];_===void 0&&(_={},c[B]=_);let T=_[w];T===void 0&&(T=b.clone(),_[w]=T,E.addEventListener("dispose",L)),b=T}if(b.visible=E.visible,b.wireframe=E.wireframe,y===3?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:h[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const B=i.properties.get(b);B.light=P}return b}function x(A,E,P,y,b){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===3)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const w=e.update(A),_=A.material;if(Array.isArray(_)){const T=w.groups;for(let R=0,U=T.length;R<U;R++){const N=T[R],z=_[N.materialIndex];if(z&&z.visible){const V=S(A,z,y,b);A.onBeforeShadow(i,A,E,P,w,V,N),i.renderBufferDirect(P,null,w,V,A,N),A.onAfterShadow(i,A,E,P,w,V,N)}}}else if(_.visible){const T=S(A,_,y,b);A.onBeforeShadow(i,A,E,P,w,T,null),i.renderBufferDirect(P,null,w,T,A,null),A.onAfterShadow(i,A,E,P,w,T,null)}}const B=A.children;for(let w=0,_=B.length;w<_;w++)x(B[w],E,P,y,b)}function L(A){A.target.removeEventListener("dispose",L);for(const P in c){const y=c[P],b=A.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}const Id={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function Fd(i,e){function t(){let W=!1;const k=new gt;let G=null;const K=new gt(0,0,0,0);return{setMask:function($){G!==$&&!W&&(i.colorMask($,$,$,$),G=$)},setLocked:function($){W=$},setClear:function($,te,xe,Me,Ve){Ve===!0&&($*=Me,te*=Me,xe*=Me),k.set($,te,xe,Me),K.equals(k)===!1&&(i.clearColor($,te,xe,Me),K.copy(k))},reset:function(){W=!1,G=null,K.set(-1,0,0,0)}}}function n(){let W=!1,k=!1,G=null,K=null,$=null;return{setReversed:function(te){if(k!==te){const xe=e.get("EXT_clip_control");te?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),k=te;const Me=$;$=null,this.setClear(Me)}},getReversed:function(){return k},setTest:function(te){te?J(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(te){G!==te&&!W&&(i.depthMask(te),G=te)},setFunc:function(te){if(k&&(te=Id[te]),K!==te){switch(te){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=te}},setLocked:function(te){W=te},setClear:function(te){$!==te&&(k&&(te=1-te),i.clearDepth(te),$=te)},reset:function(){W=!1,G=null,K=null,$=null,k=!1}}}function r(){let W=!1,k=null,G=null,K=null,$=null,te=null,xe=null,Me=null,Ve=null;return{setTest:function(We){W||(We?J(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(We){k!==We&&!W&&(i.stencilMask(We),k=We)},setFunc:function(We,ft,ut){(G!==We||K!==ft||$!==ut)&&(i.stencilFunc(We,ft,ut),G=We,K=ft,$=ut)},setOp:function(We,ft,ut){(te!==We||xe!==ft||Me!==ut)&&(i.stencilOp(We,ft,ut),te=We,xe=ft,Me=ut)},setLocked:function(We){W=We},setClear:function(We){Ve!==We&&(i.clearStencil(We),Ve=We)},reset:function(){W=!1,k=null,G=null,K=null,$=null,te=null,xe=null,Me=null,Ve=null}}}const s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,p=[],m=null,v=!1,g=null,d=null,M=null,S=null,x=null,L=null,A=null,E=new ze(0,0,0),P=0,y=!1,b=null,I=null,B=null,w=null,_=null;const T=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let R=!1,U=0;const N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(N)[1]),R=U>=1):N.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),R=U>=2);let z=null,V={};const Q=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),ae=new gt().fromArray(Q),fe=new gt().fromArray(Z);function ve(W,k,G,K){const $=new Uint8Array(4),te=i.createTexture();i.bindTexture(W,te),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xe=0;xe<G;xe++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(k,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,$):i.texImage2D(k+xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,$);return te}const q={};q[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(3),ue(!1),oe(1),J(i.CULL_FACE),Le(0);function J(W){u[W]!==!0&&(i.enable(W),u[W]=!0)}function se(W){u[W]!==!1&&(i.disable(W),u[W]=!1)}function pe(W,k){return h[W]!==k?(i.bindFramebuffer(W,k),h[W]=k,W===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=k),W===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=k),!0):!1}function ce(W,k){let G=p,K=!1;if(W){G=f.get(k),G===void 0&&(G=[],f.set(k,G));const $=W.textures;if(G.length!==$.length||G[0]!==i.COLOR_ATTACHMENT0){for(let te=0,xe=$.length;te<xe;te++)G[te]=i.COLOR_ATTACHMENT0+te;G.length=$.length,K=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,K=!0);K&&i.drawBuffers(G)}function he(W){return m!==W?(i.useProgram(W),m=W,!0):!1}const Ce={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};Ce[103]=i.MIN,Ce[104]=i.MAX;const F={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function Le(W,k,G,K,$,te,xe,Me,Ve,We){if(W===0){v===!0&&(se(i.BLEND),v=!1);return}if(v===!1&&(J(i.BLEND),v=!0),W!==5){if(W!==g||We!==y){if((d!==100||x!==100)&&(i.blendEquation(i.FUNC_ADD),d=100,x=100),We)switch(W){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case 3:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}M=null,S=null,L=null,A=null,E.set(0,0,0),P=0,g=W,y=We}return}$=$||k,te=te||G,xe=xe||K,(k!==d||$!==x)&&(i.blendEquationSeparate(Ce[k],Ce[$]),d=k,x=$),(G!==M||K!==S||te!==L||xe!==A)&&(i.blendFuncSeparate(F[G],F[K],F[te],F[xe]),M=G,S=K,L=te,A=xe),(Me.equals(E)===!1||Ve!==P)&&(i.blendColor(Me.r,Me.g,Me.b,Ve),E.copy(Me),P=Ve),g=W,y=!1}function De(W,k){W.side===2?se(i.CULL_FACE):J(i.CULL_FACE);let G=W.side===1;k&&(G=!G),ue(G),W.blending===1&&W.transparent===!1?Le(0):Le(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),s.setMask(W.colorWrite);const K=W.stencilWrite;o.setTest(K),K&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ye(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(W){b!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),b=W)}function oe(W){W!==0?(J(i.CULL_FACE),W!==I&&(W===1?i.cullFace(i.BACK):W===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),I=W}function Be(W){W!==B&&(R&&i.lineWidth(W),B=W)}function ye(W,k,G){W?(J(i.POLYGON_OFFSET_FILL),(w!==k||_!==G)&&(i.polygonOffset(k,G),w=k,_=G)):se(i.POLYGON_OFFSET_FILL)}function Fe(W){W?J(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function qe(W){W===void 0&&(W=i.TEXTURE0+T-1),z!==W&&(i.activeTexture(W),z=W)}function Ze(W,k,G){G===void 0&&(z===null?G=i.TEXTURE0+T-1:G=z);let K=V[G];K===void 0&&(K={type:void 0,texture:void 0},V[G]=K),(K.type!==W||K.texture!==k)&&(z!==G&&(i.activeTexture(G),z=G),i.bindTexture(W,k||q[W]),K.type=W,K.texture=k)}function O(){const W=V[z];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function j(){try{i.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function re(){try{i.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function le(){try{i.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function we(){try{i.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ge(){try{i.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Re(){try{i.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pe(){try{i.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function de(){try{i.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _e(W){ae.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),ae.copy(W))}function Ne(W){fe.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),fe.copy(W))}function Ie(W,k){let G=c.get(k);G===void 0&&(G=new WeakMap,c.set(k,G));let K=G.get(W);K===void 0&&(K=i.getUniformBlockIndex(k,W.name),G.set(W,K))}function Se(W,k){const K=c.get(k).get(W);l.get(k)!==K&&(i.uniformBlockBinding(k,K,W.__bindingPointIndex),l.set(k,K))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},z=null,V={},h={},f=new WeakMap,p=[],m=null,v=!1,g=null,d=null,M=null,S=null,x=null,L=null,A=null,E=new ze(0,0,0),P=0,y=!1,b=null,I=null,B=null,w=null,_=null,ae.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:J,disable:se,bindFramebuffer:pe,drawBuffers:ce,useProgram:he,setBlending:Le,setMaterial:De,setFlipSided:ue,setCullFace:oe,setLineWidth:Be,setPolygonOffset:ye,setScissorTest:Fe,activeTexture:qe,bindTexture:Ze,unbindTexture:O,compressedTexImage2D:C,compressedTexImage3D:j,texImage2D:Pe,texImage3D:de,updateUBOMapping:Ie,uniformBlockBinding:Se,texStorage2D:ge,texStorage3D:Re,texSubImage2D:re,texSubImage3D:le,compressedTexSubImage2D:ie,compressedTexSubImage3D:we,scissor:_e,viewport:Ne,reset:Xe}}function Nd(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,u=new WeakMap;let h;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(O,C){return p?new OffscreenCanvas(O,C):Di("canvas")}function v(O,C,j){let re=1;const le=Ze(O);if((le.width>j||le.height>j)&&(re=j/Math.max(le.width,le.height)),re<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const ie=Math.floor(re*le.width),we=Math.floor(re*le.height);h===void 0&&(h=m(ie,we));const ge=C?m(ie,we):h;return ge.width=ie,ge.height=we,ge.getContext("2d").drawImage(O,0,0,ie,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ie+"x"+we+")."),ge}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),O;return O}function g(O){return O.generateMipmaps}function d(O){i.generateMipmap(O)}function M(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(O,C,j,re,le=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ie=C;if(C===i.RED&&(j===i.FLOAT&&(ie=i.R32F),j===i.HALF_FLOAT&&(ie=i.R16F),j===i.UNSIGNED_BYTE&&(ie=i.R8)),C===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(ie=i.R8UI),j===i.UNSIGNED_SHORT&&(ie=i.R16UI),j===i.UNSIGNED_INT&&(ie=i.R32UI),j===i.BYTE&&(ie=i.R8I),j===i.SHORT&&(ie=i.R16I),j===i.INT&&(ie=i.R32I)),C===i.RG&&(j===i.FLOAT&&(ie=i.RG32F),j===i.HALF_FLOAT&&(ie=i.RG16F),j===i.UNSIGNED_BYTE&&(ie=i.RG8)),C===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(ie=i.RG8UI),j===i.UNSIGNED_SHORT&&(ie=i.RG16UI),j===i.UNSIGNED_INT&&(ie=i.RG32UI),j===i.BYTE&&(ie=i.RG8I),j===i.SHORT&&(ie=i.RG16I),j===i.INT&&(ie=i.RG32I)),C===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),j===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),j===i.UNSIGNED_INT&&(ie=i.RGB32UI),j===i.BYTE&&(ie=i.RGB8I),j===i.SHORT&&(ie=i.RGB16I),j===i.INT&&(ie=i.RGB32I)),C===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),j===i.UNSIGNED_INT&&(ie=i.RGBA32UI),j===i.BYTE&&(ie=i.RGBA8I),j===i.SHORT&&(ie=i.RGBA16I),j===i.INT&&(ie=i.RGBA32I)),C===i.RGB&&(j===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),C===i.RGBA){const we=le?vr:st.getTransfer(re);j===i.FLOAT&&(ie=i.RGBA32F),j===i.HALF_FLOAT&&(ie=i.RGBA16F),j===i.UNSIGNED_BYTE&&(ie=we===lt?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(O,C){let j;return O?C===null||C===1014||C===1020?j=i.DEPTH24_STENCIL8:C===1015?j=i.DEPTH32F_STENCIL8:C===1012&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===1014||C===1020?j=i.DEPTH_COMPONENT24:C===1015?j=i.DEPTH_COMPONENT32F:C===1012&&(j=i.DEPTH_COMPONENT16),j}function L(O,C){return g(O)===!0||O.isFramebufferTexture&&O.minFilter!==1003&&O.minFilter!==1006?Math.log2(Math.max(C.width,C.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?C.mipmaps.length:1}function A(O){const C=O.target;C.removeEventListener("dispose",A),P(C),C.isVideoTexture&&u.delete(C)}function E(O){const C=O.target;C.removeEventListener("dispose",E),b(C)}function P(O){const C=n.get(O);if(C.__webglInit===void 0)return;const j=O.source,re=f.get(j);if(re){const le=re[C.__cacheKey];le.usedTimes--,le.usedTimes===0&&y(O),Object.keys(re).length===0&&f.delete(j)}n.remove(O)}function y(O){const C=n.get(O);i.deleteTexture(C.__webglTexture);const j=O.source,re=f.get(j);delete re[C.__cacheKey],a.memory.textures--}function b(O){const C=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(C.__webglFramebuffer[re]))for(let le=0;le<C.__webglFramebuffer[re].length;le++)i.deleteFramebuffer(C.__webglFramebuffer[re][le]);else i.deleteFramebuffer(C.__webglFramebuffer[re]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[re])}else{if(Array.isArray(C.__webglFramebuffer))for(let re=0;re<C.__webglFramebuffer.length;re++)i.deleteFramebuffer(C.__webglFramebuffer[re]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let re=0;re<C.__webglColorRenderbuffer.length;re++)C.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[re]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const j=O.textures;for(let re=0,le=j.length;re<le;re++){const ie=n.get(j[re]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),a.memory.textures--),n.remove(j[re])}n.remove(O)}let I=0;function B(){I=0}function w(){const O=I;return O>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+r.maxTextures),I+=1,O}function _(O){const C=[];return C.push(O.wrapS),C.push(O.wrapT),C.push(O.wrapR||0),C.push(O.magFilter),C.push(O.minFilter),C.push(O.anisotropy),C.push(O.internalFormat),C.push(O.format),C.push(O.type),C.push(O.generateMipmaps),C.push(O.premultiplyAlpha),C.push(O.flipY),C.push(O.unpackAlignment),C.push(O.colorSpace),C.join()}function T(O,C){const j=n.get(O);if(O.isVideoTexture&&Fe(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&j.__version!==O.version){const re=O.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(j,O,C);return}}else O.isExternalTexture&&(j.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+C)}function R(O,C){const j=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&j.__version!==O.version){q(j,O,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+C)}function U(O,C){const j=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&j.__version!==O.version){q(j,O,C);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+C)}function N(O,C){const j=n.get(O);if(O.version>0&&j.__version!==O.version){J(j,O,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+C)}const z={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},V={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},Q={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function Z(O,C){if(C.type===1015&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===1006||C.magFilter===1007||C.magFilter===1005||C.magFilter===1008||C.minFilter===1006||C.minFilter===1007||C.minFilter===1005||C.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,z[C.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,z[C.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,z[C.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,V[C.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,V[C.minFilter]),C.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,Q[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===1003||C.minFilter!==1005&&C.minFilter!==1008||C.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function ae(O,C){let j=!1;O.__webglInit===void 0&&(O.__webglInit=!0,C.addEventListener("dispose",A));const re=C.source;let le=f.get(re);le===void 0&&(le={},f.set(re,le));const ie=_(C);if(ie!==O.__cacheKey){le[ie]===void 0&&(le[ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),le[ie].usedTimes++;const we=le[O.__cacheKey];we!==void 0&&(le[O.__cacheKey].usedTimes--,we.usedTimes===0&&y(C)),O.__cacheKey=ie,O.__webglTexture=le[ie].texture}return j}function fe(O,C,j){return Math.floor(Math.floor(O/j)/C)}function ve(O,C,j,re){const ie=O.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,j,re,C.data);else{ie.sort((de,_e)=>de.start-_e.start);let we=0;for(let de=1;de<ie.length;de++){const _e=ie[we],Ne=ie[de],Ie=_e.start+_e.count,Se=fe(Ne.start,C.width,4),Xe=fe(_e.start,C.width,4);Ne.start<=Ie+1&&Se===Xe&&fe(Ne.start+Ne.count-1,C.width,4)===Se?_e.count=Math.max(_e.count,Ne.start+Ne.count-_e.start):(++we,ie[we]=Ne)}ie.length=we+1;const ge=i.getParameter(i.UNPACK_ROW_LENGTH),Re=i.getParameter(i.UNPACK_SKIP_PIXELS),Pe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let de=0,_e=ie.length;de<_e;de++){const Ne=ie[de],Ie=Math.floor(Ne.start/4),Se=Math.ceil(Ne.count/4),Xe=Ie%C.width,W=Math.floor(Ie/C.width),k=Se,G=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,W),t.texSubImage2D(i.TEXTURE_2D,0,Xe,W,k,G,j,re,C.data)}O.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ge),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pe)}}function q(O,C,j){let re=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(re=i.TEXTURE_3D);const le=ae(O,C),ie=C.source;t.bindTexture(re,O.__webglTexture,i.TEXTURE0+j);const we=n.get(ie);if(ie.version!==we.__version||le===!0){t.activeTexture(i.TEXTURE0+j);const ge=st.getPrimaries(st.workingColorSpace),Re=C.colorSpace===""?null:st.getPrimaries(C.colorSpace),Pe=C.colorSpace===""||ge===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let de=v(C.image,!1,r.maxTextureSize);de=qe(C,de);const _e=s.convert(C.format,C.colorSpace),Ne=s.convert(C.type);let Ie=S(C.internalFormat,_e,Ne,C.colorSpace,C.isVideoTexture);Z(re,C);let Se;const Xe=C.mipmaps,W=C.isVideoTexture!==!0,k=we.__version===void 0||le===!0,G=ie.dataReady,K=L(C,de);if(C.isDepthTexture)Ie=x(C.format===1027,C.type),k&&(W?t.texStorage2D(i.TEXTURE_2D,1,Ie,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,Ie,de.width,de.height,0,_e,Ne,null));else if(C.isDataTexture)if(Xe.length>0){W&&k&&t.texStorage2D(i.TEXTURE_2D,K,Ie,Xe[0].width,Xe[0].height);for(let $=0,te=Xe.length;$<te;$++)Se=Xe[$],W?G&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,Se.width,Se.height,_e,Ne,Se.data):t.texImage2D(i.TEXTURE_2D,$,Ie,Se.width,Se.height,0,_e,Ne,Se.data);C.generateMipmaps=!1}else W?(k&&t.texStorage2D(i.TEXTURE_2D,K,Ie,de.width,de.height),G&&ve(C,de,_e,Ne)):t.texImage2D(i.TEXTURE_2D,0,Ie,de.width,de.height,0,_e,Ne,de.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){W&&k&&t.texStorage3D(i.TEXTURE_2D_ARRAY,K,Ie,Xe[0].width,Xe[0].height,de.depth);for(let $=0,te=Xe.length;$<te;$++)if(Se=Xe[$],C.format!==1023)if(_e!==null)if(W){if(G)if(C.layerUpdates.size>0){const xe=la(Se.width,Se.height,C.format,C.type);for(const Me of C.layerUpdates){const Ve=Se.data.subarray(Me*xe/Se.data.BYTES_PER_ELEMENT,(Me+1)*xe/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,Me,Se.width,Se.height,1,_e,Ve)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Se.width,Se.height,de.depth,_e,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Ie,Se.width,Se.height,de.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Se.width,Se.height,de.depth,_e,Ne,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,$,Ie,Se.width,Se.height,de.depth,0,_e,Ne,Se.data)}else{W&&k&&t.texStorage2D(i.TEXTURE_2D,K,Ie,Xe[0].width,Xe[0].height);for(let $=0,te=Xe.length;$<te;$++)Se=Xe[$],C.format!==1023?_e!==null?W?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,Se.width,Se.height,_e,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,$,Ie,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?G&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,Se.width,Se.height,_e,Ne,Se.data):t.texImage2D(i.TEXTURE_2D,$,Ie,Se.width,Se.height,0,_e,Ne,Se.data)}else if(C.isDataArrayTexture)if(W){if(k&&t.texStorage3D(i.TEXTURE_2D_ARRAY,K,Ie,de.width,de.height,de.depth),G)if(C.layerUpdates.size>0){const $=la(de.width,de.height,C.format,C.type);for(const te of C.layerUpdates){const xe=de.data.subarray(te*$/de.data.BYTES_PER_ELEMENT,(te+1)*$/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,de.width,de.height,1,_e,Ne,xe)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,_e,Ne,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,de.width,de.height,de.depth,0,_e,Ne,de.data);else if(C.isData3DTexture)W?(k&&t.texStorage3D(i.TEXTURE_3D,K,Ie,de.width,de.height,de.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,_e,Ne,de.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,de.width,de.height,de.depth,0,_e,Ne,de.data);else if(C.isFramebufferTexture){if(k)if(W)t.texStorage2D(i.TEXTURE_2D,K,Ie,de.width,de.height);else{let $=de.width,te=de.height;for(let xe=0;xe<K;xe++)t.texImage2D(i.TEXTURE_2D,xe,Ie,$,te,0,_e,Ne,null),$>>=1,te>>=1}}else if(Xe.length>0){if(W&&k){const $=Ze(Xe[0]);t.texStorage2D(i.TEXTURE_2D,K,Ie,$.width,$.height)}for(let $=0,te=Xe.length;$<te;$++)Se=Xe[$],W?G&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,_e,Ne,Se):t.texImage2D(i.TEXTURE_2D,$,Ie,_e,Ne,Se);C.generateMipmaps=!1}else if(W){if(k){const $=Ze(de);t.texStorage2D(i.TEXTURE_2D,K,Ie,$.width,$.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Ne,de)}else t.texImage2D(i.TEXTURE_2D,0,Ie,_e,Ne,de);g(C)&&d(re),we.__version=ie.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function J(O,C,j){if(C.image.length!==6)return;const re=ae(O,C),le=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+j);const ie=n.get(le);if(le.version!==ie.__version||re===!0){t.activeTexture(i.TEXTURE0+j);const we=st.getPrimaries(st.workingColorSpace),ge=C.colorSpace===""?null:st.getPrimaries(C.colorSpace),Re=C.colorSpace===""||we===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const Pe=C.isCompressedTexture||C.image[0].isCompressedTexture,de=C.image[0]&&C.image[0].isDataTexture,_e=[];for(let te=0;te<6;te++)!Pe&&!de?_e[te]=v(C.image[te],!0,r.maxCubemapSize):_e[te]=de?C.image[te].image:C.image[te],_e[te]=qe(C,_e[te]);const Ne=_e[0],Ie=s.convert(C.format,C.colorSpace),Se=s.convert(C.type),Xe=S(C.internalFormat,Ie,Se,C.colorSpace),W=C.isVideoTexture!==!0,k=ie.__version===void 0||re===!0,G=le.dataReady;let K=L(C,Ne);Z(i.TEXTURE_CUBE_MAP,C);let $;if(Pe){W&&k&&t.texStorage2D(i.TEXTURE_CUBE_MAP,K,Xe,Ne.width,Ne.height);for(let te=0;te<6;te++){$=_e[te].mipmaps;for(let xe=0;xe<$.length;xe++){const Me=$[xe];C.format!==1023?Ie!==null?W?G&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,xe,0,0,Me.width,Me.height,Ie,Me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,xe,Xe,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,xe,0,0,Me.width,Me.height,Ie,Se,Me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,xe,Xe,Me.width,Me.height,0,Ie,Se,Me.data)}}}else{if($=C.mipmaps,W&&k){$.length>0&&K++;const te=Ze(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,K,Xe,te.width,te.height)}for(let te=0;te<6;te++)if(de){W?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,_e[te].width,_e[te].height,Ie,Se,_e[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Xe,_e[te].width,_e[te].height,0,Ie,Se,_e[te].data);for(let xe=0;xe<$.length;xe++){const Ve=$[xe].image[te].image;W?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,xe+1,0,0,Ve.width,Ve.height,Ie,Se,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,xe+1,Xe,Ve.width,Ve.height,0,Ie,Se,Ve.data)}}else{W?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ie,Se,_e[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Xe,Ie,Se,_e[te]);for(let xe=0;xe<$.length;xe++){const Me=$[xe];W?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,xe+1,0,0,Ie,Se,Me.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,xe+1,Xe,Ie,Se,Me.image[te])}}}g(C)&&d(i.TEXTURE_CUBE_MAP),ie.__version=le.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function se(O,C,j,re,le,ie){const we=s.convert(j.format,j.colorSpace),ge=s.convert(j.type),Re=S(j.internalFormat,we,ge,j.colorSpace),Pe=n.get(C),de=n.get(j);if(de.__renderTarget=C,!Pe.__hasExternalTextures){const _e=Math.max(1,C.width>>ie),Ne=Math.max(1,C.height>>ie);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,ie,Re,_e,Ne,C.depth,0,we,ge,null):t.texImage2D(le,ie,Re,_e,Ne,0,we,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),ye(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,le,de.__webglTexture,0,Be(C)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,le,de.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(O,C,j){if(i.bindRenderbuffer(i.RENDERBUFFER,O),C.depthBuffer){const re=C.depthTexture,le=re&&re.isDepthTexture?re.type:null,ie=x(C.stencilBuffer,le),we=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=Be(C);ye(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,ie,C.width,C.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,ie,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ie,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,O)}else{const re=C.textures;for(let le=0;le<re.length;le++){const ie=re[le],we=s.convert(ie.format,ie.colorSpace),ge=s.convert(ie.type),Re=S(ie.internalFormat,we,ge,ie.colorSpace),Pe=Be(C);j&&ye(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,Re,C.width,C.height):ye(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe,Re,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Re,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ce(O,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const re=n.get(C.depthTexture);re.__renderTarget=C,(!re.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),T(C.depthTexture,0);const le=re.__webglTexture,ie=Be(C);if(C.depthTexture.format===1026)ye(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(C.depthTexture.format===1027)ye(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function he(O){const C=n.get(O),j=O.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==O.depthTexture){const re=O.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),re){const le=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,re.removeEventListener("dispose",le)};re.addEventListener("dispose",le),C.__depthDisposeCallback=le}C.__boundDepthTexture=re}if(O.depthTexture&&!C.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");const re=O.texture.mipmaps;re&&re.length>0?ce(C.__webglFramebuffer[0],O):ce(C.__webglFramebuffer,O)}else if(j){C.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[re]),C.__webglDepthbuffer[re]===void 0)C.__webglDepthbuffer[re]=i.createRenderbuffer(),pe(C.__webglDepthbuffer[re],O,!1);else{const le=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=C.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ie)}}else{const re=O.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),pe(C.__webglDepthbuffer,O,!1);else{const le=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ie)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(O,C,j){const re=n.get(O);C!==void 0&&se(re.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&he(O)}function F(O){const C=O.texture,j=n.get(O),re=n.get(C);O.addEventListener("dispose",E);const le=O.textures,ie=O.isWebGLCubeRenderTarget===!0,we=le.length>1;if(we||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=C.version,a.memory.textures++),ie){j.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(C.mipmaps&&C.mipmaps.length>0){j.__webglFramebuffer[ge]=[];for(let Re=0;Re<C.mipmaps.length;Re++)j.__webglFramebuffer[ge][Re]=i.createFramebuffer()}else j.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){j.__webglFramebuffer=[];for(let ge=0;ge<C.mipmaps.length;ge++)j.__webglFramebuffer[ge]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(we)for(let ge=0,Re=le.length;ge<Re;ge++){const Pe=n.get(le[ge]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(O.samples>0&&ye(O)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ge=0;ge<le.length;ge++){const Re=le[ge];j.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[ge]);const Pe=s.convert(Re.format,Re.colorSpace),de=s.convert(Re.type),_e=S(Re.internalFormat,Pe,de,Re.colorSpace,O.isXRRenderTarget===!0),Ne=Be(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,_e,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,j.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(j.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),Z(i.TEXTURE_CUBE_MAP,C);for(let ge=0;ge<6;ge++)if(C.mipmaps&&C.mipmaps.length>0)for(let Re=0;Re<C.mipmaps.length;Re++)se(j.__webglFramebuffer[ge][Re],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Re);else se(j.__webglFramebuffer[ge],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);g(C)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let ge=0,Re=le.length;ge<Re;ge++){const Pe=le[ge],de=n.get(Pe);let _e=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(_e=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,de.__webglTexture),Z(_e,Pe),se(j.__webglFramebuffer,O,Pe,i.COLOR_ATTACHMENT0+ge,_e,0),g(Pe)&&d(_e)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ge=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,re.__webglTexture),Z(ge,C),C.mipmaps&&C.mipmaps.length>0)for(let Re=0;Re<C.mipmaps.length;Re++)se(j.__webglFramebuffer[Re],O,C,i.COLOR_ATTACHMENT0,ge,Re);else se(j.__webglFramebuffer,O,C,i.COLOR_ATTACHMENT0,ge,0);g(C)&&d(ge),t.unbindTexture()}O.depthBuffer&&he(O)}function Le(O){const C=O.textures;for(let j=0,re=C.length;j<re;j++){const le=C[j];if(g(le)){const ie=M(O),we=n.get(le).__webglTexture;t.bindTexture(ie,we),d(ie),t.unbindTexture()}}}const De=[],ue=[];function oe(O){if(O.samples>0){if(ye(O)===!1){const C=O.textures,j=O.width,re=O.height;let le=i.COLOR_BUFFER_BIT;const ie=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(O),ge=C.length>1;if(ge)for(let Pe=0;Pe<C.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);const Re=O.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Pe=0;Pe<C.length;Pe++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Pe]);const de=n.get(C[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,j,re,0,0,j,re,le,i.NEAREST),l===!0&&(De.length=0,ue.length=0,De.push(i.COLOR_ATTACHMENT0+Pe),O.depthBuffer&&O.resolveDepthBuffer===!1&&(De.push(ie),ue.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ue)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let Pe=0;Pe<C.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,we.__webglColorRenderbuffer[Pe]);const de=n.get(C[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,de,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){const C=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Be(O){return Math.min(r.maxSamples,O.samples)}function ye(O){const C=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Fe(O){const C=a.render.frame;u.get(O)!==C&&(u.set(O,C),O.update())}function qe(O,C){const j=O.colorSpace,re=O.format,le=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||j!==ci&&j!==""&&(st.getTransfer(j)===lt?(re!==1023||le!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),C}function Ze(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=w,this.resetTextureUnits=B,this.setTexture2D=T,this.setTexture2DArray=R,this.setTexture3D=U,this.setTextureCube=N,this.rebindTextures=Ce,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=se,this.useMultisampledRTT=ye}function Bd(i,e){function t(n,r=""){let s;const a=st.getTransfer(r);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===36196||n===37492)return a===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===37496)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===37808)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===36492)return a===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===36283)return s.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Od=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zd=`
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

}`;class kd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Qa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Zt({vertexShader:Od,fragmentShader:zd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Gd extends di{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,m=null;const v=typeof XRWebGLBinding<"u",g=new kd,d={},M=t.getContextAttributes();let S=null,x=null;const L=[],A=[],E=new Te;let P=null;const y=new Ht;y.viewport=new gt;const b=new Ht;b.viewport=new gt;const I=[y,b],B=new oc;let w=null,_=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=L[q];return J===void 0&&(J=new Yr,L[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=L[q];return J===void 0&&(J=new Yr,L[q]=J),J.getGripSpace()},this.getHand=function(q){let J=L[q];return J===void 0&&(J=new Yr,L[q]=J),J.getHandSpace()};function T(q){const J=A.indexOf(q.inputSource);if(J===-1)return;const se=L[J];se!==void 0&&(se.update(q.inputSource,q.frame,c||a),se.dispatchEvent({type:q.type,data:q.inputSource}))}function R(){r.removeEventListener("select",T),r.removeEventListener("selectstart",T),r.removeEventListener("selectend",T),r.removeEventListener("squeeze",T),r.removeEventListener("squeezestart",T),r.removeEventListener("squeezeend",T),r.removeEventListener("end",R),r.removeEventListener("inputsourceschange",U);for(let q=0;q<L.length;q++){const J=A[q];J!==null&&(A[q]=null,L[q].disconnect(J))}w=null,_=null,g.reset();for(const q in d)delete d[q];e.setRenderTarget(S),p=null,f=null,h=null,r=null,x=null,ve.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",T),r.addEventListener("selectstart",T),r.addEventListener("selectend",T),r.addEventListener("squeeze",T),r.addEventListener("squeezestart",T),r.addEventListener("squeezeend",T),r.addEventListener("end",R),r.addEventListener("inputsourceschange",U),M.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,pe=null,ce=null;M.depth&&(ce=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=M.stencil?1027:1026,pe=M.stencil?1020:1014);const he={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(he),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Wt(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new ms(f.textureWidth,f.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const se={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Wt(p.framebufferWidth,p.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ve.setContext(r),ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(q){for(let J=0;J<q.removed.length;J++){const se=q.removed[J],pe=A.indexOf(se);pe>=0&&(A[pe]=null,L[pe].disconnect(se))}for(let J=0;J<q.added.length;J++){const se=q.added[J];let pe=A.indexOf(se);if(pe===-1){for(let he=0;he<L.length;he++)if(he>=A.length){A.push(se),pe=he;break}else if(A[he]===null){A[he]=se,pe=he;break}if(pe===-1)break}const ce=L[pe];ce&&ce.connect(se)}}const N=new H,z=new H;function V(q,J,se){N.setFromMatrixPosition(J.matrixWorld),z.setFromMatrixPosition(se.matrixWorld);const pe=N.distanceTo(z),ce=J.projectionMatrix.elements,he=se.projectionMatrix.elements,Ce=ce[14]/(ce[10]-1),F=ce[14]/(ce[10]+1),Le=(ce[9]+1)/ce[5],De=(ce[9]-1)/ce[5],ue=(ce[8]-1)/ce[0],oe=(he[8]+1)/he[0],Be=Ce*ue,ye=Ce*oe,Fe=pe/(-ue+oe),qe=Fe*-ue;if(J.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(qe),q.translateZ(Fe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ce[10]===-1)q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Ze=Ce+Fe,O=F+Fe,C=Be-qe,j=ye+(pe-qe),re=Le*F/O*Ze,le=De*F/O*Ze;q.projectionMatrix.makePerspective(C,j,re,le,Ze,O),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Q(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let J=q.near,se=q.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(se=g.depthFar)),B.near=b.near=y.near=J,B.far=b.far=y.far=se,(w!==B.near||_!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),w=B.near,_=B.far),B.layers.mask=q.layers.mask|6,y.layers.mask=B.layers.mask&3,b.layers.mask=B.layers.mask&5;const pe=q.parent,ce=B.cameras;Q(B,pe);for(let he=0;he<ce.length;he++)Q(ce[he],pe);ce.length===2?V(B,y,b):B.projectionMatrix.copy(y.projectionMatrix),Z(q,B,pe)};function Z(q,J,se){se===null?q.matrix.copy(J.matrixWorld):(q.matrix.copy(se.matrixWorld),q.matrix.invert(),q.matrix.multiply(J.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Li*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(q){return d[q]};let ae=null;function fe(q,J){if(u=J.getViewerPose(c||a),m=J,u!==null){const se=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let pe=!1;se.length!==B.cameras.length&&(B.cameras.length=0,pe=!0);for(let F=0;F<se.length;F++){const Le=se[F];let De=null;if(p!==null)De=p.getViewport(Le);else{const oe=h.getViewSubImage(f,Le);De=oe.viewport,F===0&&(e.setRenderTargetTextures(x,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(x))}let ue=I[F];ue===void 0&&(ue=new Ht,ue.layers.enable(F),ue.viewport=new gt,I[F]=ue),ue.matrix.fromArray(Le.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(Le.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(De.x,De.y,De.width,De.height),F===0&&(B.matrix.copy(ue.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),pe===!0&&B.cameras.push(ue)}const ce=r.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const F=h.getDepthInformation(se[0]);F&&F.isValid&&F.texture&&g.init(F,r.renderState)}if(ce&&ce.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let F=0;F<se.length;F++){const Le=se[F].camera;if(Le){let De=d[Le];De||(De=new Qa,d[Le]=De);const ue=h.getCameraImage(Le);De.sourceTexture=ue}}}}for(let se=0;se<L.length;se++){const pe=A[se],ce=L[se];pe!==null&&ce!==void 0&&ce.update(pe,J,c||a)}ae&&ae(q,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}const ve=new fo;ve.setAnimationLoop(fe),this.setAnimationLoop=function(q){ae=q},this.dispose=function(){}}}const Pn=new Nt,Vd=new at;function Hd(i,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Xa(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function r(g,d,M,S,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(g,d):d.isMeshToonMaterial?(s(g,d),h(g,d)):d.isMeshPhongMaterial?(s(g,d),u(g,d)):d.isMeshStandardMaterial?(s(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,x)):d.isMeshMatcapMaterial?(s(g,d),m(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),v(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,M,S):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===1&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===1&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const M=e.get(d),S=M.envMap,x=M.envMapRotation;S&&(g.envMap.value=S,Pn.copy(x),Pn.x*=-1,Pn.y*=-1,Pn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Pn.y*=-1,Pn.z*=-1),g.envMapRotation.value.setFromMatrix4(Vd.makeRotationFromEuler(Pn)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,M,S){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*M,g.scale.value=S*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function h(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,M){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===1&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function v(g,d){const M=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Wd(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){const x=S.program;n.uniformBlockBinding(M,x)}function c(M,S){let x=r[M.id];x===void 0&&(m(M),x=u(M),r[M.id]=x,M.addEventListener("dispose",g));const L=S.program;n.updateUBOMapping(M,L);const A=e.render.frame;s[M.id]!==A&&(f(M),s[M.id]=A)}function u(M){const S=h();M.__bindingPointIndex=S;const x=i.createBuffer(),L=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,L,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,x),x}function h(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const S=r[M.id],x=M.uniforms,L=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,E=x.length;A<E;A++){const P=Array.isArray(x[A])?x[A]:[x[A]];for(let y=0,b=P.length;y<b;y++){const I=P[y];if(p(I,A,y,L)===!0){const B=I.__offset,w=Array.isArray(I.value)?I.value:[I.value];let _=0;for(let T=0;T<w.length;T++){const R=w[T],U=v(R);typeof R=="number"||typeof R=="boolean"?(I.__data[0]=R,i.bufferSubData(i.UNIFORM_BUFFER,B+_,I.__data)):R.isMatrix3?(I.__data[0]=R.elements[0],I.__data[1]=R.elements[1],I.__data[2]=R.elements[2],I.__data[3]=0,I.__data[4]=R.elements[3],I.__data[5]=R.elements[4],I.__data[6]=R.elements[5],I.__data[7]=0,I.__data[8]=R.elements[6],I.__data[9]=R.elements[7],I.__data[10]=R.elements[8],I.__data[11]=0):(R.toArray(I.__data,_),_+=U.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,S,x,L){const A=M.value,E=S+"_"+x;if(L[E]===void 0)return typeof A=="number"||typeof A=="boolean"?L[E]=A:L[E]=A.clone(),!0;{const P=L[E];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return L[E]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function m(M){const S=M.uniforms;let x=0;const L=16;for(let E=0,P=S.length;E<P;E++){const y=Array.isArray(S[E])?S[E]:[S[E]];for(let b=0,I=y.length;b<I;b++){const B=y[b],w=Array.isArray(B.value)?B.value:[B.value];for(let _=0,T=w.length;_<T;_++){const R=w[_],U=v(R),N=x%L,z=N%U.boundary,V=N+z;x+=z,V!==0&&L-V<U.storage&&(x+=L-V),B.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=U.storage}}}const A=x%L;return A>0&&(x+=L-A),M.__size=x,M.__cache={},this}function v(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function g(M){const S=M.target;S.removeEventListener("dispose",g);const x=a.indexOf(S.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function d(){for(const M in r)i.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:l,update:c,dispose:d}}class Xd{constructor(e={}){const{canvas:t=Wo(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,d=null;const M=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let L=!1;this._outputColorSpace=Ct;let A=0,E=0,P=null,y=-1,b=null;const I=new gt,B=new gt;let w=null;const _=new ze(0);let T=0,R=t.width,U=t.height,N=1,z=null,V=null;const Q=new gt(0,0,R,U),Z=new gt(0,0,R,U);let ae=!1;const fe=new ps;let ve=!1,q=!1;const J=new at,se=new H,pe=new gt,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let he=!1;function Ce(){return P===null?N:1}let F=n;function Le(D,X){return t.getContext(D,X)}try{const D={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",G,!1),t.addEventListener("webglcontextrestored",K,!1),t.addEventListener("webglcontextcreationerror",$,!1),F===null){const X="webgl2";if(F=Le(X,D),F===null)throw Le(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let De,ue,oe,Be,ye,Fe,qe,Ze,O,C,j,re,le,ie,we,ge,Re,Pe,de,_e,Ne,Ie,Se,Xe;function W(){De=new ef(F),De.init(),Ie=new Bd(F,De),ue=new Yh(F,De,e,Ie),oe=new Fd(F,De),ue.reversedDepthBuffer&&f&&oe.buffers.depth.setReversed(!0),Be=new rf(F),ye=new Sd,Fe=new Nd(F,De,oe,ye,ue,Ie,Be),qe=new Zh(x),Ze=new Qh(x),O=new cc(F),Se=new Xh(F,O),C=new tf(F,O,Be,Se),j=new af(F,C,O,Be),de=new sf(F,ue,Fe),ge=new jh(ye),re=new yd(x,qe,Ze,De,ue,Se,ge),le=new Hd(x,ye),ie=new Ed,we=new Pd(De),Pe=new Wh(x,qe,Ze,oe,j,p,l),Re=new Ud(x,j,ue),Xe=new Wd(F,Be,ue,oe),_e=new qh(F,De,Be),Ne=new nf(F,De,Be),Be.programs=re.programs,x.capabilities=ue,x.extensions=De,x.properties=ye,x.renderLists=ie,x.shadowMap=Re,x.state=oe,x.info=Be}W();const k=new Gd(x,F);this.xr=k,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const D=De.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=De.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(D){D!==void 0&&(N=D,this.setSize(R,U,!1))},this.getSize=function(D){return D.set(R,U)},this.setSize=function(D,X,ee=!0){if(k.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}R=D,U=X,t.width=Math.floor(D*N),t.height=Math.floor(X*N),ee===!0&&(t.style.width=D+"px",t.style.height=X+"px"),this.setViewport(0,0,D,X)},this.getDrawingBufferSize=function(D){return D.set(R*N,U*N).floor()},this.setDrawingBufferSize=function(D,X,ee){R=D,U=X,N=ee,t.width=Math.floor(D*ee),t.height=Math.floor(X*ee),this.setViewport(0,0,D,X)},this.getCurrentViewport=function(D){return D.copy(I)},this.getViewport=function(D){return D.copy(Q)},this.setViewport=function(D,X,ee,ne){D.isVector4?Q.set(D.x,D.y,D.z,D.w):Q.set(D,X,ee,ne),oe.viewport(I.copy(Q).multiplyScalar(N).round())},this.getScissor=function(D){return D.copy(Z)},this.setScissor=function(D,X,ee,ne){D.isVector4?Z.set(D.x,D.y,D.z,D.w):Z.set(D,X,ee,ne),oe.scissor(B.copy(Z).multiplyScalar(N).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(D){oe.setScissorTest(ae=D)},this.setOpaqueSort=function(D){z=D},this.setTransparentSort=function(D){V=D},this.getClearColor=function(D){return D.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(D=!0,X=!0,ee=!0){let ne=0;if(D){let Y=!1;if(P!==null){const me=P.texture.format;Y=me===1033||me===1031||me===1029}if(Y){const me=P.texture.type,Ee=me===1009||me===1014||me===1012||me===1020||me===1017||me===1018,Ue=Pe.getClearColor(),Ae=Pe.getClearAlpha(),Ge=Ue.r,He=Ue.g,Oe=Ue.b;Ee?(m[0]=Ge,m[1]=He,m[2]=Oe,m[3]=Ae,F.clearBufferuiv(F.COLOR,0,m)):(v[0]=Ge,v[1]=He,v[2]=Oe,v[3]=Ae,F.clearBufferiv(F.COLOR,0,v))}else ne|=F.COLOR_BUFFER_BIT}X&&(ne|=F.DEPTH_BUFFER_BIT),ee&&(ne|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",G,!1),t.removeEventListener("webglcontextrestored",K,!1),t.removeEventListener("webglcontextcreationerror",$,!1),Pe.dispose(),ie.dispose(),we.dispose(),ye.dispose(),qe.dispose(),Ze.dispose(),j.dispose(),Se.dispose(),Xe.dispose(),re.dispose(),k.dispose(),k.removeEventListener("sessionstart",ut),k.removeEventListener("sessionend",zi),an.stop()};function G(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function K(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const D=Be.autoReset,X=Re.enabled,ee=Re.autoUpdate,ne=Re.needsUpdate,Y=Re.type;W(),Be.autoReset=D,Re.enabled=X,Re.autoUpdate=ee,Re.needsUpdate=ne,Re.type=Y}function $(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function te(D){const X=D.target;X.removeEventListener("dispose",te),xe(X)}function xe(D){Me(D),ye.remove(D)}function Me(D){const X=ye.get(D).programs;X!==void 0&&(X.forEach(function(ee){re.releaseProgram(ee)}),D.isShaderMaterial&&re.releaseShaderCache(D))}this.renderBufferDirect=function(D,X,ee,ne,Y,me){X===null&&(X=ce);const Ee=Y.isMesh&&Y.matrixWorld.determinant()<0,Ue=So(D,X,ee,ne,Y);oe.setMaterial(ne,Ee);let Ae=ee.index,Ge=1;if(ne.wireframe===!0){if(Ae=C.getWireframeAttribute(ee),Ae===void 0)return;Ge=2}const He=ee.drawRange,Oe=ee.attributes.position;let $e=He.start*Ge,ot=(He.start+He.count)*Ge;me!==null&&($e=Math.max($e,me.start*Ge),ot=Math.min(ot,(me.start+me.count)*Ge)),Ae!==null?($e=Math.max($e,0),ot=Math.min(ot,Ae.count)):Oe!=null&&($e=Math.max($e,0),ot=Math.min(ot,Oe.count));const yt=ot-$e;if(yt<0||yt===1/0)return;Se.setup(Y,ne,Ue,ee,Ae);let mt,ht=_e;if(Ae!==null&&(mt=O.get(Ae),ht=Ne,ht.setIndex(mt)),Y.isMesh)ne.wireframe===!0?(oe.setLineWidth(ne.wireframeLinewidth*Ce()),ht.setMode(F.LINES)):ht.setMode(F.TRIANGLES);else if(Y.isLine){let ke=ne.linewidth;ke===void 0&&(ke=1),oe.setLineWidth(ke*Ce()),Y.isLineSegments?ht.setMode(F.LINES):Y.isLineLoop?ht.setMode(F.LINE_LOOP):ht.setMode(F.LINE_STRIP)}else Y.isPoints?ht.setMode(F.POINTS):Y.isSprite&&ht.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Ui("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(De.get("WEBGL_multi_draw"))ht.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const ke=Y._multiDrawStarts,xt=Y._multiDrawCounts,rt=Y._multiDrawCount,zt=Ae?O.get(Ae).bytesPerElement:1,Hn=ye.get(ne).currentProgram.getUniforms();for(let kt=0;kt<rt;kt++)Hn.setValue(F,"_gl_DrawID",kt),ht.render(ke[kt]/zt,xt[kt])}else if(Y.isInstancedMesh)ht.renderInstances($e,yt,Y.count);else if(ee.isInstancedBufferGeometry){const ke=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,xt=Math.min(ee.instanceCount,ke);ht.renderInstances($e,yt,xt)}else ht.render($e,yt)};function Ve(D,X,ee){D.transparent===!0&&D.side===2&&D.forceSinglePass===!1?(D.side=1,D.needsUpdate=!0,Gi(D,X,ee),D.side=0,D.needsUpdate=!0,Gi(D,X,ee),D.side=2):Gi(D,X,ee)}this.compile=function(D,X,ee=null){ee===null&&(ee=D),d=we.get(ee),d.init(X),S.push(d),ee.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),D!==ee&&D.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),d.setupLights();const ne=new Set;return D.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const me=Y.material;if(me)if(Array.isArray(me))for(let Ee=0;Ee<me.length;Ee++){const Ue=me[Ee];Ve(Ue,ee,Y),ne.add(Ue)}else Ve(me,ee,Y),ne.add(me)}),d=S.pop(),ne},this.compileAsync=function(D,X,ee=null){const ne=this.compile(D,X,ee);return new Promise(Y=>{function me(){if(ne.forEach(function(Ee){ye.get(Ee).currentProgram.isReady()&&ne.delete(Ee)}),ne.size===0){Y(D);return}setTimeout(me,10)}De.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let We=null;function ft(D){We&&We(D)}function ut(){an.stop()}function zi(){an.start()}const an=new fo;an.setAnimationLoop(ft),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(D){We=D,k.setAnimationLoop(D),D===null?an.stop():an.start()},k.addEventListener("sessionstart",ut),k.addEventListener("sessionend",zi),this.render=function(D,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(k.cameraAutoUpdate===!0&&k.updateCamera(X),X=k.getCamera()),D.isScene===!0&&D.onBeforeRender(x,D,X,P),d=we.get(D,S.length),d.init(X),S.push(d),J.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),fe.setFromProjectionMatrix(J,2e3,X.reversedDepth),q=this.localClippingEnabled,ve=ge.init(this.clippingPlanes,q),g=ie.get(D,M.length),g.init(),M.push(g),k.enabled===!0&&k.isPresenting===!0){const me=x.xr.getDepthSensingMesh();me!==null&&mi(me,X,-1/0,x.sortObjects)}mi(D,X,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(z,V),he=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,he&&Pe.addToRenderList(g,D),this.info.render.frame++,ve===!0&&ge.beginShadows();const ee=d.state.shadowsArray;Re.render(ee,D,X),ve===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();const ne=g.opaque,Y=g.transmissive;if(d.setupLights(),X.isArrayCamera){const me=X.cameras;if(Y.length>0)for(let Ee=0,Ue=me.length;Ee<Ue;Ee++){const Ae=me[Ee];Rs(ne,Y,D,Ae)}he&&Pe.render(D);for(let Ee=0,Ue=me.length;Ee<Ue;Ee++){const Ae=me[Ee];As(g,D,Ae,Ae.viewport)}}else Y.length>0&&Rs(ne,Y,D,X),he&&Pe.render(D),As(g,D,X);P!==null&&E===0&&(Fe.updateMultisampleRenderTarget(P),Fe.updateRenderTargetMipmap(P)),D.isScene===!0&&D.onAfterRender(x,D,X),Se.resetDefaultState(),y=-1,b=null,S.pop(),S.length>0?(d=S[S.length-1],ve===!0&&ge.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function mi(D,X,ee,ne){if(D.visible===!1)return;if(D.layers.test(X.layers)){if(D.isGroup)ee=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(X);else if(D.isLight)d.pushLight(D),D.castShadow&&d.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||fe.intersectsSprite(D)){ne&&pe.setFromMatrixPosition(D.matrixWorld).applyMatrix4(J);const Ee=j.update(D),Ue=D.material;Ue.visible&&g.push(D,Ee,Ue,ee,pe.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||fe.intersectsObject(D))){const Ee=j.update(D),Ue=D.material;if(ne&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),pe.copy(D.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),pe.copy(Ee.boundingSphere.center)),pe.applyMatrix4(D.matrixWorld).applyMatrix4(J)),Array.isArray(Ue)){const Ae=Ee.groups;for(let Ge=0,He=Ae.length;Ge<He;Ge++){const Oe=Ae[Ge],$e=Ue[Oe.materialIndex];$e&&$e.visible&&g.push(D,Ee,$e,ee,pe.z,Oe)}}else Ue.visible&&g.push(D,Ee,Ue,ee,pe.z,null)}}const me=D.children;for(let Ee=0,Ue=me.length;Ee<Ue;Ee++)mi(me[Ee],X,ee,ne)}function As(D,X,ee,ne){const Y=D.opaque,me=D.transmissive,Ee=D.transparent;d.setupLightsView(ee),ve===!0&&ge.setGlobalState(x.clippingPlanes,ee),ne&&oe.viewport(I.copy(ne)),Y.length>0&&ki(Y,X,ee),me.length>0&&ki(me,X,ee),Ee.length>0&&ki(Ee,X,ee),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Rs(D,X,ee,ne){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ne.id]===void 0&&(d.state.transmissionRenderTarget[ne.id]=new Wt(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const me=d.state.transmissionRenderTarget[ne.id],Ee=ne.viewport||I;me.setSize(Ee.z*x.transmissionResolutionScale,Ee.w*x.transmissionResolutionScale);const Ue=x.getRenderTarget(),Ae=x.getActiveCubeFace(),Ge=x.getActiveMipmapLevel();x.setRenderTarget(me),x.getClearColor(_),T=x.getClearAlpha(),T<1&&x.setClearColor(16777215,.5),x.clear(),he&&Pe.render(ee);const He=x.toneMapping;x.toneMapping=0;const Oe=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),d.setupLightsView(ne),ve===!0&&ge.setGlobalState(x.clippingPlanes,ne),ki(D,ee,ne),Fe.updateMultisampleRenderTarget(me),Fe.updateRenderTargetMipmap(me),De.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let ot=0,yt=X.length;ot<yt;ot++){const mt=X[ot],ht=mt.object,ke=mt.geometry,xt=mt.material,rt=mt.group;if(xt.side===2&&ht.layers.test(ne.layers)){const zt=xt.side;xt.side=1,xt.needsUpdate=!0,Cs(ht,ee,ne,ke,xt,rt),xt.side=zt,xt.needsUpdate=!0,$e=!0}}$e===!0&&(Fe.updateMultisampleRenderTarget(me),Fe.updateRenderTargetMipmap(me))}x.setRenderTarget(Ue,Ae,Ge),x.setClearColor(_,T),Oe!==void 0&&(ne.viewport=Oe),x.toneMapping=He}function ki(D,X,ee){const ne=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,me=D.length;Y<me;Y++){const Ee=D[Y],Ue=Ee.object,Ae=Ee.geometry,Ge=Ee.group;let He=Ee.material;He.allowOverride===!0&&ne!==null&&(He=ne),Ue.layers.test(ee.layers)&&Cs(Ue,X,ee,Ae,He,Ge)}}function Cs(D,X,ee,ne,Y,me){D.onBeforeRender(x,X,ee,ne,Y,me),D.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),Y.onBeforeRender(x,X,ee,ne,D,me),Y.transparent===!0&&Y.side===2&&Y.forceSinglePass===!1?(Y.side=1,Y.needsUpdate=!0,x.renderBufferDirect(ee,X,ne,Y,D,me),Y.side=0,Y.needsUpdate=!0,x.renderBufferDirect(ee,X,ne,Y,D,me),Y.side=2):x.renderBufferDirect(ee,X,ne,Y,D,me),D.onAfterRender(x,X,ee,ne,Y,me)}function Gi(D,X,ee){X.isScene!==!0&&(X=ce);const ne=ye.get(D),Y=d.state.lights,me=d.state.shadowsArray,Ee=Y.state.version,Ue=re.getParameters(D,Y.state,me,X,ee),Ae=re.getProgramCacheKey(Ue);let Ge=ne.programs;ne.environment=D.isMeshStandardMaterial?X.environment:null,ne.fog=X.fog,ne.envMap=(D.isMeshStandardMaterial?Ze:qe).get(D.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&D.envMap===null?X.environmentRotation:D.envMapRotation,Ge===void 0&&(D.addEventListener("dispose",te),Ge=new Map,ne.programs=Ge);let He=Ge.get(Ae);if(He!==void 0){if(ne.currentProgram===He&&ne.lightsStateVersion===Ee)return Ls(D,Ue),He}else Ue.uniforms=re.getUniforms(D),D.onBeforeCompile(Ue,x),He=re.acquireProgram(Ue,Ae),Ge.set(Ae,He),ne.uniforms=Ue.uniforms;const Oe=ne.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Oe.clippingPlanes=ge.uniform),Ls(D,Ue),ne.needsLights=Eo(D),ne.lightsStateVersion=Ee,ne.needsLights&&(Oe.ambientLightColor.value=Y.state.ambient,Oe.lightProbe.value=Y.state.probe,Oe.directionalLights.value=Y.state.directional,Oe.directionalLightShadows.value=Y.state.directionalShadow,Oe.spotLights.value=Y.state.spot,Oe.spotLightShadows.value=Y.state.spotShadow,Oe.rectAreaLights.value=Y.state.rectArea,Oe.ltc_1.value=Y.state.rectAreaLTC1,Oe.ltc_2.value=Y.state.rectAreaLTC2,Oe.pointLights.value=Y.state.point,Oe.pointLightShadows.value=Y.state.pointShadow,Oe.hemisphereLights.value=Y.state.hemi,Oe.directionalShadowMap.value=Y.state.directionalShadowMap,Oe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Oe.spotShadowMap.value=Y.state.spotShadowMap,Oe.spotLightMatrix.value=Y.state.spotLightMatrix,Oe.spotLightMap.value=Y.state.spotLightMap,Oe.pointShadowMap.value=Y.state.pointShadowMap,Oe.pointShadowMatrix.value=Y.state.pointShadowMatrix),ne.currentProgram=He,ne.uniformsList=null,He}function Ps(D){if(D.uniformsList===null){const X=D.currentProgram.getUniforms();D.uniformsList=gr.seqWithValue(X.seq,D.uniforms)}return D.uniformsList}function Ls(D,X){const ee=ye.get(D);ee.outputColorSpace=X.outputColorSpace,ee.batching=X.batching,ee.batchingColor=X.batchingColor,ee.instancing=X.instancing,ee.instancingColor=X.instancingColor,ee.instancingMorph=X.instancingMorph,ee.skinning=X.skinning,ee.morphTargets=X.morphTargets,ee.morphNormals=X.morphNormals,ee.morphColors=X.morphColors,ee.morphTargetsCount=X.morphTargetsCount,ee.numClippingPlanes=X.numClippingPlanes,ee.numIntersection=X.numClipIntersection,ee.vertexAlphas=X.vertexAlphas,ee.vertexTangents=X.vertexTangents,ee.toneMapping=X.toneMapping}function So(D,X,ee,ne,Y){X.isScene!==!0&&(X=ce),Fe.resetTextureUnits();const me=X.fog,Ee=ne.isMeshStandardMaterial?X.environment:null,Ue=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ci,Ae=(ne.isMeshStandardMaterial?Ze:qe).get(ne.envMap||Ee),Ge=ne.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,He=!!ee.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Oe=!!ee.morphAttributes.position,$e=!!ee.morphAttributes.normal,ot=!!ee.morphAttributes.color;let yt=0;ne.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(yt=x.toneMapping);const mt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,ht=mt!==void 0?mt.length:0,ke=ye.get(ne),xt=d.state.lights;if(ve===!0&&(q===!0||D!==b)){const Ut=D===b&&ne.id===y;ge.setState(ne,D,Ut)}let rt=!1;ne.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==xt.state.version||ke.outputColorSpace!==Ue||Y.isBatchedMesh&&ke.batching===!1||!Y.isBatchedMesh&&ke.batching===!0||Y.isBatchedMesh&&ke.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&ke.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&ke.instancing===!1||!Y.isInstancedMesh&&ke.instancing===!0||Y.isSkinnedMesh&&ke.skinning===!1||!Y.isSkinnedMesh&&ke.skinning===!0||Y.isInstancedMesh&&ke.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ke.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ke.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ke.instancingMorph===!1&&Y.morphTexture!==null||ke.envMap!==Ae||ne.fog===!0&&ke.fog!==me||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ge.numPlanes||ke.numIntersection!==ge.numIntersection)||ke.vertexAlphas!==Ge||ke.vertexTangents!==He||ke.morphTargets!==Oe||ke.morphNormals!==$e||ke.morphColors!==ot||ke.toneMapping!==yt||ke.morphTargetsCount!==ht)&&(rt=!0):(rt=!0,ke.__version=ne.version);let zt=ke.currentProgram;rt===!0&&(zt=Gi(ne,X,Y));let Hn=!1,kt=!1,gi=!1;const vt=zt.getUniforms(),qt=ke.uniforms;if(oe.useProgram(zt.program)&&(Hn=!0,kt=!0,gi=!0),ne.id!==y&&(y=ne.id,kt=!0),Hn||b!==D){oe.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),vt.setValue(F,"projectionMatrix",D.projectionMatrix),vt.setValue(F,"viewMatrix",D.matrixWorldInverse);const Bt=vt.map.cameraPosition;Bt!==void 0&&Bt.setValue(F,se.setFromMatrixPosition(D.matrixWorld)),ue.logarithmicDepthBuffer&&vt.setValue(F,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&vt.setValue(F,"isOrthographic",D.isOrthographicCamera===!0),b!==D&&(b=D,kt=!0,gi=!0)}if(Y.isSkinnedMesh){vt.setOptional(F,Y,"bindMatrix"),vt.setOptional(F,Y,"bindMatrixInverse");const Ut=Y.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),vt.setValue(F,"boneTexture",Ut.boneTexture,Fe))}Y.isBatchedMesh&&(vt.setOptional(F,Y,"batchingTexture"),vt.setValue(F,"batchingTexture",Y._matricesTexture,Fe),vt.setOptional(F,Y,"batchingIdTexture"),vt.setValue(F,"batchingIdTexture",Y._indirectTexture,Fe),vt.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&vt.setValue(F,"batchingColorTexture",Y._colorsTexture,Fe));const Yt=ee.morphAttributes;if((Yt.position!==void 0||Yt.normal!==void 0||Yt.color!==void 0)&&de.update(Y,ee,zt),(kt||ke.receiveShadow!==Y.receiveShadow)&&(ke.receiveShadow=Y.receiveShadow,vt.setValue(F,"receiveShadow",Y.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(qt.envMap.value=Ae,qt.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&X.environment!==null&&(qt.envMapIntensity.value=X.environmentIntensity),kt&&(vt.setValue(F,"toneMappingExposure",x.toneMappingExposure),ke.needsLights&&bo(qt,gi),me&&ne.fog===!0&&le.refreshFogUniforms(qt,me),le.refreshMaterialUniforms(qt,ne,N,U,d.state.transmissionRenderTarget[D.id]),gr.upload(F,Ps(ke),qt,Fe)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(gr.upload(F,Ps(ke),qt,Fe),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&vt.setValue(F,"center",Y.center),vt.setValue(F,"modelViewMatrix",Y.modelViewMatrix),vt.setValue(F,"normalMatrix",Y.normalMatrix),vt.setValue(F,"modelMatrix",Y.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){const Ut=ne.uniformsGroups;for(let Bt=0,wr=Ut.length;Bt<wr;Bt++){const En=Ut[Bt];Xe.update(En,zt),Xe.bind(En,zt)}}return zt}function bo(D,X){D.ambientLightColor.needsUpdate=X,D.lightProbe.needsUpdate=X,D.directionalLights.needsUpdate=X,D.directionalLightShadows.needsUpdate=X,D.pointLights.needsUpdate=X,D.pointLightShadows.needsUpdate=X,D.spotLights.needsUpdate=X,D.spotLightShadows.needsUpdate=X,D.rectAreaLights.needsUpdate=X,D.hemisphereLights.needsUpdate=X}function Eo(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(D,X,ee){const ne=ye.get(D);ne.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),ye.get(D.texture).__webglTexture=X,ye.get(D.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ee,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,X){const ee=ye.get(D);ee.__webglFramebuffer=X,ee.__useDefaultFramebuffer=X===void 0};const To=F.createFramebuffer();this.setRenderTarget=function(D,X=0,ee=0){P=D,A=X,E=ee;let ne=!0,Y=null,me=!1,Ee=!1;if(D){const Ae=ye.get(D);if(Ae.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(F.FRAMEBUFFER,null),ne=!1;else if(Ae.__webglFramebuffer===void 0)Fe.setupRenderTarget(D);else if(Ae.__hasExternalTextures)Fe.rebindTextures(D,ye.get(D.texture).__webglTexture,ye.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Oe=D.depthTexture;if(Ae.__boundDepthTexture!==Oe){if(Oe!==null&&ye.has(Oe)&&(D.width!==Oe.image.width||D.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(D)}}const Ge=D.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ee=!0);const He=ye.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(He[X])?Y=He[X][ee]:Y=He[X],me=!0):D.samples>0&&Fe.useMultisampledRTT(D)===!1?Y=ye.get(D).__webglMultisampledFramebuffer:Array.isArray(He)?Y=He[ee]:Y=He,I.copy(D.viewport),B.copy(D.scissor),w=D.scissorTest}else I.copy(Q).multiplyScalar(N).floor(),B.copy(Z).multiplyScalar(N).floor(),w=ae;if(ee!==0&&(Y=To),oe.bindFramebuffer(F.FRAMEBUFFER,Y)&&ne&&oe.drawBuffers(D,Y),oe.viewport(I),oe.scissor(B),oe.setScissorTest(w),me){const Ae=ye.get(D.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ae.__webglTexture,ee)}else if(Ee){const Ae=X;for(let Ge=0;Ge<D.textures.length;Ge++){const He=ye.get(D.textures[Ge]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ge,He.__webglTexture,ee,Ae)}}else if(D!==null&&ee!==0){const Ae=ye.get(D.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ae.__webglTexture,ee)}y=-1},this.readRenderTargetPixels=function(D,X,ee,ne,Y,me,Ee,Ue=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=ye.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ae=Ae[Ee]),Ae){oe.bindFramebuffer(F.FRAMEBUFFER,Ae);try{const Ge=D.textures[Ue],He=Ge.format,Oe=Ge.type;if(!ue.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ue.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=D.width-ne&&ee>=0&&ee<=D.height-Y&&(D.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ue),F.readPixels(X,ee,ne,Y,Ie.convert(He),Ie.convert(Oe),me))}finally{const Ge=P!==null?ye.get(P).__webglFramebuffer:null;oe.bindFramebuffer(F.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(D,X,ee,ne,Y,me,Ee,Ue=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=ye.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ae=Ae[Ee]),Ae)if(X>=0&&X<=D.width-ne&&ee>=0&&ee<=D.height-Y){oe.bindFramebuffer(F.FRAMEBUFFER,Ae);const Ge=D.textures[Ue],He=Ge.format,Oe=Ge.type;if(!ue.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ue.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $e=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,$e),F.bufferData(F.PIXEL_PACK_BUFFER,me.byteLength,F.STREAM_READ),D.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ue),F.readPixels(X,ee,ne,Y,Ie.convert(He),Ie.convert(Oe),0);const ot=P!==null?ye.get(P).__webglFramebuffer:null;oe.bindFramebuffer(F.FRAMEBUFFER,ot);const yt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Xo(F,yt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,$e),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,me),F.deleteBuffer($e),F.deleteSync(yt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,X=null,ee=0){const ne=Math.pow(2,-ee),Y=Math.floor(D.image.width*ne),me=Math.floor(D.image.height*ne),Ee=X!==null?X.x:0,Ue=X!==null?X.y:0;Fe.setTexture2D(D,0),F.copyTexSubImage2D(F.TEXTURE_2D,ee,0,0,Ee,Ue,Y,me),oe.unbindTexture()};const wo=F.createFramebuffer(),Ao=F.createFramebuffer();this.copyTextureToTexture=function(D,X,ee=null,ne=null,Y=0,me=null){me===null&&(Y!==0?(Ui("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=Y,Y=0):me=0);let Ee,Ue,Ae,Ge,He,Oe,$e,ot,yt;const mt=D.isCompressedTexture?D.mipmaps[me]:D.image;if(ee!==null)Ee=ee.max.x-ee.min.x,Ue=ee.max.y-ee.min.y,Ae=ee.isBox3?ee.max.z-ee.min.z:1,Ge=ee.min.x,He=ee.min.y,Oe=ee.isBox3?ee.min.z:0;else{const Yt=Math.pow(2,-Y);Ee=Math.floor(mt.width*Yt),Ue=Math.floor(mt.height*Yt),D.isDataArrayTexture?Ae=mt.depth:D.isData3DTexture?Ae=Math.floor(mt.depth*Yt):Ae=1,Ge=0,He=0,Oe=0}ne!==null?($e=ne.x,ot=ne.y,yt=ne.z):($e=0,ot=0,yt=0);const ht=Ie.convert(X.format),ke=Ie.convert(X.type);let xt;X.isData3DTexture?(Fe.setTexture3D(X,0),xt=F.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Fe.setTexture2DArray(X,0),xt=F.TEXTURE_2D_ARRAY):(Fe.setTexture2D(X,0),xt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,X.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,X.unpackAlignment);const rt=F.getParameter(F.UNPACK_ROW_LENGTH),zt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Hn=F.getParameter(F.UNPACK_SKIP_PIXELS),kt=F.getParameter(F.UNPACK_SKIP_ROWS),gi=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,mt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,mt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ge),F.pixelStorei(F.UNPACK_SKIP_ROWS,He),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Oe);const vt=D.isDataArrayTexture||D.isData3DTexture,qt=X.isDataArrayTexture||X.isData3DTexture;if(D.isDepthTexture){const Yt=ye.get(D),Ut=ye.get(X),Bt=ye.get(Yt.__renderTarget),wr=ye.get(Ut.__renderTarget);oe.bindFramebuffer(F.READ_FRAMEBUFFER,Bt.__webglFramebuffer),oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,wr.__webglFramebuffer);for(let En=0;En<Ae;En++)vt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ye.get(D).__webglTexture,Y,Oe+En),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ye.get(X).__webglTexture,me,yt+En)),F.blitFramebuffer(Ge,He,Ee,Ue,$e,ot,Ee,Ue,F.DEPTH_BUFFER_BIT,F.NEAREST);oe.bindFramebuffer(F.READ_FRAMEBUFFER,null),oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||D.isRenderTargetTexture||ye.has(D)){const Yt=ye.get(D),Ut=ye.get(X);oe.bindFramebuffer(F.READ_FRAMEBUFFER,wo),oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ao);for(let Bt=0;Bt<Ae;Bt++)vt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yt.__webglTexture,Y,Oe+Bt):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Yt.__webglTexture,Y),qt?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ut.__webglTexture,me,yt+Bt):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ut.__webglTexture,me),Y!==0?F.blitFramebuffer(Ge,He,Ee,Ue,$e,ot,Ee,Ue,F.COLOR_BUFFER_BIT,F.NEAREST):qt?F.copyTexSubImage3D(xt,me,$e,ot,yt+Bt,Ge,He,Ee,Ue):F.copyTexSubImage2D(xt,me,$e,ot,Ge,He,Ee,Ue);oe.bindFramebuffer(F.READ_FRAMEBUFFER,null),oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else qt?D.isDataTexture||D.isData3DTexture?F.texSubImage3D(xt,me,$e,ot,yt,Ee,Ue,Ae,ht,ke,mt.data):X.isCompressedArrayTexture?F.compressedTexSubImage3D(xt,me,$e,ot,yt,Ee,Ue,Ae,ht,mt.data):F.texSubImage3D(xt,me,$e,ot,yt,Ee,Ue,Ae,ht,ke,mt):D.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,me,$e,ot,Ee,Ue,ht,ke,mt.data):D.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,me,$e,ot,mt.width,mt.height,ht,mt.data):F.texSubImage2D(F.TEXTURE_2D,me,$e,ot,Ee,Ue,ht,ke,mt);F.pixelStorei(F.UNPACK_ROW_LENGTH,rt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,zt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Hn),F.pixelStorei(F.UNPACK_SKIP_ROWS,kt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,gi),me===0&&X.generateMipmaps&&F.generateMipmap(xt),oe.unbindTexture()},this.initRenderTarget=function(D){ye.get(D).__webglFramebuffer===void 0&&Fe.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Fe.setTextureCube(D,0):D.isData3DTexture?Fe.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Fe.setTexture2DArray(D,0):Fe.setTexture2D(D,0),oe.unbindTexture()},this.resetState=function(){A=0,E=0,P=null,oe.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}const Ua=1.2,At=[["求实楼","医政广场","实",1165,940,1212,940,1058,940,"从医政广场向西望，求实楼的玻璃幕墙收成六边形。白色外框里，层层水平遮阳板勾出整座楼的轮廓。"],["生命连廊","教学区","知",1224,687,1224,744,1271,606,"这条约 25 米高的连廊沿镜湖转弯，把北侧和东侧的教学组团连在一起。试着从空中找一找屋顶的菱形纹样。"],["精诚广场","北门","诚",1059,469,1059,443,1059,535,"沿北门中轴往南，求真楼在右，求知楼在左。穿过两栋楼之间的连廊，就能看到伸向镜湖的栈桥。"],["镜湖","湖心栈桥","镜",1058,622,1082,582,902,699,"镜湖南接坤溪，再向南流入思湖。站在折线栈桥上，能望见对岸的大学生活动中心和环湖连廊。"],["大学生活动中心","镜湖西岸","艺",845,784,878,784,900,691,"两片相交的椭圆体沿镜湖西岸展开。绕到湖边，可以看见弧形玻璃和白色横带在水面上的倒影。"],["思源餐厅","生活区","源",890,896,903,896,815,877,"餐厅藏在两座起伏的绿丘下。沿中庭走一圈，能看到弯曲的屋面步道和朝向红枫苑的生活区。"],["红枫苑","学生公寓","枫",733,946,751,951,678,882,"三幢红枫苑沿云杉路依次向南排开。以身后的思源餐厅为中心，西侧是公寓，南侧是体育馆。"],["体育场","田径跑道","行",858,1199,838,1179,912,1356,"体育馆南面是环形跑道，西侧分布篮球场和网球场。沿跑道绕场一圈，回望北侧的校园天际线。"]].map(([i,e,t,n,r,s,a,o,l,c],u)=>({id:u,name:i,area:e,seal:t,x:n,z:r,sx:s,sz:a,lx:o,lz:l,info:c})),Un=[[848,627],[878,605],[901,601],[916,628],[945,623],[951,592],[1006,583],[1038,596],[1053,602],[1069,605],[1094,598],[1108,610],[1142,608],[1151,668],[1207,683],[1212,707],[1152,723],[1152,748],[1181,747],[1181,726],[1200,730],[1200,759],[1150,759],[1140,721],[1060,724],[1055,753],[1017,748],[972,788],[949,817],[940,877],[954,971],[1019,1090],[1020,1132],[961,1150],[971,1185],[1069,1188],[1105,1193],[1085,1260],[1077,1408],[1081,1496],[1090,1607],[1080,1614],[965,1611],[963,1601],[1076,1600],[1064,1519],[1058,1449],[1065,1373],[1067,1230],[1035,1220],[1035,1193],[952,1190],[948,1106],[956,1093],[942,1023],[916,909],[921,868],[926,779],[866,718],[838,652]],dn=[Un,[[912,1498],[995,1496],[1025,1512],[1012,1585],[915,1585]],[[613,641],[611,631],[866,631],[866,647]],[[1206,685],[1476,685],[1476,707],[1206,708]],[[1480,418],[1502,418],[1499,878],[1474,878]],[[1475,999],[1501,999],[1490,2154],[1463,2142]],[[641,418],[653,425],[328,1968],[308,1972]],[[392,1977],[533,1975],[678,1650],[1453,1650],[1453,1681],[699,1681],[541,2016],[346,2016]],[[250,2120],[162,2090],[530,200],[560,200]]],On=[[7,[[1082,550],[1082,633],[1040,613],[1040,550]]],[8,[[1032,637],[1083,568]]],[4,[[1043,761],[1043,615]]],[9,[[900,755],[937,764],[974,792],[993,811]]],[9,[[927,763],[942,792],[973,823]]],[16,[[900,1e3],[1030,1e3]]],[28,[[900,1165],[1110,1165]]],[19,[[1196,637],[1196,758]]],[14,[[1380,653],[1380,741]]],[14,[[1224,665],[1224,746]]],[12,[[1355,883],[1355,960]]],[14,[[883,1476],[1132,1476]]],[28,[[1410,892],[1543,892]]],[18,[[1410,980],[1543,980]]]],xr=[[1344,763,119,31,5,0],[1344,839,119,31,5,0],[1301,801,24,46,5,1],[1391,801,25,46,5,0],[1300,599,183,46,5,0],[1174,459,132,33,5,1],[1119,494,21,40,5,0],[1230,496,20,43,5,1],[940,459,134,34,5,1],[884,496,21,41,5,1],[997,494,21,38,5,0],[1315,1042,196,36,5,1],[1255,1087,74,54,5,1],[1314,1133,193,36,5,1],[1399,1087,28,54,5,0],[771,476,86,63,4,3],[735,561,43,30,2,3],[706,770,98,31,9,2],[685,881,108,30,10,2],[658,994,107,30,10,2],[631,1106,109,30,10,2],[474,2090,69,69,5,1],[415,2090,26,99,5,0]],vo=[["求真楼",944,462],["求知楼",1177,462],["弘毅楼",1340,600],["求是楼",1350,800],["求瞻楼",1308,1067],["动物中心",774,478],["聚贤北苑",705,770],["体育馆",831,1095],["思湖",980,1103],["坤溪",931,870],["医政广场",1289,941],["东门",1432,940],["国际交流中心",458,2090]],_o=[[686,413],[1454,406],[1452,2180],[389,2180],[317,2070]],cs=[[886,538],[967,527],[1056,524],[1159,535],[1200,552],[1235,583],[1264,638],[1273,711],[1273,865]],qd=[[14,[[328,2058],[689,418],[1440,418],[1440,857],[1415,905],[1415,972],[1438,1010],[1438,1648]]],[14,[[497,1164],[1441,1164]]],[12,[[847,416],[851,641],[857,722]]],[12,[[1264,407],[1264,521],[1294,549],[1445,549]]],[11,[[681,611],[722,611],[875,568]]],[13,[[463,1625],[1441,1625]]],[11,[[586,1166],[537,1448],[485,1626]]],[12,[[1136,845],[1136,1038],[1200,1038],[1200,1166]]],[11,[[1135,856],[1438,856]]],[12,[[686,1670],[550,2026],[550,2155],[1430,2155],[1430,1705],[712,1705]]],[42,[[150,390],[637,311],[1013,301],[1709,303]]],[33,[[1541,50],[1541,2380]]],[36,[[95,2240],[1975,2240]]],[20,[[195,2230],[598,325]]]],Yd=[[9,[[1059,298],[1059,560]]],[18,[[1131,939],[1568,939]]],[12,[[1057,827],[1057,1166]]],[9,[[1060,1078],[1221,1078]]],[9,[[975,820],[1402,820]]],[6,[[1214,560],[1214,857]]],[6,[[1150,561],[1150,735],[1084,798],[1010,761],[965,818],[969,905],[991,986],[992,1070]]],[7,[[865,599],[959,572],[1091,576],[1164,586],[1218,627]]],[8,[[648,801],[707,814],[771,799],[811,798],[863,774],[926,774],[950,798]]],[10,[[610,915],[658,930],[713,924],[776,949],[870,947]]],[11,[[598,1041],[661,1028],[716,1049],[764,1016],[856,1018],[916,1006]]],[10,[[666,1156],[674,1128],[721,1125],[737,1115],[737,977],[756,905],[781,830],[772,777]]],[9,[[775,793],[801,772],[864,756],[932,761],[963,787]]],[9,[[910,771],[921,821],[908,892],[920,977],[919,1122],[888,1160]]],[7,[[922,892],[769,898]]],[10,[[747,1170],[747,1442],[578,1442],[540,1626]]],[8,[[913,1170],[913,1620]]],[6,[[910,1331],[1080,1331]]],[8,[[1115,1151],[1115,1620]]],[8,[[895,1480],[1121,1480]]],[8,[[1006,1173],[1006,1487]]],[8,[[975,797],[1040,793],[1088,834],[1093,907]]]];function Oi(i,e,t){let n=!1;for(let r=0,s=t.length-1;r<t.length;s=r++){const[a,o]=t[r],[l,c]=t[s];e<o!=e<c&&i<(l-a)*(e-o)/(c-o)+a&&(n=!n)}return n}function Er(i,e,t,n){for(let r=1;r<n.length;r++){let[s,a]=n[r-1],o=n[r][0]-s,l=n[r][1]-a,c=Math.max(0,Math.min(1,((i-s)*o+(e-a)*l)/(o*o+l*l)));if((i-s-o*c)**2+(e-a-l*c)**2<t*t/4)return!0}return!1}function jd(i,e){return dn.some(t=>Oi(i,e,t))&&!On.some(([t,n])=>Er(i,e,t,n))}function Zd(i,e){return(Oi(i,e,_o)||i>1400&&i<1534&&e>878&&e<996||e>=311&&e<=420&&i>1033&&i<1087)&&!jd(i,e)}function Kd(i,e,t){const n=new Kl({map:i,roughness:.76,metalness:.015});return n.onBeforeCompile=r=>{const{grass:s,mineral:a,granite:o,road:l,poreNormal:c,rough:u}=e;Object.assign(r.uniforms,{lawnMap:{value:s},stoneMap:{value:a},granite:{value:o},asphalt:{value:l},normalPores:{value:c},roughTex:{value:u},...t}),r.vertexShader=`varying vec3 siteP;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
siteP=(modelMatrix*vec4(position,1.)).xyz;`),r.fragmentShader=`
   varying vec3 siteP;
   uniform float night,dusk,wetness,wetReady,time;
   uniform sampler2D floorMap;
   uniform mat4 floorMatrix;
   uniform sampler2D shadowMask;
   uniform vec2 shadowBase;
   uniform float shadowStrength;
   uniform sampler2D lawnMap,stoneMap,granite,asphalt,normalPores,roughTex,panorama;
   float rand2(vec2 p){
    vec3 a=fract(p.xyx*vec3(.1031,.11369,.13787));a+=dot(a,a.yzx+19.19);
    return fract((a.x+a.y)*a.z);
   }
   float varNoise(vec2 p){
    vec2 a=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(rand2(a),rand2(a+vec2(1.,0.)),f.x),mix(rand2(a+vec2(0.,1.)),rand2(a+1.),f.x),f.y);
   }
   float band(float x,float width){
    float dx=max(.0002,fwidth(x));
    return (1.-smoothstep(width-dx*.55,width+dx*.55,abs(x)));
   }
   float rectEdge(vec2 p,vec2 r){
    vec2 d=abs(p)-r;
    return max(d.x,d.y);
   }
   float joint(float x,float w){
    return band(fract(x+.5)-.5,w)*(1.-smoothstep(.09,.6,fwidth(x)));
   }
  `+r.fragmentShader,r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`
   #include <map_fragment>
   vec2 p=siteP.xz;
   vec3 albedo=diffuseColor.rgb;
   float green=albedo.g-max(albedo.r,albedo.b);
   float turf=smoothstep(.024,.063,green)*(1.-smoothstep(.5,.75,albedo.b/max(.001,albedo.g)));
   float hard=1.-turf;
   float paved=smoothstep(.245,.435,albedo.r)*smoothstep(.245,.419,albedo.b)*hard;
   float center=abs(p.y-939.);
   float mainPath=step(1169.,p.x)*step(p.x,1396.)*step(center,3.65);
   // Keep the stops in the planted strips exactly aligned with their cut-stone caps.
   if(p.x>=1169. && p.x<=1396. && center<8.83){
    float end=min(max(1172.-p.x,p.x-1256.),min(max(1266.-p.x,p.x-1294.),max(1304.-p.x,p.x-1382.)));
    float planter=max(end,abs(center-5.67)-1.95);
    float occlusion=1.-.28*exp(-abs(planter)*3.7)-.12*exp(-abs(center-8.72)*5.);
    turf=1.-step(0.,planter);hard=1.-turf;paved=hard;
    albedo=mix(vec3(.626,.618,.579),vec3(.154,.275,.047),turf)*occlusion;
   }
   // Carry clean edges through the crosswalks instead of magnifying a
   // two-pixels-per-metre colour map at ankle height.
   if(p.x>1168. && p.x<1398. && center>=8.83 && center<41.44){
    float end=min(max(1169.-p.x,p.x-1256.),min(max(1266.-p.x,p.x-1294.),max(1304.-p.x,p.x-1382.)));
    float diag=abs(center-36.+.10091743*(p.x-1170.))-1.52;
    float limit=max(end,max(-diag,center-41.));
    float grassWeight=1.-smoothstep(-.058,.058,limit);
    float shade=clamp((albedo.g-.015)*3.72,.34,1.);
    albedo=mix(vec3(.595,.594,.584),vec3(.212,.352,.065),grassWeight);
    albedo*=shade*(1.-.25*exp(-abs(limit)*4.));
    turf=grassWeight;paved=hard=1.-turf;
   }
   float relief=1.-smoothstep(.15,.7,length(fwidth(p)));
   vec2 st=(p-vec2(1168.,939.))/vec2(1.45,.88);
   st.x+=.5*mod(floor(st.y),2.);
   float tint=rand2(floor(st));
   float line=max(joint(st.y,.009),joint(st.x,.005))*relief;
   float edge=max(joint(st.y-.019,.007),joint(st.x-.011,.004))*relief;
   vec2 drift=vec2(rand2(floor(st)*1.31),tint);
   vec2 stoneUV=p/2.65;
   vec3 salt=texture2D(stoneMap,p/1.72+drift*.14).rgb;
   float chalkVeins=texture2D(granite,p/5.28+drift*.067).g;
   float weather=varNoise(p*vec2(.36,.25)+13.)*.47+varNoise(p*.74+32.)*.32+varNoise(p*2.1)*.21;
   vec3 stones=texture2D(stoneMap,stoneUV).rgb;
   float cut=texture2D(granite,(p-vec2(1170.,939.))/vec2(3.84,2.64)).g;
   float road=texture2D(asphalt,p/6.1).g;
   vec3 turfFine=texture2D(lawnMap,p/5.3).rgb;
   vec3 turfPatch=texture2D(lawnMap,mat2(.84,-.51,.51,.84)*p/37.).rgb;
   vec3 grain=texture2D(normalPores,stoneUV).xyz*2.-1.;
   float grit=texture2D(roughTex,stoneUV).g;
   float keyline=(band(center-2.87,.115)+band(center-3.39,.175)+band(center-2.665,.021))*mainPath;
   float crossLine=mainPath*joint((p.x-1170.)/17.4,.0047);
   float inlay=clamp(keyline+crossLine*.76,0.,1.);
   float dirty=texture2D(stoneMap,p*.081).g-.23;
   float stratified=clamp(.275+salt.g*.98+stones.g*.74+chalkVeins*.87+dirty*.65+.175*tint,.44,1.41);
   vec3 limestone=albedo*stratified*(.89-.68*line+.22*edge);
   limestone*=mix(vec3(.907,.976,1.),vec3(1.026,.998,.959),drift.x);
   vec3 basalt=vec3(.142,.158,.169)*(.47+cut*4.85)*(.98-.35*line);
   limestone=mix(limestone,basalt,inlay);
   float soil=.55+turfFine.g*2.15+turfPatch.r*1.20;
   float chalk=.67+road*5.08+dirty*.28;
   vec3 lawn=albedo*soil*vec3(.782,.843,.842)*(.67+turfPatch.g*2.18);
   lawn*=.854+.25*varNoise(p*.09)+.128*dirty;
   diffuseColor.rgb=mix(mix(albedo*chalk,limestone,paved),lawn,turf);
   // Signed distances in plan units retain the line thickness down to eye level.
   vec2 field=abs(p-vec2(837.,1329.));
   float radial=length(vec2(field.x,max(field.y-67.,0.)));
   float aa=clamp(length(fwidth(p))*.39,.006,.5);
   float laneAA=clamp(fwidth(radial)*.48,.006,.63);
   vec2 court=vec2(999.);
   if(abs(p.y-693.)<25. && abs(p.x-776.5)<31.)court=p-vec2(761.,693.);
   if(abs(p.y-1210.)<25. && abs(p.x-637.5)<93.)court=p-vec2(560.,1210.);
   if(abs(p.y-1264.)<25. && abs(p.x-601.5)<62.)court=p-vec2(555.,1264.);
   if(court.y<26.){
    court=abs(vec2(mod(court.x+15.5,31.)-15.5,court.y));
    float edge=rectEdge(court,vec2(12.,21.));
    float courtPaint=min(min(abs(edge),abs(length(court)-3.)),max(edge,court.y));
    float box=rectEdge(court-vec2(0.,17.),vec2(3.5,4.));
    vec2 key=court-vec2(0.,13.);
    courtPaint=min(courtPaint,min(abs(box),abs(length(key)-3.5)));
    courtPaint=min(courtPaint,abs(length(vec2(court.x,min(0.,court.y-19.45)))-9.5));
    float color=1.-smoothstep(.077-aa,.077+aa,courtPaint);
    float centerCourt=step(edge,0.)*step(0.,box)*step(3.5,length(key));
    vec3 resin=mix(vec3(.47,.129,.103),vec3(.035,.246,.184),centerCourt);
    diffuseColor.rgb=mix(resin,vec3(.87,.861,.78),min(color,step(edge,.08)))*(.71+.84*stones.g+road*.82);
    paved=0.;
   }
   if(radial<74.){
    paved=0.;
    float pen=abs(rectEdge(field-vec2(0.,72.5),vec2(28.,10.5)));
    float six=abs(rectEdge(field-vec2(0.,79.5),vec2(12.,3.5)));
    float area=min(abs(rectEdge(field,vec2(48.,83.))),min(pen,six));
    float mark=min(abs(length(field)-12.),max(field.y-.001,field.x-48.));
    mark=min(mark,length(field)-.16);
    float spot=length(field-vec2(0.,69.8));
    mark=min(mark,min(spot-.16,max(abs(spot-11.),field.y-62.)));
    mark=min(mark,max(abs(length(field-vec2(48.,83.))-1.3),max(field.x-48.,field.y-83.)));
    float grassLine=1.-smoothstep(.086-aa,.086+aa,min(area,mark));
    float stripe=smoothstep(-.09,.09,cos(field.y*.421));
    vec3 pitch=mix(vec3(.094,.301,.071),vec3(.132,.36,.099),stripe)*soil*(.77+turfPatch.g*1.84);
    pitch=mix(pitch,vec3(.79,.79,.68),grassLine);
    float lane=(radial-61.)/1.52;
    float laneD=max(abs(fract(lane+.5)-.5)*1.52,max(radial-73.16,61.-radial));
    laneD=min(laneD,max(abs(field.y-67.),abs(radial-67.08)-6.18));
    float paint=(1.-smoothstep(.055-laneAA,.055+laneAA,laneD))*min(1.,.085/laneAA);
    paint=mix(paint,.074,smoothstep(.35,.63,laneAA));
    float crumb=.62+.9*stones.g+road*1.56+.08*mod(floor(lane),2.);
    vec3 rubber=mix(vec3(.423,.078,.047)*crumb,vec3(.934,.796,.657),paint);
    diffuseColor.rgb=mix(pitch,rubber,smoothstep(60.86-aa,60.86+aa,radial));
   }
  `).replace("#include <roughnessmap_fragment>",`
   #include <roughnessmap_fragment>
   roughnessFactor=mix(.91,clamp(grit*.77+tint*.1+dirty*.3-.13*inlay,.39,.9),paved);
  `).replace("#include <normal_fragment_maps>",`
   #include <normal_fragment_maps>
   vec2 bevel=sign(fract(st+.5)-.5)*(1.-smoothstep(vec2(.0),vec2(.021,.031),abs(fract(st+.5)-.5)));
   vec2 facet=(drift-.5)*.014+bevel*.055;
   vec3 bumped=normalize(vec3(grain.x*.62+facet.x,1.,-grain.y*.62+facet.y));
   normal=normalize(mix(normal,(viewMatrix*vec4(bumped,0.)).xyz,relief*(.31+.69*paved)));
  `).replace("#include <opaque_fragment>",`
   vec3 ray=normalize(siteP-cameraPosition);
   float graze=pow(1.-min(abs(ray.y),1.),3.6);
   float roadWet=(1.-smoothstep(.146,.207,albedo.r))*(1.-turf);
   float inert=step(74.,radial)*step(26.,court.y);
   float polished=clamp(paved+roadWet*wetness,0.,1.)*inert;
   float wet=wetness;
   float puddle=smoothstep(.464,.573,weather+.09*(tint-.5)+dirty*.21+.126*salt.r)*wet;
   float porosity=smoothstep(.194,.591,weather+.085*(tint-.5)+.18*salt.r);
   wet*=.46+.54*porosity;
   vec4 clip=floorMatrix*vec4(p.x,-p.y,0.,1.);
   vec2 groundUv=clamp(clip.xy/max(.0001,clip.w),0.,1.);
   vec2 bend=grain.xy*.025*(.27+.73*relief)+facet*.47+(salt.rg-.24)*.003;
   float distanceFade=1.-smoothstep(48.,172.,length(siteP-cameraPosition));
   vec2 offset=(bend+vec2(.0011,.0021)*(weather-.5))*(1.-puddle*.91);
   vec2 at=clamp(groundUv+offset,.001,.999);
   // Rough stone spreads a highlight across adjoining grains. Water pooled
   // in a low area picks up a much sharper reflection of the same scene.
   float mip=mix(4.9-1.75*inlay+grit*.4,3.0-1.2*inlay,wet);
   mip=mix(mip,.53,puddle);
   vec3 image=textureLod(floorMap,at,mip).rgb;
   image+=textureLod(floorMap,at+vec2(.0002,.0038)*(mip-.4),mip+.12).rgb*.4;
   image+=textureLod(floorMap,at-vec2(.0002,.0038)*(mip-.4),mip+.12).rgb*.4;
   image*=.55556;
   float coat=.036+graze*.209+inlay*.114+.036*drift.x;
   coat=mix(coat,.118+.558*graze+.126*inlay+.135*tint,wet);
   coat=mix(coat,.29+.67*graze,puddle);
   float shadowSeam=1.-.83*line;
   coat*=polished*distanceFade*wetReady*shadowSeam;
   outgoingLight*=1.-wet*(.37+puddle*.13)*polished;
   outgoingLight*=1.-.14*wet*turf;
   outgoingLight=mix(outgoingLight,image*vec3(.945,.977,1.02),min(.884,coat));
   // Light pools from recessed path fixtures: diffuse spill plus a broken
   // streak in the small pools that catch the lamp at grazing angles.
   if(center<4. && p.x>1171. && p.x<1381.){
    float j=clamp(floor(.5+(p.x-1175.)/10.5),0.,19.);
    float source=1175.+10.5*j;
    float installed=step(6.,min(abs(source-1260.),abs(source-1299.)));
    vec2 local=vec2(p.x-source,3.68-center);
    float warm=.155*dusk+.88*night;
    float spill=.16/(.23+dot(local,local)*1.86);
    vec2 toLight=vec2(source,939.+sign(p.y-939.)*3.61)-p;
    vec2 direction=normalize(ray.xz+vec2(.0001));
    float slant=dot(toLight,direction);
    float across=abs(dot(toLight,vec2(direction.y,-direction.x)));
    float streak=exp(-across*6.7-abs(slant)*.54)*smoothstep(-.3,.12,slant);
    float spec=wetness*(.175+.28*weather)*streak*(.2+1.9*salt.g);
    outgoingLight+=vec3(1.,.512,.175)*installed*warm*(spill+spec)*(.48+stones.g*1.95)*shadowSeam;
   }
   vec2 footUv=(p-shadowBase)/86.+.5;
   if(shadowStrength>.5 && max(abs(footUv.x-.5),abs(footUv.y-.5))<.5){
    vec2 r=vec2(.00046,.00015);
    float cover=textureLod(shadowMask,footUv,0.).r*2.;
    cover+=textureLod(shadowMask,footUv+r,0.).r+textureLod(shadowMask,footUv-r,0.).r;
    cover+=textureLod(shadowMask,footUv+vec2(r.y,-r.x),0.).r+textureLod(shadowMask,footUv-vec2(r.y,-r.x),0.).r;
    float sunAmount=smoothstep(.02,.24,reflectedLight.directDiffuse.r);
    cover*=1.-smoothstep(.415,.49,max(abs(footUv.x-.5),abs(footUv.y-.5)));
    outgoingLight*=1.-vec3(.11,.097,.084)*cover*sunAmount*(1.-.77*coat);
   }
   #include <opaque_fragment>
  `)},n}function Jd(i){const{box:e,metal:t,stone:n,terrain:r}=i;for(const s of[-1,1]){for(const[a,o]of[[1172,1256],[1266,1294],[1304,1382]]){const l=Math.round((o-a)/1.4),c=(o-a)/l;for(let u=0;u<l;u++){let h=a+(u+.5)*c;e(h,.059,939+s*7.62,c-.019,.13,.22,9803141,0,n),e(h,.056,939+s*8.72,c-.019,.12,.19,12105646,0,n)}for(const u of[a,o]){e(u,.094,939+s*5.73,.21,.188,3.99,11973805,0,n);for(const h of[5.9,8.8])r.shade(u,939+s*h,.83,1.3,.23)}}for(const a of[1169,1256,1266,1294,1304,1382])for(let o=0;o<22;o++){const l=9.51+o*1.42;Math.abs(l-36+.1009*(a-1170))<2.1||e(a,.026,939+s*l,.152,.07,1.4,9670532,0,n)}for(let a=1182;a<1392;a+=17.4){let o=939+s*3.186;e(a,.014,o,1.01,.025,.292,4212550,0,t);for(let l=0;l<9;l++)e(a+(l-4)*.103,.031,o,.054,.018,.229,1778726)}for(let a=0;a<12;a++){let o=1180+a*15;a===5||a===8||r.shade(o,939+s*13,2.14,2.07,.39)}}for(let s of[1129.7,1142.1])for(let a=865;a<1023;a+=1.72)Math.abs(a-939)>11&&e(s,.076,a,.19,.16,1.699,11184550,0,n);for(let s=-5;s<=5;s++)e(1136,.022,939+1.6*s,8,.029,.71,15329503)}function $d(i,e,t,n){const r=document.createElement("canvas");r.width=r.height=4096;const s=r.getContext("2d",{willReadFrequently:!0}),a=(_,T,R,U,N)=>{s.fillStyle=N,s.fillRect(_,T,R,U)},o=(_,T,R=0,U=!1)=>{s.beginPath(),_.forEach(([N,z],V)=>V?s.lineTo(N,z):s.moveTo(N,z)),U&&s.closePath(),R?(s.strokeStyle=T,s.lineWidth=R,s.stroke()):(s.fillStyle=T,s.fill())},l=(_,T,R,U,N,z=0,V=0)=>{s.beginPath(),s.ellipse(_,T,R,U,V,0,Math.PI*2),z?(s.lineWidth=z,s.strokeStyle=N,s.stroke()):(s.fillStyle=N,s.fill())},c=(_,T,R,U,N,z=0)=>{s.beginPath(),s.arc(_,T-U,R,Math.PI,Math.PI*2),s.arc(_,T+U,R,0,Math.PI),s.closePath(),z?(s.lineWidth=z,s.strokeStyle=N,s.stroke()):(s.fillStyle=N,s.fill())};s.scale(2,2),s.translate(0,-224),s.lineJoin=s.lineCap="round";const u="#91af57",h="#d3d0c7",f="#f7f6ea";a(0,224,2048,2048,"#789454"),o(_o,u),a(1024,313,68,228,h),a(790,668,126,114,h),l(887,706,80,47,h,0,-.4),a(973,817,161,247,h),a(753,1028,162,135,h),a(680,655,130,82,h),a(1223,710,173,137,h),a(1147,890,392,99,h);for(let[_,T,R,U]of xr)a(_-R/2-5,T-U/2-5,R+10,U+10,h);o(cs,"#c6c4bc",49);for(let[_,T]of Yd)o(T,"#95977a",_+1),o(T,"#e2dccb",_);for(let[_,T]of qd)o(T,"#c6c6bc",_+5),o(T,"#555960",_),o(T,"#d5d6d3",_-.9),o(T,"#606469",_-1.65),s.setLineDash([4,6]),o(T,_>28?"#dbc48a":"#b3b4ac",.4),s.setLineDash([]);for(let[_,T]of[[1136,939],[747,1164],[1416,940],[1058,418]])for(let R=-5;R<=5;R++)a(_-4,T+R*1.6,8,.78,f);for(const _ of dn)o(_,"#bab99b",3,!0),o(_,"#418d96");for(let[_,T]of On)o(T,"#f4eddb",_+.8),o(T,"#c9af88",_);for(let _ of[-1,1]){let T=939+_*25;a(1169,T-16,227,32,u),a(1174,T-14,216,28,"#7d9c45");for(let R of[1256,1294,1382])a(R,T-16,10,32,h);o([[1170,T+_*11],[1388,T-_*11]],h,3),a(1441,T-6,78,12,u)}a(1172,931,222,16,"#83a644");for(let _ of[1257,1295,1383])a(_,931,8,16,h);a(1150,936,247,7,h);for(let _ of[893,984])a(1168,_,226,1.1,"#909899");a(1028,500,58,47,h),a(1045,451,26,59,u),a(747,1179,184,301,"#d6d8c5"),c(837,1329,74,67,"#bf5843");for(let _=0;_<9;_++)c(837,1329,61+_*1.52,67,"#fae0ca",.32);c(837,1329,60.6,67,"#79aa56");for(let _=0;_<12;_++)a(790,1247+_*13.7,94,13.7,_%2?"#6fa467":"#80b277");const p=(_,T=.45)=>o(_,f,T),m=(_,T,R,U)=>p([[_,T],[_+R,T],[_+R,T+U],[_,T+U],[_,T]]);m(789,1246,96,166),p([[789,1329],[885,1329]]),l(837,1329,12,12,f,.5);for(let _ of[1,-1]){const T=1329-_*83;m(809,T,56,21*_),m(825,T,24,7*_),a(764,T+16*_,13,.8,f)}function v(_,T,R){if(a(_-15,T-25,30,50,R?"#518b80":"#c7756e"),a(_-12,T-21,24,42,R?"#3d80ad":"#339787"),m(_-12,T-21,24,42),p([[_-12,T],[_+12,T]]),R)m(_-9,T-21,18,42),m(_-9,T-13,18,26),p([[_,T-13],[_,T+13]]);else{l(_,T,3,3,f,.36);for(let U of[1,-1])l(_,T+U*13,3.5,3.5,"#bb6357"),a(_-3.5,T+U*13,7,U*8,"#bb6357"),l(_,T+U*13,3.5,3.5,f,.36),m(_-3.5,T+U*13,7,U*8)}}for(let _=0;_<6;_++)v(560+31*_,1210,!1),_<4&&(v(555+31*_,1264,!1),v(550+31*_,1320,!0),v(411+31*_,1870,!0));for(let _ of[761,793])v(_,693,!1);const g=document.createElement("canvas");g.width=g.height=2048;let d=g.getContext("2d");d.drawImage(r,0,0,2048,2048),d.translate(0,-224),d.fillStyle="#132e35aa",d.fillRect(0,224,2048,2048),d.strokeStyle="#c8ddd4",d.fillStyle="#a5c4b8",d.lineWidth=1.7;for(let[_,T,R,U]of[...xr,[1060,939,99,100],[829,1095,138,112]])d.fillRect(_-R/2,T-U/2,R,U),d.strokeRect(_-R/2,T-U/2,R,U);for(let[_,T,R,U,N]of[[887,704,32,46,-.55],[917,700,66,30,-.5],[837,847,54,41,0],[830,964,59,42,0]])d.beginPath(),d.ellipse(_,T,R,U,N,0,Math.PI*2),d.fill(),d.stroke();d.strokeStyle="#eac289",d.lineWidth=18,d.lineJoin="round",d.beginPath(),cs.forEach(([_,T])=>d.lineTo(_,T)),d.stroke();const M=s.getImageData(0,0,4096,4096).data;function S(_,T){let R=4*(Math.floor(_*2)+Math.floor((T-224)*2)*4096);return M[R+1]>M[R]+12&&M[R+1]>M[R+2]+42}function x(_,T,R,U=R,N=.56){s.save(),s.translate(_,T),s.scale(R,U);let z=s.createRadialGradient(0,0,0,0,0,1);z.addColorStop(0,"rgba(19,30,22,"+N+")"),z.addColorStop(.6,"rgba(23,36,27,"+N*.43+")"),z.addColorStop(1,"rgba(23,33,29,0)"),s.fillStyle=z,s.fillRect(-1,-1,2,2),s.restore()}for(let[_,T,R,U]of[...xr,[1059,939,106,110],[829,1095,138,112],[895,706,108,80]])for(let N=0;N<7;N++)a(_-R/2-N,T-U/2-N,R+N*2,U+N*2,"rgba(45,50,42,0.075)");let L=new Nn(r);L.colorSpace=Ct,L.anisotropy=8;const A=Kd(L,e,n);let E=new bt(new rn(2048,2048),A);E.rotation.x=-Math.PI/2,E.position.set(1024,0,1248),E.receiveShadow=!0,i.add(E);const P=document.createElement("canvas");P.width=P.height=1024;const y=P.getContext("2d");let b=385,I=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296;y.fillStyle="#7f887f",y.fillRect(0,0,1024,1024);for(let _=0;_<1024;_+=128)for(let T=0;T<1024;T+=128){y.fillStyle=["#556e40","#617d52","#728650","#789259"][Math.floor(I()*4)],y.fillRect(_+5,T+4,118,120);for(let R=0;R<48;R++)y.fillStyle=R%2?"#30412550":"#25422659",y.beginPath(),y.arc(_+6+I()*116,T+5+I()*118,3+I()*7,0,Math.PI*2),y.fill()}const B=new Nn(P);B.colorSpace=Ct,B.wrapS=B.wrapT=1e3,B.repeat.set(6,6);let w=new bt(new rn(9600,9600),new mn({map:B}));return w.rotation.x=-Math.PI/2,w.position.y=-.3,i.add(w),{map:g,shade:x,grass:S,surfaceMap:L,mesh:E}}function Qd(i,e,t){const n=new ac;let r=[],s=[];for(let c=0;c<3;c++){const u=c*2.0944,h=Math.cos(u),f=Math.sin(u);for(const[p,m,v]of[[-.016,0,.02],[.016,0,.02],[.01,.145,.082]])r.push(h*p-f*v,m*(1+c*.06),f*p+h*v),s.push(0,1,0)}n.setAttribute("position",new Ke(r,3)),n.setAttribute("normal",new Ke(s,3));const a=new mn({side:2}),o={value:216};a.onBeforeCompile=c=>{c.uniforms.patches={value:e.surfaceMap},c.uniforms.breeze=t.time,c.uniforms.density=o,c.vertexShader=`uniform sampler2D patches;
   uniform float breeze,density;
   varying vec3 stem;
   vec3 seedFor(vec2 p){
    vec3 h=fract(p.xyx*vec3(.1031,.11369,.13787));h+=dot(h,h.yzx+19.19);
    return fract((h.xxy+h.yzz)*h.zyx);
   }
   `+c.vertexShader.replace("#include <begin_vertex>",`
    float spacing=.152;
    vec2 cell=floor(cameraPosition.xz/spacing)+vec2(mod(float(gl_InstanceID),density),floor(float(gl_InstanceID)/density))-density*.5;
    vec3 sc=seedFor(cell);
    vec2 site=(cell+sc.xy)*spacing;
    vec3 baseColor=textureLod(patches,vec2(site.x,2272.-site.y)/2048.,0.).rgb;
    float allowed=step(.036,baseColor.g-max(baseColor.r,baseColor.b))*step(baseColor.b,.59*baseColor.g);
    if((abs(site.y-693.)<25.5 && abs(site.x-776.5)<31.)||
       (abs(site.y-1210.)<25.5 && abs(site.x-637.5)<93.)||
       (abs(site.y-1264.)<25.5 && abs(site.x-601.5)<62.))allowed=0.;
    float center=abs(site.y-939.);
    if(site.x>1168. && site.x<1397. && center<8.9){
     float end=min(max(1172.-site.x,site.x-1256.),min(max(1266.-site.x,site.x-1294.),max(1304.-site.x,site.x-1382.)));
     allowed*=1.-step(-.1,max(end,abs(center-5.67)-1.95));
    }
    vec2 field=abs(site-vec2(837.,1329.));
    bool pitch=length(vec2(field.x,max(field.y-67.,0.)))<60.84;
    float wind=sin(site.x*2.+site.y*.7+breeze*1.61)+sin(site.y+breeze*.93);
    float h=(1.-smoothstep(density*.044,density*.073,distance(site,cameraPosition.xz)))*allowed*(.48+sc.z*.83);
    if(pitch){
     h*=.29;
     baseColor=vec3(.118,.31,.09);
    }
    float phi=sc.y*6.283,cs=cos(phi),sn=sin(phi);
    vec2 turn=mat2(cs,-sn,sn,cs)*position.xz;
    vec3 transformed=vec3(site.x,0.,site.y);
    transformed+=vec3(turn.x+position.y*wind*.12,position.y,turn.y)*h;
    stem=baseColor*vec3(.84,1.,.805)*(.33+position.y*5.45+sc.x*.39);
   `),c.fragmentShader=`varying vec3 stem;
`+c.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb=stem;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(mat3(viewMatrix)*vec3(0.,1.,0.));`)};const l=new bt(n,a);return l.frustumCulled=!1,l.receiveShadow=!0,i.add(l),(c,u)=>{o.value=c===2?284:204,n.instanceCount=o.value*o.value,l.visible=c>0&&u.position.y<19}}function ep(i,e){const t="directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]",n=Ye.lights_fragment_begin;n.includes(t)&&!n.includes("campusNearCoord")&&(Ye.lights_fragment_begin=n.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap\[ i \].+?;/,`#if NUM_DIR_LIGHT_SHADOWS == 2
    #if UNROLLED_LOOP_INDEX == 0
    if(directLight.visible && receiveShadow){
     vec2 campusNearCoord=abs(vDirectionalShadowCoord[1].xy/vDirectionalShadowCoord[1].w-.5);
     float blendFar=smoothstep(.408,.493,max(campusNearCoord.x,campusNearCoord.y));
     float outdoor=1.;
     if(blendFar>0.) outdoor=getShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,1.,directionalLightShadows[0].shadowBias,1.,vDirectionalShadowCoord[0]);
     float fine=outdoor;
     if(blendFar<1.) fine=getShadow(directionalShadowMap[1],directionalLightShadows[1].shadowMapSize,1.,directionalLightShadows[1].shadowBias,1.,vDirectionalShadowCoord[1]);
     directLight.color*=mix(fine,outdoor,blendFar);
    }
    #endif
   #else
    $&
   #endif`));const r=new ho(16777215,0);i.add(r,r.target),r.castShadow=!0;const s=r.shadow;Object.assign(s.camera,{left:-57,right:57,top:57,bottom:-57,near:4,far:1200}),s.camera.updateProjectionMatrix(),s.normalBias=.021,s.bias=-17e-6,s.mapSize.set(2048,2048),e.shadow.autoUpdate=s.autoUpdate=!1;const a=new H(1e4,0,0),o=new H,l=new H,c=new H,u=new H;function h(f,p,m){const v=f.dot(p);f.addScaledVector(p,Math.round(v/m)*m-v)}return(f,p,m,v,g)=>{r.visible=m>0;const d=m===2?3072:2048;d!==s.mapSize.x&&(s.mapSize.set(d,d),s.map&&(s.map.dispose(),s.map=null),v=!0),v&&(e.shadow.needsUpdate=!0),r.visible&&(f.getWorldDirection(l),o.copy(f.position).addScaledVector(l,14),o.y=Math.max(2,o.y),!(!v&&a.distanceToSquared(o)<324)&&(a.copy(o),c.set(p.z,0,-p.x).normalize(),u.crossVectors(p,c).normalize(),h(o,c,114/d),h(o,u,114/d),r.target.position.copy(o),r.position.copy(o).addScaledVector(p,.65),r.target.updateMatrixWorld(),s.needsUpdate=g.shadowMap.needsUpdate=!0))}}function tp(i,e){const t=new bt(new fi(2500,72,44),new Zt({side:1,depthWrite:!1,uniforms:e,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}",fragmentShader:`varying vec3 p;
  uniform sampler2D panorama;
  uniform float night,dusk,time,wetness;
  uniform vec3 sunVector,airTint;
  #include <common>
  void main(){
   vec3 d=normalize(p);
   vec2 uv=equirectUv(d);
   float azimuth=mix(-.212,-.393,dusk);
   if(night>.5)azimuth=-.29;
   uv.x+=azimuth+.000064*time;
   uv.y=.5+(uv.y-.5)*mix(1.,.80,dusk);
   vec3 cloud=textureLod(panorama,uv,0.).rgb;
   float mu=max(0.,dot(d,sunVector));
   float haze=exp(-max(0.,d.y)*4.1);
   vec3 scatter=vec3(.54,.69,.91)*haze;
   vec3 sky=pow(cloud,vec3(1.07,1.04,1.))*vec3(.97,1.13,1.29)+scatter*.29;
   sky=mix(sky,vec3(.55,.65,.79)+cloud*.33,wetness*.24);
   vec3 evening=cloud*vec3(.93,.59,.51)+vec3(.061,.018,.029);
   evening+=vec3(1.,.296,.044)*(.31+.265*mu)*haze;
   sky=mix(sky,evening,dusk);
   vec3 sunlight=mix(vec3(1.,.93,.75),vec3(1.,.55,.21),dusk);
   sky+=sunlight*(pow(mu,17.)*.135+pow(mu,140.)*.286+pow(mu,800.)*1.05+smoothstep(.999937,.999975,mu)*14.);
   vec3 backdrop=cloud*vec3(.074,.121,.221)+vec3(.003,.010,.029);
   backdrop+=vec3(.13,.065,.042)*exp(-abs(d.y)*12.)*(.31+.45*cloud.g);
   vec3 lunar=normalize(vec3(-1.,.48,-.48));
   float moon=max(0.,dot(d,lunar));
   vec2 lunarUv=vec2(dot(d,normalize(cross(vec3(0.,1.,0.),lunar))),d.y-lunar.y);
   float maria=.74+textureLod(panorama,lunarUv*11.+.48,1.).r*.72;
   backdrop+=vec3(.79,.88,1.)*(pow(moon,95.)*.027+pow(moon,970.)*.091+smoothstep(.999954,.999966,moon)*maria);
   sky=mix(sky,backdrop,night);
   gl_FragColor=vec4(mix(airTint,sky,smoothstep(-.013,.085,d.y)),1.);
   #include <colorspace_fragment>
  }`}));return t.renderOrder=-100,t.frustumCulled=!1,i.add(t),t}function np(i,e,t){const n=new Wt(1,1,{format:1028,depthBuffer:!1}),r=new Sr(-1,1,1,-1,.1,2);r.layers.set(7);const s=new Te,a={shadowBase:{value:s},shadowMask:{value:n.texture},shadowStrength:{value:0},sunVector:t.sunVector};Object.assign(t,a);const o=new Zt({uniforms:a,depthWrite:!1,depthTest:!1,side:2,vertexShader:`uniform vec2 shadowBase;
  uniform vec3 sunVector;
  void main(){
   vec4 p=instanceMatrix*vec4(position,1.);
   vec2 foot=p.xz-p.y*sunVector.xz/max(sunVector.y,.1);
   gl_Position=vec4((foot-shadowBase)/43.,0.,1.);
  }`,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),l=new H;return(c,u)=>{if(a.shadowStrength.value=u===0||c.position.y>39||t.night.value>.5?0:1,!a.shadowStrength.value)return;let h=u===2?2048:1280;n.setSize(h,h),c.getWorldDirection(l),s.set(c.position.x+17*l.x,c.position.z+17*l.z).multiplyScalar(h/86).round().multiplyScalar(86/h);const f=e.overrideMaterial,p=i.getRenderTarget();e.overrideMaterial=o,i.setRenderTarget(n),i.render(e,r),i.setRenderTarget(p),e.overrideMaterial=f}}const ip=new Sr(-1,1,1,-1,0,1);class rp extends Mt{constructor(){super(),this.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ke([0,2,0,0,2,0],2))}}const sp=new rp;class ap{constructor(e){this._mesh=new bt(sp,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ip)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const op=`
varying vec2 tc;
void main(){tc=uv;gl_Position=vec4(position.xy,0.,1.);}
`;function dr(i,e){return new ap(new Zt({uniforms:i,vertexShader:op,fragmentShader:e,depthTest:!1,depthWrite:!1}))}const lp=`
varying vec2 tc;
uniform sampler2D depths;
uniform vec2 texel;
uniform vec2 range;
uniform vec2 lens;
float distanceAt(vec2 uv){
 float d=textureLod(depths,uv,0.).r;
 return range.x*range.y/(range.y-d*(range.y-range.x));
}
vec3 viewAt(vec2 uv){return vec3((uv*2.-1.)*lens,-1.)*distanceAt(uv);}
void main(){
 vec3 o=viewAt(tc);
 float z=-o.z;
 if(z>480.){gl_FragColor=vec4(1.);return;}
 vec3 dx1=viewAt(tc+vec2(texel.x,0.))-o,dx2=o-viewAt(tc-vec2(texel.x,0.));
 vec3 dy1=viewAt(tc+vec2(0.,texel.y))-o,dy2=o-viewAt(tc-vec2(0.,texel.y));
 vec3 n=normalize(cross(abs(dx1.z)<abs(dx2.z)?dx1:dx2,abs(dy1.z)<abs(dy2.z)?dy1:dy2));
 float radius=min(5.7,.64+.032*z);
 float span=clamp(radius/(z*2.*lens.y*texel.y),4.,54.);
 float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 vec2 r=vec2(cos(noise*6.283),sin(noise*6.283));
 float shadow=0.;
 for(int j=0;j<14;j++){
  r=mat2(-.7374,.6755,-.6755,-.7374)*r;
  float k=(float(j)+.5)/14.;
  vec2 off=texel*round(r*(1.5+k*k*span));
  vec3 ray=viewAt(tc+off)-o;
  float len=max(.0001,length(ray));
  float occ=max(0.,(dot(ray,n)-.003-z*.00028)/len-.075);
  shadow+=occ*(1.-smoothstep(radius*.13,radius*1.32,len));
 }
 float ao=clamp(1.-shadow*.223,.34,1.);
 gl_FragColor=vec4(mix(ao,1.,smoothstep(220.,480.,z)),0.,0.,1.);
}
`,cp=`
varying vec2 tc;
uniform sampler2D img,depths;
uniform vec2 texel;
uniform float night, dusk;
void main(){
 vec2 d=texel*.89;
 vec3 col=(texture2D(img,tc-d).rgb+texture2D(img,tc+d).rgb+
  texture2D(img,tc+vec2(d.x,-d.y)).rgb+texture2D(img,tc+vec2(-d.x,d.y)).rgb)*.25;
 float lum=dot(col,vec3(.255,.625,.12));
 float start=.71-.57*night-.15*dusk;
 float amount=smoothstep(start*.62,start*1.6,lum);
 float background=step(.999988,textureLod(depths,tc,0.).x);
 gl_FragColor=vec4(min(col,vec3(4.))*amount,background);
}
`,up=`
varying vec2 tc;
uniform sampler2D bloom;
uniform vec3 lightSource;
uniform vec2 lens;
void main(){
 if(lightSource.z<.001){gl_FragColor=vec4(0.);return;}
 vec2 s=lightSource.xy;
 vec2 ray=tc-s;
 vec2 coord=ray*lens*2.;
 float dist=length(coord);
 float star=textureLod(bloom,s,1.33).a;
 float pen=textureLod(bloom,s,2.55).a;
 float hit=mix(star,pen,.22);
 float haze=0.;
 float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 for(int j=0;j<25;j++){
  float f=(float(j)+jitter)/25.;
  haze+=textureLod(bloom,s+ray*f,.9+f).a*(1.-f*.45);
 }
 haze*=.05161;
 float depth=mix(haze*haze,haze,.36);
 float flare=(.024*exp(-2.85*dist)+.158*exp(-11.9*dist)+.94*exp(-dist*44.))*hit;
 float veil=.33*depth*exp(-dist*4.43);
 gl_FragColor=vec4(veil,flare,star,1.)*lightSource.z;
}
`,hp=`
varying vec2 tc;
uniform sampler2D img,aoTex,bloom,scatter;
uniform vec3 lightSource;
uniform vec2 lens;
uniform vec2 texel;
uniform float night,dusk;
vec3 softclip(vec3 v){
 vec3 hi=max(v-.51,vec3(0.));
 return min(v,vec3(.51))+.49*(1.-exp(-hi/.49));
}
void main(){
 vec3 c=texture2D(img,tc).rgb;
 vec2 e=texel*1.28;
 float shade=(texture2D(aoTex,tc).r*4.+texture2D(aoTex,tc+e).r+
   texture2D(aoTex,tc-e).r+texture2D(aoTex,tc+vec2(e.x,-e.y)).r+
   texture2D(aoTex,tc+vec2(-e.x,e.y)).r)*.125;
 c*=mix(vec3(.12,.16,.19),vec3(1.),shade);
 vec3 halos=textureLod(bloom,tc,1.).rgb*.46+textureLod(bloom,tc,2.7).rgb*.31+
   textureLod(bloom,tc,4.).rgb*.23;
 float l=dot(c,vec3(.213,.715,.072));
 c*=vec3(1.062,1.036,.996);
 c+=halos*(.104+dusk*.047+night*.42);
 if(lightSource.z>.001){
  vec3 mist=texture2D(scatter,tc).rgb;
  vec2 pos=(tc-lightSource.xy)*2.*lens;
  float dist=length(pos);
  float a=atan(pos.y,pos.x);
  float spokes=pow(abs(cos(5.*a+.32)),135.)*exp(-dist*21.0)*.39*mist.b;
  vec3 haloColor=mix(vec3(1.,.89,.71),vec3(1.,.48,.185),dusk);
  c+=haloColor*(mist.r*(.61+dusk*.24)+mist.g*.89+spokes);
  c+=vec3(.905,.504,.18)*mist.b*exp(-dist*12.)*.24;
 }
 // Preserve white stone detail, with gently cooler indirect illumination.
 c=mix(vec3(dot(c,vec3(.213,.715,.072))),c,.978);
 c*=mix(vec3(.926,1.018,1.093),vec3(1.04,1.016,.978),smoothstep(.04,.41,l));
 c*=1.154+.084*dusk+.24*night;
 // Smooth toe and lifted midtones, preserving detail in bright sky.
 float exposure=smoothstep(.24,1.,l);
 c*=1.-exposure*(.058+.198*dusk);
 c=pow(max(c,vec3(0.)),vec3(1.079-night*.081));
 c+=vec3(.0026,.0043,.0062)*(1.-night*.58);
 vec2 corner=(tc-.5)*vec2(1.17,1.);
 c*=1.-dot(corner,corner)*.285;
 c=softclip(c);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
 gl_FragColor.rgb+=grain*.0064;
}
`;function fp(i,e,t){const n=i.extensions.has("EXT_color_buffer_float")&&i.capabilities.maxSamples>=2;let r=null,s=!1;const a=new Wt(1,1,{type:1016,samples:4,depthTexture:new ms(1,1,1014)}),o=new Wt(1,1,{format:1028,depthBuffer:!1}),l=new Wt(1,1,{type:1016,minFilter:1008,generateMipmaps:!0,depthBuffer:!1}),c=new Wt(1,1,{type:1016,depthBuffer:!1}),u=new H,h={scatter:{value:c.texture},lightSource:{value:new H},img:{value:a.texture},depths:{value:a.depthTexture},aoTex:{value:o.texture},bloom:{value:l.texture},night:t.night,dusk:t.dusk,texel:{value:new Te},range:{value:new Te(e.near,e.far)},lens:{value:new Te}},f=dr(h,lp),p=dr(h,cp),m=dr(h,up),v=dr(h,hp);function g(M){if(s=n&&M>0,!s)return;const S=i.domElement.width,x=i.domElement.height;r!==M&&(a.dispose(),a.samples=Math.min(4,i.capabilities.maxSamples),r=M),a.setSize(S,x);const L=M===2?1:.68;o.setSize(Math.ceil(S*L),Math.ceil(x*L)),l.setSize(Math.ceil(S/4),Math.ceil(x/4)),c.setSize(l.width,l.height),h.texel.value.set(1/S,1/x)}function d(M){if(!s){i.render(M,e);return}const S=e.projectionMatrix.elements;h.lens.value.set(1/S[0],1/S[5]),i.setRenderTarget(a),i.render(M,e),i.setRenderTarget(o),f.render(i),i.setRenderTarget(l),p.render(i),u.copy(e.position).addScaledVector(t.sunVector.value,1200).project(e);const x=Math.max(Math.abs(u.x),Math.abs(u.y));let L=u.z<1&&t.night.value===0?1-Oa.smoothstep(x,.94,1.055):0;h.lightSource.value.set(.5+u.x*.5,.5+u.y*.5,L),L>0&&(i.setRenderTarget(c),m.render(i)),i.setRenderTarget(null),v.render(i)}return{resize:g,draw:d}}const dp=`
varying vec3 sitePoint;
uniform sampler2D panorama;
uniform float night;
uniform float dusk;
uniform float time;
uniform float wetness;
uniform vec3 sunVector;
float keyed(vec2 p){
 vec3 h=fract(p.xyx*vec3(.1031,.1030,.0973)); h+=dot(h,h.yzx+33.33);
 return fract((h.x+h.y)*h.z);
}
float seam(float f,float width) {
 float aa=min(fwidth(f),.45);
 return (1.-smoothstep(width-aa*.5,width+aa*.5+.0001,abs(fract(f+.5)-.5)))*(1.-smoothstep(.2,.47,aa));
}
vec2 facadeUV(vec3 p,vec3 n) {
 return abs(n.y)>.75?p.xz:vec2(abs(n.z)>.74?p.x:p.z,p.y);
}
vec3 dome(vec3 ray,float mip){
 vec2 st=equirectUv(ray);
 st.x+=(night>.5?-.29:mix(-.212,-.393,dusk))+.000064*time;
 st.y=.5+(st.y-.5)*mix(1.,.80,dusk);
 vec3 cloud=textureLod(panorama,st,mip).rgb;
 float mu=max(0.,dot(ray,sunVector));
 float haze=exp(-max(ray.y,0.)*4.1);
 vec3 sky=pow(cloud,vec3(1.07,1.04,1.))*vec3(.97,1.13,1.29)+vec3(.54,.69,.91)*haze*.29;
 sky=mix(sky,vec3(.55,.65,.79)+cloud*.33,wetness*.24);
 sky=mix(sky,cloud*vec3(.93,.59,.51)+vec3(.061,.018,.029)+vec3(1.,.296,.044)*(.31+.265*mu)*haze,dusk);
 sky+=mix(vec3(1.,.93,.75),vec3(1.,.55,.21),dusk)*pow(mu,70.)*.57;
 return mix(sky,cloud*vec3(.074,.121,.221)+vec3(.003,.010,.029),night);
}
`,pp=`
 vec3 outN=inverseTransformDirection(normal,viewMatrix);
 vec2 coord=facadeUV(sitePoint,outN);
 vec3 sight=normalize(sitePoint-cameraPosition);
 float fres=pow(1.-abs(dot(sight,outN)),4.);
`,mp=`
 vec3 wp=sitePoint;
 float facade=step(.72,abs(outN.z));
 float u=mix(wp.z,wp.x,facade);
 vec2 radius=abs(wp.xz-vec2(1059.,939.));
 float ring=max(radius.x,radius.y);
 bool tower=ring>38. && ring<47. && wp.y<72.2;
 bool foyer=tower && wp.y<8.99;
 float offset=u-mix(939.,1059.,facade);
 bool doors=foyer && ring>40.1 && abs(offset)<7.;
 // Keep opaque spandrels, mullions and visible interior bays registered
 // to the same physical modules as the stepped curtain wall.
 vec2 bay=tower?vec2(2.,4.2):vec2(1.95,5.24);
 if(foyer)bay=vec2(doors?1.72:3.,doors?3.7:8.);
 vec2 originUV=tower?vec2(offset,wp.y-(foyer?.5:9.)):vec2(u,wp.y-.08);
 vec2 grid=originUV/bay;
 vec2 piece=fract(grid);
 vec2 unitID=floor(grid);
 vec2 roomID=floor(grid/vec2(3.,1.));
 float unit=keyed(unitID),room=keyed(roomID);
 float fine=1.-smoothstep(.13,.72,length(fwidth(grid)));
 vec3 refl=reflect(sight,outN);
 // Subtle panel-to-panel variation in reflection direction.
 vec2 bow=(piece-.5)*.011*vec2(1.,.42);
 refl=normalize(refl+vec3((unit-.5)*.017+bow.x,(room-.5)*.008+bow.y,(unit-.5)*.017+bow.x)*fine);
 vec3 sky=dome(refl,tower?.88:1.6);
 vec3 reflection=mix(vec3(.025,.065,.052)+sky*.104,sky,smoothstep(-.19,.18,refl.y));
 if(probeReady>.5 && abs(wp.z-939.)<49. && wp.x>1096. && wp.x<1110. && refl.x>.03){
   float hit=clamp(min((1295.-wp.x)/max(.16,refl.x),(104.-abs(wp.z-939.))/max(.16,abs(refl.z))),2.,320.);
   if(refl.y<-.01)hit=min(hit,wp.y/-refl.y);
   vec3 probeDir=normalize(wp+refl*hit-vec3(1121.,10.,939.));
   reflection=textureLod(plazaMap,probeDir,foyer?.25:.68).rgb;
 }
 // Trace a ray into a recessed window bay. The first intersection gives
 // floor, ceiling, side return or back wall instead of flat luminous panes.
 vec2 faceRay=vec2(mix(sight.z,sight.x,facade),sight.y);
 vec2 drift=faceRay/max(.08,abs(dot(sight,outN)));
 vec2 roomSize=bay*vec2(3.,1.);
 vec2 origin=fract(grid/vec2(3.,1.))*roomSize;
 vec2 bounds=mix(vec2(0.),roomSize,step(0.,drift));
 vec2 ts=abs((bounds-origin)/(abs(drift)+.00001));
 float depth=min(6.8,min(ts.x,ts.y));
 vec2 hit=origin+depth*drift;
 float ceilHit=step(ts.y,ts.x)*step(ts.y,6.8)*step(0.,drift.y);
 float sideHit=step(ts.x,ts.y)*step(ts.x,6.8);
 float tiles=seam(hit.x*.79,.014)+seam(depth*.78,.014);
 float fixtures=ceilHit*step(.24,abs(fract(hit.x*.35)-.5))*step(.81,fract(.40*depth));
 // A few occupied reading rooms across a mostly dark facade. Emit
 // primarily from recessed tubes, not from the entire window opening.
 float study=keyed(floor(grid/vec2(6.,1.))+vec2(1.5,4.));
 float lit=smoothstep(.55,.81,room*.57+study*.43)*(.095+dusk*.27+night*.48);
 vec3 bulb=mix(vec3(1.,.62,.32),vec3(.86,.89,.91),smoothstep(.55,.97,keyed(roomID+3.)));
 vec3 insideColor=vec3(.017,.038,.052)*(1.-night*.7);
 insideColor+=bulb*(.33+.34*ceilHit-.16*sideHit)*lit*(.42+.58*depth/6.8);
 insideColor+=bulb*fixtures*(.06+lit*2.27)*fine;
 insideColor*=1.-ceilHit*.21*tiles;
 float blinds=step(.59,unit)*step(.34+room*.48,piece.y);
 insideColor=mix(insideColor,(vec3(.13,.16,.17)*(1.-night*.52)+bulb*lit*.53)*(.84+.1*sin(wp.y*68.)*fine),blinds*.74);
 float rail=max(seam(grid.y,.055),seam(grid.y-.58,.009));
 float upright=seam(grid.x,.018);
 float frame=max(rail,upright);
 float tint=.31+.47*fres+.16*unit;
 vec3 exterior=reflection*vec3(.41,.84,1.09)*(.65+.25*unit);
 vec3 glassLit=mix(insideColor,exterior,tint)+outgoingLight*.27;
 glassLit+=vec3(.008,.026,.038)*(1.-night*.7);
 vec3 edge=vec3(.031,.046,.055)*(1.-night*.60)+outgoingLight*.23;
 if(tower){
   // Parallax of the atrium structure, including a second set of columns
   // behind the outer slab edges. Lower panes reflect the plaza and
   // upper panes reflect the sky due to the change of slope at mid-height.
   float bottom=foyer?.5:9.;
   float storey=foyer?7.86:4.2;
   vec2 section=vec2(offset,wp.y-bottom);
   vec2 ray=faceRay/max(.12,abs(mix(sight.x,sight.z,facade)));
   vec2 rear=(section+ray*13.)/vec2(8.,storey);
   vec2 front=(section+ray*3.65)/vec2(8.,storey);
   float slab=seam(front.y,.070),post=seam(front.x-.5,.056);
   float back=max(seam(rear.x-.5,.042),seam(rear.y,.085));
   float returnFace=seam(front.y+.087,.026);
   float rib=max(slab,post);
   float cove=seam(front.y+.134,.008)*(1.-post);
   vec3 recess=vec3(.002,.019,.021)+vec3(.018,.032,.044)*back;
   recess+=vec3(.024,.036,.032)*returnFace;
   recess+=vec3(.021,.053,.054)*seam(rear.x*4.,.036);
   recess=mix(recess,vec3(.078,.15,.18)*(.83+.17*post),rib);
   recess+=vec3(.11,.098,.07)*cove;
   float above=foyer?0.:smoothstep(39.95,40.75,wp.y);
   float horizon=smoothstep(-.11,.18,refl.y);
   float cover=foyer?.21:mix(.21,.72,above);
   vec3 reflected=reflection*vec3(.24,.64,.79)*(.81+.19*unit);
   vec3 azurite=vec3(.009,.083,.153)+sky*vec3(.082,.147,.21);
   vec3 pane=mix(recess*.84+reflected*cover,azurite+recess*.49+reflected*.18,above*horizon);
   pane+=vec3(.004,.018,.026)*(unit-.35);
   pane+=mix(insideColor*.16,insideColor*.49,night);
   if(foyer){
     // A vestibule under a deep canopy. The inner doors sit several
     // metres behind the first set and are visible only through the glass.
     vec2 rearDoor=section+ray*6.45;
     float clear=(1.-smoothstep(5.8,6.2,abs(rearDoor.x)))*(1.-smoothstep(3.7,3.93,rearDoor.y))*smoothstep(.01,.18,rearDoor.y);
     float jamb=max(seam(rearDoor.x/1.46,.036),seam(rearDoor.y/3.6,.046));
     float ceiling=seam((rearDoor.y-4.48)/7.,.018)*smoothstep(.10,.16,abs(fract(rearDoor.x/2.4)-.5));
     float paving=1.-smoothstep(-.1,.04,rearDoor.y);
     pane=vec3(.003,.009,.015)+recess*.34+reflected*(doors?.31:.19);
     vec3 lobby=mix(vec3(.028,.068,.051),vec3(.108,.122,.097),smoothstep(.2,2.7,rearDoor.y));
     lobby*=.72+.28*keyed(floor(rearDoor/vec2(1.46,3.6)));
     pane+=clear*(1.-jamb)*lobby;
     pane+=vec3(.05,.041,.035)*paving+vec3(.17,.142,.125)*ceiling;
     pane*=1.-.55*smoothstep(4.7,8.4,wp.y);
     rail=doors?0.:seam(grid.y-.47,.007);
   }else{
     rail=max(seam(grid.y,.038),seam(grid.y-.5,.012));
     pane*=.76+.24*smoothstep(.0,.14,fract(-grid.y*2.));
   }
   frame=max(rail,seam(grid.x,.018));
   vec3 afterHours=insideColor*.61+reflected*.37+recess*.12+bulb*lit*(rib*.22+.85*cove);
   if(foyer)afterHours+=pane*vec3(2.3,1.36,.95);
   glassLit=mix(pane,afterHours,night);
   glassLit=mix(glassLit,reflected,.62*fres);
   glassLit+=outgoingLight*.095;
   edge=vec3(.004,.011,.016)+outgoingLight*.097;
 }
 outgoingLight=mix(glassLit,edge,frame*.91);
 outgoingLight+=vec3(.14,.18,.19)*seam(grid.x-.021,.004)*fine*(1.-night*.8);
`;function pr(i,e,t,n,r){return i.onBeforeCompile=s=>{Object.assign(s.uniforms,e),s.vertexShader=`varying vec3 sitePoint;
`+s.vertexShader.replace("#include <project_vertex>",`
   #include <project_vertex>
   vec4 localP=vec4(transformed,1.);
   #ifdef USE_INSTANCING
   localP=instanceMatrix*localP;
   #endif
   sitePoint=(modelMatrix*localP).xyz;
  `),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+dp+n+`
`).replace("#include <opaque_fragment>",pp+r+`
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>t,i}function gp(i,e){let t={...e,poreMap:{value:i.mineral},pigmentMap:{value:i.stone},grainMap:{value:i.wood},reliefMap:{value:i.poreNormal},roughMap:{value:i.rough},apronMap:{value:i.granite}};const n=pr(new bn({specular:8827587,shininess:72,side:2}),e,"CurtainWall","uniform samplerCube plazaMap; uniform float probeReady;",mp),r=pr(new bn({specular:2698024,shininess:14,side:2}),t,"Stone","uniform sampler2D poreMap,pigmentMap,reliefMap,roughMap,apronMap;",`
   vec2 axis=abs(sitePoint.xz-vec2(1059.,939.));
   float radius=max(axis.x,axis.y);
   float offset=min(axis.x,axis.y),h=sitePoint.y;
   bool frame=radius>=35. && radius<47.8 && h>.52 && abs(outN.y)<.75;
   bool apron=axis.x<62.01 && axis.y<63.51 && h<.51 && outN.y>.88;
   vec2 st=coord/vec2(2.72,1.24);st.x+=.5*mod(floor(st.y),2.);
   if(frame)st=coord/vec2(3.,.56);
   if(apron)st=coord/vec2(1.5,.92);
   float seed=keyed(floor(st));
   float pores=texture2D(poreMap,coord*.41).g;
   float grains=texture2D(pigmentMap,coord/13.).g;
   float joint=max(seam(st.x,.0033),seam(st.y,.0066));
   float lip=max(seam(st.x+.006,.0024),seam(st.y+.01,.003));
   if(frame){
    vec3 sky=dome(reflect(sight,outN),4.);
    float fluting=texture2D(poreMap,coord*vec2(.12,2.3)).r;
    float gap=max(.28*seam(st.x,.0027),seam(st.y,.015));
    float edge=seam(st.y+.022,.011);
    outgoingLight*=vec3(.552,.69,.85)*(.86+fluting*.14+seed*.045+grains*.24);
    outgoingLight+=sky*(.064+.12*fres);
    outgoingLight*=1.-.42*gap+.138*edge;
   }else{
    vec2 grainUV=coord*.48;
    vec3 cut=texture2D(reliefMap,grainUV).xyz*2.-1.;
    float roughness=texture2D(roughMap,grainUV).r;
    vec3 along=abs(outN.z)>.74?vec3(1.,0.,0.):vec3(0.,0.,1.);
    vec3 micro=normalize(outN+.22*(along*cut.x+cross(outN,along)*cut.y));
    float softness=dot(sunVector,micro-outN);
    outgoingLight*=.755+pores*.50+grains*.22+seed*.075+softness*.81;
    outgoingLight*=1.-.46*joint+.08*lip;
    if(apron){
     vec3 chip=texture2D(apronMap,coord*.36).rgb;
     outgoingLight*=.743+chip*.61;
     outgoingLight+=dome(reflect(sight,micro),5.)*(.026+.103*fres)*(1.1-roughness*.66);
     outgoingLight*=mix(.44,1.,smoothstep(40.,49.,radius));
    }
   }
   outgoingLight*=mix(.62,1.,smoothstep(0.,1.6,sitePoint.y+.15*grains));
   outgoingLight+=dome(reflect(sight,outN),6.)*.042*fres;
   // Warm, grazing wall wash at the four campus tower piers.
   float pier=step(40.,max(axis.x,axis.y))*step(max(axis.x,axis.y),47.8);
   float spread=exp(-pow(abs(offset-39.)/(2.3+.17*h),2.))*exp(-.049*h);
   float top=exp(-abs(81.-h)*.13);
   vec3 warm=vec3(1.,.64,.35)*(.66*spread+.32*top);
   outgoingLight+=pier*warm*(night+.12*dusk)*(.86+.34*pores)*(.96-.44*joint);
   float frontGate=step(1452.,sitePoint.x)*step(sitePoint.x,1470.)*step(abs(sitePoint.z-939.),18.);
   outgoingLight+=frontGate*vec3(.34,.24,.132)*night*exp(-sitePoint.y*.18);
  `),s=pr(new bn({specular:14936045,shininess:75,side:2}),t,"Metal","uniform sampler2D poreMap;",`
  vec3 ray=reflect(sight,outN);
  float groove=texture2D(poreMap,coord*vec2(.08,2.4)).r;
  vec3 ref=mix(vec3(.086,.11,.12)*(1.-night*.76),dome(ray,4.),smoothstep(-.3,.22,ray.y));
  outgoingLight=outgoingLight*(.79+groove*.25)+ref*(.16+.32*fres);
  `),a=pr(new bn({specular:4535851,shininess:24,side:2}),t,"Timber","uniform sampler2D grainMap;",`
  vec3 timber=texture2D(grainMap,coord*vec2(.30,.51)).rgb;
  outgoingLight*=.51+clamp(timber*vec3(1.8,4.5,8.),vec3(.02),vec3(1.36));
  `);return{glass:n,stone:r,metal:s,wood:a}}const dt=(i,e,t)=>new H(i,e,t),pt=Math.PI*2;function xp(i,e,t,n,r){const s=new Vn,a=new li(1,1,1,10),o=new fi(1,12,8),l=new rn,c=new mn,u=new mn({side:2}),h=new Fn({color:16774087}),{glass:f,metal:p,stone:m,wood:v}=gp(e,t);m.shadowSide=p.shadowSide=v.shadowSide=1;const g=new Map,d=new Rt,M=[],S=[];function x(U,N,z,V,Q,Z,ae,fe,ve,q=0){let J=U.id+"_"+N.id+"_"+Math.floor(V/230)+"_"+Math.floor(Z/230),se=g.get(J);se||g.set(J,se={geo:U,mat:N,m:[],c:[]}),d.position.set(V,Q,Z),d.scale.set(ae,fe,ve),typeof q=="number"?d.rotation.set(0,q,0):d.quaternion.copy(q),d.updateMatrix(),se.m.push(d.matrix.clone()),se.c.push(new ze(z))}const L=(U,N,z,V,Q,Z,ae,fe=0,ve=c)=>x(s,ve,ae,U,N,z,V,Q,Z,fe),A=(U,N,z,V,Q,Z,ae,fe=0,ve=c)=>x(o,ve,ae,U,N,z,V,Q,Z,fe),E=(U,N,z,V,Q,Z,ae=c)=>x(a,ae,Z,U,N,z,V,Q,V),P=(U,N,z,V,Q=!1,Z=c)=>{let ae=dt(...U),fe=dt(...N),ve=ae.clone().lerp(fe,.5),q=fe.sub(ae),J=new Xt().setFromUnitVectors(dt(0,1,0),q.clone().normalize());x(Q?s:a,Z,V,ve.x,ve.y,ve.z,z,q.length(),z,J)};function y(U,N,z=u,V=[0,0,1,0,1,1,0,1]){let Q=new Mt;Q.setAttribute("position",new Ke(U.flat(),3)),Q.setAttribute("uv",new Ke(V,2)),Q.setIndex([0,1,2,0,2,3]),Q.computeVertexNormals();for(let Z=0;Z<4;Z++)b.push({geo:Q,mat:z,c:N,i:Z})}const b=[];function I(U,N,z,V,Q,Z,ae=0,fe="#19375b",ve=!1){const q=document.createElement("canvas");q.width=ve?170:1024,q.height=ve?860:Math.max(110,Math.round(1024*Z/Q));let J=q.getContext("2d");if(J.textAlign="center",J.textBaseline="middle",U==="NMU"&&!e.logo){const ce="南京医科大学",he=q.width/ce.length;J.font="bold "+Math.min(he,q.height*.93)+'px KaiTi,STKaiti,"Microsoft YaHei",serif',J.fillStyle=fe,Array.from(ce).forEach((Ce,F)=>J.fillText(Ce,(F+.5)*he,q.height*.53,he))}else if(U==="NMU"){J.imageSmoothingQuality="high",J.drawImage(e.logo.image,65,3,215,42,0,0,q.width,q.height);const ce=J.getImageData(0,0,q.width,q.height);for(let he=3;he<ce.data.length;he+=4)ce.data[he]=(ce.data[he]-100)*1.9+124;J.putImageData(ce,0,0),J.globalCompositeOperation="source-in",J.fillStyle=fe,J.fillRect(0,0,q.width,q.height)}else J.font="bold "+(ve?142:Math.min(q.height*.9,q.width/U.length))+'px "Microsoft YaHei",sans-serif',J.fillStyle=fe,ve?[...U].forEach((ce,he)=>J.fillText(ce,85,(he+.5)*860/U.length)):J.fillText(U,q.width/2,q.height*.52,q.width);let se=new Nn(q);se.colorSpace=Ct,se.anisotropy=8;const pe=new bt(l,new Fn({map:se,transparent:!0,side:z>80?0:2,depthWrite:!1}));return(z>80||U==="NMU"||U.includes("求 实"))&&(pe.material.onBeforeCompile=ce=>{ce.uniforms.night=t.night,ce.fragmentShader=`uniform float night;
`+ce.fragmentShader.replace("#include <opaque_fragment>",`
     outgoingLight=mix(outgoingLight,vec3(1.36,1.15,.808),night);
     diffuseColor.a=smoothstep(.055,.89,diffuseColor.a);
     #include <opaque_fragment>
    `)}),pe.position.set(N,z,V),pe.scale.set(Q,Z,1),pe.rotation.y=ae,i.add(pe),pe}function B(U,N,z,V,Q){M.push([U,N,z/2,V/2,Q])}function w(U){S.push(U)}function _(U,N){let z=0;for(const V of S)z=Math.max(z,V(U,N)||0);return z}function T(U,N,z=1.9){return M.some(([V,Q,Z,ae,fe])=>Math.abs(U-V)<Z+.48&&Math.abs(N-Q)<ae+.48&&z<fe+.75)}function R(){for(let{geo:U,mat:N,m:z,c:V}of g.values()){let Q=new $a(U,N,z.length);z.forEach((Z,ae)=>{Q.setMatrixAt(ae,Z),Q.setColorAt(ae,V[ae])}),Q.castShadow=N!==h&&!N.transparent,Q.receiveShadow=!0,i.add(Q)}for(let U of new Set(b.map(N=>N.mat))){let N=[],z=[],V=[],Q=[],Z=[];for(let q of b)if(q.mat===U){let{position:J,normal:se,uv:pe}=q.geo.attributes,ce=q.i,he=N.length/3;N.push(J.getX(ce),J.getY(ce),J.getZ(ce)),z.push(se.getX(ce),se.getY(ce),se.getZ(ce)),V.push(...new ze(q.c).toArray()),Z.push(pe.getX(ce),pe.getY(ce)),ce===0&&Q.push(he,he+1,he+2,he,he+2,he+3)}let ae=new Mt;for(let[q,J]of Object.entries({position:N,normal:z,color:V,uv:Z}))ae.setAttribute(q,new Ke(J,q==="uv"?2:3));ae.setIndex(Q);let fe=U.clone();fe.vertexColors=!0,fe.onBeforeCompile=U.onBeforeCompile,fe.customProgramCacheKey=U.customProgramCacheKey.bind(U),fe.side=2,fe.shadowSide=2;let ve=new bt(ae,fe);ve.castShadow=ve.receiveShadow=!0,i.add(ve)}g.clear(),b.length=0}return{scene:i,assets:e,env:t,terrain:n,rnd:r,add:x,planeG:l,solid:c,glass:f,stone:m,metal:p,wood:v,glow:h,box:L,ball:A,cyl:E,beam:P,quad:y,sign:I,block:B,blocked:T,surface:w,level:_,finish:R}}function vp(i,e){function t(r,s,a,o,l,c){i.save(),i.translate(r,s),i.rotate(a);for(let u of[-1,1]){let h=c*(u<0?.8:1),f=i.createLinearGradient(0,0,0,-l);const p=m=>"rgb("+h*m+","+(h+9)*m+","+h*.92*m+")";f.addColorStop(0,p(.62)),f.addColorStop(.7,p(1)),f.addColorStop(1,p(.96)),i.fillStyle=f,i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(o*u,-l*.25,o*.58*u,-l*.74,0,-l),i.lineTo(-u,-l*.39),i.fill(),i.lineWidth=.7,i.strokeStyle="rgba(245,255,221,.28)";for(let m=0;m<4;m++)i.beginPath(),i.moveTo(0,-l*(.16+m*.15)),i.lineTo(o*u*.48,-l*(.31+m*.15)),i.stroke()}i.beginPath(),i.moveTo(0,0),i.lineTo(0,-l*.86),i.stroke(),i.restore()}function n(r,s,a,o,l){let c=a;for(let u=0;u<l;u++){let h=(u+.5)/l,f=r+Math.sin(c)*o/l,p=s-Math.cos(c)*o/l;i.lineWidth=3.7-h*2.9,i.strokeStyle="#99917b",i.beginPath(),i.moveTo(r,s),i.lineTo(f,p),i.stroke();for(let m of[-1,1]){const v=(.72+e()*.43)*(79+19*(1-h));t(f,p+(m<0?4:-6),c+m*(.54+.72*e()),v*(.22+.24*e()),v,160+e()*90)}c+=.22*(e()-.6),r=f,s=p}t(r,s,c,28,83,254)}n(260,457,-.68,191,5),n(260,432,.63,220,5),n(254,509,.05,392,10)}function _p(i){const e={p:[],uv:[],c:[],i:[]},t={p:[],uv:[],c:[],i:[],n:[]},n=dt(0,1,0);function r(l,c,u){const h=c.clone().sub(l).normalize(),f=h.clone().cross(n).normalize(),p=f.clone().cross(h);let m=e.p.length/3;for(let v=0;v<=4;v++){let g=v*Math.PI/2,d=u*Math.sin(g),M=u*Math.cos(g);for(let x=0;x<2;x++){const L=x?.52:1,A=(x?c:l).clone().addScaledVector(f,d*L).addScaledVector(p,M*L);e.p.push(A.x,A.y,A.z),e.uv.push(v/4,x),e.c.push(.68,.7,.68)}const S=m+v*2;v<4&&e.i.push(S,S+1,S+3,S,S+3,S+2)}}function s(l,c,u){let h=.16+i()*.095,f=h*(.63+i()*.48),p=i()*pt;const m=c.clone().cross(n).normalize().applyAxisAngle(c,p),v=m.clone().cross(c);let g=(.72+.76*i())*(.8+.26*u.y),d=t.p.length/3,M=i()*.56;for(let S=0;S<4;S++){let x=S%2,L=S>>1,A=l.clone().addScaledVector(c,L*h).addScaledVector(m,f*(x-.5));const E=u.clone().addScaledVector(v,.5).addScaledVector(m,(x-.5)*.5).normalize();t.p.push(A.x,A.y,A.z),t.n.push(E.x,E.y,E.z),t.uv.push(x,L);let P=g*(L?1.48:.54);t.c.push(P*(.88+M),P,P*(1.19-M*.81))}t.i.push(d,d+1,d+3,d,d+3,d+2)}const a=pt*i();for(let l=0;l<22;l++){const c=(l+.4)/22,u=l*2.4+a+i()*.43,h=dt(0,-.8+c*.98,0),f=dt(Math.cos(u)*.34,-.63+c*1.11,Math.sin(u)*.34);r(h,f,.021-i()*.007);for(let p=0;p<6;p++){let m=u+(p/6-.42)*1.36,v=-.69+1.43*c+(i()-.5)*.48,g=dt(Math.cos(m)*Math.cos(v*1.66),Math.sin(v*1.66),Math.sin(m)*Math.cos(v*1.66)),d=g.clone().multiplyScalar(.55+i()*.13);r(f,d,.011);for(let M=0;M<5;M++){const S=()=>dt(i()-.5,i()-.5,i()-.5);let x=g.clone().addScaledVector(S(),.43).normalize(),L=x.clone().multiplyScalar(.76+.12*i());r(d,L,.005);for(let A=0;A<5;A++){const E=x.clone().addScaledVector(S(),2.23).normalize();s(L.clone().lerp(d,Math.pow(i(),2)*.79),E,x)}}}}function o(l){let c=new Mt;for(let[u,h,f]of[["position",l.p,3],["color",l.c,3],["uv",l.uv,2]])c.setAttribute(u,new Ke(h,f));return c.setIndex(l.i),l.n?c.setAttribute("normal",new Ke(l.n,3)):c.computeVertexNormals(),c}return{leaf:o(t),wood:o(e)}}function Mp(i,e,t){let n=4009;const r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,s=Array.from({length:3},()=>_p(r)),a=e(vp,i.env.time);a.vertexColors=!0,a.alphaTest=.195,a.alphaToCoverage=!0;const o=t.clone();return o.vertexColors=!0,o.side=2,o.onBeforeCompile=t.onBeforeCompile,(l,c,u,h,f,p)=>{const m=s[Math.floor(r()*s.length)],v=r()*pt,g=new ze(7968855).offsetHSL((r()-.5)*.052,(r()-.5)*.042,(r()-.5)*.041);i.add(m.leaf,a,g,l,c,u,h,f,p,v),i.add(m.wood,o,10056545,l,c,u,h,f,p,v)}}function Mo(i,e){const t=document.createElement("canvas");t.width=t.height=i;let n=2731;e(t.getContext("2d"),()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);const r=new Nn(t);return r.colorSpace=Ct,r.anisotropy=4,r}function yp(i,e){function t(n,r,s,a,o,l){i.save(),i.translate(n,r),i.rotate(s);for(const c of[-1,1]){const u=l*(c===1?1:.8);i.fillStyle="rgb("+u+","+u+","+u*.87+")",i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(c*o,-a*.38,c*o*.55,-a*.68,0,-a),i.lineTo(-c*.35,-a*.35),i.closePath(),i.fill()}i.restore()}for(let n=0;n<38;n++){let r=n*2.4,s=.46+.52*e(),a=Math.cos(r)*170*s,o=Math.sin(r)*171*s;const l=255+a,c=248+o,u=(.86+e()*.27)*(.91-o*55e-5),h=(e()-.5)*1.27;let f=256+a*.56,p=270+o*.56;for(let m=-2;m<8;m++){const v=l+m*Math.cos(r+h)*7,g=c+m*Math.sin(r+h)*6;i.lineWidth=1.6,i.strokeStyle="#777064",i.beginPath(),i.moveTo(f,p),i.lineTo(v,g),i.stroke(),f=v,p=g;for(let d of[-1,1]){if(m===7&&d===1)continue;const M=r+h+Math.PI/2+d*(.32+1.24*e()),S=14+16*e();t(v,g,M,S,S*(.26+e()*.18),(157+e()*94)*u)}}}}function Sp(i,e){for(let t=0;t<27;t++){let n=t*2.4,r=Math.sqrt(e())*185,s=256+Math.sin(n)*r,a=256+Math.cos(n)*r*.8,o=(.64+e()*.56)*23;i.save(),i.translate(s,a),i.scale(1,.59+e()*.41),i.rotate(n);for(let l=0;l<10;l++){const c=195+Math.floor(e()*60),u=i.createLinearGradient(0,0,0,-o);u.addColorStop(0,"#976d57"),u.addColorStop(.55,"rgb("+c+","+c+","+c+")"),u.addColorStop(1,"#fffcfa"),i.fillStyle=u,i.beginPath(),i.ellipse(0,-o*.62,o*(.23+.14*e()),o*(.45+.19*e()),0,0,pt),i.fill(),i.rotate(pt/10)}i.fillStyle="#ffb435",i.beginPath(),i.arc(0,0,o*.39,0,pt),i.fill(),i.fillStyle="#a4541d",i.beginPath(),i.arc(0,0,o*.18,0,pt),i.fill(),i.restore()}}function bp(i,e){for(let t=0;t<64;t++){let n=(e()-.5)*472,r=172+e()*328,s=256+n*.4,a=118+e()*134;i.fillStyle="rgb("+a+","+a+","+a*.7+")",i.beginPath(),i.moveTo(s,512),i.quadraticCurveTo(s+n*.16,501-r*.7,256+n,512-r),i.quadraticCurveTo(s+n*.16+14,510-r*.7,s+8,512),i.fill()}}function Ep(i,e){i.fillStyle="#b9aa98",i.fillRect(0,0,256,256);for(let t=0;t<1180;t++){let n=e()*256,r=e()*256,s=e()*43+8;i.lineWidth=e()*2.9+.32,i.strokeStyle=e()>.48?"rgba(63,49,42,.46)":"rgba(245,236,216,.38)";for(let a of[r,r-256])i.beginPath(),i.moveTo(n,a),i.lineTo(n+2,a+s*.52),i.lineTo(n-.6,a+s),i.stroke()}}function mr(i,e){const t=new mn({map:Mo(512,i),alphaTest:.245,side:2,alphaToCoverage:!0});return t.onBeforeCompile=n=>{n.uniforms.breeze=e,n.vertexShader=`uniform float breeze;
`+n.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vec3 root=instanceMatrix[3].xyz;
   float gust=sin(breeze*1.42+dot(root.xz,vec2(.56,.29))+position.y)+.35*sin(root.x+breeze*2.65+position.z*6.);
   transformed.x+=gust*(.003+uv.y*.009);
  `),n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_maps>",`
   #include <normal_fragment_maps>
   vec3 skyward=vec3(viewMatrix[1]);
   normal=normalize(normal+skyward*.69);
   #ifdef USE_COLOR
   normal=normalize(vNormal+.32*skyward);
   #endif
  `).replace("#include <opaque_fragment>",`
    #if NUM_DIR_LIGHTS > 0
    vec3 key=directionalLights[0].direction;
    float through=pow(max(0.,dot(-normalize(vViewPosition),key)),3.);
    float gleam=pow(max(0.,dot(normal,normalize(key+normalize(vViewPosition)))),22.);
    outgoingLight+=directionalLights[0].color*(diffuseColor.rgb*vec3(.82,1.,.45)*(.031+.17*through)+vec3(.014,.016,.012)*gleam);
    #endif
    #include <opaque_fragment>
  `)},t}function Tp(i){const{add:e,block:t,env:n,terrain:r,planeG:s,rnd:a,beam:o,cyl:l}=i,c=mr(yp,n.time),u=mr(Sp,n.time),h=mr(bp,n.time),f=new bn({map:i.assets.bark?.clone()??Mo(256,Ep),shininess:7,specular:2368806});f.map.wrapS=f.map.wrapT=1e3,f.map.repeat.set(1.42,1.76),f.bumpMap=f.map,f.bumpScale=.059,f.onBeforeCompile=R=>{R.vertexShader=`varying float barkHeight;
`+R.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    barkHeight=(instanceMatrix*vec4(transformed,1.)).y;
  `),R.fragmentShader=`varying float barkHeight;
`+R.fragmentShader.replace("#include <map_fragment>",`
    #include <map_fragment>
    diffuseColor.rgb*=mix(vec3(.23,.18,.13),vec3(.87,.90,.91),smoothstep(-.01,1.10,barkHeight));
  `)};const p=Mp(i,mr,f),m=new li(.68,1,1,10,2,!0),v=new li(.31,1,1,5,1,!0),g=new li(1,1,1,22),d=new gs(1,5),M=new rn(1,1,2,2),S=M.attributes.position;for(let R=0;R<S.count;R++){const U=S.getX(R),N=S.getY(R);S.setZ(R,.11-.38*U*U-.21*N*N)}M.computeVertexNormals();const x=dt(0,1,0),L=new Xt,A=new Nt,E=[7969373,9608808,7441232,5996637,7836757,7377495,7375193],P=new ze(11647860),y=new ze(3365187);function b(R,U,N,z,V){const Q=U.clone().sub(R),Z=Q.length(),ae=R.clone().lerp(U,.5);L.setFromUnitVectors(x,Q.normalize()),e(z,f,V,ae.x,ae.y,ae.z,N,Z,N,L)}function I(R,U,N,z,V,Q,Z=h){L.setFromEuler(A.set((a()-.5)*.74,a()*Math.PI,(a()-.5)*.43,"YXZ")),e(s,Z,Q,R,U,N,z,V,1,L)}function B(R,U,N,z,V,Q){for(let Z=0;Z<2;Z++){let ae=a()*Math.PI+Z*1.55;L.setFromEuler(A.set(-.6-a()*.77,ae,a()*2,"YXZ")),e(M,u,Q,R,U+Z*.05,N,z,V,1,L),L.setFromEuler(A.set(-.24-a()*.7,ae,a()*.63,"YXZ")),e(M,c,Z?5739838:8432712,R,U-V*.35,N,z*1.3,V*1.47,1,L)}}function w(R,U,N,z,V,Q,Z,ae,fe=!1){const ve=pt*a(),q=Math.min(1.64,8.1/Math.sqrt(ae)),J=new ze;for(let se=0;se<ae;se++){const pe=2*(se+.5)/ae-1,ce=ve+se*2.399963+.2*a(),he=Math.sqrt(1-pe*pe),Ce=(fe?.72:.66)+a()*(fe?.17:.36),F=Ce*he*(fe?1:.95+.12*Math.sin(5*ce+pe*3)+.095*Math.cos(7*ce)),Le=F*Math.sin(ce),De=pe*Ce,ue=F*Math.cos(ce),oe=q*(.78+a()*.54)*z,Be=.5+.5*pe;if(J.copy(Z),Z.g>Z.r&&J.lerp(pe<0?y:P,Math.abs(pe)*(pe<0?.71:.5)),J.multiplyScalar((.58+a()*.55)*(.61+1.18*Be)*(.62+Ce*.7)),L.setFromEuler(A.set(-pe*.86+(a()-.5)*1.76,ce+(a()-.5)*2.4,a()*pt,"YXZ")),e(M,c,J,R+z*Le,U+V*De,N+Q*ue,oe,oe*(.77+a()*.38),oe,L),V>1.3&&se%3===0){const ye=ae>150?1.32:1.18;L.setFromEuler(A.set(.72*pe,ce+1.31,ve+pe*2,"YXZ")),e(M,c,J.multiplyScalar(.61),R+z*Le*.59,U+V*De*.61,N+Q*ue*.59,oe*ye,oe*ye,oe,L)}}}function _(R,U,N=10,z=N*.34,V=0,Q=1){const Z=new ze(E[Math.floor(a()*E.length)]);V===1&&Z.setHex(6592327).offsetHSL((a()-.5)*.018,0,(a()-.5)*.045),V===2&&Z.setHex(a()>.5?12219449:10900533),V===3&&Z.setHex(4355921);const ae=N*(.96+a()*.08),fe=z*(.94+.1*a()),ve=V===3?ae*.41:V===1?ae*.337:Math.min(ae*.36,z*1.13),q=ae-ve,J=dt(R,-.08,U),se=dt(R+(a()-.5)*.26,q-ve*.89,U+(a()-.5)*.24);if(r.shade(R,U,z*1.81,z*1.81,.57),Q&&r.shade(R,U,1.08,1.08,.69),Q){const Ce=i.assets.bark?13353401:10525579;if(b(J,se,ae*.023,m,Ce),b(se,dt(R,q+ve*.66,U),ae*.014,v,Ce),Q>1){t(R,U,.36,.36,se.y),e(g,i.solid,7562579,R,.029,U,.88,.058,.88),e(g,f,9531991,R,.052,U,.818,.064,.818);for(let F=0;F<64;F++){const Le=F*2.4,De=Math.sqrt(.02+F/64)*.83;L.setFromEuler(A.set(-Math.PI/2+.18*Math.cos(Le),Le*1.36,0,"YXZ")),e(d,i.solid,[7426350,8413241,4797482,5981993][F%4],R+Math.sin(Le)*De,.096,U+Math.cos(Le)*De,.046,.021,1,L)}b(J,dt(R,.43,U),ae*.031,m,Ce);for(let F=0;F<6;F++){const Le=F*2.4;b(dt(R,.29,U),dt(R+Math.sin(Le)*.58,-.036,U+Math.cos(Le)*.58),ae*.014,v,Ce)}l(R,1.86,U,ae*.021,.13,3881264);for(let F=0;F<3;F++){const Le=F*pt/3+.5;o([R+Math.cos(Le)*1.22,.07,U+Math.sin(Le)*1.22],[R+Math.cos(Le)*.15,1.88,U+Math.sin(Le)*.15],.046,8545348)}}for(let F=0;F<(Q>1?8:4);F++){let Le=F*2.4+a()*.62,De=Math.cos(Le)*fe,ue=Math.sin(Le)*fe;const oe=dt(R+De*.37,se.y+ve*(.36+a()*.52),U+ue*.37);b(se,oe,ae*.0075,m,Ce),Q>1&&(b(oe,dt(R+De*.87,q+ve*(a()*.87-.48),U+ue*.87),ae*.0067,v,Ce),b(oe,dt(R+De*.49+ue*.3,q+ve*.33,U+ue*.49-De*.3),ae*.0055,v,Ce))}}else l(R,q*.5,U,ae*.014,q,6575170);const pe=fe*(.9+a()*.17),ce=R>1428&&R<1470&&Math.abs(U-939)<72,he=V!==2&&R>1160&&R<1381&&Math.abs(Math.abs(U-939)-41)<.3;if(Q>1||ce||he){p(R,q,U,fe,ve,pe);const Ce=Q>1?222:Q?50:16;for(let F=0;F<1+Ce*8;F++)a()}else w(R,q,U,fe,ve,pe,Z,Q?50:16,V===1)}function T(R,U,N,z=5669169){const V=Math.abs(U-939)<7&&R>1171&&R<1400,Q=new ze(V?6915658:z).multiplyScalar(.88+a()*.25);r.shade(R,U,N*1.73,N*1.58,.72),w(R,N*.47,U,N*.92,N*.53,N*.87,Q,V?47:15,!0)}return{tuft:I,tree:_,hedge:T,bloom:B}}class Tr extends bt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ht;const n=this,r=t.color!==void 0?new ze(t.color):new ze(8355711),s=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||Tr.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Sn,h=new H,f=new H,p=new H,m=new at,v=new H(0,0,-1),g=new gt,d=new H,M=new H,S=new gt,x=new at,L=this.camera,A=new Wt(s,a,{samples:c,type:1016}),E=new Zt({name:l.name!==void 0?l.name:"unspecified",uniforms:qa.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=A.texture,E.uniforms.color.value=r,E.uniforms.textureMatrix.value=x,this.material=E,this.onBeforeRender=function(P,y,b){if(f.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(b.matrixWorld),m.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(m),d.subVectors(f,p),d.dot(h)>0===!0&&this.forceUpdate===!1)return;d.reflect(h).negate(),d.add(f),m.extractRotation(b.matrixWorld),v.set(0,0,-1),v.applyMatrix4(m),v.add(p),M.subVectors(f,v),M.reflect(h).negate(),M.add(f),L.position.copy(d),L.up.set(0,1,0),L.up.applyMatrix4(m),L.up.reflect(h),L.lookAt(M),L.far=b.far,L.updateMatrixWorld(),L.projectionMatrix.copy(b.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(L.projectionMatrix),x.multiply(L.matrixWorldInverse),x.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(L.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const B=L.projectionMatrix;S.x=(Math.sign(g.x)+B.elements[8])/B.elements[0],S.y=(Math.sign(g.y)+B.elements[9])/B.elements[5],S.z=-1,S.w=(1+B.elements[10])/B.elements[14],g.multiplyScalar(2/g.dot(S)),B.elements[2]=g.x,B.elements[6]=g.y,B.elements[10]=g.z+1-o,B.elements[14]=g.w,n.visible=!1;const w=P.getRenderTarget(),_=P.xr.enabled,T=P.shadowMap.autoUpdate;P.xr.enabled=!1,P.shadowMap.autoUpdate=!1,P.setRenderTarget(A),P.state.buffers.depth.setMask(!0),P.autoClear===!1&&P.clear(),P.render(y,L),P.xr.enabled=_,P.shadowMap.autoUpdate=T,P.setRenderTarget(w);const R=b.viewport;R!==void 0&&P.state.viewport(R),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),n.material.dispose()}}}Tr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function wp(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new Mt;let c=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in h.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p])}if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0;const h=[];for(let f=0;f<i.length;++f){const p=i[f].index;for(let m=0;m<p.count;++m)h.push(p.getX(m)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(const u in s){const h=Ia(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const p=[];for(let v=0;v<a[u].length;++v)p.push(a[u][v][f]);const m=Ia(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function Ia(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){const u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const a=new e(s),o=new Ot(a,t,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let f=0,p=u.count;f<p;f++)for(let m=0;m<t;m++){const v=u.getComponent(f,m);o.setComponent(f+h,m,v)}}else a.set(u.array,l);l+=u.count*t}return r!==void 0&&(o.gpuType=r),o}function Ap(){const e=new Float32Array(65536),t=new Uint8Array(256*256*4);let n=669;for(let o=8;o<=64;o*=2){let l=Float32Array.from({length:o*o},()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296-.5),c=(h,f)=>l[h%o+f%o*o],u=8/o;for(let h=0;h<256;h++)for(let f=0;f<256;f++){let p=f/256*o,m=h/256*o,v=Math.floor(p),g=Math.floor(m),d=p-v,M=m-g;d*=d*(3-2*d),M*=M*(3-2*M),e[f+h*256]+=u*((c(v,g)*(1-d)+c(v+1,g)*d)*(1-M)+(c(v,g+1)*(1-d)+c(v+1,g+1)*d)*M)}}const r=(o,l)=>e[(o+256)%256+(l+256)%256*256],s=o=>Math.min(255,Math.max(0,Math.round((.5+o)*255)));for(let o=0;o<256;o++)for(let l=0;l<256;l++){let c=(l+o*256)*4;t[c]=s((r(l+1,o)-r(l-1,o))*3.2),t[c+1]=s((r(l,o+1)-r(l,o-1))*3.2),t[c+2]=s(r(l,o)),t[c+3]=255}let a=new Ja(t,256,256,1023);return a.wrapS=a.wrapT=1e3,a.magFilter=1006,a.minFilter=1008,a.generateMipmaps=!0,a.needsUpdate=!0,a}function Rp(){const i=document.createElement("canvas");i.width=i.height=2048;const e=i.getContext("2d");e.fillStyle="white",e.fillRect(0,0,2048,2048),e.translate(0,-224),e.lineCap=e.lineJoin="round";for(let t of dn){e.beginPath(),t.forEach(([n,r])=>e.lineTo(n,r)),e.closePath(),e.strokeStyle="rgba(0,0,0,.084)";for(let n=29;n>0;n-=2)e.lineWidth=n,e.stroke()}for(let[t,n]of On){e.beginPath(),n.forEach(([r,s])=>e.lineTo(r,s)),e.strokeStyle="rgba(0,0,0,.31)";for(let r=0;r<6;r++)e.lineWidth=t+r,e.stroke()}for(let[t,n,r,s,a]of[[916,700,64,33,-.51],[887,701,32,45,-.59]]){e.beginPath(),e.ellipse(t,n,r,s,a,0,Math.PI*2),e.fillStyle="black",e.fill();for(let o=0;o<8;o++)e.strokeStyle="rgba(0,0,0,.125)",e.lineWidth=2*o,e.stroke()}return new Nn(i)}const Cp=`
uniform sampler2D tDiffuse;
uniform sampler2D ripples;
uniform sampler2D shallow;
uniform vec3 sunVector;
uniform float time,night,dusk,wetness;
uniform vec3 haze;
varying vec4 vUv;
varying vec2 p;
void main(){
 vec3 eye=cameraPosition-vec3(p.x,.116,p.y);
 float dist=length(eye);
 vec3 view=normalize(eye);
 float zone=texture2D(shallow,vec2(p.x,2272.-p.y)/2048.).r;
 vec2 q=p*mat2(.86,.51,-.51,.86);
 vec3 a=texture2D(ripples,q*vec2(.021,.046)+vec2(.0067,.0086)*time).rgb-.5;
 vec3 b=texture2D(ripples,q.yx*vec2(.082,.046)-vec2(.020,.004)*time).rgb-.5;
 vec3 c=texture2D(ripples,p*vec2(.182,.099)+vec2(.006,-.018)*time).rgb-.5;
 vec3 d=texture2D(ripples,q*vec2(.062,.375)+vec2(.015,-.033)*time).rgb-.5;
 float gust=smoothstep(-.09,.17,texture2D(ripples,p*.002+time*.0013).b-.44);
 vec2 dr=(a.xy*.58+b.xy*.33+c.xy*.26+d.xy*(.18+.17*gust+.12*wetness))*(.61+zone*.30)*(.74+.39*gust);
 float horizon=1.-smoothstep(.03,.75,view.y);
 vec3 normal=normalize(vec3(dr.x*.152,1.,dr.y*.154));
 float v=clamp(dot(view,normal),.0,1.);
 float f=.164+.762*pow(1.-v,2.78);
 vec2 offset=dr*vec2(.011,.036)*(.26+.74*smoothstep(.5,22.,dist))*(.84+.22*horizon);
 offset+=vec2(.0004,.007)*(a.z+.53*b.z);
 vec2 uv=clamp(vUv.xy/vUv.w+offset,.001,.999);
 float blur=.17+smoothstep(25.,120.,dist)*.95+gust*.27;
 vec3 reflection=textureLod(tDiffuse,uv,blur).rgb;
 reflection=mix(reflection,textureLod(tDiffuse,uv+vec2(.00025,.0014),blur+1.).rgb,.11);
 vec3 deep=mix(vec3(.042,.13,.081),vec3(.012,.082,.081),zone);
 deep=mix(deep,vec3(.048,.084,.088),dusk);
 float flash=pow(max(dot(reflect(-sunVector,normal),view),0.),430.);
 float glitter=pow(max(dot(reflect(-sunVector,normal),view),0.),48.);
 vec3 sunTint=mix(vec3(1.,.95,.81),vec3(1.,.57,.24),dusk);
 float cloud=texture2D(ripples,p*.004+time*.0016).b;
 vec3 albedo=deep*(.74+.34*cloud+.19*(a.z+b.z))*(1.-night*.86);
 vec3 light=mix(albedo,reflection*vec3(.74,.937,.934),f);
 light+=sunTint*(1.-night*.94)*(flash*4.9+glitter*.122);
 light*=smoothstep(.0,.68,zone)*.54+.46;
 light+=vec3(.035,.074,.051)*smoothstep(.35,.95,1.-zone)*(.77+1.8*d.z)*(1.-night*.89)*(1.-f);
 light+=vec3(.004,.013,.012)*horizon;
 light=mix(light,haze,1.-exp(-pow(dist*.00082,2.)));
 gl_FragColor=vec4(light,1.);
 #include <colorspace_fragment>
}`;function Pp(i,e,t){const n=wp(dn.map(p=>new ys(new so(p.map(([m,v])=>new Te(m,-v)))))),r=new Tr(n,{textureWidth:1152,textureHeight:648,multisample:0,clipBias:1e-4});r.rotation.x=-Math.PI/2,r.position.y=.116;let s=r.material;Object.assign(s.uniforms,{time:e.time,wetness:e.wetness,dusk:e.dusk,night:e.night,sunVector:e.sunVector,haze:{value:new ze},shallow:{value:Rp()},ripples:{value:Ap()}}),s.vertexShader=`varying vec2 p;
`+s.vertexShader.replace("vUv =","p=vec2(position.x,-position.y); vUv ="),s.fragmentShader=Cp;const a=r.getRenderTarget();a.texture.generateMipmaps=!0,a.texture.minFilter=1008,r.renderOrder=-95,r.frustumCulled=!1,e.floorMatrix.value=s.uniforms.textureMatrix.value;let o=r.onBeforeRender,l=0,c=-1,u=-1,h=new H,f=new Xt;return r.onBeforeRender=function(p,m,v,...g){const d=r.getRenderTarget(),M=t.quality,S=e.night.value+e.dusk.value*2+4*e.wetness.value+v.fov*.01+v.aspect*.001;let x=M!==c||u!==S;if(M!==c){c=M;let P=[640,1152,1792][M];d.setSize(P,Math.round(P*.625))}u=S,s.uniforms.haze.value.copy(m.fog.color);const L=v.position.distanceToSquared(h)>.03||f.angleTo(v.quaternion)>.002,A=v.position.x<1240&&v.position.z<1200;let E=L&&(A||e.wetness.value>0)&&M>0?1:M===2?2:M===1?3:6;if(x||l++%E===0){h.copy(v.position),f.copy(v.quaternion),t.terrain.mesh.visible=!1;try{o.call(this,p,m,v,...g)}finally{t.terrain.mesh.visible=!0}e.floorMap.value=d.texture,e.wetReady.value=1}},i.add(r),r}function Lp(){const i=new mn({transparent:!0,depthWrite:!1,side:2,opacity:.94});return i.defines={USE_UV:""},i.forceSinglePass=!0,i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <alphatest_fragment>",`
   vec2 span=max(fwidth(vUv),vec2(.0001));
   vec2 edge=abs(fract(vUv+.5)-.5);
   vec2 radius=max(span*.52,vec2(.023));
   vec2 strand=(1.-smoothstep(radius-span*.49,radius+span*.49,edge));
   strand*=min(vec2(1.),vec2(.045)/span)*(1.-smoothstep(.21,.64,span));
   diffuseColor.a*=1.-(1.-strand.x)*(1.-strand.y);
   if(diffuseColor.a<.006) discard;
  `)},i}function yo(){const i=[],e=[],t=[];function n(s,a,o){const l=i.length/3;for(let c=0;c<=a;c++)for(let u=0;u<=s;u++){let[h,f,p,m,v]=o(u/s,c/a);if(i.push(h,f,p),e.push(m,v),u&&c){const g=l+c*(s+1)+u;t.push(g-s-2,g-s-1,g,g-s-2,g,g-1)}}}function r(){const s=new Mt;return s.setAttribute("position",new Ke(i,3)),s.setAttribute("uv",new Ke(e,2)),s.setIndex(t),s.computeVertexNormals(),s}return{patch:n,geometry:r}}function Dp(){const i=yo(),e=n=>2.47-1.22*n+.09*Math.sin(n*Math.PI),t=n=>Math.sin(Math.PI*n);i.patch(14,8,(n,r)=>[(n-.5)*8.8,.065+r*3.01,e(r)+.21*t(n)*t(r),55*n,20*r]),i.patch(14,4,(n,r)=>[(n-.5)*8.8,3.075-.078*t(n)*t(r),1.25*r,55*n,8*r]);for(let n of[-1,1])i.patch(5,8,(r,s)=>[n*(4.4+.059*t(r)*t(s)),.065+s*3.01,r*e(s),r*e(s)/.16,20*s]);return i.geometry()}function Up(){const i=yo();return i.patch(24,7,(e,t)=>{const n=e*Math.PI*2,r=.292-.143*Math.sin(t*1.94);return[r*Math.sin(n),-.014-t*.516,r*Math.cos(n),e*12+t*3.5,e*12-t*3.5]}),i.geometry()}function Ip(i){const{add:e,box:t,beam:n,cyl:r,terrain:s}=i,a=Lp(),o=new bn({shininess:38,specular:5527127}),l=15790572,c=14212829,u=14832418,h=Dp(),f=Up(),p=new Ss(.295,.021,7,28),m=new Xt().setFromAxisAngle(new H(1,0,0),Math.PI/2);for(const v of[1246,1412]){const g=v<1329?-1:1,d=(M,S,x)=>[837+M,S,v+g*x];e(h,a,16250605,837,0,v,1,1,1,g>0?0:Math.PI),n(d(-4.4,3.1,0),d(4.4,3.1,0),.095,l,!1,o),n(d(-4.4,.061,2.47),d(4.4,.061,2.47),.049,c,!1,o),n(d(-4.4,3.074,1.25),d(4.4,3.074,1.25),.019,c);for(const M of[-4.4,4.4])r(...d(M,1.55,0),.095,3.1,l,o),r(...d(M,.069,0),.125,.134,c,o),n(d(M,.062,0),d(M,.062,2.47),.052,c,!1,o),n(d(M,3.076,0),d(M,3.076,1.25),.042,l,!1,o),n(d(M,3.076,1.25),d(M,.062,2.47),.034,c,!1,o),n(d(M,2.56,0),d(M,3.076,.76),.029,l,!1,o),s.shade(837+M,v,.47,.51,.5)}for(const[v,g,d]of[[560,1210,6],[555,1264,4],[761,693,2]])for(let M=0;M<d;M++)for(let S of[-1,1]){const x=v+31*M,L=g+S*19.905,A=g+S*19.45;e(p,o,u,x,3.55,A,1,1,1,m),e(f,a,16448246,x,3.55,A,1,1,1),t(x,3.55,L-S*.022,.22,.18,.054,u,0,o),t(x,3.533,A+S*.37,.145,.045,.217,u,0,o);for(let E of[-1,1])t(x+E*.35,3.826,L,.044,.56,.021,16645366),t(x,3.826+E*.258,L,.74,.044,.021,16645366),t(x+E*1.178,4,L,.045,1.35,.026,3560278),t(x,4+E*.653,L,2.4,.044,.026,3560278),n([x,3.094,g+S*22],[x+E*.68,3.96,g+S*20.1],.043,3560278);t(x,3.344,g+S*20,2.421,.092,.224,2185821)}}const Ts=Math.PI*2;function Fp(i){const e=new bn({specular:2565928,shininess:13});return e.onBeforeCompile=t=>{t.uniforms.graniteChip={value:i.assets.granite},t.uniforms.weathering={value:i.assets.mineral},t.uniforms.damp=i.env.wetness,t.vertexShader=`varying vec3 shorePoint;
`+t.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   shorePoint=(instanceMatrix*vec4(position,1.)).xyz;
  `),t.fragmentShader=`uniform sampler2D graniteChip,weathering;uniform float damp;varying vec3 shorePoint;
`+t.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec2 tile=shorePoint.xz-vec2(1043.,761.);
    vec3 mottling=texture2D(weathering,tile*.63).rgb;
    float chip=texture2D(graniteChip,tile*vec2(.25,.48)).g;
    diffuseColor.rgb*=.42+mottling*.72+chip*1.65;
    diffuseColor.rgb*=1.-.18*damp;
    diffuseColor.rgb*=mix(.48,1.,smoothstep(.075,.19,shorePoint.y));
   `).replace("#include <specularmap_fragment>",`#include <specularmap_fragment>
specularStrength*=.57+3.*damp;`)},e}function Np(i,e){const t=[],n=[],r=[],s=new Mt;for(let o=0;o<14;o++){const l=o*2.39996,c=Math.cos(l),u=Math.sin(l),h=.61+e()*.66,f=.16+e()*.72,p=.026+e()*.03,m=.63+e()*.4;for(let v=0;v<=3;v++){const g=v/3,d=.021+.11*g+f*g*g,M=h*g*(1-.67*f*g*g),S=p*(v===3?.018:v===0?.67:1),x=t.length/3;for(let L of[-1,1])t.push(c*d+u*S*L,M,u*d-c*S*L),n.push(m*(.18+g*.93),m*(.24+g*.88),.38+g*.18);v&&r.push(x-2,x-1,x,x-1,x+1,x)}}s.setAttribute("position",new Ke(t,3)),s.setAttribute("color",new Ke(n,3)),s.setIndex(r),s.computeVertexNormals();const a=new mn({side:2,vertexColors:!0});return a.onBeforeCompile=o=>{o.uniforms.windClock=i.env.time,o.vertexShader=`uniform float windClock;
`+o.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   float wave=windClock*1.82+dot(instanceMatrix[3].xz,vec2(.54,.37));
   transformed.x+=position.y*position.y*(.044*sin(wave)+.025*sin(2.7*wave));
  `)},(o,l,c,u,h)=>i.add(s,a,h,o,.028,l,u,c,u,e()*Ts)}function Bp(i,e,t){const{box:n,beam:r,metal:s,stone:a,add:o}=i,l=new Ms(1,0),c=l.attributes.position;for(let u=0;u<c.count;u++){const h=c.getX(u),f=c.getY(u),p=c.getZ(u);c.setXYZ(u,h+.19*f*p,Math.min(.62,f-.14*h),p+.14*h*f)}l.computeVertexNormals();for(let u=0;u<Un.length;u++){if(u>27&&u<57)continue;const[h,f]=Un[u],[p,m]=Un[(u+1)%Un.length],v=Math.hypot(p-h,m-f),g=(p-h)/v,d=(m-f)/v,M=Math.atan2(-d,g),S=(A,E,P)=>[h+A*g-P*d,E,f+A*d+P*g],x=Math.ceil(v/1.88),L=v/x;for(let A=0;A<x;A++){const E=(A+.5)*L,[P,,y]=S(E,0,0);if(On.some(([B,w])=>Er(P,y,B+2.3,w))||P>1205&&y>684&&y<708||P<866&&y>631&&y<646||(n(...S(E,.108,-.075),L+.01,.235,.58,7434076,M,a),n(...S(E,.264,-.075),L-.017,.131,.735,A%3?13880762:13158070,M,a),P<940&&y>656))continue;const b=Math.sin(E*.26+u*4.7)+.54*Math.sin(E*.49+u);if(b<-.47)continue;const I=Math.min(1.33,.54+.41*b+e()*.41);for(let B=0;B<4;B++){const w=E+L*(e()-.5),_=.34+I*e(),[T,,R]=S(w,0,_);if(!Oi(T,R,Un))continue;const U=.19+.54*e();if(o(l,a,[9538680,6381393,8747880,11315096][B],T,.049,R,U,U*(.38+.6*e()),U*(.55+.39*e()),e()*Ts),b<.05&&B>0)continue;const N=.52+I*(.24+.78*e());if(t(T,R,N,.68+e()*.52,B%2?10139489:7640644),e()<.32){const z=[T+.19,N*.87,R-.13];r([T,.08,R],z,.021,8622148,!0),r(z,[T+.22,N*.87+.22,R-.15],.035,9134641)}}if(b>.1){const[B,,w]=S(E,0,-1.06-e());i.terrain.grass(B,w)&&t(B,w,.44+e()*.54,1.22,10202185)}else A%4===0&&n(...S(E,.186,.223),.42,.062,.046,4740688,M,s)}}}function us(i,e,t,n){const{cyl:r,glow:s,metal:a}=i;if(r(e,t+.06,n,.177,.12,4148299,a),r(e,t+.46,n,.126,.88,3161665,a),r(e,t+.87,n,.132,.152,16765593,s),r(e,t+.988,n,.154,.097,4410441,a),i.gleam){for(let l of[0,Math.PI*.5])i.add(i.planeG,i.gleam,16758899,e,t+.87,n,2.3,1.9,1,l);const o=new Xt().setFromAxisAngle(new H(1,0,0),-Math.PI/2);i.add(i.planeG,i.gleam,16764545,e,t+.042,n,4.48,4.48,1,o)}}function Op(i){const{quad:e,beam:t,cyl:n,metal:r,stone:s,wood:a}=i,o=-.51,l=Math.cos(o),c=Math.sin(o);function u(f,p,m){const v=f/152*Ts,g=(63+m)*Math.cos(v),d=(32+m)*Math.sin(v);return[916+g*l-d*c,p,700+g*c+d*l]}for(let f=-45;f<39;f++){let p=function(g,d,M,S,x,L){e([u(f,g,d),u(f+1,g,d),u(f+1,M,S),u(f,M,S)],x,L)};var h=p;p(.43,-.72,.43,3.72,f%6===1?12564133:13221549,s),p(.43,3.72,.43,4.18,14735558,s),p(.41,4.18,.23,4.18,11644575,s),p(.23,4.03,.23,4.18,6441270,a),p(.23,4.03,-.02,4.03,3951950,s);const[m,,v]=u(f,.43,3.92);if(Oi(m,v,Un)){n(m,.969,v,.047,1.1,3491665,r),n(m,.51,v,.089,.16,5003860,r),t(u(f,1.52,3.92),u(f+1,1.52,3.92),.111,11173978,!0,a);for(let g of[.72,1.03,1.32])t(u(f,g,3.92),u(f+1,g,3.92),.035,8425873,!0,r);if(f%5===0){const[g,,d]=u(f,.43,3.43);us(i,g,.43,d)}}}}function zp(i,e,t){const{box:n,metal:r,stone:s,wood:a}=i;for(let[o,l,c,u]of[[1043,761,1,4],[1082,550,-1,7],[1040,550,-1,7]]){const h=(f,p,m,v,g)=>n(o,v*.5,l+f*c,p,v,m,g,0,s);h(.47,u+.5,.94,.297,11908262),h(1.29,u+1.5,.7,.264,13026230),h(4.8,u+5.8,6.32,.225,13814716);for(let f of[-1,1]){us(i,o+f*(u*.5+.41),.21,l+1.18*c);const p=o+f*(u*.5+2.18),m=l+4.72*c;n(p,.225,m,1.18,.18,6.14,10722961,0,s);for(let v of[-1.34,1.34])n(p,.47,m+v,.84,.41,.26,3425351,0,r);for(let v=-2;v<=2;v++)n(p+v*.18,.714,m,.162,.11,3.84,v%2?10382146:11892555,0,a);n(o+f*(u*.5+1.38),.225,m,.16,.028,6.14,8290681,0,s),i.terrain.shade(p,m,1.56,3.55,.55)}}n(1043,.1125,773.23,5.68,.225,8.55,13814716,0,s);for(let o of[-1,1]){n(1043+o*2.84,.122,773.23,.32,.244,8.55,9277574,0,s),us(i,1043+o*3.15,.01,773.65);for(let l=0;l<74;l++){const c=1043+o*(5.04+e()*2.54),u=756+e()*15.6;i.terrain.grass(c,u)&&(t(c,u,.54+e()*.81,.8+e()*.68,l%3?7509052:10664280),i.terrain.shade(c,u,.95,.86,.42))}}i.surface((o,l)=>o>1038.1&&o<1047.9&&l>761&&l<769?l<762.64?.29:.225:Math.abs(o-1043)<3&&l>=769&&l<=777.5?.225:(Math.abs(o-1040)<6.4||Math.abs(o-1082)<6.4)&&l>542&&l<550?l>548.36?.29:.225:0)}function kp(i){let e=46971;const t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,n=Np(i,t),r={...i,stone:Fp(i)};Bp(r,t,n),Op(i),zp(r,t,n)}function Gp(i){const e=new bn({specular:3288615,shininess:31});return e.onBeforeCompile=t=>{t.uniforms.grain={value:i.assets.wood},t.uniforms.rain=i.env.wetness,t.vertexShader=`varying vec4 strip;varying vec3 plank;
`+t.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vec3 d=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
   bool deck=d.z>d.x;
   vec3 axes=deck?position.zxy:position.xzy;
   vec3 span=deck?d.zxy:d.xzy;
   plank=axes*span;
   vec2 p=instanceMatrix[3].xz;
   float id=fract(dot(fract(p*.217),vec2(16.61,13.37)));
   strip=vec4(span.xy,id,deck?1.:0.);
  `),t.fragmentShader=`uniform sampler2D grain;uniform float rain;varying vec4 strip;varying vec3 plank;
`+t.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    float seed=strip.z;
    vec2 grainUV=vec2(plank.x*.278+seed,plank.y*.27+floor(seed*8.)*.102+.096);
    grainUV.y+=plank.z*.20;
    vec3 timber=texture2D(grain,grainUV).rgb;
    float detail=1.-smoothstep(.007,.073,length(fwidth(plank)));
    vec2 edge=strip.xy*.5-abs(plank.xy);
    float wear=1.-smoothstep(.0002,.009,min(edge.x,edge.y));
    diffuseColor.rgb*=.55+clamp(timber*vec3(2.66,5.81,9.),vec3(.03),vec3(1.10));
    diffuseColor.rgb*=1.-.21*rain+.24*wear*detail;
    if(strip.w>.5){
     float rib=sin(278.*plank.y+1.47);
     diffuseColor.rgb*=1.+.046*detail*rib;
     diffuseColor.rgb*=.55+.45*smoothstep(.001,.009,edge.y);
     // Two countersunk heads at either end. Fade below pixel size.
     vec2 screw=edge-vec2(.241,.067);
     float r=length(screw);
     float mask=detail*(1.-smoothstep(.014,.019,r));
     float recess=1.-smoothstep(.002,.004,min(abs(screw.x),abs(screw.y)));
     float head=(.38+sin(r*279.)*.25)*(1.-.78*recess);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.35,.34)*head,mask);
     diffuseColor.rgb*=.7+.30*smoothstep(.07,.24,edge.x);
    }
   `).replace("#include <specularmap_fragment>",`#include <specularmap_fragment>
specularStrength*=.58+rain*2.73;`)},e}function Vp(i,e,t,n){let r=[[0,1]];for(const s of n){if(s===t)continue;let a=0,o=1;for(const l of[s.long,s.across]){const c=(i[0]-s.cx)*l[0]+(i[2]-s.cz)*l[1],u=(e[0]-i[0])*l[0]+(e[2]-i[2])*l[1],h=l[2]+.018;if(Math.abs(u)<1e-6){Math.abs(c)>h&&(a=2);continue}const f=(-h-c)/u,p=(h-c)/u;a=Math.max(a,Math.min(f,p)),o=Math.min(o,Math.max(f,p))}a>=o||(r=r.flatMap(([l,c])=>[[l,Math.min(c,a)],[Math.max(l,o),c]].filter(([u,h])=>h-u>1e-5)))}return r}function Hp(i){const{box:e,cyl:t,metal:n,glow:r}=i,s=Gp(i),a=[];for(let[u,h]of On.slice(0,6))for(let f=1;f<h.length;f++){let[p,m]=h[f-1],[v,g]=h[f],d=Math.hypot(v-p,g-m),M=(v-p)/d,S=(g-m)/d,x=f>1?u*.5:0,L=f<h.length-1?u*.5:0,A=(p+v+M*(L-x))*.5,E=(m+g+S*(L-x))*.5;a.push({cx:A,cz:E,long:[M,S,(d+x+L)*.5],across:[-S,M,u*.5],w:u})}const o=3754315;let l=19;const c=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296;for(const[u,h]of a.entries()){let{cx:f,cz:p,long:[m,v,g],across:[d,M,S],w:x}=h,L=.314+u*.008,A=(b,I,B=L)=>[f+b*m+I*d,B,p+b*v+I*M],E=Math.atan2(-v,m);e(f,L-.142,p,g*2,.16,x+.09,o,E,n);const P=Math.ceil(2*g/.346),y=g*2/P;for(let b=0;b<P;b++){const I=-g+y*(b+.5),B=[12223578,12618080,12222806,13012582,12026720][Math.floor(c()*5)];e(...A(I,0,L-.046),y-.012,.092,x,B,E,s)}for(const b of[-1,1]){const I=[[A(-g,S*b),A(g,S*b)]],B=A(g*b,-S),w=A(g*b,S);I.push([B,w]);for(const[_,[T,R]]of I.entries()){const U=Math.hypot(R[0]-T[0],R[2]-T[2]),N=(R[0]-T[0])/U,z=(R[2]-T[2])/U,V=Math.atan2(-z,N);for(const[Q,Z]of Vp(T,R,h,a)){let ae=(Z-Q)*U;if(ae<.16)continue;const fe=(se,pe)=>[T[0]+N*(U*Q+ae*se),L+pe,T[2]+z*(U*Q+ae*se)];let[ve,,q]=fe(.5,0);if(_&&!dn.some(se=>Oi(ve,q,se)))continue;e(...fe(.5,-.098),ae,.127,.22,2240308,V,n),e(...fe(.5,-.039),ae,.038,.23,10058071,V,n),e(...fe(.5,.02),ae,.14,.178,o,V,n),e(...fe(.5,1.218),ae+.055,.105,.176,11563330,V,s),e(...fe(.5,1.159),ae,.019,.157,5519399,V,s),e(...fe(.5,1.12),ae,.054,.086,o,V,n);for(let se of[.27,.48,.69,.9])e(...fe(.5,se),ae,.031,.031,10071212,V,n);let J=Math.max(1,Math.ceil(ae/2.35));for(let se=0;se<=J;se++){const pe=se/J;if(e(...fe(pe,.574),.087,1.15,.091,o,V,n),e(...fe(pe,.1),.2,.15,.16,5333857,V,n),e(...fe(pe,1.078),.145,.098,.118,6911348,V,n),e(...fe(pe,.057),.284,.048,.251,2504249,V,n),u<5){for(const ce of[-.099,.099])e(...fe(pe+ce/ae,.089),.03,.026,.197,8622476,V,n);se%2===0&&se>0&&se<J&&(t(...fe(pe,-.157),.145,.369,3489860,n),t(...fe(pe,-.082),.16,.046,7700605,n))}se%3===0&&ae>5&&(e(...fe(pe,.965),.154,.21,.148,2570817,V,n),e(...fe(pe,.969),.156,.094,.15,16770762,V,r),i.gleam&&u<5&&(i.add(i.planeG,i.gleam,16760189,...fe(pe,.972),1.72,1.32,1,V),i.add(i.planeG,i.gleam,16764557,...fe(pe,.972),1.47,1.19,1,V+Math.PI/2)))}}}}}kp(i),i.surface((u,h)=>On.slice(0,6).some(([f,p])=>Er(u,h,f,p))?.366:0)}function Wp(i){const{rnd:e,assets:t,terrain:n,scene:r,box:s,ball:a,cyl:o,beam:l,quad:c,sign:u,block:h,add:f,planeG:p,glow:m,env:v,glass:g}=i,d=document.createElement("canvas");d.width=d.height=128;let M=d.getContext("2d"),S=M.createRadialGradient(64,64,0,64,64,64);for(let[w,_]of[[0,1],[.12,.65],[.43,.22],[1,0]])S.addColorStop(w,"rgba(255,236,167,"+_+")");M.fillStyle=S,M.fillRect(0,0,128,128);const x=new Fn({map:new Nn(d),transparent:!0,opacity:0,depthWrite:!1,blending:2,side:2}),L=new Xt().setFromAxisAngle(dt(1,0,0),-Math.PI/2);i.gleam=x;const{tree:A,tuft:E,bloom:P,hedge:y}=Tp(i);function b(w,_,T=6){o(w,T*.5,_,.085,T,4740186),o(w,.39,_,.173,.78,4870742),s(w,T,_,1.4,.14,.36,4674390),s(w,T-.09,_,1.27,.075,.33,16775123,0,m),f(p,x,16768435,w,.13,_,13,12,1,L),f(p,x,16772043,w,T,_,5,5,1),f(p,x,16772043,w,T,_,5,5,1,Math.PI/2)}function I(w,_,T){let R=Math.cos(T),U=Math.sin(T);const N=(z,V,Q,Z,ae,fe,ve)=>s(w+z*R+Q*U,V,_+Q*R-z*U,Z,ae,fe,ve,T,ve===11101759?i.wood:i.metal);for(let z=0;z<4;z++)N(0,.61,.18*z-.27,2.9,.093,.155,11101759);for(let z=0;z<3;z++)N(0,.87+z*.16,-.32,2.9,.132,.08,11101759);for(let z of[-1,1])N(z*1.11,.3,0,.1,.6,.58,3687243),N(z*1.11,.83,-.33,.1,.86,.09,3687243);n.shade(w,_,2,1)}for(let w of[-1,1]){for(let _=0;_<14;_++){let T=1180+15*_,R=939+w*13;if(!(Math.abs(T-1261)<4||Math.abs(T-1299)<4)){A(T,R,8.58,2.69,1,2);for(let U=0;U<7;U++)y(T-3+U,R+w*2.5,.63);_%3===0&&(b(T+5,939+w*16,6.6),I(T+6,939+w*18,w<0?0:Math.PI))}}for(let _=0;_<20;_++){let T=1169+_*11,R=939+w*41;A(T,R,9+e()*4,3.55,_%5===2?2:0,1),_%3===0&&b(T,R+w*4,7)}for(let _ of[1181,1216,1250,1309,1344,1379]){let T=939+w*24;s(_,.25,T,26,.5,4.5,11974055,0,i.stone),s(_,.54,T,25.3,.22,3.84,5600557);for(let R=0;R<36;R++)y(_+e()*24-12,T+e()*2.8-1.4,.54+e()*.47,R%2?7704108:5599020);for(let R=0;R<134;R++){let U=_+e()*24-12,N=T+e()*3.3-1.65;P(U,1.02+e()*.33,N,.95,.85,[16408656,16751446,16773089,15157828][R%4])}}for(let _=0;_<13;_++)A(1033+(w+1)*26,342+11.6*_,9.3,3.1,1,1);for(let _=0;_<18;_++)A(1150+15*_,939+w*64,10+e()*3,3.6,0,1);for(const[_,T]of[[1172,1256],[1266,1294],[1304,1382]]){for(let R=_+1.4;R<T-1;R+=1.91)y(R,939+w*6,1.14);for(let R=_;R<T;R+=1.6){let U=Math.min(1.6,T-R);U>.05&&s(R+U*.5,.096,939+w*3.72,U-.017,.192,.25,11183771,0,i.stone)}for(let R=_+.33;R<T-.27;R+=.39){let U=939+w*(4.17+e()*.46),N=Math.sin(R*.73)+Math.sin(R*2.2)*.23;const z=N>.76?16770735:N>-.04?16751178:N>-.46?16738113:16530486;E(R,.34,U,.94,.81,8824896),P(R,.49+e()*.31,U,.72,.65,z)}}for(let _=1175;_<=1380;_+=10.5){if(Math.abs(_-1260)<6||Math.abs(_-1299)<6)continue;let T=939+w*3.72;s(_,.251,T,.42,.16,.201,5393218,0,i.metal),s(_,.26,T-w*.107,.342,.09,.028,16763012,0,m),f(p,x,16760454,_,.27,T-w*.138,1.12,.81,1,Math.PI/2),f(p,x,16762756,_,.28,T,.94,.76,1)}for(let _ of[1170,1253,1306,1397])for(let T of[7,20]){const R=939+T*w;f(p,x,16760691,_,.08,R,7,7,1,L),o(_,.46,R,.27,.92,3687243),o(_,.76,R,.28,.11,16775642,m)}}for(let w=1465;w<1501;w+=1.18)for(let _=934;_<945;_+=1.23)y(w,_,.5,5733431),P(w,.71,_,1.5,.85,e()>.3?14567221:16216884);for(let w=0;w<1610;w++){let _=337+e()*1140,T=362+e()*1800;!n.grass(_,T)||!n.grass(_+2,T+2)||_>1130&&_<1410&&T>875&&T<1010||T>1160&&_>746&&_<929&&T<1480||_>1035&&_<1080&&T>405&&T<589||_>1440&&T>870&&T<1005||_>1204&&_<1234&&T>650&&T<792||T>1198&&T<1614&&_>1121&&_<1410&&e()<.8||_>752&&T>762&&T<1160&&_<914||A(_,T,7+e()*10,2.2+e()*3.2,e()<.09?2:e()<.17?3:0,T<1170?1:0)}for(let w=0;w<430;w++){let _=739+e()*551,T=553+e()*524;if(!(T>880&&_>1135||!n.grass(_,T)||_>1212&&_<1238&&T>650&&T<740))for(let R=0;R<4;R++)y(_+e()*4,T+e()*3,.42+e()*1.22)}for(let w=695;w<1430;w+=12)A(w,393,9+e()*7,4.3,0,0);for(let w=398;w<2180;w+=14)A(w>911&&w<969?1448:1460,w,10+e()*4,3.5,0,0),A(1579,w,10+e()*7,4.6,0,0),(w<880||w>999)&&b(1446,w,8);for(let w=0;w<29;w++)b(559+w*30,1154,8),A(560+w*30,1148,10,3,0,1),w<7&&I(1214,589+37*w,Math.PI/2);for(let w=0;w<dn[0].length;w++){const[_,T]=dn[0][w],[R,U]=dn[0][(w+1)%dn[0].length];let N=Math.hypot(_-R,T-U),z=(R-_)/N,V=(U-T)/N;const Q=w<35?.18:.115;if(l([_,Q,T],[R,Q,U],.26,12498854,!0),!(w>39||N<3))for(let Z=.1;Z<N;Z+=1.3){let ae=_+Z*z,fe=T+Z*V;if(!On.some(([ve,q])=>Er(ae,fe,ve+6,q))&&!(Math.sin(Z/8+w*13)>.18))for(let ve=0;ve<5;ve++){const q=w<28?1.34+.21*Math.sin(Z*.58):0;let J=ae+1.35*(e()-.5)-V*q,se=fe+1.35*(e()-.5)+z*q,pe=(.6+e()*.66)*(w<28?.71:1);E(J,pe*.62,se,.75,pe*1.62,ve%2?9939012:8558142),ve%2===0&&l([J,.05,se],[J+e()*.3,pe*1.4,se+.12],.033,10724434,!0)}}}for(let w=164;w<1900;w+=11)A(w,258+e()*17,12+e()*13,5.5,0,0),(w<530||w>1360)&&A(w,342+e()*8,11+e()*12,5,0,0);for(let w=280;w<1990;w+=11)A(548-(w-280)*.214+e()*21,w,10+e()*15,5,0,0),A(1652+e()*38,w,10+e()*14,5,0,0);for(let w=836;w<1225;w+=14)for(let _ of[572,784])!n.grass(w,_)||w>1020&&w<1097||A(w,_,8+e()*4,3.72,0,1);for(let w=0;w<10;w++){let _=876+13*w;if(!(_>900&&_<978))for(let T of[1456,1500])y(T,_,1.76)}for(let w=0;w<36;w++){let _=w/36*pt,T=1057+152*Math.cos(_),R=688+114*Math.sin(_);if(!(!n.grass(T,R)||T<952||R<572)){A(T,R,8+e()*6,3.4,w%7===0?2:0,1);for(let U=0;U<6;U++)y(T-4+e()*8,R+e()*4,1+e()*.52)}}for(let w=760;w<1420;w+=14)for(let _ of[379,407])A(w,_,10+e()*7,4.5,B(w),0);function B(w){return w%3===0?3:0}for(let w=0;w<21;w++){const _=1148+w*12;w>=10&&w<=11||A(_,736,9.25,3.1,w%7===2?2:0,1)}for(let w=0;w<19;w++){let _=784+w*13;w===9||w===11||w===12||A(727,_,10,3.1,w%5===0?2:0,1)}for(let w=0;w<14;w++){let _=796+9*w;_<872&&A(_,1016,8.5,2.86,0,1),w%2===1&&I(_,1008,Math.PI)}for(let w of[778,824,852,916,957,1004])b(748,w);for(let w of[985,1044,1094,1129,1160,1194])b(w,808),I(w,802,Math.PI);for(let[w,_,T,R]of[[1170,950,"医政广场",1.57],[1218,746,"镜湖",3.14],[859,762,"大学生活动中心",0],[903,905,"思源餐厅",1.57],[725,946,"红枫苑",1.57],[1067,439,"精诚广场",3.14],[858,1184,"体育场",3.14],[1407,963,"求瞻楼",1.57],[1258,865,"求是楼",0]])s(w,1.78,_,2.1,3.56,.44,1456980,R),s(w,3.25,_,2.13,.13,.47,15384174,R),s(w,1.13,_,1.8,1.82,.49,15132383,R),u(T,w+Math.sin(R)*.27,2.62,_+Math.cos(R)*.27,1.92,.48,R,"#ffffff"),u("NMU",w+Math.sin(R)*.27,1.51,_+Math.cos(R)*.27,1.64,.4,R),u("常州校区",w+Math.sin(R)*.27,1.08,_+Math.cos(R)*.27,1.22,.28,R),h(w,_,.78,.78,3.5);for(let[w,_]of[[1138,886],[1202,1010],[687,804],[795,1032],[928,1178],[1371,861]])for(let T=0;T<7;T++){let R=w+T*1.15,U=_+e()*.6,N=[16759123,4758714,4478820][T%3],z=(V,Q)=>[R,V,U+Q];for(let V of[-1,1]){for(let Q=0;Q<16;Q++){let Z=ae=>z(.405+Math.sin(ae*pt/16)*.39,V*.66+Math.cos(ae*pt/16)*.39);l(Z(Q),Z(Q+1),.041,2307388)}l(z(.42,V*.66),z(1,V*.28),.042,N),l(z(.42,V*.66),z(.43,-.04),.049,N)}l(z(.42,-.04),z(1,-.28),.05,N),l(z(.98,-.28),z(.98,.29),.045,N),l(z(1,.28),z(1.34,.18),.036,4543578),s(R,1.34,U+.18,.59,.076,.083,1846322),s(R,1.08,U-.28,.24,.11,.32,2504510),n.shade(R,U,.6,1.3,.7)}Hp(i);for(let w=0;w<17;w++)for(let _ of[-1,1]){let T=1242+w*11;if(!(T>1301&&T<1345)){o(837+_*81,1.84,T,.088,3.68,3627088),s(837+_*81,3.55,T,.144,.126,11,3627088);for(let R=0;R<18;R++)s(837+_*81,1.8,T-5.5+R*.617,.032,3.5,.032,4743518)}}Ip(i);for(let w of[760,914])for(let _ of[1216,1442]){o(w,12,_,.35,24,8556694);for(let T=0;T<12;T++)s(w+(T%4-1.5)*1.1,24-Math.floor(T/4),_,.92,.8,.3,16775397,0,m)}for(let[w,_,T]of[[560,1210,6],[555,1264,4],[761,693,2]])for(let R=0;R<T;R++)for(let U of[-1,1]){let N=w+R*31;o(N,1.96,_+U*22,.16,3.97,2706253),s(N,4,_+U*20,2.4,1.35,.17,14018027),s(N,3.61,_+U*20.9,.28,.29,2.4,2706253)}for(let w=0;w<155;w++){let _=e()*pt,T=900+Math.cos(_)*(950+e()*690),R=1175+Math.sin(_)*(1180+e()*620),U=14+Math.pow(e(),2)*105,N=30+e()*50,z=24+e()*23;s(T,U*.5,R,N,U,z,e()>.5?10201519:12565172),s(T,U+2,R,N*.68,4.4,z*.77,10331046),s(T,U+.4,R,N+1,.95,z+1,12830404);for(let V=6;V<U;V+=5)s(T,V,R,N+.5,2.2,z+.5,6583685);for(let V=-1;V<=1;V++)s(T+V*N*.31,U*.5,R,2.11,U,z+1.2,12171694),s(T,U*.5,R+V*z*.31,N+1.2,U,2.11,12171694)}for(let w=0;w<430;w++){const _=e()*pt,T=930+Math.cos(_)*(955+e()*570),R=1235+Math.sin(_)*(1120+e()*610);if(T>186&&T<1690&&R>204&&R<2290)continue;const U=21+e()*61,N=12+e()*34,z=7+e()*21;s(T,z*.5,R,U,z,N,9147531),s(T,z+.5,R,U+2.2,1.18,N+2.2,w%3?12239298:9215658),w%2&&s(T,z*.54,R,U+.85,z*.49,N+.85,6583163);for(let V=0;V<4;V++)a(T+(e()-.5)*U*2,5,R+N*.63+11,11+e()*14,5+e()*13,8+e()*14,4613172)}return Pp(r,v,i)}const ct=15789798,et=6583163,it=12306121,nn=2314346,ws=11164475,In=7554869;function Pi(i,e,t,n,r=0,s=2){const a=s*1.72;e(r,t+1.85,n,a*2+.34,3.7,.46,3492438,i.metal),e(r,t+1.72,n+.26,a*2,3.38,.11,1196899,i.glass),e(r,t+3.46,n+.32,a*2+.42,.23,.31,8228504,i.metal),e(r,t+.068,n+.56,a*2+.65,.13,1.03,11974320,i.stone);for(let o=0;o<=s*2;o++){let l=r-a+o*1.72;if(e(l,t+1.73,n+.35,.092,3.42,.132,5464172,i.metal),o%2)for(let c of[-1,1]){e(l+c*.18,t+1.64,n+.52,.051,1.19,.055,12830664,i.metal);for(const u of[-.48,.48])e(l+c*.18,t+1.64+u,n+.416,.052,.04,.2,9016216,i.metal)}}for(let o=0;o<2;o++)e(r,t+1.22+o*.093,n+.34,a*2,o?.025:.085,.025,9549252);e(r,t+.23,n+.36,a*2,.19,.095,et,i.metal)}function Xp(i){qp(i),Yp(i),jp(i),Zp(i),Kp(i)}function qp(i){const{box:e,quad:t,glass:n,sign:r,block:s,surface:a,beam:o,cyl:l,terrain:c,metal:u,wood:h,stone:f}=i,p=1059,m=939;s(p,m,92,92,83),e(p,.25,m,124,.5,127,13882318,0,f),a((v,g)=>{let d=Math.abs(v-p),M=Math.abs(g-m);return d<62&&M<63.5?.52:M<31&&d<65?Math.max(0,.52-(d-62)*.17):0}),e(p,71.9,m,81,1.2,81,10660785,0,u),e(p,72.63,m,43,.54,43,et,0,u),e(p,73,m,41,.32,41,3233909,0,n);for(let v=-20;v<=20;v+=4)e(p+v,73.23,m,.21,.24,41,it,0,u),e(p,73.24,m+v,41,.23,.21,it,0,u);for(let v of[-1,1])for(let g of[-1,1])e(p+v*42,41,m+g*42,6.1,81,6.1,ct,0,f),e(p+v*28,75,m+g*28,9,5,9,10791596,0,u),e(p+v*28,77.7,m+g*28,9.5,.42,9.5,it,0,u),e(p+v*37.3,76.69,m+g*37.3,17.25,8.72,17.25,13619147,0,f);for(let v=0;v<4;v++){const g=v*Math.PI/2,d=Math.cos(g),M=Math.sin(g),S=(E,P,y)=>[p+E*d+y*M,P,m-E*M+y*d],x=(E,P,y,b,I,B,w,_)=>e(...S(E,P,y),b,I,B,w,g,_);x(0,81.8,42,92,1.6,8,9017510,u),x(0,81.95,45.97,92,1.35,.15,12700110,f),x(0,82.64,45.91,92.2,.17,.5,et,u),x(0,81.03,41.76,91.6,.12,8.34,8491420,u),x(0,72.65,41,59,1.4,6,it,u),x(0,73.44,41,59,.18,6.25,et,u),x(0,39,35,65,66,7,2441815),x(0,73.03,34.5,58,1.07,7,9871265,u),x(0,73.54,37.42,58,.24,.52,6319992,u);for(let E of[-1,1]){x(E*29,77.3,34,3,7.8,4,et,u),x(E*29,80.6,39,3.2,1.3,11,et,u),x(E*12,75.9,27,13,6.6,6,9938086,u),x(E*12,79.26,27,13.3,.2,6.3,it,u);for(let P=0;P<8;P++)for(let y of[23.96,30.04])x(E*12,74+P*.61,y,11.4,.26,.28,4806498,u)}for(let[E,P,y,b,I]of[[.5,28,45.6,9,46],[9,29,46,37,46],[37,39,46,46,46],[46,39,46,72,46],[72,29,46,81,46]]){let B=b===9?29:b===37||b===46?39:29;for(let w of[-1,1]){const _=S(w*P,E,y),T=S(w*B,b,I),R=S(w*46,b,46),U=S(w*46,E,46);t([_,U,R,T],15000542,f),t([_,T,S(w*B,b,36),S(w*P,E,36)],12240068,f),o(S(w*P,E,y+.06),S(w*B,b,I+.06),.19,11056568,!0,u)}}const L=E=>E<37?29+(E-9)*10/28:E>46?39-(E-46)*10/26:39,A=E=>42.2+Math.min(E-9,72-E)*.114;for(let[E,P]of[[9,37],[37,40.5],[40.5,46],[46,72]]){const y=(b,I)=>S(b*L(I),I,A(I));t([y(-1,E),y(1,E),y(1,P),y(-1,P)],1333624,n);for(let b=-38;b<=38;b+=2){let I=Math.max(E,9+(Math.abs(b)-29)*2.8),B=Math.min(P,72-(Math.abs(b)-29)*2.6);B>I&&o(S(b,I,A(I)+.065),S(b,B,A(B)+.065),.084,1191230,!0)}}for(let E=0;E<=30;E++){let P=9+E*2.1,y=L(P)*2;x(0,P,A(P)+.58,y+.7,.093,1.29,E%2?5269111:8887208,u),x(0,P-.088,A(P)+.082,y,.134,.16,1519426),x(0,P+.006,A(P)+1.24,y+.79,.069,.088,14213344,u);for(let b=-24;b<=24;b+=8)x(b,P-.114,A(P)+.56,.094,.16,1.02,3162964,u)}x(0,4.7,39,61,8.6,1,731712,n),x(0,9.1,44,58,1.1,9.2,12240326,u),x(0,8.8,48.6,58,.18,.2,et,u),x(0,8.47,44,55,.17,8.25,7885629,h);for(let E=-27;E<=27;E+=.72)x(E,8.31,44,.28,.19,8.13,9662032,h);for(let E of[41.5,46.5])x(0,8.14,E,54,.09,.14,16768688,i.glow);for(let E=-27;E<=27;E+=3)x(E,4.5,39.6,.14,8.5,.22,et,u),E!==0&&Math.abs(E)%9===0&&(x(E,4.5,43,1.4,8.4,1.65,14737884,f),x(E,.91,43,1.5,.84,1.75,et,u),x(E,8.11,43,1.7,.35,1.98,11581627,u),x(E,4.5,43.84,.1,7.7,.08,it,u));x(0,6.4,39.7,56,.15,.3,ct,u),x(0,4.8,40.32,16.3,.31,1.65,8885660,u),Pi(i,x,.5,40,0,4);for(let E of[-1,1]){x(7.1*E,2.58,40.1,.4,4.21,1.15,2636356,u),x(7.1*E,2.58,40.68,.27,4.21,.038,9478051,u);for(let P of[41.2,42.8])x(6.9*E,.531,P,.068,.07,1.61,9015955,u);for(let P of[4,13,22])x(E*P,8.17,44.16,.63,.12,.63,2633013),x(E*P,8.1,44.16,.54,.051,.54,16773850,i.glow)}x(0,4.58,40.67,14.46,.15,.16,2308165,u),x(0,4.51,40.69,12.8,.045,.12,16777202,i.glow),x(0,.516,42.14,13.8,.027,3.17,2962742);for(let E=-14;E<=14;E++)x(0,.537,42.12+E*.098,13.72,.015,.018,et,u);x(0,7.48,47.84,14,1.58,.36,15000800,f),x(0,6.64,47.91,14.3,.12,.59,7899540,u),r("求 实 楼",...S(0,7.45,48.08),7,1.43,g,"#274989");for(let E of[-1,1]){x(16*E,.52,54,.21,.045,16,7694167,f),x(26*E,.52,54,.21,.045,16,7694167,f),x(28*E,.97,55,2.65,.94,7,9934483,f),x(28*E,1.47,55,2.88,.16,7.3,13354943,f),x(28*E,1.62,55,2.43,.22,6.78,4741178);for(let P=-2;P<=2;P++)i.ball(...S(28*E,2,55+P*1.25),1,.69,.95,5469483)}}for(let v of[-1,1]){for(let g=0;g<5;g++){const d=.48-.091*g;e(p+v*(62.3+.6*g),d/2,m,.6,d,62,12565945,0,f),e(p+v*(62.58+.6*g),d-.017,m,.11,.049,62,14736851,0,u)}for(let g of[-30,30,-12,12]){for(let d of[0,1])l(p+v*(61.4+3.3*d),1.04-.38*d,m+g,.057,1.16,et,u);o([p+v*61.4,1.61,m+g],[p+v*64.7,1.23,m+g],.066,it,!1,u)}}for(let v of[Math.PI/2,-Math.PI/2]){let g=Math.sin(v);for(let d=-12;d<=12;d+=2)e(p+g*45.9,86,m+d,.093,7,.085,et,0,u),d%6===0&&o([p+g*41.4,82.6,m+d],[p+g*45.9,88.4,m+d],.13,et,!0,u);for(let d of[83.55,85.48,88.4])e(p+g*45.9,d,m,.15,.08,25,et,0,u);r("NMU",p+46.48*g,87.92,m,29.3,5.23,v,"#113667"),r("NANJING MEDICAL UNIVERSITY",p+46.46*g,84.34,m,26,1.37,v,"#102e50")}for(let v of[-1,1]){e(p+v*34,73.28,939,11,1.5,62,11646902);for(let g=-24;g<=24;g+=6){let d=p+v*34,M=m+g;e(d,75,M,4.5,2.8,4.5,it,0,u),l(d,76.5,M,1.68,.16,et,u),l(d,76.61,M,1.46,.12,2569022),l(d,76.68,M,.25,.11,it,u);for(let S=0;S<6;S++)e(d,76.73,M,3.05,.057,.058,it,S*Math.PI/6,u)}}for(let v=0;v<3;v++)e(1155,.14+v*.22,939,6-v,.28,11-v,10067101);l(1155,14,939,.122,27,it),c.shade(1155,939,6,8)}function Yp(i){let{box:e,block:t,glass:n,sign:r,terrain:s,rnd:a,stone:o,metal:l,wood:c}=i;for(let[u,h,f,p,m,v]of xr){let g=v===2,d=g?3.87:5.35,M=m*d+(g?3:0);t(u,h,f,p,M),e(u,M*.5,h,f-1.7,M,p-1.7,1455691,0,n),e(u,.23,h,f+1,.46,p+1,et,0,o),e(u,M-.1,h,f+1,.8,p+1,ct,0,o),e(u,M+.37,h,f-1,.25,p-1,g?11646132:5800266);for(let S=0;S<4;S++){let x=S*Math.PI/2,L=Math.cos(x),A=Math.sin(x),E=S%2?p:f,P=(S%2?f:p)*.5;const y=(w,_,T,R,U,N,z,V)=>e(u+w*L+T*A,_,h-w*A+T*L,R,U,N,z,x,V),b=E>54&&S%2===0;for(let w=1;w<m;w++){let _=w*d+(g?3:0);if(y(0,_,P-.4,E,g?.59:.5,g?2.95:1,g?14934752:it,g?o:l),g){y(0,_+.82,P+.96,E,.83,.085,7768985,l),y(0,_+1.36,P+1,E,.085,.126,it,l),y(0,_-.29,P+.84,E,.055,.23,4738903,l);for(let T=1;T<E;T+=2.24)y(T-E/2,_+.82,P+1.05,.055,1.04,.085,it,l)}else y(0,_+.24,P-.46,E,.095,1.13,11581885,l),y(0,_-.4,P-.61,E,.26,.55,2636098,l)}let I=Math.round(E/(g?4.5:v===1?3.9:1.94)),B=g?6.2:8.3;for(let w=0;w<=I;w++){let _=(w/I-.5)*(E-1);if(g){if((!b||Math.abs(_)>5.6)&&y(_,B*.5,P-.46,.64,B,1.1,In,o),y(_,(M+B)*.5,P-.18,.33,M-B,2.6,w%4===0?9528403:ct,o),w%5===0){y(_,M*.5+2.7,P+.02,1.8,M-5,1.8,ct,o);for(let T=0;T<4;T++)y(_-.57+T*.38,M*.5+3.1,P+.97,.16,M-6.5,.26,it,l)}}else{let T=v===0?w%2?ws:9786173:ct;y(_,(M+B)*.5,P,v===0?.32:1.45,M-B,1.66,T,v===0?l:o),v===0&&y(_,(M+B)*.5,P+.82,.15,M-B,.08,12412994,l),w%2===0&&(!b||Math.abs(_)>6.7)&&(y(_,2.98,P-.4,v===1?2.49:2.75,5.96,1.24,11571831,o),y(_,.365,P-.34,v===1?2.52:2.78,.73,1.27,7763055,o))}}y(0,B,P-.36,E,.7,2,ct,o),y(0,B-.46,P-.16,E,.15,1.71,3492954,l);for(let w of[-1,1])y(w*(E/2-1),M/2+.4,P-.39,1.92,M-.8,1.35,ct,o),!g&&E>40&&y(w*(E/2-3.6),(M+B)/2,P+.17,7.3,M-B,1.74,ct,o);if(S%2&&g&&y(-E*.35,M/2+2,P+.3,8,M-4,2,ct,o),y(0,M+.7,P,E,.76,.46,ct,o),y(0,M+1.13,P,E+.6,.16,.66,it,l),b){y(0,5.8,P+1,15.5,.55,6,ct,o),y(0,5.42,P+1.5,15,.14,4.9,8738369,c),y(0,5.34,P+3.79,14.52,.06,.11,16772566,i.glow),y(0,5.61,P+4,15.5,.09,.13,et,l);for(let w of[-1,1])y(w*6.6,2.7,P+3,.41,5.38,.5,et,l),y(w*6.6,.56,P+3,.62,1.12,.73,8815227,o);for(let w=0;w<3;w++)y(0,(3-w)*.075,P+1.53+.38*w,17.6+w*.5,(3-w)*.15,4.1+w*.74,11973548,o);Pi(i,y,.46,P+.34,0,3),s.shade(u+A*(P+1),h+L*(P+1),S%2?5:10,S%2?10:5,.48)}}for(let S=0;S<Math.ceil(f/11);S++){let x=u-f*.38+a()*f*.76,L=h-p*.23+a()*p*.46;e(x,M+1.56,L,5.1,2.4,3.5,it);for(let A=-1;A<=1;A++)e(x+A*1.5,M+2.82,L,1.23,.14,2,et)}}for(let[u,h,f,p,m]of[["求是楼",1399.7,17.4,855.8,0],["弘毅楼",1387.8,17.5,623.3,0],["求瞻楼",1409,17.6,1022,-Math.PI],["求知楼",1236,17.3,476.9,0],["求真楼",878,17.3,477.05,0],["红枫苑",740.6,32,892,1.57],["红枫苑",713.2,32,1005,1.57],["红枫苑",687.1,32,1117,1.57],["聚贤北苑",756.7,30,781,1.57]])r(u,h,f,p,2.4,11,m,"#1e3153",!0)}function jp(i){let{box:e,quad:t,beam:n,block:r,glass:s,terrain:a,metal:o}=i,l=new eo(cs.map(([m,v])=>dt(m,0,v)));const c=64;function u(m,v,g){let d=l.getPointAt(m),M=l.getTangentAt(m);return[d.x-M.z*v,g,d.z+M.x*v]}function h(m,v,g){return u(m/c,v,g)}function f(m){if(m<0||m>=c)return!1;let[v,,g]=h(m,4,0);return!(v>=1010&&v<1108&&g<562||g>628||m>32&&m<39)}for(let m=0;m<c;m++){let v=function(x,L,A,E,P,y){t([h(m,x,L),h(m+1,x,L),h(m+1,A,E),h(m,A,E)],P,y)};var p=v;v(-15,30,15,30,13473406),v(-15,28.6,15,28.6,9593675,i.wood);for(let x=-14;x<=14;x+=2)n(h(m,x,28.49),h(m+1,x,28.49),.15,In,!0,o);for(let x of[-13,13])n(h(m,x,28.47),h(m+1,x,28.47),.105,16768176,!0,i.glow);for(let x of[-15,15])v(x,28.6,x,30,ct,o),v(x,30.015,x*.89,30.015,10200233,o),n(h(m,x,28.63),h(m+1,x,28.63),.163,6517890,!0,o),n(h(m,x,30.05),h(m+1,x,30.05),.24,it,!0,o),m%2===0&&n(h(m,x,30.12),h(m+2,-x,30.12),.15,ct,!0,o);if(m===0||m===c-1){const x=m===0?0:c;t([h(x,-15,28.6),h(x,15,28.6),h(x,15,30),h(x,-15,30)],ct,o)}m%2===0&&n(h(m,-14,28.1),h(m,14,28.1),.83,In,!0,o);let[g,,d]=h(m,4,0);if(a.shade(g,d,19,21,.16),m%2===0)for(let x of[-11,11]){let[L,,A]=h(m,x,0);r(L,A,1.2,1.2,29),e(L,14.35,A,1.11,28.7,1.11,ws,0,o),e(L,27.5,A,1.41,.46,1.41,In,0,o),e(L,.53,A,1.49,1.06,1.49,9078144,0,i.stone),a.shade(L,A,3,3,.61)}if(!f(m))continue;for(let x of[m,m+1])if(!f(x===m?m-1:m+1)){t([h(x,-18,0),h(x,5,0),h(x,5,28),h(x,-18,28)],nn,s);for(let L=-18;L<=5;L+=2.3)n(h(x,L,0),h(x,L,28),.185,et,!0,o);for(let L=0;L<28;L+=5.45)n(h(x,-18,L),h(x,5,L),.35,it,!0,o)}v(5,0,5,28,nn,s),v(-18,0,-18,28,nn,s),v(5,27.9,-18,27.9,6783059);for(let x=0;x<=5;x++)v(5.2,x*5.45,5.2,x*5.45+.52,x===0?et:it);for(let x=0;x<4;x++)n(h(m+x/4,5.15,0),h(m+x/4,5.15,28),.12,et,!0);let[M,,S]=h(m,-6,0);r(M,S,12,20,29)}}function Zp(i){let{quad:e,box:t,glass:n,terrain:r,block:s,beam:a,cyl:o,sign:l,assets:c,metal:u,stone:h,wood:f}=i;function p(E,P,y,b,I,B,w=!1){function _(T,R,U=1){let N=y*Math.cos(T/76*pt)*U,z=b*Math.sin(T/76*pt)*U;return[E+N*Math.cos(I)-z*Math.sin(I),R,P+z*Math.cos(I)+N*Math.sin(I)]}for(let T=0;T<76;T++){const R=(z,V,Q,Z,ae)=>e([_(T,z,Q),_(T+1,z,Q),_(T+1,V,Q),_(T,V,Q)],Z,ae);if(R(0,B,.985,w?14071196:nn,w?f:n),w&&a(_(T,16),_(T,B),.12,In,!0,u),a(_(T,B+.055),_(T+1,B+.055),.25,ct,!0,u),a(_(T,B+.39,.976),_(T+1,B+.39,.976),.13,it,!0,u),T%2===0&&a(_(T,B,.976),_(T,B+.4,.976),.12,et,!0,u),!w){const z=Math.sin(T/76*pt)>.37&&y<45;for(let V of[1,8,15.5,22.2])if(V<B+.3&&!z){const Q=Math.min(V+1.5,B),Z=Math.max(V-1.2,0);R(Z,Q,1,ct,u);for(let ae of[Q,Z])e([_(T,ae),_(T+1,ae),_(T+1,ae,.98),_(T,ae,.98)],ae===Q?it:et,u),a(_(T,ae),_(T+1,ae),.094,it,!0,u)}if(a(_(T,0,.987),_(T,B,.987),.13,et,!0,u),z){R(7,B,1,ct,u);for(let V=0;V<6;V++)a(_(T+V/6,7,1.002),_(T+V/6,B,1.002),.13,15264230,!0,u);a(_(T,7),_(T+1,7),.24,it,!0,u)}else{for(let V=1;V<=3;V++)a(_(T+V/4,0,.985),_(T+V/4,B,.985),.066,3822434,!0,u);for(let V of[5.3,12.5,19.2])V<B&&a(_(T,V,.987),_(T+1,V,.987),.128,et,!0,u)}}e([_(T,B),_(T+1,B),[E,B,P],[E,B,P]],w?14734788:11779010);let[U,,N]=_(T,0,.91);s(U,N,10,10,B)}s(E,P,y*1.38,b*1.4,B)}p(916,700,63,32,-.51,16.8),p(887,701,31,45,-.59,22),p(886,701,25,36,-.59,25.8,!0);const m=l("大学生活动中心",894,19.47,701,19.3,2.55,0,"#1b2b44"),v=new rn(1,1,32,1),g=v.attributes.position,d=Math.cos(-.59),M=Math.sin(-.59),S=M*M/31**2+d*d/45**2;for(let E=0;E<g.count;E++){let P=g.getX(E)*19.3+7,y=2*P*d*M*(1/31**2-1/45**2),b=P*P*(d*d/31**2+M*M/45**2)-1;g.setZ(E,(-y+Math.sqrt(y*y-4*S*b))/(2*S)+.275)}m.geometry=v;const x=(E,P,y,b,I,B,w,_)=>t(895+E,P,745+y,b,I,B,w,0,_);x(0,5.8,-2.5,31,.65,15,ct,u),x(0,5.42,-2.3,30.8,.15,14.5,10516052,f),x(0,5.28,4,30,.086,.12,16767397,i.glow),x(0,2.83,-4.4,26,5.31,10,nn,n);for(let E=-6;E<=6;E++)x(2.09*E,2.94,.71,.125,4.96,.22,it,u);Pi(i,x,.58,1.05,0,3);for(let E of[-1,1])o(895+14*E,2.93,747,.29,5.85,it,u),o(895+14*E,.68,747,.46,1.36,et,u);for(let E=0;E<4;E++)x(0,.075*(4-E),1+E*.43,33,.15*(4-E),7+.86*E,11316910,h);r.shade(895,748,20,7,.38);for(let[E,P,y]of[[830,846,-.23],[826,959,.26]]){let B=function(_,T){let[R,U,N]=I(_,T);return[R,U,N]};var A=B;const b=_=>6.5+7.5*(1-_*_),I=(_,T,R=0,U=b(T))=>{let N=Math.cos(_/72*pt)*71*T,z=Math.sin(_/72*pt)*43*T;return[E+N*Math.cos(y)-z*Math.sin(y),U+R,P+z*Math.cos(y)+N*Math.sin(y)]};let w=new mn({map:c.grass,color:12517275,side:2});c.grass.wrapS=c.grass.wrapT=1e3;for(let _=0;_<72;_++){e([I(_,1,0,0),I(_+1,1,0,0),I(_+1,1),I(_,1)],nn,n);for(let U=1;U<=10;U++){let N=U*.1,z=[B(_,N-.1),B(_,N),B(_+1,N),B(_+1,N-.1)];e(z,12255147,w,z.flatMap(([V,Q,Z])=>[V*.06,Z*.06]))}for(let U of[1,.869,.751,.64])if(U===1||_<13||_>59){const N=U-(U===1?.057:.023);if(e([I(_,U,.17),I(_+1,U,.17),I(_+1,N,.17),I(_,N,.17)],14799789,h),a(I(_,U,.12),I(_+1,U,.12),.34,15721678,!0,h),U===1){a(I(_,U,1.42),I(_+1,U,1.42),.086,it,!0,u),a(I(_,U,.71),I(_+1,U,.71),.055,it,!0,u);for(let z=0;z<2;z++)a(I(_+z*.5,U,.1),I(_+z*.5,U,1.42),.074,et,!0,u)}}a(I(_,1,-.7),I(_+1,1,-.7),.98,ct,!0,u),a(I(_,1,-1.26),I(_+1,1,-1.26),.21,In,!0,f),a(I(_,1,0,3.8),I(_+1,1,0,3.8),.135,et,!0,u);for(let U=0;U<3;U++)a(I(_+U/3,1,0,0),I(_+U/3,1),.103,et,!0,u);let[T,,R]=I(_,.94);s(T,R,10,8,8)}s(E,P,106,58,13);for(let _=0;_<25;_++){let T=13+4*Math.sin(_/24*Math.PI);t(E+_-14,T-2,P,1,4,7,nn,0,n),t(E+_-14,T,P,1.05,.7,7.5,ct)}}const L=(E,P,y,b,I,B,w,_)=>t(843+E,P,891+y,b,I,B,w,0,_);L(0,5,-2,23,.48,10,11638377,f),L(0,2.45,-3.4,22,4.89,6.9,2642788,n),L(0,6.15,1.94,17,1.91,.24,14867151,h),Pi(i,L,.11,.21,0,3);for(let E of[-1,1])o(843+10*E,2.5,892,.17,5,it);l("思 源 餐 厅",843,6.17,893.14,14,1.69,0,"#2b3b46"),s(829,1095,130,105,25),t(829,10.6,1095,130,21,104,nn,0,n);for(let E=0;E<4;E++){let P=E*Math.PI/2,y=E%2?104:130,b=E%2?65:52;const I=(w,_,T)=>[829+w*Math.cos(P)+T*Math.sin(P),_,1095-w*Math.sin(P)+T*Math.cos(P)],B=(w,_,T,R,U,N,z,V)=>t(...I(w,_,T),R,U,N,z,P,V);for(let w=0;w<=y;w+=2){const _=w-y/2;let T=Math.abs(_)<7;B(_,T?11.5:9,b+.6,.67,T?12:17,1.7,ct,u)}Pi(i,B,.13,b+.4,0,3),B(0,5.42,b+1.5,16,.58,4.1,12947298,f),B(0,5.09,b+3.36,15.6,.09,.13,16769469,i.glow),B(0,20,b+1,y+5,2.2,5,In,u),B(0,21.17,b+1,y+5,.21,5.1,it,u);for(let w of[-1,1])t(...I(y/2*w,10,b),3.5,21,3.5,ws,P);e([I(-y/2-4,21,b+4),I(y/2+4,21,b+4),I(0,28,0),I(0,28,0)],12108492);for(let w=0;w<24;w++)a(I((w/24-.5)*y,21.18,b+4),I(0,28.18,0),.09,it)}l("体 育 馆",829,19.8,1150,15,2.2,0,"#ffffff")}function Kp(i){let{box:e,sign:t,glass:n,block:r,stone:s,metal:a,beam:o}=i;e(1461.6,2.35,939,3.8,4.7,30,15657701,0,s);const l=-Math.atan(1.27/4.7),c=new Xt().setFromEuler(new Nt(l,Math.PI/2,0,"YXZ"));i.add(i.planeG,s,16052974,1464.225,2.4,939,30,Math.hypot(4.7,1.27),1,c);for(let f of[924,954])i.quad([[1463.5,0,f],[1464.86,0,f],[1463.59,4.75,f],[1463.5,4.75,f]],ct,s);e(1461.6,4.8,939,4.18,.18,30.3,ct,0,s),e(1462.35,.17,939,5.28,.34,30.36,11251369,0,s),r(1462,939,5.6,30,5);function u(f,p,m,v,g){const d=1464.86-(p-.05)*1.27/4.7;t(f,d+.05,p,939,m,v,Math.PI/2,g).rotateX(l)}u("NMU",3.21,23,2.68,"#a77122"),u("N A N J I N G    M E D I C A L    U N I V E R S I T Y",1.52,24,2.26,"#715a3f");for(let f of[894,987])e(1491,.26,f,70,.5,.55,11382439);for(let f of[911,968])for(let p=0;p<9;p++){let m=1445+p*1.8;h(m,f)}function h(f,p){i.cyl(f,.58,p,.115,1.16,7503492),i.cyl(f,1.07,p,.122,.13,13944209)}for(let f of[-1,1]){let p=939+f*37;e(1434,3.5,p,15,7,10,ct,0,s),e(1435,2.95,p,13.4,5.95,10.2,nn,0,n),e(1442,3,p,2.2,6,9.9,14604230,0,s),e(1443.18,3.56,p,.22,4.8,5.8,nn,0,n);for(let m=-1;m<=1;m++)e(1443.34,3.53,p+2.87*m,.22,4.83,.15,et,0,a);e(1443.47,4.49,p,.14,.14,5.91,et,0,a),e(1443.28,6.23,p,1.14,.58,10.2,ct,0,s),e(1435,7.1,p,17.9,.23,10.18,it,0,a),e(1435,.45,p,17.7,.9,10.43,10987169,0,s);for(let m=-3;m<=3;m++)e(1435+m*1.9,3.21,p,.14,4.72,10.37,et,0,a);r(1434,939+f*37,15,10,7);for(let m=0;m<10;m++){const v=939+f*(24+m*.81);if(e(1433,1.23,v,.38,2.46,.14,it,0,a),e(1433,.17,v,.48,.34,.43,2174521,0,a),m<9)for(let g of[-1,1])o([1433.25,1.27+g,v],[1433.25,1.27-g,v+f*.81],.083,et,!0,a)}e(1059+f*22,3.5,425,5,7,12,ct),r(1059+f*22,425,5,12,7)}e(1059,7,425,57,1,13,ct),t("NMU",1059,7.94,418.3,16,3,Math.PI)}let Fa=3726;const Na=()=>(Fa=Math.imul(1664525,Fa)+1013904223>>>0)/4294967296;async function Jp(i){const e=new Xd({canvas:i,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0}),t=new Ht(53,1,.36,3200),n=new pl;e.shadowMap.enabled=!0,e.shadowMap.type=2,e.shadowMap.autoUpdate=!1;const r=new nc,s={};await Promise.all(Object.entries({day:"afternoon.jpg",bluehour:"bluehour.jpg",sunset:"sunset.jpg",logo:"njmu.png",grass:"grass_ground.jpg",stone:"grey_plaster.jpg",bark:"japanese_camphor_bark.jpg",mineral:"gravel_concrete.jpg",granite:"granite_tile_03.jpg",wood:"wood_table.jpg",road:"clean_asphalt.jpg",poreNormal:"stone_normal.jpg",rough:"stone_rough.jpg"}).map(async([_,T])=>{if(_==="logo")return;let R=await r.loadAsync(window.INLINE?.[T]||"./"+T);R.colorSpace=_==="poreNormal"||_==="rough"?"":Ct,R.wrapS=R.wrapT=1e3,R.anisotropy=4,s[_]=R}));const a=new Ka(512,{generateMipmaps:!0,minFilter:1008}),o=new ja(.55,3e3,a);o.position.set(1121,10,939);let l=!0;const c={wetness:{value:0},floorMap:{value:null},floorMatrix:{value:new at},wetReady:{value:0},airTint:{value:new ze},plazaMap:{value:null},probeReady:{value:0},sunVector:{value:dt(1,1,1)},panorama:{value:s.day},night:{value:0},dusk:{value:0},time:{value:0}},u=tp(n,c),h=new ic(14150399,16772563,1.55),f=new ho(16773592,2);n.add(f,f.target,h),f.castShadow=!0;const p=f.shadow;p.mapSize.set(4096,4096),Object.assign(p.camera,{left:-337,right:337,top:337,bottom:-337,near:15,far:1800}),p.camera.updateProjectionMatrix(),p.normalBias=.1,p.bias=-63e-6;const m=ep(n,f),v=np(e,n,c),g=$d(n,s,Na,c),d=xp(n,s,c,g,Na);d.camera=t,d.quality=1,Xp(d);const M=Wp(d);Jd(d),d.finish(),n.fog=new ds(13821166,89e-5);let S=dt(-1e4,0,-1e4),x=dt(1,.85,-.63);const L=Qd(n,g,c),A=fp(e,t,c);let E=1;function P(){let _=innerWidth,T=innerHeight,R=E===0?Math.min(devicePixelRatio,1.4)*.75:E===2?Math.min(2,Math.max(1.35,devicePixelRatio)):Math.min(devicePixelRatio,1.4),U=E===0?165e4:E===1?3456e3:53e5;e.setPixelRatio(Math.min(R,Math.sqrt(U/(_*T)))),e.setSize(_,T,!1),t.aspect=_/T,t.updateProjectionMatrix(),A.resize(E)}function y(_){E=_,d.quality=_,P(),l=!0,p.mapSize.setScalar(_===2?4096:_===0?2048:4096),p.map&&(p.map.dispose(),p.map=null),e.shadowMap.needsUpdate=!0}function b(_){c.panorama.value=[s.day,s.sunset,s.bluehour][_],c.night.value=_===2?1:0,c.dusk.value=_===1?1:0,d.gleam.opacity=[0,.12,.61][_],d.gleam.visible=_!==0,d.glow.color.set(16772290).multiplyScalar([1,1.28,2.45][_]),f.color.set([16771795,16758136,9415139][_]),f.intensity=[3.59,3.71,.51][_],h.intensity=[1.49,1.17,.46][_],h.color.set([13230335,14540031,9679598][_]),h.groundColor.set([13945011,16763821,11834515][_]),n.fog.color.set([11782362,16762788,3226716][_]),c.airTint.value.copy(n.fog.color),x.set(...[[-.41,.85,1],[-1,.408,.024],[-1,.48,-.48]][_]).normalize().multiplyScalar(850),c.sunVector.value.copy(x).normalize(),l=!0,S.x=-1e4}b(0),P(),window.addEventListener("resize",P);function I(_){c.time.value=_,u.position.copy(t.position),n.fog.density=89e-5-28e-5*Oa.smoothstep(t.position.y,55,265);const T=Math.hypot(t.position.x-S.x,t.position.z-S.z)>147;m(t,x,E,l||T,e),T&&(S.copy(t.position),S.y=0,f.position.copy(S).add(x),f.target.position.copy(S),f.target.updateMatrixWorld(),e.shadowMap.needsUpdate=!0),l&&(L(0,t),c.plazaMap.value=null,c.probeReady.value=0,E>0&&(M.visible=!1,u.position.copy(o.position),o.update(e,n),u.position.copy(t.position),M.visible=!0,c.plazaMap.value=a.texture,c.probeReady.value=1),l=!1),L(E,t),v(t,E),A.draw(n)}function B(_){c.wetness.value=Number(_),l=!0}function w(_,T){return Zd(_,T)&&!d.blocked(_,T,2.06)}return{world:d,renderer:e,scene:n,camera:t,render:I,lighting:b,detail:y,wet:B,safe:w,map:g.map,water:M}}function fn(i,e=12){const t=[],n=[],r=[];for(let a=0;a<i.length;a++){let[o,l,c,u=0,h=1]=i[a];for(let f=0;f<e;f++){let p=pt*f/e;if(t.push(Math.sin(p)*l,o,u+Math.cos(p)*c),n.push(h,h,h),a){let m=a*e+f,v=a*e+(f+1)%e;r.push(m-e,v-e,m,m,v-e,v)}}}let s=new Mt;return s.setAttribute("position",new Ke(t,3)),s.setAttribute("color",new Ke(n,3)),s.setIndex(r),s.computeVertexNormals(),s}function $p(i){const e=new mn({vertexColors:!0}),t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d"),r=n.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"#ffffffee"),r.addColorStop(.5,"#ffffffa0"),r.addColorStop(1,"#ffffff00"),n.fillStyle=r,n.fillRect(0,0,64,64);const s=new Fn({map:new Nn(t),transparent:!0,depthWrite:!1,opacity:.45}),a=[];function o(M,S,x=e){if(x===e&&!M.getAttribute("color")){let A=new Float32Array(M.getAttribute("position").count*3).fill(1);M.setAttribute("color",new Ot(A,3))}const L=new $a(M,x,S);return L.frustumCulled=!1,L.receiveShadow=x===e,x===e&&L.layers.enable(7),L.instanceMatrix.setUsage(35048),L.setColorAt(0,new ze),L.instanceColor.setUsage(35048),L.count=0,i.add(L),a.push(L),L}const l={oval:o(new fi(1,10,7),2600),low:o(new fi(1,6,4),1240),rect:o(new Vn,920),mark:o(new rn(2,2),520,s),sleeve:o(fn([[-.077,0,0],[-.043,.066,.071,0,.65],[.014,.075,.082],[.031,.071,.079,0,.79],[.079,.08,.091],[.28,.083,.094],[.434,.094,.092],[.501,.091,.089],[.579,.062,.066],[.614,0,0]],11),144),cuff:o(fn([[-.01,0,0],[.002,.049,.057,0,.71],[.05,.055,.061],[.061,.061,.064,0,.9],[.089,.067,.076],[.102,.066,.074,0,.84],[.354,.071,.082],[.448,.07,.078],[.515,.07,.075,0,.81],[.583,0,0]],11),144),top:o(fn([[-.035,0,0,0,.47],[-.034,.214,.148,0,.75],[.006,.222,.149,0,.8],[.017,.232,.159],[.14,.208,.148],[.22,.204,.143,.004,.89],[.39,.231,.152,.017],[.518,.243,.134,.013],[.571,.19,.104,.017,.95],[.602,.093,.091,.021,.72],[.603,0,0]],16),72),face:o(fn([[-.131,0,0,.062,.58],[-.12,.061,.067,.052,.72],[-.071,.104,.106,.022,.96],[-.014,.112,.124,.01],[.013,.116,.121,.009,.89],[.062,.112,.123,.014],[.119,.086,.09,0,.88],[.149,0,0]],18),72),pack:o(fn([[-.246,0,0],[-.236,.134,.088,0,.61],[-.195,.185,.127,0,.89],[.074,.183,.13],[.174,.157,.113],[.226,.102,.078],[.234,0,0]]),72),thigh:o(fn([[-.063,0,0,0,.7],[-.03,.073,.084],[.05,.081,.092,0,.83],[.136,.095,.098],[.34,.101,.122],[.427,.109,.129,0,.77],[.541,.102,.096,0,.52],[.554,0,0]],10),144),shin:o(fn([[-.043,0,0],[.022,.071,.079,0,.81],[.053,.076,.082],[.07,.071,.085,.005,.88],[.137,.068,.077],[.311,.084,.098,-.01],[.412,.078,.079],[.481,.081,.091,.014,.83],[.532,.063,.068],[.56,0,0]],10),144),sole:o(fn([[0,0,0],[.004,.082,.173,.065,.72],[.038,.088,.18,.064],[.045,.078,.176,.067],[.05,0,0]],12),144),shoe:o(fn([[.032,0,0],[.04,.081,.171,.065,.69],[.072,.077,.164,.058],[.109,.075,.103,.009],[.135,.065,.08,.003,.81],[.14,0,0]],12),144)};let c=new Map,u=new at,h=dt(),f=dt(),p=new Xt,m=new Nt;function v(M,S,x,L,A,E,P,y,b=0,I=0,B=0){let w=c.get(y);w||(w=new ze(y),c.set(y,w)),p.setFromEuler(m.set(b,I,B,"YXZ")),u.compose(h.set(S,x,L),p,f.set(A,E,P)),M.setColorAt(M.count,w),M.setMatrixAt(M.count++,u)}function g(){for(const M of a)M.count=0}function d(){for(const M of a)M.visible=M.count>0,M.visible&&(M.instanceMatrix.clearUpdateRanges(),M.instanceMatrix.addUpdateRange(0,M.count*16),M.instanceColor.clearUpdateRanges(),M.instanceColor.addUpdateRange(0,M.count*3),M.instanceMatrix.needsUpdate=M.instanceColor.needsUpdate=!0)}return{shapes:l,put:v,begin:g,finish:d}}const Ba=[[15130830,4349298,5460039,15657699,1],[3298427,3619396,2566965,15328216,0],[12412748,3555927,13020807,3487550,2],[5273198,13746598,3880242,15855843,3],[15121009,3163217,7951173,15130836,1],[13819629,4409686,3555926,4802884,0],[5198682,4017761,4735046,15328986,3],[12164761,14537147,4806482,15723229,2]];function Qp(){let i=69823;const e=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,t=[];for(let[n,r,s,a,o]of[[1170,940.92,1390,940.92,4],[1170,937.64,1390,937.64,3],[1176,930.83,1394,930.83,4],[1177,947.17,1391,947.17,4],[1145,879,1145,1020,4],[1162,856,1358,856,3],[1032,433,1032,554,3],[1056,1045,1056,1150,3],[900,758,825,773,2],[734,940,734,1091,3],[891,1162,1044,1162,3],[1223,689,1223,802,3],[1173,819,1081,819,2],[748,808,654,803,3],[838,1233,838,1369,2],[1043,623,1043,751,2],[1082,561,1082,624,2],[1386,920,1270,914,2]])for(let l=0;l<o;l++){const c=t.length,u=c<7?[1,0,5,2,3,4,6][c]:Math.floor(e()*Ba.length),h=[.063,.278,.618,.859,.132,.349,.795][c]??(l+.25+e()*.5)/o,f=l%2?2-h:h;let p=.932+e()*.105;t.push({x:n,z:r,u:s,v:a,id:c,start:f,size:p,dir:Math.atan2(s-n,a-r),len:Math.hypot(n-s,r-a),speed:1.36+e()*.51,offset:(e()-.5)*(Math.abs(r-939)>8&&Math.abs(r-939)<9?.22:.56),width:.93+e()*.14,phase:e(),style:Ba[u],skin:[15317146,15712930,14262402,15314828][c%4],hair:c%3===1?3615011:2498855})}return t}const em=[-1,1],tm=i=>Math.max(0,Math.min(i,1));function nm(i,e){const{shapes:t,put:n,begin:r,finish:s}=$p(i),a=Qp(),o=i.children.find(u=>u.isDirectionalLight);let l=0,c;return u=>{const h=e.camera?.position;let f=c===void 0?0:Math.min(.09,u-c);l+=f,c=u;const p=e.quality??1,m=Math.max(1,o?.position.y||1),v=o?(o.target.position.x-o.position.x)/m:-.76,g=o?(o.target.position.z-o.position.z)/m:-1,d=Math.atan2(v,g),M=Math.hypot(v,g);r();for(let A of a){let F=function(oe,Be,ye,Fe,qe,Ze,O,C,j=0,re=0,le=0){n(oe,B+(b*Be+I*Fe)*N,U+ye*N,w+(b*Fe-I*Be)*N,qe*N,Ze*N,O*N,C,j,y+le,re)},Le=function(oe,Be,ye,Fe,qe,Ze,O,C,j){const re=Math.hypot(Be-Fe,ye-qe),le=Math.atan2(ye-qe,Be-Fe);j&&R?F(j,oe,Fe,qe,Ze,re/.5,O,C,le):F(Ce,oe,(Be+Fe)/2,(ye+qe)/2,Ze,re*.61,O,C,le)},De=function(oe,Be,ye,Fe,qe,Ze){n(t.mark,B+(b*oe+I*ye)*N,U+Be,w+(b*ye-I*oe)*N,Fe*N,qe*N,1,1252648,-Math.PI/2,Ze)};var S=F,x=Le,L=De;const E=(A.start+l*A.speed/A.len)%2,P=E>1?2-E:E,y=A.dir+(E>1?Math.PI:0),b=Math.cos(y),I=Math.sin(y);let B=A.x+(A.u-A.x)*P+b*A.offset,w=A.z+(A.v-A.z)*P-I*A.offset;const _=h?Math.hypot(h.x-B,h.z-w,h.y-1):15;if(_>[185,345,495][p])continue;if(_<7){const oe=(h.x-B)*b-(h.z-w)*I;A.avoid||(A.avoid=oe<0?1:-1);const Be=tm((7-_)/4)*Math.min(2.08,Math.max(0,1.36+A.avoid*oe))*A.avoid;A.dodge=(A.dodge??Be)*Math.exp(-9*f)+Be*(1-Math.exp(-9*f)),B+=b*A.dodge,w-=I*A.dodge}else A.avoid=0,A.dodge=0;const T=_<[20,39,58][p],R=_<[57,106,150][p],U=e.level(B,w),N=A.size,z=A.width,V=A.skin,Q=A.hair,[Z,ae,fe,ve,q]=A.style,J=(A.phase+l*A.speed/(1.58*N))%1,se=Math.cos(J*pt),ce=1.037+.041*Math.sin(J*pt)**2,he=.023*Math.sin(J*pt),Ce=R?t.oval:t.low;if(De(0,.031,0,.57,.39,y),R&&(p===0||_>54||U>.1)&&e.env.night.value<.5){const oe=N*v,Be=N*g;n(t.mark,B+oe,U+.026,w+Be,.42*N,(M+.38)*N,1,2699323,-Math.PI/2,d),n(t.mark,B+1.54*oe,U+.027,w+1.54*Be,.39*N,(M*.67+.16)*N,1,1779506,-Math.PI/2,d)}const ue=ce+.031;R?F(t.top,he,ue,0,z,1,1,Z,.042):F(Ce,he,ue+.27,.018,.25*z,.36,.158,Z),F(Ce,he,ue+.2,-.196,.172,.24,.111,fe),R?(F(t.pack,he,ue+.21,-.208,1,1,1,fe,.055),F(Ce,he,ue+.62,.04,.077,.13,.08,V),F(t.face,he,ue+.774,.053,1,1,1,V)):F(Ce,he,ue+.78,.054,.12,.152,.137,V),F(Ce,he,ue+.843,.048,.127,.102,.141,Q),(q===1||q===2)&&(F(Ce,he,ue+.735,-.031,.138,.164,.092,Q),q===1?F(Ce,he,ue+.821,-.126,.068,.079,.077,Q):F(Ce,he-.014,ue+.643,-.043,.144,.121,.093,Q,.12)),T&&(F(Ce,he,ue+.785,-.025,.129,.128,.075,Q),F(Ce,he-.03,ue+.866,.145,.093,.042,.058,Q,-.05,.32),F(Ce,he+.063,ue+.848,.137,.058,.054,.045,Q,0,-.49),F(Ce,he,ue+.75,.186,.015,.025,.016,V),F(Ce,he,ue+.706,.182,.025,.0047,.006,9591119),F(Ce,he,ue+.597,.032,.118,.046,.105,14737110),F(Ce,he,ue+.585,.022,.128,.043,.119,Z),F(Ce,he,ue+.09,-.303,.148,.107,.073,fe),F(t.rect,he,ue+.132,-.369,.165,.01,.007,10856612),F(t.rect,he,ue+.267,-.34,.069,.031,.006,11641730),A.id%3===0&&(F(t.rect,he,ue+.135,.165,.009,.25,.019,10460309,.021),F(t.rect,he,ue+.33,.184,.009,.175,.027,10460309,.114),F(t.rect,he,ue+.498,.171,.009,.187,.027,10460309,-.249),F(t.rect,he+.006,ue+.529,.169,.014,.038,.023,14407632,0,-.38)),A.id%2===0&&(F(t.rect,he+.077,ue+.395,.178,.052,.023,.009,14278623,.025,0,.21),F(t.rect,he+.077,ue+.378,.178,.046,.007,.009,fe,.025,0,.21)),q===3&&(F(Ce,he,ue+.864,.047,.138,.106,.15,fe),F(Ce,he,ue+.843,.208,.112,.014,.086,fe,.11)));for(let oe of em){T&&(F(Ce,he+oe*.111,ue+.756,.057,.021,.034,.026,V),F(Ce,he+oe*.045,ue+.77,.176,.012,.0085,.006,3154983),F(Ce,he+oe*.047,ue+.797,.174,.024,.0051,.006,Q,0,-oe*.095,oe*.28),F(Ce,he+oe*.109,ue+.804,.054,.016,.065,.053,Q),F(Ce,he+oe*.14*z,ue+.384,.146,.027,.202,.016,fe,.095,-oe*.067),F(Ce,he+oe*.14*z,ue+.537,.028,.027,.055,.142,fe),F(t.rect,he+oe*.132*z,ue+.47,-.135,.045,.204,.029,fe,.68,-oe*.12),F(t.rect,he+oe*.14*z,ue+.27,.137,.052,.038,.033,3423040));let Be=(J+(oe>0?.5:0))%1,ye=Be<.5?1-4*Be:-Math.cos((Be-.5)*pt),Fe=Be<.5?0:Math.sin((Be-.5)*pt),qe=.395*ye,Ze=.115+.166*Fe,O=ce-Ze,C=Math.hypot(O,qe),j=Math.sqrt(Math.max(1e-4,.505**2-.25*C*C))/C,re=(ce+Ze)*.5+qe*j,le=.5*qe+O*j,ie=oe*.114*z+he*.4;if(Le(ie,ce,0,re,le,R?z:.105,R?1:.115,ae,t.thigh),Le(ie,re,le,Ze,qe,R?z:.087,R?1:.09,ae,t.shin),R){let Ne=Fe*(.19-.27*ye);F(t.sole,ie,Ze-.115,qe,.97,1,1,14605782,Ne),F(t.shoe,ie,Ze-.115,qe,.97,1,1,ve,Ne),De(ie,.023,qe+.03,.19,.265,y),T&&F(t.rect,ie,Ze-.031,qe+.132,.084,.014,.04,14473676,Ne+.3)}else F(Ce,ie,Ze-.05,qe+.052,.085,.067,.166,ve);let we=oe*se,ge=oe*.247*z+he,Re=-.025+we*.115,Pe=.075+we*.24,de=ue+.167+we*we*.021,_e=ue-.135+we*we*.041;Le(ge,ue+.47,.034,de,Re,R?.93:.085,R?1:.09,Z,t.sleeve),Le(ge,de,Re,_e,Pe,R?1:.066,R?1:.069,A.id%4===2?V:Z,t.cuff),F(Ce,ge,_e-.052,Pe+.025,.048,.094,.055,V,-.18),T&&F(Ce,ge-oe*.031,_e-.046,Pe+.065,.022,.046,.018,V,-.18)}}s()}}function im(i){const t=new Ot(new Float32Array(462),3).setUsage(35048);let n=[];for(let a=0;a<11;a++){const o=14*a;for(let l of[0,1]){let c=o+4+l*5;n.push(o,c,o+2,o+2,c,c+1,c,c+2,c+1,c+1,c+2,c+3,c+2,c+4,c+3)}n.push(o,o+1,o+2,o,o+2,o+3)}const r=new Mt;r.setAttribute("position",t),r.setIndex(n);const s=new bt(r,new Fn({color:3884884,side:2}));return s.frustumCulled=!1,i.add(s),a=>{for(let l=0;l<11;l++){let d=function(A,E,P,y){t.setXYZ(14*l+A,u+E*m+y*v,f+P+E*g,h+y*m-E*v)};var o=d;const c=a*.099+l*.022;let u=1034+(163+5*l)*Math.sin(c),h=740+(133+3*l)*Math.cos(c),f=64+Math.sin(c*2+l*.55)*6+Math.cos(a*.26+l)*1.5,p=Math.atan2(163*Math.cos(c),-133*Math.sin(c))+.06*Math.cos(l+a);const m=Math.cos(p),v=Math.sin(p),g=.18+.16*Math.cos(l*.78+a*.56);d(0,0,0,.44),d(1,.17,.01,-.47),d(2,0,.02,-.29),d(3,-.17,.01,-.47);const M=a*10.5+l*12,S=Math.max(.04,Math.sin(a*1.15+l*.8))*.48,x=.19+S*Math.sin(M),L=.09+1.7*S*Math.sin(M-.66);for(let A of[0,1]){let E=A?1:-1,P=4+A*5;d(P,.39*E,x*.77,.32),d(P+1,.38*E,x*.77,-.14),d(P+2,.66*E,x,.24),d(P+3,.66*E,x,-.06),d(P+4,(1.11-.15*Math.abs(L))*E,L,-.24)}}t.needsUpdate=!0}}function rm(i,e){const t=nm(i,e),n=im(i);return r=>{t(r),n(r)}}let en;function sm(i){try{if(en??=new AudioContext,en.state==="suspended"&&en.resume(),!i)return;let e=i==="step"?.138:.28,t=en.createBuffer(1,en.sampleRate*e,en.sampleRate),n=t.getChannelData(0);for(let a=0;a<n.length;a++){let o=a/en.sampleRate;n[a]=(Math.random()*2-1)*Math.exp(-o*38)*(i==="step"?.13:.65),i==="shot"&&o>.125&&(n[a]+=(Math.random()*2-1)*Math.exp(-(o-.125)*55)*.31)}let r=en.createBufferSource(),s=en.createBiquadFilter();s.type="lowpass",s.frequency.value=i==="step"?520:i==="shot"?2700:995,r.buffer=t,r.connect(s),s.connect(en.destination),r.start()}catch{}}const am=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];const om=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];const lm=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];const cm=[["path",{d:"M16 7h.01"}],["path",{d:"M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20"}],["path",{d:"m20 7 2 .5-2 .5"}],["path",{d:"M10 18v3"}],["path",{d:"M14 17.75V21"}],["path",{d:"M7 18a6 6 0 0 0 3.84-10.61"}]];const um=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];const hm=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];const fm=[["path",{d:"M20 6 9 17l-5-5"}]];const dm=[["path",{d:"m6 9 6 6 6-6"}]];const pm=[["path",{d:"m9 18 6-6-6-6"}]];const mm=[["path",{d:"m18 15-6-6-6 6"}]];const gm=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];const xm=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}],["circle",{cx:"12",cy:"12",r:"10"}]];const vm=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];const _m=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];const Mm=[["circle",{cx:"12",cy:"12",r:"1"}],["circle",{cx:"19",cy:"12",r:"1"}],["circle",{cx:"5",cy:"12",r:"1"}]];const ym=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}]];const Sm=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];const bm=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];const Em=[["path",{d:"M10 18v-7"}],["path",{d:"M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];const Tm=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]];const wm=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];const Am=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];const Rm=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const Cm=[["path",{d:"M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15"}],["path",{d:"M11 12 5.12 2.2"}],["path",{d:"m13 12 5.88-9.8"}],["path",{d:"M8 7h8"}],["circle",{cx:"12",cy:"17",r:"5"}],["path",{d:"M12 18v-2h-.5"}]];const Pm=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];const Lm=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const Dm=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];const Um=[["path",{d:"M13 5H19V11"}],["path",{d:"M19 5L5 19"}]];const Im=[["polygon",{points:"3 11 22 2 13 21 11 13 3 11"}]];const Fm=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"}]];const Nm=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const Bm=[["circle",{cx:"6",cy:"19",r:"3"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"}],["circle",{cx:"18",cy:"5",r:"3"}]];const Om=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];const zm=[["path",{d:"M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13"}],["path",{d:"M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z"}],["path",{d:"M5 22h14"}]];const km=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"}]];const Gm=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];const Vm=[["path",{d:"M12 10V2"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m16 6-4 4-4-4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];const Hm=[["line",{x1:"10",x2:"14",y1:"2",y2:"2"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11"}],["circle",{cx:"12",cy:"14",r:"8"}]];const Wm=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];const Xm=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];const qm=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],Ym={Map:Am,MapPin:wm,Camera:hm,Sun:Gm,Sunset:Vm,Moon:Lm,SlidersHorizontal:Om,Stamp:zm,ChevronRight:pm,ChevronsUp:gm,Footprints:bm,Bird:cm,Mouse:Dm,Navigation:Im,Check:fm,X:qm,Maximize:Rm,Minimize:Pm,Plane:Fm,Route:Bm,Compass:xm,VolumeX:Xm,Volume2:Wm,ArrowUp:lm,ArrowDown:am,BookOpen:um,Focus:Sm,Star:km,Flag:ym,RotateCcw:Nm,LocateFixed:Tm,Timer:Hm,MoveUpRight:Um,ArrowRight:om,Ellipsis:Mm,Download:vm,Landmark:Em,Medal:Cm,ChevronUp:mm,ChevronDown:dm,Droplets:_m};function nt(i,e=20){const t=Ym[i].map(([n,r])=>"<"+n+" "+Object.entries(r).map(([s,a])=>s+'="'+a+'"').join(" ")+"/>").join("");return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="'+e+'" height="'+e+'" aria-hidden="true">'+t+"</svg>"}const Qe=i=>document.querySelector(i),tt=(i,e,t,n="")=>`<button data-act="${i}" class="${n}" aria-label="${e}" title="${e}">${t}</button>`;function jm(i){document.body.insertAdjacentHTML("beforeend",`
 <div id="hud">
  <div id="brand">
   ${i?'<img src="'+i+'" alt="南京医科大学"><i></i><div>常州校区<small>CHANGZHOU</small></div>':'<span class="walk-title"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M7 33V6h34v27M15 11h18l5 12-5 10H15l-5-10zM15 16h18M12 21h24M12 26h24M14 30h20M4 38q5-3 10 0t10 0 10 0 10 0M8 43q4-2 8 0t8 0 8 0 8 0"/></svg>镜湖漫游</span><i></i><div>常州校区<small>非官方作品</small></div>'}
  </div>
  <div id="heading"><canvas width="688" height="114"></canvas><b></b></div>
  <div id="top">
   ${tt("light","切换时段  T","","glass light")}
   ${tt("wet","切换雨后路面  R",nt("Droplets",18),"glass rain")}
   <div class="glass tools">
   ${tt("shot","保存照片  P",nt("Camera",21))}
   ${tt("full","全屏",nt("Maximize"))}
   ${tt("options","设置与帮助  H",nt("SlidersHorizontal"))}
   </div>
  </div>
  <button id="radar" aria-label="校园地图" title="校园地图  M" data-act="map">
    <div id="ring"><canvas width="340" height="340"></canvas><strong>N</strong><i></i></div>
    <div class="mapicon">${nt("Map",18)}</div>
    <div class="place">${nt("MapPin",15)}<span></span></div>
  </button>
  <div id="corner">
   ${tt("book","集章手册  B",`
    <div class="booktop"><span class="stamp">${nt("Stamp",19)}</span><b>校园集章</b><span class="score"></span>${nt("ChevronRight",17)}</div>
    <div class="segments"></div>
    <div class="next"></div>`,"glass book")}
   <div id="modes" class="glass">
   ${tt("walk","步行  F",nt("Footprints",17)+"步行")}
   ${tt("fly","飞行  F",nt("Bird",18)+"飞行")}
   </div>
  </div>
  <div id="keys"></div>
  <button id="marker" data-act="target"><span></span><i></i><b></b></button>
  <button id="interact" class="hidden" data-act="collect"></button>
  <div id="alt"></div>
  <div id="stick"><span></span></div>
  <div id="vertical"><button data-key="Space">${nt("ChevronUp")}</button><button data-key="KeyQ">${nt("ChevronDown")}</button></div>
  <div id="race" class="glass hidden"></div>
 </div>
 <div id="notice"></div>
 <div id="overlay" class="hidden"><section id="panel" role="dialog" aria-modal="true"></section></div>
 <button id="restore" data-act="restore" class="hidden" aria-label="恢复界面">${nt("Focus",18)}</button>
 `)}const _r=Math.PI*2,Mr="#ffdc90",yr="#8bf4da";function Zm(i,e,t,n,r,s){let a=i.getContext("2d");a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,340,340),a.translate(170,170),a.drawImage(e,t.x-193,t.z-224-193,386,386,-170,-170,340,340),a.fillStyle="#143e4f46",a.fillRect(-170,-170,340,340);function o(l,c,u,h){a.beginPath(),a.arc(l,c,u,0,_r),a.fillStyle=h,a.fill()}for(let l of[...At,r]){let c=(l.x-t.x)*.881,u=(l.z-t.z)*.881,h=Math.max(1,Math.hypot(c,u)/151);h>1&&l!==r||(l===r&&(a.strokeStyle=Mr,a.setLineDash([7,6]),a.lineWidth=3,a.beginPath(),a.moveTo(0,0),a.lineTo(c/h,u/h),a.stroke(),a.setLineDash([]),o(c/h,u/h,18,"#ffda8d45")),o(c/h,u/h,l===r?11:8,"#0a3946"),o(c/h,u/h,l===r?8:5,l===r?Mr:s.includes(l.id)?yr:"#e1ebeb"))}a.rotate(-n),a.fillStyle="#63ffe755",a.beginPath(),a.moveTo(0,0),a.arc(0,0,68,-2.16,-.98),a.fill(),a.beginPath(),a.moveTo(0,-21),a.lineTo(15,15),a.lineTo(0,9),a.lineTo(-15,15),a.closePath(),a.fillStyle=yr,a.strokeStyle="#0f414c",a.lineWidth=5,a.stroke(),a.fill(),a.lineWidth=2,a.strokeStyle="white",a.stroke()}function Km(i,e,t,n){let r=i.getContext("2d");r.setTransform(2,0,0,2,0,0),r.clearRect(0,0,344,57);const s=-e*360/_r;for(let l=Math.floor(s/5)-14;l<=Math.ceil(s/5)+14;l++){let c=172+(l*5-s)*2.77;r.globalAlpha=Math.min(1,Math.max(0,1.55-Math.abs(c-172)/106)),r.fillStyle="#fff",r.textAlign="center",r.fillRect(c,31,1.25,l%9===0?10:l%3===0?7:4),l%9===0&&(r.font="600 14px Arial,Microsoft YaHei",r.fillText(["北","东北","东","东南","南","西南","西","西北"][(l/9%8+8)%8],c,22))}r.globalAlpha=1;let a=Math.atan2(t.x-n.x,n.z-t.z)+e,o=2.77*Math.atan2(Math.sin(a),Math.cos(a))*360/_r;Math.abs(o)<165&&(r.translate(172+o,34),r.rotate(Math.PI/4),r.fillStyle=Mr,r.fillRect(-3,-3,6,6))}function Jm(i,e,t,n,r,s,a){const o=i.getContext("2d"),l=i.width,c=i.height,u=a?2020:1168,h=a?934:959,f=a?1252:926,p=c/u;let m=d=>(d-h)*p+l*.5,v=d=>(d-f)*p+c*.5;o.drawImage(e,m(0),v(224),2048*p,2048*p),o.textAlign="center",o.textBaseline="middle",o.shadowColor="#173040",o.shadowBlur=6,o.font="600 23px Microsoft YaHei";for(let[d,M,S]of vo)o.fillStyle="#eeffff",(!a||["国际交流中心","体育馆","东门","求知楼","求瞻楼"].includes(d))&&o.fillText(d,m(M),v(S));o.fillStyle="#ffffffb5",o.font="21px Microsoft YaHei",o.fillText("延 政 西 大 道",m(1017),v(305)),o.fillText("规划用地",m(1268),v(1354)),a&&(o.fillText("规划科研用地",m(1040),v(1915)),o.fillText("环 湖 北 路",m(1020),v(2241))),o.save(),o.translate(m(t.x),v(t.z)),o.rotate(-n),o.beginPath(),o.moveTo(0,-25),o.lineTo(16,17),o.lineTo(0,9),o.lineTo(-16,17),o.closePath(),o.fillStyle=yr,o.fill(),o.restore();let g=[];for(let d of At){let M=m(d.x),S=v(d.z),x=d===r?Mr:s.includes(d.id)?yr:"#eaf8f1";o.fillStyle=x,o.beginPath(),o.arc(M,S,d===r?26:21,0,_r),o.fill(),o.shadowBlur=0,o.fillStyle="#143847",o.font="bold 24px Arial",o.fillText(d.id+1,M,S+1),o.shadowBlur=6,a||(o.fillStyle=x,o.font="bold 24px Microsoft YaHei",o.fillText(d.name,M,S+(d.id===6||d.id===4||d.id===1?40:-40))),g.push([M,S,d.id])}return o.shadowBlur=0,o.fillStyle="white",o.fillText("↑ N",48,42),o.fillRect(35,c-37,120*p,4),o.fillText("100 m",35+60*p,c-61),g}$m().catch(i=>{console.error(i),Qe("#status").textContent="加载失败，请使用支持 WebGL 2 的新版 Chrome 或 Edge 打开。"});async function $m(){const i=Qe("#world"),{world:e,scene:t,camera:n,safe:r,render:s,lighting:a,map:o,detail:l,wet:c}=await Jp(i),u=rm(t,e);jm(e.assets.logo?.image.src);const h="jinghu-walk.1";let f={};try{f=JSON.parse(localStorage.getItem(h)||"{}")}catch{}const p=()=>{try{localStorage.setItem(h,JSON.stringify(f))}catch{}};let m=f.stamps??=[],v=0,g=f.quality??(matchMedia("(pointer:coarse)").matches?0:1),d=f.audio??!0,M=f.afterRain??!0;c(M);const S=k=>{d&&sm(k)};let x=At.find(k=>!m.includes(k.id))??At[0],L=x.id,A=!1,E="",P=!1,y=Math.PI/2,b=.129,I={},B=null,w={x:0,y:0},_=null,T=0,R=0,U=0,N=null,z=null,V=!1,Q;const Z=n.position,ae=dt(),fe=Qe("#overlay"),ve=Qe("#panel"),q=Qe("#hud"),J=(k,G)=>Math.atan2(Z.x-k,Z.z-G),se=(k,G,K)=>Math.max(G,Math.min(K,k)),pe=k=>Math.atan2(Math.sin(k),Math.cos(k)),ce=k=>Math.hypot(Z.x-k.x,Z.z-k.z)/Ua,he=(k,G)=>e.level(k,G)+2.07,Ce=k=>tt("seal-"+k.id,k.name,'<span class="seal">'+k.seal+"</span>"+k.name,m.includes(k.id)?"":"unseen");function F(k,G=2300){clearTimeout(Q),Qe("#notice").textContent=k,Qe("#notice").classList.add("show"),Q=setTimeout(()=>Qe("#notice").classList.remove("show"),G)}function Le(){Qe(".score").innerHTML="<strong>"+m.length+"</strong> / 8",Qe(".segments").innerHTML=At.map(k=>'<i class="'+(m.includes(k.id)?"done":"")+'"></i>').join(""),Qe(".light").innerHTML=nt(["Sun","Sunset","Moon"][v],19)+"<span>"+["晴昼","日落","夜景"][v]+"</span>",Qe(".rain").setAttribute("aria-pressed",String(M)),Qe(".rain").title=(M?"切换到干燥路面":"切换到雨后路面")+"  R",q.classList.toggle("flying",P),Qe("[data-act=walk]").classList.toggle("on",!P),Qe("[data-act=fly]").classList.toggle("on",P),Qe("#keys").innerHTML="<span><kbd>W A S D</kbd>移动</span><span>"+nt("Mouse",17)+"拖动视角</span><span><kbd>Shift</kbd>加速</span>"+(P?"<span><kbd>空格 / Q</kbd>升降</span>":"<span><kbd>F</kbd>飞行</span>")+"<span><kbd>M</kbd>地图</span>",z&&(Qe("#keys").innerHTML="<span><kbd>Shift</kbd>冲刺</span><span><kbd>Esc</kbd>结束挑战</span>")}function De(){I={},B=null,_=null,w.x=w.y=0,Qe("#stick span").style.transform=""}function ue(k,G,K,$,te=!1){De(),E=k,fe.classList.remove("hidden"),ve.className=te?"wide":"",ve.innerHTML="<header>"+nt(K,23)+G+tt("close","关闭",nt("X",18),"close")+"</header>"+$,ve.scrollTop=0}function oe(){E="",fe.classList.add("hidden"),ve.innerHTML="",De()}function Be(){const k=(G,K,$)=>'<div class="choices">'+K.map((te,xe)=>tt(G+"-"+xe,te,te,"choice "+(xe===$?"on":""))).join("")+"</div>";ue("options","设置与操作","SlidersHorizontal",'<div class="row">时段'+k("light",["晴昼","日落","夜景"],v)+'</div><div class="row">画质'+k("quality",["流畅","均衡","精细"],g)+'</div><div class="row">路面'+k("wet",["干燥","雨后"],M?1:0)+'</div><div class="row">动作音效'+tt("audio","切换动作音效",nt(d?"Volume2":"VolumeX",16)+(d?"开启":"关闭"),"choice")+'</div><p class="notes">拖动观察，WASD 或左下摇杆移动，按住 Shift 加速。R 切换雨后地面。按 F 飞行，空格上升，Q 下降。方向键也可以转向，滚轮调整焦距。<br>数字键 1 / 2 / 3 查看全景、湖畔和东门，4 / 5 / 6 近看门厅、栈桥和活动中心。按 M 选目的地，靠近标记后按 E 集章。B 打开手册，P 保存照片，C 隐藏界面，Esc 返回。到体育场还能挑战环场跑。</p><small>依据南京医科大学 2026.8 总平面图和校方影像制作。室外场景为近似复原，规划楼未建模。游戏路线仅供探索。</small><div class="btns">'+tt("home","返回医政广场",nt("LocateFixed",17)+"回到起点","minor")+tt("restore","隐藏界面",nt("Focus",17)+"纯净视角","primary")+"</div>")}function ye(){ue("book","校园集章　"+m.length+" / 8","Stamp","<p>"+(m.length===8?"你已集齐全部印章，可以保存镜湖纪念卡。":"在地标附近收集印章。集齐八枚，解锁校园纪念卡。")+'</p><div class="journal">'+At.map(Ce).join("")+'</div><div class="btns">'+tt("map","打开地图",nt("Map",17)+"校园地图","minor")+(m.length===8?tt("postcard","保存纪念卡",nt("Download",17)+"纪念卡","primary"):tt("go-"+x.id,"前往目的地",nt("Bird",17)+"飞往"+x.name,"primary"))+"</div>")}function Fe(){const k=Qe("#atlas"),G=Jm(k,o,Z,y,At[L],m,A);k.onclick=K=>{let $=k.getBoundingClientRect(),te=Math.min($.width/k.width,$.height/k.height),xe=(K.clientX-$.left-$.width/2)/te+k.width/2,Me=(K.clientY-$.top-$.height/2)/te+k.height/2;const[Ve,We,ft]=G.sort(([ut,zi],[an,mi])=>Math.hypot(ut-xe,zi-Me)-Math.hypot(an-xe,mi-Me))[0];Math.hypot(Ve-xe,We-Me)<67&&(L=ft,qe())}}function qe(){let k=At[L];ue("map","校园地图","Map",'<div class="atlas"><canvas id="atlas" width="1070" height="1168"></canvas><div><div class="stations">'+At.map(G=>tt("select-"+G.id,G.name,'<span class="number">'+(m.includes(G.id)?nt("Check",14):G.id+1)+"</span>"+G.name+"<span>"+Math.round(ce(G))+" m</span>","station "+(G===k?"selected ":"")+(m.includes(G.id)?"obtained":""))).join("")+'</div><div class="btns">'+tt("route-"+k.id,"设为目标",nt("Navigation",16)+"设为目标","minor")+tt("go-"+k.id,"飞往"+k.name,nt("Bird",16)+"飞往这里","primary")+'</div><div class="btns smallbuttons">'+tt("view-1","校园鸟瞰",nt("Bird",15)+"全景")+tt("view-2","镜湖远眺","湖畔")+tt("view-3","查看东门","东门")+tt("view-4","求实楼门厅","门厅")+tt("view-5","镜湖栈桥","栈桥")+tt("view-6","大学生活动中心","活动中心")+'</div><div class="row">'+tt("extent","切换地图范围",nt("Map",16)+(A?"查看核心区":"查看全校"))+"<small>2026.8 校区平面示意</small></div></div></div>",!0),Fe()}function Ze(k,G=!1){let K=At[k],$=m.includes(k);ue("info",G?"新印章已收录":$?"校园手册":"待探索地点","Stamp",'<div class="detail '+($?"":"unseen")+'"><span class="seal">'+K.seal+"</span><h2>"+K.name+"</h2><small>"+K.area+"　·　"+($?"已收集":"尚未集章")+'</small><p class="notes">'+K.info+"</p></div>"+(k===7&&$?'<div class="row"><span>环场计时跑　'+(f.best?"最佳 "+f.best+" 秒":"")+"</span>"+tt("race","开始环场跑",nt("Timer",17)+"开始挑战","choice on")+"</div>":"")+'<div class="btns">'+tt("close","继续漫游","继续漫游","minor")+($&&m.length===8?tt("postcard","保存纪念卡",nt("Medal",18)+"保存纪念卡","primary"):tt("go-"+($?x.id:k),$?"飞往下一站":"前往地标",nt("Bird",18)+($?"飞往下一站":"前往这里"),"primary"))+"</div>")}function O(){return z?z.gates[z.i]:x}function C(){return At.filter(G=>ce(G)<12&&Z.y<10).sort((G,K)=>ce(G)-ce(K))[0]}function j(){if(z||N)return;let k=C();if(!k){F("靠近地标至 12 米内，降到地面附近即可集章");return}let G=!m.includes(k.id);G&&(m.push(k.id),f.stamps=m,p(),S("stamp"),m.includes(x.id)&&(x=[...At.slice(k.id+1),...At].find(K=>!m.includes(K.id))??k),Le()),Ze(k.id,G)}function re(k=!1){S("shot");let G=document.createElement("canvas"),K=G.getContext("2d");if(G.width=i.width,G.height=i.height,K.drawImage(i,0,0),k){let te=G.width,xe=G.height,Me=Math.min(te/16,xe/10);K.fillStyle="#092a3ddb",K.fillRect(0,xe-Me*2,te,Me*2),K.textAlign="center",K.fillStyle="white",K.font="bold "+Me*.34+"px Microsoft YaHei",K.fillText("镜湖漫游   ·   南京医科大学常州校区",te/2,xe-Me*1.37),K.fillStyle=K.strokeStyle="#ffda95",K.lineWidth=2,K.font="600 "+Me*.47+"px KaiTi,serif";for(let Ve=0;Ve<8;Ve++){let We=te/2+(Ve-3.5)*Me*1.2;K.strokeRect(We-Me*.37,xe-Me*1.04,Me*.74,Me*.74),K.fillText(At[Ve].seal,We,xe-Me*.5)}}let $=document.createElement("a");$.download="镜湖漫游-"+(k?"集章纪念卡":Se())+"-"+Date.now()+".png",$.href=G.toDataURL("image/png"),$.click(),F(k?"已生成八枚印章纪念卡":"已拍摄无界面照片")}function le(){z=null,N=null,oe(),P=!1,Z.set(1276,5.4,939),y=Math.PI*.5,b=.129,n.fov=innerWidth/innerHeight<.8?71:53,n.updateProjectionMatrix(),Le()}function ie(k){le();let[G,K,$,te,xe,Me]=[[0],[1456,259,1177,1007,7,836],[1134,35,769,926,9,663],[1506,3.1,923,1350,16,939],[1132,2.2,948,1101,5,939],[1058,2.5,622,908,10,691],[845,2.1,784,900,12,691]][k];Z.set(G,K,$),y=J(te,Me),b=Math.atan2(xe-K,Math.hypot(te-G,Me-$)),P=k===1||k===2,Le()}function we(k){oe(),x=k,z=null,P=!0,N={elapsed:0,duration:se(ce(k)*.005+1.8,2.1,4),start:Z.clone(),prev:y,tilt:b},Le()}function ge(k){let G=N,K=x,$=Math.min(1,(G.elapsed+=k)/G.duration);const te=ut=>ut*ut*(3-2*ut);let xe=te(se(($-.17)/.66,0,1)),Me=te($),Ve=Math.sin(Math.PI*$),We=Math.atan2(K.x-K.lx,K.z-K.lz),ft=[.405,.13,.09,.075,.13,.07,.23,-.04][K.id];Z.x=G.start.x+(K.x-G.start.x)*xe,Z.z=G.start.z+(K.z-G.start.z)*xe,Z.y=G.start.y*(1-Me)+he(K.x,K.z)*Me+Ve*146,y=G.prev+pe(We-G.prev)*Me,b=G.tilt*(1-Me)+ft*Me-.72*Ve,$>=1&&(N=null,P=!1,Le(),F("已抵达"+K.name,1400))}function Re(k){if(z){F("按 Esc 结束环场跑后即可飞行");return}if(N&&(N=null),k)P||(Z.y=Math.max(15,Z.y+12)),b=Math.min(b,-.15),P=!0;else{if(!r(Z.x,Z.z)){F("下方是楼体或水面，请移到空地再降落");return}P=!1,Z.y=he(Z.x,Z.z),b=.045}Le()}function Pe(){oe();let k=[];function G(K,$){k.push({x:K,z:$,name:"跑道 "+(k.length+1),id:30+k.length})}for(let K=1;K<=4;K++)G(837+67*Math.sin(K*Math.PI/8),1262-67*Math.cos(K*Math.PI/8));G(904,1329),G(904,1396);for(let K=1;K<=8;K++)G(837+67*Math.cos(K*Math.PI/8),1396+67*Math.sin(K*Math.PI/8));G(770,1329),G(770,1262);for(let K=1;K<=4;K++)G(837-67*Math.cos(K*Math.PI/8),1262-67*Math.sin(K*Math.PI/8));P=!1,N=null,Z.set(837,2.07,1195),y=-Math.PI/2,b=-.055,x=At[7],z={gates:k,i:0,t:0},F("顺时针跑过 20 个路标，开始移动后计时"),Le()}function de(k){let[G,K]=k.split("-"),$=Number(K);if(G==="options"&&Be(),G==="close"&&oe(),G==="light"&&(v=K===void 0?(v+1)%3:$,a(v),Le(),E==="options"&&Be()),G==="wet"&&(f.afterRain=M=K===void 0?!M:!!$,c(M),p(),Le(),E==="options"?Be():V||F(M?"雨后 · 路面积水":"干燥路面",1200)),G==="quality"&&(f.quality=g=$,l($),p(),Be()),G==="audio"&&(f.audio=d=!d,p(),S("stamp"),Be()),G==="full"&&(document.fullscreenEnabled?(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>F("浏览器未允许进入全屏")):F("当前浏览器不支持全屏")),G==="restore"&&(oe(),V=!V,q.classList.toggle("hidden",V),Qe("#restore").classList.toggle("hidden",!V||matchMedia("(pointer:fine)").matches)),(G==="shot"||G==="postcard")&&re(G==="postcard"),G==="home"&&le(),G==="race"&&Pe(),(G==="fly"||G==="walk")&&Re(G==="fly"),G==="target"&&!E){if(z){y=J(O().x,O().z);return}C()===x?j():Ze(x.id)}G==="collect"&&j(),G==="book"&&ye(),G==="map"&&(L=x.id,qe()),G==="extent"&&(A=!A,qe()),G==="select"&&(L=$,qe()),G==="seal"&&Ze($),G==="go"&&we(At[$]),G==="view"&&ie($),G==="route"&&(z=null,x=At[$],oe(),Le(),F("已标记"+x.name))}document.addEventListener("click",k=>{let G=k.target.closest("[data-act]");G?(G.blur(),de(G.dataset.act)):k.target===fe&&oe()}),document.addEventListener("fullscreenchange",()=>{Qe("[data-act=full]").innerHTML=nt(document.fullscreenElement?"Minimize":"Maximize")}),window.addEventListener("keydown",k=>{const G=k.code;if(k.ctrlKey||k.metaKey||k.altKey||((G==="Space"||G.startsWith("Arrow"))&&k.preventDefault(),k.repeat))return;if(E){["Escape","KeyM","KeyH","KeyB","KeyE"].includes(G)&&oe();return}if(G==="Escape"){V?de("restore"):N?(N=null,F("已切换为自由飞行")):z?(z=null,Le(),F("已结束挑战")):Be();return}I[G]=!0,G==="KeyF"&&Re(!P),/^Digit[1-6]$/.test(G)&&ie(Number(G[5]));const K={KeyM:"map",KeyH:"options",KeyB:"book",KeyT:"light",KeyE:"collect",KeyC:"restore",KeyP:"shot",KeyR:"wet",Home:"home"};K[G]&&de(K[G])}),window.addEventListener("keyup",k=>I[k.code]=!1),window.addEventListener("blur",De),i.onpointerdown=k=>{B||N||(S(),i.setPointerCapture(k.pointerId),B={id:k.pointerId,x:k.clientX,y:k.clientY})},i.onpointermove=k=>{B?.id===k.pointerId&&(y-=(k.clientX-B.x)*.0041,b=se(b-(k.clientY-B.y)*.0035,-1.48,1.47),B.x=k.clientX,B.y=k.clientY)},i.onpointerup=i.onpointercancel=i.onlostpointercapture=()=>B=null,i.onwheel=k=>{E||(n.fov=se(n.fov+k.deltaY*.024,32,85),n.updateProjectionMatrix())};const _e=Qe("#stick");function Ne(k){if(_!==k.pointerId)return;let G=_e.getBoundingClientRect(),K=(k.clientX-G.left-G.width/2)/38,$=(k.clientY-G.top-G.height/2)/38,te=Math.max(1,Math.hypot(K,$));w={x:K/te,y:$/te},Qe("#stick span").style.transform="translate("+w.x*34+"px,"+w.y*34+"px)"}_e.onpointerdown=k=>{_=k.pointerId,_e.setPointerCapture(_),Ne(k)},_e.onpointermove=Ne,_e.onlostpointercapture=()=>{_=null,w={x:0,y:0},Qe("#stick span").style.transform=""};for(let k of document.querySelectorAll("[data-key]"))k.onpointerdown=G=>{k.setPointerCapture(G.pointerId),I[k.dataset.key]=!0},k.onlostpointercapture=()=>I[k.dataset.key]=!1;function Ie(k){let G=ft=>I[ft]?1:0;y+=(G("ArrowLeft")-G("ArrowRight"))*k*1.86,b=se(b+(G("ArrowUp")-G("ArrowDown"))*k*1.53,-1.48,1.47);let K=G("KeyW")-G("KeyS")-w.y,$=G("KeyD")-G("KeyA")+w.x,te=I.ShiftLeft||I.ShiftRight||Math.hypot(w.x,w.y)>.88?2.4:1,xe=k*te*(P?32:z?8.3:5.9)/Math.max(1,Math.hypot($,K)),Me=($*Math.cos(y)-K*Math.sin(y))*xe,Ve=(-$*Math.sin(y)-K*Math.cos(y))*xe,We=Z.clone();if(P){let ft=se(Z.y+k*te*23*(G("Space")-G("KeyQ")),2.6,620);e.blocked(Z.x,Z.z,ft)||(Z.y=ft),e.blocked(Z.x+Me,Z.z,Z.y)||(Z.x=se(Z.x+Me,126,1680)),e.blocked(Z.x,Z.z+Ve,Z.y)||(Z.z=se(Z.z+Ve,240,2252))}else{Me&&r(Z.x+Me,Z.z)&&(Z.x+=Me),Ve&&r(Z.x,Z.z+Ve)&&(Z.z+=Ve);let ft=Math.hypot(Z.x-We.x,Z.z-We.z);if(ft>.002){let ut=T;T+=ft,Math.floor(T/1.52)>Math.floor(ut/1.52)&&S("step"),Z.y+=(he(Z.x,Z.z)+Math.sin(T*3.85)*.044-Z.y)*Math.min(k*8,1)}if(z&&((ft>.002||z.t>0)&&(z.t+=k),ce(O())<8.9&&(S("stamp"),++z.i===z.gates.length))){let ut=Number(z.t.toFixed(2));(!f.best||ut<f.best)&&(f.best=ut,p()),z=null,Le(),ue("finish","环场挑战完成","Medal","<h2>"+ut+" 秒</h2><p>最佳成绩　"+f.best+' 秒</p><div class="btns">'+tt("close","继续漫游","继续漫游","minor")+tt("race","再跑一圈","再跑一圈","primary")+"</div>")}}}function Se(){if(Z.x>1140&&Z.x<1450&&Z.z>880&&Z.z<1002)return"医政广场";if(Z.z>1570&&Z.x>580)return"南部规划区";let k=[...At,...vo.map(([G,K,$])=>({name:G,x:K,z:$}))].sort((G,K)=>ce(G)-ce(K))[0];return ce(k)<136?k.name:"常州校区"}function Xe(){const k=O(),G=Math.round(ce(k)),K=C(),$=Qe("#marker"),te=Qe("#interact");let xe=K&&!z&&!N;xe&&te.dataset.state!==K.name+m.length&&(te.dataset.state=K.name+m.length,te.innerHTML="<kbd>E</kbd>"+(m.includes(K.id)?"查看":"集章　")+K.name),te.classList.toggle("hidden",!xe),Qe("#alt").textContent=P?N?"正在飞往"+k.name:"高度 "+Math.round(Z.y/Ua)+" m":"",Qe(".place span").textContent=Se(),Qe(".next").innerHTML="<span>"+(z?"挑战":m.length===8?"已集齐":"下一站")+"</span>"+k.name+"<em>"+G+" m</em>",Qe("#race").classList.toggle("hidden",!z),z&&(Qe("#race").textContent=z.i+1+" / 20　"+z.t.toFixed(1)+" s");const Me=ae.set(k.x,3.3,k.z).project(n);let Ve=(Me.x+1)*innerWidth/2,We=(1-Me.y)*innerHeight/2;const ft=pe(J(k.x,k.z)-y),ut=Me.z>1||Me.z<-1||Ve<86||Ve>innerWidth-86;ut?(Ve=ft>0?89:innerWidth-89,We=innerHeight*.51):We=se(We,innerHeight*.29,innerHeight*.76),$.style.left=Ve+"px",$.style.top=We+"px",$.classList.toggle("hidden",!!N||!!xe&&K===k),$.classList.toggle("edge",ut),$.querySelector("span").innerHTML=(ut&&ft>0?"‹":nt(z?"Flag":"MapPin",15))+k.name+"<em>"+G+" m</em>"+(ut&&ft<0?"›":""),Zm(Qe("#ring canvas"),o,Z,y,k,m),Km(Qe("#heading canvas"),y,k,Z)}function W(k){const G=k/1e3,K=Math.min(.066,Math.max(0,G-R));R=G,E||(N?ge(K):Ie(K),n.rotation.set(b,y,0,"YXZ"),u(G),s(G),!V&&G-U>1/36&&(Xe(),U=G)),requestAnimationFrame(W)}le(),l(g),W(performance.now()),Qe("#loading").remove()}
