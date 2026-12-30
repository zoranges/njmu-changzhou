const Nt="srgb",Jn="srgb-linear",Hi="linear",ft="srgb";const ws="300 es";class ti{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ca=1234567;const Oi=Math.PI/180,Wi=180/Math.PI;function mn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function Ns(i,e){return(i%e+e)%e}function nl(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function il(i,e,t){return i!==e?(t-i)/(e-i):0}function zi(i,e,t){return(1-t)*i+t*e}function rl(i,e,t,n){return zi(i,e,1-Math.exp(-t*n))}function sl(i,e=1){return e-Math.abs(Ns(i,e*2)-e)}function al(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ol(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ll(i,e){return i+Math.floor(Math.random()*(e-i+1))}function cl(i,e){return i+Math.random()*(e-i)}function ul(i){return i*(.5-Math.random())}function hl(i){i!==void 0&&(ca=i);let e=ca+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fl(i){return i*Oi}function dl(i){return i*Wi}function pl(i){return(i&i-1)===0&&i!==0}function ml(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vl(i,e,t,n,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),u=a((e+n)/2),h=s((e-n)/2),d=a((e-n)/2),f=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function un(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Mi={DEG2RAD:Oi,RAD2DEG:Wi,generateUUID:mn,clamp:et,euclideanModulo:Ns,mapLinear:nl,inverseLerp:il,lerp:zi,damp:rl,pingpong:sl,smoothstep:al,smootherstep:ol,randInt:ll,randFloat:cl,randFloatSpread:ul,seededRandom:hl,degToRad:fl,radToDeg:dl,isPowerOfTwo:pl,ceilPowerOfTwo:ml,floorPowerOfTwo:gl,setQuaternionFromProperEuler:vl,normalize:dt,denormalize:un};class Ce{constructor(e=0,t=0){Ce.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zt{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3];const d=s[a+0],f=s[a+1],g=s[a+2],x=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==d||c!==f||u!==g){let m=1-o;const p=l*d+c*f+u*g+h*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const P=Math.sqrt(_),w=Math.atan2(P,p*y);m=Math.sin(m*w)/P,o=Math.sin(o*w)/P}const v=o*y;if(l=l*m+d*v,c=c*m+f*v,u=u*m+g*v,h=h*m+x*v,m===1-o){const P=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=P,c*=P,u*=P,h*=P}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-o*f,e[t+2]=c*g+u*f+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),h=o(s/2),d=l(n/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(e=0,t=0,n=0){H.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ua.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ua.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zr.copy(this).projectOnVector(e),this.sub(Zr)}reflect(e){return this.sub(Zr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zr=new H,ua=new Zt;class $e{constructor(e,t,n,r,s,a,o,l,c){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=r[0],m=r[3],p=r[6],y=r[1],_=r[4],v=r[7],P=r[2],w=r[5],T=r[8];return s[0]=a*x+o*y+l*P,s[3]=a*m+o*_+l*w,s[6]=a*p+o*v+l*T,s[1]=c*x+u*y+h*P,s[4]=c*m+u*_+h*w,s[7]=c*p+u*v+h*T,s[2]=d*x+f*y+g*P,s[5]=d*m+f*_+g*w,s[8]=d*p+f*v+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*s,f=c*s-a*l,g=t*h+n*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=h*x,e[1]=(r*c-u*n)*x,e[2]=(o*n-r*a)*x,e[3]=d*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Kr.makeScale(e,t)),this}rotate(e){return this.premultiply(Kr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Kr=new $e;function uo(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Xi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ho(){const i=Xi("canvas");return i.style.display="block",i}const ha={};function qi(i){i in ha||(ha[i]=!0,console.warn(i))}function xl(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const fa=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),da=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _l(){const i={enabled:!0,workingColorSpace:Jn,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ft&&(r.r=An(r.r),r.g=An(r.g),r.b=An(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(r.r=yi(r.r),r.g=yi(r.g),r.b=yi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Hi:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return qi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return qi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jn]:{primaries:e,whitePoint:n,transfer:Hi,toXYZ:fa,fromXYZ:da,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:fa,fromXYZ:da,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),i}const ot=_l();function An(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ri;class fo{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ri===void 0&&(ri=Xi("canvas")),ri.width=e.width,ri.height=e.height;const r=ri.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ri}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xi("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=An(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(An(t[n]/255)*255):t[n]=An(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ml=0;class Ur{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ml++}),this.uuid=mn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Jr(r[a].image)):s.push(Jr(r[a]))}else s=Jr(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Jr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yl=0;const $r=new H;class Bt extends ti{constructor(e=Bt.DEFAULT_IMAGE,t=Bt.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=Bt.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yl++}),this.uuid=mn(),this.name="",this.source=new Ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($r).x}get height(){return this.source.getSize($r).y}get depth(){return this.source.getSize($r).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=300;Bt.DEFAULT_ANISOTROPY=1;class Mt{constructor(e=0,t=0,n=0,r=1){Mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,v=(f+1)/2,P=(p+1)/2,w=(u+d)/4,T=(h+x)/4,C=(g+m)/4;return _>v&&_>P?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=w/n,s=T/n):v>P?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=w/r,s=C/r):P<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),n=T/s,r=C/s),this.set(n,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class po extends ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new Bt(r);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ur(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jt extends po{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Bs extends Bt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class mo extends Bt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nn{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(an.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(an.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=an.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,an):an.fromBufferAttribute(s,a),an.applyMatrix4(e.matrixWorld),this.expandByPoint(an);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),er.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(e.matrixWorld),this.union(er)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,an),an.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ci),tr.subVectors(this.max,Ci),si.subVectors(e.a,Ci),ai.subVectors(e.b,Ci),oi.subVectors(e.c,Ci),Rn.subVectors(ai,si),Cn.subVectors(oi,ai),kn.subVectors(si,oi);let t=[0,-Rn.z,Rn.y,0,-Cn.z,Cn.y,0,-kn.z,kn.y,Rn.z,0,-Rn.x,Cn.z,0,-Cn.x,kn.z,0,-kn.x,-Rn.y,Rn.x,0,-Cn.y,Cn.x,0,-kn.y,kn.x,0];return!Qr(t,si,ai,oi,tr)||(t=[1,0,0,0,1,0,0,0,1],!Qr(t,si,ai,oi,tr))?!1:(nr.crossVectors(Rn,Cn),t=[nr.x,nr.y,nr.z],Qr(t,si,ai,oi,tr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,an).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(an).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const vn=[new H,new H,new H,new H,new H,new H,new H,new H],an=new H,er=new Nn,si=new H,ai=new H,oi=new H,Rn=new H,Cn=new H,kn=new H,Ci=new H,tr=new H,nr=new H,Gn=new H;function Qr(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Gn.fromArray(i,s);const o=r.x*Math.abs(Gn.x)+r.y*Math.abs(Gn.y)+r.z*Math.abs(Gn.z),l=e.dot(Gn),c=t.dot(Gn),u=n.dot(Gn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Sl=new Nn,Pi=new H,es=new H;class wi{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Sl.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pi.subVectors(e,this.center);const t=Pi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Pi,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(es.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pi.copy(e.center).add(es)),this.expandByPoint(Pi.copy(e.center).sub(es))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const xn=new H,ts=new H,ir=new H,Pn=new H,ns=new H,rr=new H,is=new H;class go{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xn.copy(this.origin).addScaledVector(this.direction,t),xn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ts.copy(e).add(t).multiplyScalar(.5),ir.copy(t).sub(e).normalize(),Pn.copy(this.origin).sub(ts);const s=e.distanceTo(t)*.5,a=-this.direction.dot(ir),o=Pn.dot(this.direction),l=-Pn.dot(ir),c=Pn.lengthSq(),u=Math.abs(1-a*a);let h,d,f,g;if(u>0)if(h=a*l-o,d=a*o-l,g=s*u,h>=0)if(d>=-g)if(d<=g){const x=1/u;h*=x,d*=x,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ts).addScaledVector(ir,d),f}intersectSphere(e,t){xn.subVectors(e.center,this.origin);const n=xn.dot(this.direction),r=xn.dot(xn)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xn)!==null}intersectTriangle(e,t,n,r,s){ns.subVectors(t,e),rr.subVectors(n,e),is.crossVectors(ns,rr);let a=this.direction.dot(is),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Pn.subVectors(this.origin,e);const l=o*this.direction.dot(rr.crossVectors(Pn,rr));if(l<0)return null;const c=o*this.direction.dot(ns.cross(Pn));if(c<0||l+c>a)return null;const u=-o*Pn.dot(is);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ht{constructor(e,t,n,r,s,a,o,l,c,u,h,d,f,g,x,m){ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,h,d,f,g,x,m)}set(e,t,n,r,s,a,o,l,c,u,h,d,f,g,x,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/li.setFromMatrixColumn(e,0).length(),s=1/li.setFromMatrixColumn(e,1).length(),a=1/li.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=a*u,f=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d-x*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,f=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){const d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bl,e,El)}lookAt(e,t,n){const r=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),Dn.crossVectors(n,$t),Dn.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),Dn.crossVectors(n,$t)),Dn.normalize(),sr.crossVectors($t,Dn),r[0]=Dn.x,r[4]=sr.x,r[8]=$t.x,r[1]=Dn.y,r[5]=sr.y,r[9]=$t.y,r[2]=Dn.z,r[6]=sr.z,r[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],_=n[7],v=n[11],P=n[15],w=r[0],T=r[4],C=r[8],E=r[12],b=r[1],F=r[5],B=r[9],S=r[13],M=r[2],R=r[6],A=r[10],N=r[14],U=r[3],z=r[7],X=r[11],ee=r[15];return s[0]=a*w+o*b+l*M+c*U,s[4]=a*T+o*F+l*R+c*z,s[8]=a*C+o*B+l*A+c*X,s[12]=a*E+o*S+l*N+c*ee,s[1]=u*w+h*b+d*M+f*U,s[5]=u*T+h*F+d*R+f*z,s[9]=u*C+h*B+d*A+f*X,s[13]=u*E+h*S+d*N+f*ee,s[2]=g*w+x*b+m*M+p*U,s[6]=g*T+x*F+m*R+p*z,s[10]=g*C+x*B+m*A+p*X,s[14]=g*E+x*S+m*N+p*ee,s[3]=y*w+_*b+v*M+P*U,s[7]=y*T+_*F+v*R+P*z,s[11]=y*C+_*B+v*A+P*X,s[15]=y*E+_*S+v*N+P*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*l*h-r*c*h-s*o*d+n*c*d+r*o*f-n*l*f)+x*(+t*l*f-t*c*d+s*a*d-r*a*f+r*c*u-s*l*u)+m*(+t*c*h-t*o*f-s*a*h+n*a*f+s*o*u-n*c*u)+p*(-r*o*u-t*l*h+t*o*d+r*a*h-n*a*d+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=h*m*c-x*d*c+x*l*f-o*m*f-h*l*p+o*d*p,_=g*d*c-u*m*c-g*l*f+a*m*f+u*l*p-a*d*p,v=u*x*c-g*h*c+g*o*f-a*x*f-u*o*p+a*h*p,P=g*h*l-u*x*l-g*o*d+a*x*d+u*o*m-a*h*m,w=t*y+n*_+r*v+s*P;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return e[0]=y*T,e[1]=(x*d*s-h*m*s-x*r*f+n*m*f+h*r*p-n*d*p)*T,e[2]=(o*m*s-x*l*s+x*r*c-n*m*c-o*r*p+n*l*p)*T,e[3]=(h*l*s-o*d*s-h*r*c+n*d*c+o*r*f-n*l*f)*T,e[4]=_*T,e[5]=(u*m*s-g*d*s+g*r*f-t*m*f-u*r*p+t*d*p)*T,e[6]=(g*l*s-a*m*s-g*r*c+t*m*c+a*r*p-t*l*p)*T,e[7]=(a*d*s-u*l*s+u*r*c-t*d*c-a*r*f+t*l*f)*T,e[8]=v*T,e[9]=(g*h*s-u*x*s-g*n*f+t*x*f+u*n*p-t*h*p)*T,e[10]=(a*x*s-g*o*s+g*n*c-t*x*c-a*n*p+t*o*p)*T,e[11]=(u*o*s-a*h*s-u*n*c+t*h*c+a*n*f-t*o*f)*T,e[12]=P*T,e[13]=(u*x*r-g*h*r+g*n*d-t*x*d-u*n*m+t*h*m)*T,e[14]=(g*o*r-a*x*r-g*n*l+t*x*l+a*n*m-t*o*m)*T,e[15]=(a*h*r-u*o*r+u*n*l-t*h*l-a*n*d+t*o*d)*T,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,d=s*c,f=s*u,g=s*h,x=a*u,m=a*h,p=o*h,y=l*c,_=l*u,v=l*h,P=n.x,w=n.y,T=n.z;return r[0]=(1-(x+p))*P,r[1]=(f+v)*P,r[2]=(g-_)*P,r[3]=0,r[4]=(f-v)*w,r[5]=(1-(d+p))*w,r[6]=(m+y)*w,r[7]=0,r[8]=(g+_)*T,r[9]=(m-y)*T,r[10]=(1-(d+x))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=li.set(r[0],r[1],r[2]).length();const a=li.set(r[4],r[5],r[6]).length(),o=li.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],on.copy(this);const c=1/s,u=1/a,h=1/o;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=u,on.elements[5]*=u,on.elements[6]*=u,on.elements[8]*=h,on.elements[9]*=h,on.elements[10]*=h,t.setFromRotationMatrix(on),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=2e3,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r);let g,x;if(l)g=s/(a-s),x=a*s/(a-s);else if(o===2e3)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===2001)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=2e3,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r);let g,x;if(l)g=1/(a-s),x=a/(a-s);else if(o===2e3)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===2001)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const li=new H,on=new ht,bl=new H(0,0,0),El=new H(1,1,1),Dn=new H,sr=new H,$t=new H,pa=new ht,ma=new Zt;class Vt{constructor(e=0,t=0,n=0,r=Vt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pa.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pa,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ma.setFromEuler(this),this.setFromQuaternion(ma,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vt.DEFAULT_ORDER="XYZ";class Os{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Tl=0;const ga=new H,ci=new Zt,_n=new ht,ar=new H,Di=new H,wl=new H,Al=new Zt,va=new H(1,0,0),xa=new H(0,1,0),_a=new H(0,0,1),Ma={type:"added"},Rl={type:"removed"},ui={type:"childadded",child:null},rs={type:"childremoved",child:null};class Dt extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tl++}),this.uuid=mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dt.DEFAULT_UP.clone();const e=new H,t=new Vt,n=new Zt,r=new H(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ht},normalMatrix:{value:new $e}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=Dt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ci.setFromAxisAngle(e,t),this.quaternion.multiply(ci),this}rotateOnWorldAxis(e,t){return ci.setFromAxisAngle(e,t),this.quaternion.premultiply(ci),this}rotateX(e){return this.rotateOnAxis(va,e)}rotateY(e){return this.rotateOnAxis(xa,e)}rotateZ(e){return this.rotateOnAxis(_a,e)}translateOnAxis(e,t){return ga.copy(e).applyQuaternion(this.quaternion),this.position.add(ga.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(va,e)}translateY(e){return this.translateOnAxis(xa,e)}translateZ(e){return this.translateOnAxis(_a,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ar.copy(e):ar.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Di.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(Di,ar,this.up):_n.lookAt(ar,Di,this.up),this.quaternion.setFromRotationMatrix(_n),r&&(_n.extractRotation(r.matrixWorld),ci.setFromRotationMatrix(_n),this.quaternion.premultiply(ci.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ma),ui.child=e,this.dispatchEvent(ui),ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rl),rs.child=e,this.dispatchEvent(rs),rs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_n.multiply(e.parent.matrixWorld)),e.applyMatrix4(_n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ma),ui.child=e,this.dispatchEvent(ui),ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Di,e,wl),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Di,Al,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Dt.DEFAULT_UP=new H(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new H,Mn=new H,ss=new H,yn=new H,hi=new H,fi=new H,ya=new H,as=new H,os=new H,ls=new H,cs=new Mt,us=new Mt,hs=new Mt;class sn{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ln.subVectors(e,t),r.cross(ln);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ln.subVectors(r,t),Mn.subVectors(n,t),ss.subVectors(e,t);const a=ln.dot(ln),o=ln.dot(Mn),l=ln.dot(ss),c=Mn.dot(Mn),u=Mn.dot(ss),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,g=(a*u-o*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,yn.x),l.addScaledVector(a,yn.y),l.addScaledVector(o,yn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return cs.setScalar(0),us.setScalar(0),hs.setScalar(0),cs.fromBufferAttribute(e,t),us.fromBufferAttribute(e,n),hs.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(cs,s.x),a.addScaledVector(us,s.y),a.addScaledVector(hs,s.z),a}static isFrontFacing(e,t,n,r){return ln.subVectors(n,t),Mn.subVectors(e,t),ln.cross(Mn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ln.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),ln.cross(Mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return sn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;hi.subVectors(r,n),fi.subVectors(s,n),as.subVectors(e,n);const l=hi.dot(as),c=fi.dot(as);if(l<=0&&c<=0)return t.copy(n);os.subVectors(e,r);const u=hi.dot(os),h=fi.dot(os);if(u>=0&&h<=u)return t.copy(r);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(hi,a);ls.subVectors(e,s);const f=hi.dot(ls),g=fi.dot(ls);if(g>=0&&f<=g)return t.copy(s);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(fi,o);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return ya.subVectors(s,r),o=(h-u)/(h-u+(f-g)),t.copy(r).addScaledVector(ya,o);const p=1/(m+x+d);return a=x*p,o=d*p,t.copy(n).addScaledVector(hi,a).addScaledVector(fi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const vo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},or={h:0,s:0,l:0};function fs(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ve{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ot.workingColorSpace){if(e=Ns(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=fs(a,s,e+1/3),this.g=fs(a,s,e),this.b=fs(a,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=Nt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){const n=vo[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=An(e.r),this.g=An(e.g),this.b=An(e.b),this}copyLinearToSRGB(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return ot.workingToColorSpace(kt.copy(this),e),Math.round(et(kt.r*255,0,255))*65536+Math.round(et(kt.g*255,0,255))*256+Math.round(et(kt.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(kt.copy(this),t);const n=kt.r,r=kt.g,s=kt.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=Nt){ot.workingToColorSpace(kt.copy(this),e);const t=kt.r,n=kt.g,r=kt.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ln),this.setHSL(Ln.h+e,Ln.s+t,Ln.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ln),e.getHSL(or);const n=zi(Ln.h,or.h,t),r=zi(Ln.s,or.s,t),s=zi(Ln.l,or.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kt=new Ve;Ve.NAMES=vo;let Cl=0;class Bn extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cl++}),this.uuid=mn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Un extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ct=new H,lr=new Ce;let Pl=0;class Gt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pl++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lr.fromBufferAttribute(this,t),lr.applyMatrix3(e),this.setXY(t,lr.x,lr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=un(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=un(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=un(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=un(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}}class zs extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ks extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ze extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Dl=0;const rn=new ht,ds=new Dt,di=new H,Qt=new Nn,Li=new Nn,Ut=new H;class yt extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dl++}),this.uuid=mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uo(e)?ks:zs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new $e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,n){return rn.makeTranslation(e,t,n),this.applyMatrix4(rn),this}scale(e,t,n){return rn.makeScale(e,t,n),this.applyMatrix4(rn),this}lookAt(e){return ds.lookAt(e),ds.updateMatrix(),this.applyMatrix4(ds.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(di).negate(),this.translate(di.x,di.y,di.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ze(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Qt.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const n=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Li.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(Qt.min,Li.min),Qt.expandByPoint(Ut),Ut.addVectors(Qt.max,Li.max),Qt.expandByPoint(Ut)):(Qt.expandByPoint(Li.min),Qt.expandByPoint(Li.max))}Qt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Ut.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Ut));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ut.fromBufferAttribute(o,c),l&&(di.fromBufferAttribute(e,c),Ut.add(di)),r=Math.max(r,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new H,l[C]=new H;const c=new H,u=new H,h=new H,d=new Ce,f=new Ce,g=new Ce,x=new H,m=new H;function p(C,E,b){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,b),d.fromBufferAttribute(s,C),f.fromBufferAttribute(s,E),g.fromBufferAttribute(s,b),u.sub(c),h.sub(c),f.sub(d),g.sub(d);const F=1/(f.x*g.y-g.x*f.y);isFinite(F)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(F),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(F),o[C].add(x),o[E].add(x),o[b].add(x),l[C].add(m),l[E].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,E=y.length;C<E;++C){const b=y[C],F=b.start,B=b.count;for(let S=F,M=F+B;S<M;S+=3)p(e.getX(S+0),e.getX(S+1),e.getX(S+2))}const _=new H,v=new H,P=new H,w=new H;function T(C){P.fromBufferAttribute(r,C),w.copy(P);const E=o[C];_.copy(E),_.sub(P.multiplyScalar(P.dot(E))).normalize(),v.crossVectors(w,E);const F=v.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,F)}for(let C=0,E=y.length;C<E;++C){const b=y[C],F=b.start,B=b.count;for(let S=F,M=F+B;S<M;S+=3)T(e.getX(S+0)),T(e.getX(S+1)),T(e.getX(S+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const r=new H,s=new H,a=new H,o=new H,l=new H,c=new H,u=new H,h=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new Gt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new yt,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sa=new ht,Vn=new go,cr=new wi,ba=new H,ur=new H,hr=new H,fr=new H,ps=new H,dr=new H,Ea=new H,pr=new H;class Rt extends Dt{constructor(e=new yt,t=new Un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){dr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(ps.fromBufferAttribute(h,e),a?dr.addScaledVector(ps,u):dr.addScaledVector(ps.sub(t),u))}t.add(dr)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(s),Vn.copy(e.ray).recast(e.near),!(cr.containsPoint(Vn.origin)===!1&&(Vn.intersectSphere(cr,ba)===null||Vn.origin.distanceToSquared(ba)>(e.far-e.near)**2))&&(Sa.copy(s).invert(),Vn.copy(e.ray).applyMatrix4(Sa),!(n.boundingBox!==null&&Vn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vn)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,P=_;v<P;v+=3){const w=o.getX(v),T=o.getX(v+1),C=o.getX(v+2);r=mr(this,p,e,n,c,u,h,w,T,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const y=o.getX(m),_=o.getX(m+1),v=o.getX(m+2);r=mr(this,a,e,n,c,u,h,y,_,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,P=_;v<P;v+=3){const w=v,T=v+1,C=v+2;r=mr(this,p,e,n,c,u,h,w,T,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const y=m,_=m+1,v=m+2;r=mr(this,a,e,n,c,u,h,y,_,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Ll(i,e,t,n,r,s,a,o){let l;if(e.side===1?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===0,o),l===null)return null;pr.copy(o),pr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(pr);return c<t.near||c>t.far?null:{distance:c,point:pr.clone(),object:i}}function mr(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,ur),i.getVertexPosition(l,hr),i.getVertexPosition(c,fr);const u=Ll(i,e,t,n,ur,hr,fr,Ea);if(u){const h=new H;sn.getBarycoord(Ea,ur,hr,fr,h),r&&(u.uv=sn.getInterpolatedAttribute(r,o,l,c,h,new Ce)),s&&(u.uv1=sn.getInterpolatedAttribute(s,o,l,c,h,new Ce)),a&&(u.normal=sn.getInterpolatedAttribute(a,o,l,c,h,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new H,materialIndex:0};sn.getNormal(ur,hr,fr,d.normal),u.face=d,u.barycoord=h}return u}class On extends yt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(h,2));function g(x,m,p,y,_,v,P,w,T,C,E){const b=v/T,F=P/C,B=v/2,S=P/2,M=w/2,R=T+1,A=C+1;let N=0,U=0;const z=new H;for(let X=0;X<A;X++){const ee=X*F-S;for(let Y=0;Y<R;Y++){const se=Y*b-B;z[x]=se*y,z[m]=ee*_,z[p]=M,c.push(z.x,z.y,z.z),z[x]=0,z[m]=0,z[p]=w>0?1:-1,u.push(z.x,z.y,z.z),h.push(Y/T),h.push(1-X/C),N+=1}}for(let X=0;X<C;X++)for(let ee=0;ee<T;ee++){const Y=d+ee+R*X,se=d+ee+R*(X+1),ce=d+(ee+1)+R*(X+1),_e=d+(ee+1)+R*X;l.push(Y,se,_e),l.push(se,ce,_e),U+=6}o.addGroup(f,U,E),f+=U,d+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new On(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function bi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Xt(i){const e={};for(let t=0;t<i.length;t++){const n=bi(i[t]);for(const r in n)e[r]=n[r]}return e}function Il(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xo(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const Gs={clone:bi,merge:Xt};var Ul=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class en extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ul,this.fragmentShader=Fl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bi(e.uniforms),this.uniformsGroups=Il(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}let Vs=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};const In=new H,Ta=new Ce,wa=new Ce;class Yt extends Vs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Wi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Oi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wi*2*Math.atan(Math.tan(Oi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(In.x,In.y).multiplyScalar(-e/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(In.x,In.y).multiplyScalar(-e/In.z)}getViewSize(e,t){return this.getViewBounds(e,Ta,wa),t.subVectors(wa,Ta)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Oi*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const pi=-90,mi=1;class Hs extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Yt(pi,mi,e,t);r.layers=this.layers,this.add(r);const s=new Yt(pi,mi,e,t);s.layers=this.layers,this.add(s);const a=new Yt(pi,mi,e,t);a.layers=this.layers,this.add(a);const o=new Yt(pi,mi,e,t);o.layers=this.layers,this.add(o);const l=new Yt(pi,mi,e,t);l.layers=this.layers,this.add(l);const c=new Yt(pi,mi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ws extends Bt{constructor(e=[],t=301,n,r,s,a,o,l,c,u){super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xs extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ws(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new On(5,5,5),s=new en({name:"CubemapFromEquirect",uniforms:bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;const a=new Rt(r,s),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new Hs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}class Fi extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Nl={type:"move"};class Rr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nl)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Fi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Fr{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new Fr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class _o extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vt,this.environmentIntensity=1,this.environmentRotation=new Vt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Bl{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Wt=new H;class qs{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=un(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=un(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=un(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=un(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new qs(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ys extends Bt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=1003,u=1003,h,d){super(null,a,o,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class As extends Gt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const gi=new ht,Aa=new ht,gr=[],Ra=new Nn,Ol=new ht,Ii=new Rt,Ui=new wi;class js extends Rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new As(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Ol)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gi),Ra.copy(e.boundingBox).applyMatrix4(gi),this.boundingBox.union(Ra)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gi),Ui.copy(e.boundingSphere).applyMatrix4(gi),this.boundingSphere.union(Ui)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Ii.geometry=this.geometry,Ii.material=this.material,Ii.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ui.copy(this.boundingSphere),Ui.applyMatrix4(n),e.ray.intersectsSphere(Ui)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,gi),Aa.multiplyMatrices(n,gi),Ii.matrixWorld=Aa,Ii.raycast(e,gr);for(let a=0,o=gr.length;a<o;a++){const l=gr[a];l.instanceId=s,l.object=this,t.push(l)}gr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new As(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ys(new Float32Array(r*this.count),r,this.count,1028,1015));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ms=new H,zl=new H,kl=new $e;let En=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=ms.subVectors(n,t).cross(zl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ms),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||kl.getNormalMatrix(e),r=this.coplanarPoint(ms).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}};const Hn=new wi,Gl=new Ce(.5,.5),vr=new H;class Nr{constructor(e=new En,t=new En,n=new En,r=new En,s=new En,a=new En){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],f=s[7],g=s[8],x=s[9],m=s[10],p=s[11],y=s[12],_=s[13],v=s[14],P=s[15];if(r[0].setComponents(c-a,f-u,p-g,P-y).normalize(),r[1].setComponents(c+a,f+u,p+g,P+y).normalize(),r[2].setComponents(c+o,f+h,p+x,P+_).normalize(),r[3].setComponents(c-o,f-h,p-x,P-_).normalize(),n)r[4].setComponents(l,d,m,v).normalize(),r[5].setComponents(c-l,f-d,p-m,P-v).normalize();else if(r[4].setComponents(c-l,f-d,p-m,P-v).normalize(),t===2e3)r[5].setComponents(c+l,f+d,p+m,P+v).normalize();else if(t===2001)r[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hn)}intersectsSprite(e){Hn.center.set(0,0,0);const t=Gl.distanceTo(e.center);return Hn.radius=.7071067811865476+t,Hn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hn)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(vr.x=r.normal.x>0?e.max.x:e.min.x,vr.y=r.normal.y>0?e.max.y:e.min.y,vr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Fn extends Bt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Br extends Bt{constructor(e,t,n=1014,r,s,a,o=1003,l=1003,c,u=1026,h=1){if(u!==1026&&u!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Zs extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Or extends yt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new H,u=new Ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=n+h/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(o,3)),this.setAttribute("uv",new Ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Or(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Zn extends yt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],d=[],f=[];let g=0;const x=[],m=n/2;let p=0;y(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Ze(h,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function y(){const v=new H,P=new H;let w=0;const T=(t-e)/n;for(let C=0;C<=s;C++){const E=[],b=C/s,F=b*(t-e)+e;for(let B=0;B<=r;B++){const S=B/r,M=S*l+o,R=Math.sin(M),A=Math.cos(M);P.x=F*R,P.y=-b*n+m,P.z=F*A,h.push(P.x,P.y,P.z),v.set(R,T,A).normalize(),d.push(v.x,v.y,v.z),f.push(S,1-b),E.push(g++)}x.push(E)}for(let C=0;C<r;C++)for(let E=0;E<s;E++){const b=x[E][C],F=x[E+1][C],B=x[E+1][C+1],S=x[E][C+1];(e>0||E!==0)&&(u.push(b,F,S),w+=3),(t>0||E!==s-1)&&(u.push(F,B,S),w+=3)}c.addGroup(p,w,0),p+=w}function _(v){const P=g,w=new Ce,T=new H;let C=0;const E=v===!0?e:t,b=v===!0?1:-1;for(let B=1;B<=r;B++)h.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;const F=g;for(let B=0;B<=r;B++){const M=B/r*l+o,R=Math.cos(M),A=Math.sin(M);T.x=E*A,T.y=m*b,T.z=E*R,h.push(T.x,T.y,T.z),d.push(0,b,0),w.x=R*.5+.5,w.y=A*.5*b+.5,f.push(w.x,w.y),g++}for(let B=0;B<r;B++){const S=P+B,M=F+B;v===!0?u.push(M,M+1,S):u.push(M+1,M,S),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zr extends yt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],a=[];o(r),c(n),u(),this.setAttribute("position",new Ze(s,3)),this.setAttribute("normal",new Ze(s.slice(),3)),this.setAttribute("uv",new Ze(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const _=new H,v=new H,P=new H;for(let w=0;w<t.length;w+=3)f(t[w+0],_),f(t[w+1],v),f(t[w+2],P),l(_,v,P,y)}function l(y,_,v,P){const w=P+1,T=[];for(let C=0;C<=w;C++){T[C]=[];const E=y.clone().lerp(v,C/w),b=_.clone().lerp(v,C/w),F=w-C;for(let B=0;B<=F;B++)B===0&&C===w?T[C][B]=E:T[C][B]=E.clone().lerp(b,B/F)}for(let C=0;C<w;C++)for(let E=0;E<2*(w-C)-1;E++){const b=Math.floor(E/2);E%2===0?(d(T[C][b+1]),d(T[C+1][b]),d(T[C][b])):(d(T[C][b+1]),d(T[C+1][b+1]),d(T[C+1][b]))}}function c(y){const _=new H;for(let v=0;v<s.length;v+=3)_.x=s[v+0],_.y=s[v+1],_.z=s[v+2],_.normalize().multiplyScalar(y),s[v+0]=_.x,s[v+1]=_.y,s[v+2]=_.z}function u(){const y=new H;for(let _=0;_<s.length;_+=3){y.x=s[_+0],y.y=s[_+1],y.z=s[_+2];const v=m(y)/2/Math.PI+.5,P=p(y)/Math.PI+.5;a.push(v,1-P)}g(),h()}function h(){for(let y=0;y<a.length;y+=6){const _=a[y+0],v=a[y+2],P=a[y+4],w=Math.max(_,v,P),T=Math.min(_,v,P);w>.9&&T<.1&&(_<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),P<.2&&(a[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,_){const v=y*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function g(){const y=new H,_=new H,v=new H,P=new H,w=new Ce,T=new Ce,C=new Ce;for(let E=0,b=0;E<s.length;E+=9,b+=6){y.set(s[E+0],s[E+1],s[E+2]),_.set(s[E+3],s[E+4],s[E+5]),v.set(s[E+6],s[E+7],s[E+8]),w.set(a[b+0],a[b+1]),T.set(a[b+2],a[b+3]),C.set(a[b+4],a[b+5]),P.copy(y).add(_).add(v).divideScalar(3);const F=m(P);x(w,b+0,y,F),x(T,b+2,_,F),x(C,b+4,v,F)}}function x(y,_,v,P){P<0&&y.x===1&&(a[_]=y.x-1),v.x===0&&v.z===0&&(a[_]=P/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zr(e.vertices,e.indices,e.radius,e.details)}}class fn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);const u=n[r],d=n[r+1]-u,f=(a-u)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Ce:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new H,r=[],s=[],a=[],o=new H,l=new ht;for(let f=0;f<=e;f++){const g=f/e;r[f]=this.getTangentAt(g,new H)}s[0]=new H,a[0]=new H;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(et(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(et(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class kr extends fn{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ce){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Mo extends kr{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ks(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,h){let d=(a-s)/c-(o-s)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,r(a,o,d,f)},calc:function(s){const a=s*s,o=a*s;return i+e*s+t*a+n*o}}}const xr=new H,gs=new Ks,vs=new Ks,xs=new Ks;class Js extends fn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){const n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(xr.subVectors(r[0],r[1]).add(r[0]),c=xr);const h=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(xr.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=xr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),gs.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,x,m),vs.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,x,m),xs.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(gs.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),vs.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),xs.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(gs.calc(l),vs.calc(l),xs.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ca(i,e,t,n,r){const s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function Vl(i,e){const t=1-i;return t*t*e}function Hl(i,e){return 2*(1-i)*i*e}function Wl(i,e){return i*i*e}function ki(i,e,t,n){return Vl(i,e)+Hl(i,t)+Wl(i,n)}function Xl(i,e){const t=1-i;return t*t*t*e}function ql(i,e){const t=1-i;return 3*t*t*i*e}function Yl(i,e){return 3*(1-i)*i*i*e}function jl(i,e){return i*i*i*e}function Gi(i,e,t,n,r){return Xl(i,e)+ql(i,t)+Yl(i,n)+jl(i,r)}class $s extends fn{constructor(e=new Ce,t=new Ce,n=new Ce,r=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ce){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Gi(e,r.x,s.x,a.x,o.x),Gi(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yo extends fn{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Gi(e,r.x,s.x,a.x,o.x),Gi(e,r.y,s.y,a.y,o.y),Gi(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qs extends fn{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class So extends fn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ea extends fn{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ki(e,r.x,s.x,a.x),ki(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bo extends fn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ki(e,r.x,s.x,a.x),ki(e,r.y,s.y,a.y),ki(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ta extends fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){const n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return n.set(Ca(o,l.x,c.x,u.x,h.x),Ca(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new Ce().fromArray(r))}return this}}var Pa=Object.freeze({__proto__:null,ArcCurve:Mo,CatmullRomCurve3:Js,CubicBezierCurve:$s,CubicBezierCurve3:yo,EllipseCurve:kr,LineCurve:Qs,LineCurve3:So,QuadraticBezierCurve:ea,QuadraticBezierCurve3:bo,SplineCurve:ta});class Eo extends fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pa[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new Pa[r.type]().fromJSON(r))}return this}}class Rs extends Eo{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Qs(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new ea(this.currentPoint.clone(),new Ce(e,t),new Ce(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){const o=new $s(this.currentPoint.clone(),new Ce(e,t),new Ce(n,r),new Ce(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new ta(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){const c=new kr(e,t,n,r,s,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class na extends Rs{constructor(e){super(e),this.uuid=mn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new Rs().fromJSON(r))}return this}}function Zl(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=To(i,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=ec(i,e,s,t)),i.length>80*t){o=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=t;d<r;d+=t){const f=i[d],g=i[d+1];f<o&&(o=f),g<l&&(l=g),f>u&&(u=f),g>h&&(h=g)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Yi(s,a,t,o,l,c,0),a}function To(i,e,t,n,r){let s;if(r===hc(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=Da(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Da(a/n|0,i[a],i[a+1],s);return s&&Ei(s,s.next)&&(Zi(s),s=s.next),s}function $n(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ei(t,t.next)||Tt(t.prev,t,t.next)===0)){if(Zi(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Yi(i,e,t,n,r,s,a){if(!i)return;!a&&s&&sc(i,n,r,s);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?Jl(i,n,r,s):Kl(i)){e.push(l.i,i.i,c.i),Zi(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=$l($n(i),e),Yi(i,e,t,n,r,s,2)):a===2&&Ql(i,e,t,n,r,s):Yi($n(i),e,t,n,r,s,1);break}}}function Kl(i){const e=i.prev,t=i,n=i.next;if(Tt(e,t,n)>=0)return!1;const r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(r,s,a),h=Math.min(o,l,c),d=Math.max(r,s,a),f=Math.max(o,l,c);let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&Ni(r,o,s,l,a,c,g.x,g.y)&&Tt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Jl(i,e,t,n){const r=i.prev,s=i,a=i.next;if(Tt(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,u=r.y,h=s.y,d=a.y,f=Math.min(o,l,c),g=Math.min(u,h,d),x=Math.max(o,l,c),m=Math.max(u,h,d),p=Cs(f,g,e,t,n),y=Cs(x,m,e,t,n);let _=i.prevZ,v=i.nextZ;for(;_&&_.z>=p&&v&&v.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==a&&Ni(o,u,l,h,c,d,_.x,_.y)&&Tt(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==a&&Ni(o,u,l,h,c,d,v.x,v.y)&&Tt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==a&&Ni(o,u,l,h,c,d,_.x,_.y)&&Tt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==a&&Ni(o,u,l,h,c,d,v.x,v.y)&&Tt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function $l(i,e){let t=i;do{const n=t.prev,r=t.next.next;!Ei(n,r)&&Ao(n,t,t.next,r)&&ji(n,r)&&ji(r,n)&&(e.push(n.i,t.i,r.i),Zi(t),Zi(t.next),t=i=r),t=t.next}while(t!==i);return $n(t)}function Ql(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lc(a,o)){let l=Ro(a,o);a=$n(a,a.next),l=$n(l,l.next),Yi(a,e,t,n,r,s,0),Yi(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function ec(i,e,t,n){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,c=To(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(oc(c))}r.sort(tc);for(let s=0;s<r.length;s++)t=nc(r[s],t);return t}function tc(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function nc(i,e){const t=ic(i,e);if(!t)return e;const n=Ro(t,i);return $n(n,n.next),$n(t,t.next)}function ic(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,a;if(Ei(i,t))return t;do{if(Ei(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&wo(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){const h=Math.abs(r-t.y)/(n-t.x);ji(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&rc(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function rc(i,e){return Tt(i.prev,i,e.prev)<0&&Tt(e.next,i,i.next)<0}function sc(i,e,t,n){let r=i;do r.z===0&&(r.z=Cs(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,ac(r)}function ac(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function Cs(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function oc(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function wo(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Ni(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&wo(i,e,t,n,r,s,a,o)}function lc(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!cc(i,e)&&(ji(i,e)&&ji(e,i)&&uc(i,e)&&(Tt(i.prev,i,e.prev)||Tt(i,e.prev,e))||Ei(i,e)&&Tt(i.prev,i,i.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ei(i,e){return i.x===e.x&&i.y===e.y}function Ao(i,e,t,n){const r=Mr(Tt(i,e,t)),s=Mr(Tt(i,e,n)),a=Mr(Tt(t,n,i)),o=Mr(Tt(t,n,e));return!!(r!==s&&a!==o||r===0&&_r(i,t,e)||s===0&&_r(i,n,e)||a===0&&_r(t,i,n)||o===0&&_r(t,e,n))}function _r(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Mr(i){return i>0?1:i<0?-1:0}function cc(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ao(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ji(i,e){return Tt(i.prev,i,i.next)<0?Tt(i,e,i.next)>=0&&Tt(i,i.prev,e)>=0:Tt(i,e,i.prev)<0||Tt(i,i.next,e)<0}function uc(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ro(i,e){const t=Ps(i.i,i.x,i.y),n=Ps(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Da(i,e,t,n){const r=Ps(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Zi(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ps(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hc(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}class fc{static triangulate(e,t,n=2){return Zl(e,t,n)}}class Si{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return Si.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];La(e),Ia(n,e);let a=e.length;t.forEach(La);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Ia(n,t[l]);const o=fc.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function La(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ia(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Gr extends zr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Gr(e.radius,e.detail)}}class hn extends yt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,h=e/o,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){const y=p*d-a;for(let _=0;_<c;_++){const v=_*h-s;g.push(v,-y,0),x.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const _=y+c*p,v=y+c*(p+1),P=y+1+c*(p+1),w=y+1+c*p;f.push(_,v,w),f.push(v,P,w)}this.setIndex(f),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hn(e.width,e.height,e.widthSegments,e.heightSegments)}}class ia extends yt{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);const o=[],l=[],c=[],u=[];let h=e;const d=(t-e)/r,f=new H,g=new Ce;for(let x=0;x<=r;x++){for(let m=0;m<=n;m++){const p=s+m/n*a;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let x=0;x<r;x++){const m=x*(n+1);for(let p=0;p<n;p++){const y=p+m,_=y,v=y+n+1,P=y+n+2,w=y+1;o.push(_,v,w),o.push(v,P,w)}}this.setIndex(o),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ia(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Vr extends yt{constructor(e=new na([new Ce(0,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],s=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ze(r,3)),this.setAttribute("normal",new Ze(s,3)),this.setAttribute("uv",new Ze(a,2));function c(u){const h=r.length/3,d=u.extractPoints(t);let f=d.shape;const g=d.holes;Si.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];Si.isClockWise(y)===!0&&(g[m]=y.reverse())}const x=Si.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){const y=f[m];r.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let m=0,p=x.length;m<p;m++){const y=x[m],_=y[0]+h,v=y[1]+h,P=y[2]+h;n.push(_,v,P),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return dc(t,e)}static fromJSON(e,t){const n=[];for(let r=0,s=e.shapes.length;r<s;r++){const a=t[e.shapes[r]];n.push(a)}return new Vr(n,e.curveSegments)}}function dc(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class Qn extends yt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new H,d=new H,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const y=[],_=p/n;let v=0;p===0&&a===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let P=0;P<=t;P++){const w=P/t;h.x=-e*Math.cos(r+w*s)*Math.sin(a+_*o),h.y=e*Math.cos(a+_*o),h.z=e*Math.sin(r+w*s)*Math.sin(a+_*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(w+v,1-_),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const _=u[p][y+1],v=u[p][y],P=u[p+1][y],w=u[p+1][y+1];(p!==0||a>0)&&f.push(_,v,w),(p!==n-1||l<Math.PI)&&f.push(v,P,w)}this.setIndex(f),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Hr extends yt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const a=[],o=[],l=[],c=[],u=new H,h=new H,d=new H;for(let f=0;f<=n;f++)for(let g=0;g<=r;g++){const x=g/r*s,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/r),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=r;g++){const x=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,p=(r+1)*(f-1)+g,y=(r+1)*f+g;a.push(x,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(l,3)),this.setAttribute("uv",new Ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Co extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Tn extends Bn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ve(16777215),this.specular=new Ve(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class gn extends Bn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Po extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Do extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Cr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Lo{constructor(e,t,n){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Io=new Lo;class Wr{constructor(e){this.manager=e!==void 0?e:Io,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Wr.DEFAULT_MATERIAL_NAME="__DEFAULT";const vi=new WeakMap;class Uo extends Wr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Cr.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let h=vi.get(a);h===void 0&&(h=[],vi.set(a,h)),h.push({onLoad:t,onError:r})}return a}const o=Xi("img");function l(){u(),t&&t(this);const h=vi.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}vi.delete(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),Cr.remove(`image:${e}`);const d=vi.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(h)}vi.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Cr.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class Fo extends Wr{constructor(e){super(e)}load(e,t,n,r){const s=new Bt,a=new Uo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class ra extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class No extends ra{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const _s=new ht,Ua=new H,Fa=new H;class pc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Ua.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ua),Fa.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fa),t.updateMatrixWorld(),_s.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_s,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_s)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Ki extends Vs{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class mc extends pc{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sa extends ra{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new mc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Bo extends yt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Oo extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Na(i,e,t,n){const r=gc(n);switch(t){case 1021:return i*e;case 1028:return i*e/r.components*r.byteLength;case 1029:return i*e/r.components*r.byteLength;case 1030:return i*e*2/r.components*r.byteLength;case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case 1023:return i*e*4/r.components*r.byteLength;case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 37496:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gc(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function zo(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function vc(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var xc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_c=`#ifdef USE_ALPHAHASH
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
#endif`,Mc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ec=`#ifdef USE_AOMAP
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
#endif`,Tc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wc=`#ifdef USE_BATCHING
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
#endif`,Ac=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dc=`#ifdef USE_IRIDESCENCE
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
#endif`,Lc=`#ifdef USE_BUMPMAP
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
#endif`,Ic=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Uc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Oc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gc=`#define PI 3.141592653589793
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
} // validated`,Vc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hc=`vec3 transformedNormal = objectNormal;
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
#endif`,Wc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kc=`#ifdef USE_ENVMAP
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
#endif`,Jc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$c=`#ifdef USE_ENVMAP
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
#endif`,Qc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eu=`#ifdef USE_ENVMAP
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
#endif`,tu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,iu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ru=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,su=`#ifdef USE_GRADIENTMAP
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
}`,au=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ou=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cu=`uniform bool receiveShadow;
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
#endif`,uu=`#ifdef USE_ENVMAP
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
#endif`,hu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,du=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mu=`PhysicalMaterial material;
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
#endif`,gu=`struct PhysicalMaterial {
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
}`,vu=`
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
#endif`,xu=`#if defined( RE_IndirectDiffuse )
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
#endif`,_u=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Su=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Eu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Au=`#if defined( USE_POINTS_UV )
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
#endif`,Ru=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Du=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iu=`#ifdef USE_MORPHTARGETS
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
#endif`,Uu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ou=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ku=`#ifdef USE_NORMALMAP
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
#endif`,Gu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ju=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ku=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ju=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$u=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,th=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nh=`float getShadowMask() {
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
}`,ih=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rh=`#ifdef USE_SKINNING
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
#endif`,sh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ah=`#ifdef USE_SKINNING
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
#endif`,oh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ch=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hh=`#ifdef USE_TRANSMISSION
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
#endif`,fh=`#ifdef USE_TRANSMISSION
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
#endif`,dh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ph=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xh=`uniform sampler2D t2D;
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
}`,_h=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mh=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bh=`#include <common>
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
}`,Eh=`#if DEPTH_PACKING == 3200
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
}`,Th=`#define DISTANCE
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
}`,wh=`#define DISTANCE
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
}`,Ah=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ch=`uniform float scale;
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
}`,Ph=`uniform vec3 diffuse;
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
}`,Dh=`#include <common>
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
}`,Lh=`uniform vec3 diffuse;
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
}`,Ih=`#define LAMBERT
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
}`,Uh=`#define LAMBERT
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
}`,Fh=`#define MATCAP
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
}`,Nh=`#define MATCAP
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
}`,Bh=`#define NORMAL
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
}`,Oh=`#define NORMAL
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
}`,zh=`#define PHONG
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
}`,kh=`#define PHONG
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
}`,Gh=`#define STANDARD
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
}`,Vh=`#define STANDARD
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
}`,Hh=`#define TOON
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
}`,Wh=`#define TOON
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
}`,Xh=`uniform float size;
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
}`,qh=`uniform vec3 diffuse;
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
}`,Yh=`#include <common>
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
}`,jh=`uniform vec3 color;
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
}`,Zh=`uniform float rotation;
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
}`,Kh=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:xc,alphahash_pars_fragment:_c,alphamap_fragment:Mc,alphamap_pars_fragment:yc,alphatest_fragment:Sc,alphatest_pars_fragment:bc,aomap_fragment:Ec,aomap_pars_fragment:Tc,batching_pars_vertex:wc,batching_vertex:Ac,begin_vertex:Rc,beginnormal_vertex:Cc,bsdfs:Pc,iridescence_fragment:Dc,bumpmap_pars_fragment:Lc,clipping_planes_fragment:Ic,clipping_planes_pars_fragment:Uc,clipping_planes_pars_vertex:Fc,clipping_planes_vertex:Nc,color_fragment:Bc,color_pars_fragment:Oc,color_pars_vertex:zc,color_vertex:kc,common:Gc,cube_uv_reflection_fragment:Vc,defaultnormal_vertex:Hc,displacementmap_pars_vertex:Wc,displacementmap_vertex:Xc,emissivemap_fragment:qc,emissivemap_pars_fragment:Yc,colorspace_fragment:jc,colorspace_pars_fragment:Zc,envmap_fragment:Kc,envmap_common_pars_fragment:Jc,envmap_pars_fragment:$c,envmap_pars_vertex:Qc,envmap_physical_pars_fragment:uu,envmap_vertex:eu,fog_vertex:tu,fog_pars_vertex:nu,fog_fragment:iu,fog_pars_fragment:ru,gradientmap_pars_fragment:su,lightmap_pars_fragment:au,lights_lambert_fragment:ou,lights_lambert_pars_fragment:lu,lights_pars_begin:cu,lights_toon_fragment:hu,lights_toon_pars_fragment:fu,lights_phong_fragment:du,lights_phong_pars_fragment:pu,lights_physical_fragment:mu,lights_physical_pars_fragment:gu,lights_fragment_begin:vu,lights_fragment_maps:xu,lights_fragment_end:_u,logdepthbuf_fragment:Mu,logdepthbuf_pars_fragment:yu,logdepthbuf_pars_vertex:Su,logdepthbuf_vertex:bu,map_fragment:Eu,map_pars_fragment:Tu,map_particle_fragment:wu,map_particle_pars_fragment:Au,metalnessmap_fragment:Ru,metalnessmap_pars_fragment:Cu,morphinstance_vertex:Pu,morphcolor_vertex:Du,morphnormal_vertex:Lu,morphtarget_pars_vertex:Iu,morphtarget_vertex:Uu,normal_fragment_begin:Fu,normal_fragment_maps:Nu,normal_pars_fragment:Bu,normal_pars_vertex:Ou,normal_vertex:zu,normalmap_pars_fragment:ku,clearcoat_normal_fragment_begin:Gu,clearcoat_normal_fragment_maps:Vu,clearcoat_pars_fragment:Hu,iridescence_pars_fragment:Wu,opaque_fragment:Xu,packing:qu,premultiplied_alpha_fragment:Yu,project_vertex:ju,dithering_fragment:Zu,dithering_pars_fragment:Ku,roughnessmap_fragment:Ju,roughnessmap_pars_fragment:$u,shadowmap_pars_fragment:Qu,shadowmap_pars_vertex:eh,shadowmap_vertex:th,shadowmask_pars_fragment:nh,skinbase_vertex:ih,skinning_pars_vertex:rh,skinning_vertex:sh,skinnormal_vertex:ah,specularmap_fragment:oh,specularmap_pars_fragment:lh,tonemapping_fragment:ch,tonemapping_pars_fragment:uh,transmission_fragment:hh,transmission_pars_fragment:fh,uv_pars_fragment:dh,uv_pars_vertex:ph,uv_vertex:mh,worldpos_vertex:gh,background_vert:vh,background_frag:xh,backgroundCube_vert:_h,backgroundCube_frag:Mh,cube_vert:yh,cube_frag:Sh,depth_vert:bh,depth_frag:Eh,distanceRGBA_vert:Th,distanceRGBA_frag:wh,equirect_vert:Ah,equirect_frag:Rh,linedashed_vert:Ch,linedashed_frag:Ph,meshbasic_vert:Dh,meshbasic_frag:Lh,meshlambert_vert:Ih,meshlambert_frag:Uh,meshmatcap_vert:Fh,meshmatcap_frag:Nh,meshnormal_vert:Bh,meshnormal_frag:Oh,meshphong_vert:zh,meshphong_frag:kh,meshphysical_vert:Gh,meshphysical_frag:Vh,meshtoon_vert:Hh,meshtoon_frag:Wh,points_vert:Xh,points_frag:qh,shadow_vert:Yh,shadow_frag:jh,sprite_vert:Zh,sprite_frag:Kh},Ee={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},cn={basic:{uniforms:Xt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Xt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Xt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Xt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Xt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Xt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Xt([Ee.points,Ee.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Xt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Xt([Ee.common,Ee.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Xt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Xt([Ee.sprite,Ee.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Xt([Ee.common,Ee.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Xt([Ee.lights,Ee.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};cn.physical={uniforms:Xt([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const yr={r:0,b:0,g:0},Wn=new Vt,Jh=new ht;function $h(i,e,t,n,r,s,a){const o=new Ve(0);let l=s===!0?0:1,c,u,h=null,d=0,f=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1;const P=g(_);P===null?p(o,l):P&&P.isColor&&(p(P,1),v=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,v){const P=g(v);P&&(P.isCubeTexture||P.mapping===306)?(u===void 0&&(u=new Rt(new On(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:bi(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Wn.copy(v.backgroundRotation),Wn.x*=-1,Wn.y*=-1,Wn.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Wn.y*=-1,Wn.z*=-1),u.material.uniforms.envMap.value=P,u.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Jh.makeRotationFromEuler(Wn)),u.material.toneMapped=ot.getTransfer(P.colorSpace)!==ft,(h!==P||d!==P.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=P,d=P.version,f=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new Rt(new hn(2,2),new en({name:"BackgroundMaterial",uniforms:bi(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ot.getTransfer(P.colorSpace)!==ft,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(h!==P||d!==P.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=P,d=P.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(yr,xo(i)),n.buffers.color.setClear(yr.r,yr.g,yr.b,v,a)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:x,addToRenderList:m,dispose:y}}function Qh(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,a=!1;function o(b,F,B,S,M){let R=!1;const A=h(S,B,F);s!==A&&(s=A,c(s.object)),R=f(b,S,B,M),R&&g(b,S,B,M),M!==null&&e.update(M,i.ELEMENT_ARRAY_BUFFER),(R||a)&&(a=!1,v(b,F,B,S),M!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,F,B){const S=B.wireframe===!0;let M=n[b.id];M===void 0&&(M={},n[b.id]=M);let R=M[F.id];R===void 0&&(R={},M[F.id]=R);let A=R[S];return A===void 0&&(A=d(l()),R[S]=A),A}function d(b){const F=[],B=[],S=[];for(let M=0;M<t;M++)F[M]=0,B[M]=0,S[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:B,attributeDivisors:S,object:b,attributes:{},index:null}}function f(b,F,B,S){const M=s.attributes,R=F.attributes;let A=0;const N=B.getAttributes();for(const U in N)if(N[U].location>=0){const X=M[U];let ee=R[U];if(ee===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(ee=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(ee=b.instanceColor)),X===void 0||X.attribute!==ee||ee&&X.data!==ee.data)return!0;A++}return s.attributesNum!==A||s.index!==S}function g(b,F,B,S){const M={},R=F.attributes;let A=0;const N=B.getAttributes();for(const U in N)if(N[U].location>=0){let X=R[U];X===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(X=b.instanceColor));const ee={};ee.attribute=X,X&&X.data&&(ee.data=X.data),M[U]=ee,A++}s.attributes=M,s.attributesNum=A,s.index=S}function x(){const b=s.newAttributes;for(let F=0,B=b.length;F<B;F++)b[F]=0}function m(b){p(b,0)}function p(b,F){const B=s.newAttributes,S=s.enabledAttributes,M=s.attributeDivisors;B[b]=1,S[b]===0&&(i.enableVertexAttribArray(b),S[b]=1),M[b]!==F&&(i.vertexAttribDivisor(b,F),M[b]=F)}function y(){const b=s.newAttributes,F=s.enabledAttributes;for(let B=0,S=F.length;B<S;B++)F[B]!==b[B]&&(i.disableVertexAttribArray(B),F[B]=0)}function _(b,F,B,S,M,R,A){A===!0?i.vertexAttribIPointer(b,F,B,M,R):i.vertexAttribPointer(b,F,B,S,M,R)}function v(b,F,B,S){x();const M=S.attributes,R=B.getAttributes(),A=F.defaultAttributeValues;for(const N in R){const U=R[N];if(U.location>=0){let z=M[N];if(z===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(z=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(z=b.instanceColor)),z!==void 0){const X=z.normalized,ee=z.itemSize,Y=e.get(z);if(Y===void 0)continue;const se=Y.buffer,ce=Y.type,_e=Y.bytesPerElement,V=ce===i.INT||ce===i.UNSIGNED_INT||z.gpuType===1013;if(z.isInterleavedBufferAttribute){const G=z.data,k=G.stride,q=z.offset;if(G.isInstancedInterleavedBuffer){for(let j=0;j<U.locationSize;j++)p(U.location+j,G.meshPerAttribute);b.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let j=0;j<U.locationSize;j++)m(U.location+j);i.bindBuffer(i.ARRAY_BUFFER,se);for(let j=0;j<U.locationSize;j++)_(U.location+j,ee/U.locationSize,ce,X,k*_e,(q+ee/U.locationSize*j)*_e,V)}else{if(z.isInstancedBufferAttribute){for(let G=0;G<U.locationSize;G++)p(U.location+G,z.meshPerAttribute);b.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let G=0;G<U.locationSize;G++)m(U.location+G);i.bindBuffer(i.ARRAY_BUFFER,se);for(let G=0;G<U.locationSize;G++)_(U.location+G,ee/U.locationSize,ce,X,ee*_e,ee/U.locationSize*G*_e,V)}}else if(A!==void 0){const X=A[N];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(U.location,X);break;case 3:i.vertexAttrib3fv(U.location,X);break;case 4:i.vertexAttrib4fv(U.location,X);break;default:i.vertexAttrib1fv(U.location,X)}}}}y()}function P(){C();for(const b in n){const F=n[b];for(const B in F){const S=F[B];for(const M in S)u(S[M].object),delete S[M];delete F[B]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;const F=n[b.id];for(const B in F){const S=F[B];for(const M in S)u(S[M].object),delete S[M];delete F[B]}delete n[b.id]}function T(b){for(const F in n){const B=n[F];if(B[b.id]===void 0)continue;const S=B[b.id];for(const M in S)u(S[M].object),delete S[M];delete B[b.id]}}function C(){E(),a=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function ef(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function tf(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(T){return!(T!==1023&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const C=T===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==1009&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==1015&&!C)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:P,maxSamples:w}}function nf(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new En,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||r;return r=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{const y=s?0:n,_=y*4;let v=p.clippingState||null;l.value=v,v=u(g,d,_,f);for(let P=0;P!==_;++P)v[P]=t[P];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){const x=h!==null?h.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=f;_!==x;++_,v+=4)a.copy(h[_]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function rf(i){let e=new WeakMap;function t(a,o){return o===303?a.mapping=301:o===304&&(a.mapping=302),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===303||o===304)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Xs(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const _i=4,Ba=[.125,.215,.35,.446,.526,.582],Yn=20,Ms=new Ki,Oa=new Ve;let ys=null,Ss=0,bs=0,Es=!1;const qn=(1+Math.sqrt(5))/2,xi=1/qn,za=[new H(-qn,xi,0),new H(qn,xi,0),new H(-xi,0,qn),new H(xi,0,qn),new H(0,qn,-xi),new H(0,qn,xi),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],sf=new H;class Ds{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=sf}=s;ys=this._renderer.getRenderTarget(),Ss=this._renderer.getActiveCubeFace(),bs=this._renderer.getActiveMipmapLevel(),Es=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Va(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ga(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ys,Ss,bs),this._renderer.xr.enabled=Es,e.scissorTest=!1,Sr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ys=this._renderer.getRenderTarget(),Ss=this._renderer.getActiveCubeFace(),bs=this._renderer.getActiveMipmapLevel(),Es=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:Jn,depthBuffer:!1},r=ka(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ka(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=af(s)),this._blurMaterial=of(s,e,t)}return r}_compileMaterial(e){const t=new Rt(this._lodPlanes[0],e);this._renderer.compile(t,Ms)}_sceneToCubeUV(e,t,n,r,s){const l=new Yt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Oa),h.toneMapping=0,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const x=new Un({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),m=new Rt(new On,x);let p=!1;const y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,p=!0):(x.color.copy(Oa),p=!0);for(let _=0;_<6;_++){const v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[_],s.y,s.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[_],s.z)):(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[_]));const P=this._cubeSize;Sr(r,v*P,_>2?P:0,P,P),h.setRenderTarget(r),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Va()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ga());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Rt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Sr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ms)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=za[(r-s-1)%za.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Rt(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Yn-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):Yn;m>Yn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yn}`);const p=[];let y=0;for(let T=0;T<Yn;++T){const C=T/x,E=Math.exp(-C*C/2);p.push(E),T===0?y+=E:T<m&&(y+=2*E)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;const v=this._sizeLods[r],P=3*v*(r>_-_i?r-_+_i:0),w=4*(this._cubeSize-v);Sr(t,P,w,3*v,2*v),l.setRenderTarget(t),l.render(h,Ms)}}function af(i){const e=[],t=[],n=[];let r=i;const s=i-_i+1+Ba.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>i-_i?l=Ba[a-i+_i-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),_=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let w=0;w<f;w++){const T=w%3*2/3-1,C=w>2?0:-1,E=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];y.set(E,x*g*w),_.set(d,m*g*w);const b=[w,w,w,w,w,w];v.set(b,p*g*w)}const P=new yt;P.setAttribute("position",new Gt(y,x)),P.setAttribute("uv",new Gt(_,m)),P.setAttribute("faceIndex",new Gt(v,p)),e.push(P),r>_i&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ka(i,e,t){const n=new jt(i,e,t);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sr(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function of(i,e,t){const n=new Float32Array(Yn),r=new H(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:Yn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:aa(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ga(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:aa(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Va(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:aa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function aa(){return`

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
	`}function lf(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===303||l===304,u=l===301||l===302;if(c||u){let h=e.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Ds(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return c&&f&&f.height>0||u&&f&&r(f)?(t===null&&(t=new Ds(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function cf(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&qi("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function uf(i,e,t,n){const r={},s=new WeakMap;function a(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(h){const d=[],f=h.index,g=h.attributes.position;let x=0;if(f!==null){const y=f.array;x=f.version;for(let _=0,v=y.length;_<v;_+=3){const P=y[_+0],w=y[_+1],T=y[_+2];d.push(P,w,w,T,T,P)}}else if(g!==void 0){const y=g.array;x=g.version;for(let _=0,v=y.length/3-1;_<v;_+=3){const P=_+0,w=_+1,T=_+2;d.push(P,w,w,T,T,P)}}else return;const m=new(uo(d)?ks:zs)(d,1);m.version=x;const p=s.get(h);p&&e.remove(p),s.set(h,m)}function u(h){const d=s.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function hf(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,s,d*a),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,d*a,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*x[y];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function ff(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function df(i,e,t){const n=new WeakMap,r=new Mt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let E=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let _=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=o.attributes.position.count*_,P=1;v>e.maxTextureSize&&(P=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const w=new Float32Array(v*P*4*h),T=new Bs(w,v,P,h);T.type=1015,T.needsUpdate=!0;const C=_*4;for(let b=0;b<h;b++){const F=m[b],B=p[b],S=y[b],M=v*P*4*b;for(let R=0;R<F.count;R++){const A=R*C;f===!0&&(r.fromBufferAttribute(F,R),w[M+A+0]=r.x,w[M+A+1]=r.y,w[M+A+2]=r.z,w[M+A+3]=0),g===!0&&(r.fromBufferAttribute(B,R),w[M+A+4]=r.x,w[M+A+5]=r.y,w[M+A+6]=r.z,w[M+A+7]=0),x===!0&&(r.fromBufferAttribute(S,R),w[M+A+8]=r.x,w[M+A+9]=r.y,w[M+A+10]=r.z,w[M+A+11]=S.itemSize===4?r.w:1)}}d={count:h,texture:T,size:new Ce(v,P)},n.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function pf(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const ko=new Bt,Ha=new Br(1,1),Go=new Bs,Vo=new mo,Ho=new Ws,Wa=[],Xa=[],qa=new Float32Array(16),Ya=new Float32Array(9),ja=new Float32Array(4);function Ai(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Wa[r];if(s===void 0&&(s=new Float32Array(r),Wa[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xr(i,e){let t=Xa[e];t===void 0&&(t=new Int32Array(e),Xa[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function mf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function gf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function vf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function xf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function _f(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;ja.set(n),i.uniformMatrix2fv(this.addr,!1,ja),It(t,n)}}function Mf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;Ya.set(n),i.uniformMatrix3fv(this.addr,!1,Ya),It(t,n)}}function yf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;qa.set(n),i.uniformMatrix4fv(this.addr,!1,qa),It(t,n)}}function Sf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function bf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function Ef(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function Tf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function wf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Af(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function Rf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function Cf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function Pf(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Ha.compareFunction=515,s=Ha):s=ko,t.setTexture2D(e||s,r)}function Df(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Vo,r)}function Lf(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Ho,r)}function If(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Go,r)}function Uf(i){switch(i){case 5126:return mf;case 35664:return gf;case 35665:return vf;case 35666:return xf;case 35674:return _f;case 35675:return Mf;case 35676:return yf;case 5124:case 35670:return Sf;case 35667:case 35671:return bf;case 35668:case 35672:return Ef;case 35669:case 35673:return Tf;case 5125:return wf;case 36294:return Af;case 36295:return Rf;case 36296:return Cf;case 35678:case 36198:case 36298:case 36306:case 35682:return Pf;case 35679:case 36299:case 36307:return Df;case 35680:case 36300:case 36308:case 36293:return Lf;case 36289:case 36303:case 36311:case 36292:return If}}function Ff(i,e){i.uniform1fv(this.addr,e)}function Nf(i,e){const t=Ai(e,this.size,2);i.uniform2fv(this.addr,t)}function Bf(i,e){const t=Ai(e,this.size,3);i.uniform3fv(this.addr,t)}function Of(i,e){const t=Ai(e,this.size,4);i.uniform4fv(this.addr,t)}function zf(i,e){const t=Ai(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function kf(i,e){const t=Ai(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Gf(i,e){const t=Ai(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Vf(i,e){i.uniform1iv(this.addr,e)}function Hf(i,e){i.uniform2iv(this.addr,e)}function Wf(i,e){i.uniform3iv(this.addr,e)}function Xf(i,e){i.uniform4iv(this.addr,e)}function qf(i,e){i.uniform1uiv(this.addr,e)}function Yf(i,e){i.uniform2uiv(this.addr,e)}function jf(i,e){i.uniform3uiv(this.addr,e)}function Zf(i,e){i.uniform4uiv(this.addr,e)}function Kf(i,e,t){const n=this.cache,r=e.length,s=Xr(t,r);Lt(n,s)||(i.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||ko,s[a])}function Jf(i,e,t){const n=this.cache,r=e.length,s=Xr(t,r);Lt(n,s)||(i.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Vo,s[a])}function $f(i,e,t){const n=this.cache,r=e.length,s=Xr(t,r);Lt(n,s)||(i.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Ho,s[a])}function Qf(i,e,t){const n=this.cache,r=e.length,s=Xr(t,r);Lt(n,s)||(i.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Go,s[a])}function ed(i){switch(i){case 5126:return Ff;case 35664:return Nf;case 35665:return Bf;case 35666:return Of;case 35674:return zf;case 35675:return kf;case 35676:return Gf;case 5124:case 35670:return Vf;case 35667:case 35671:return Hf;case 35668:case 35672:return Wf;case 35669:case 35673:return Xf;case 5125:return qf;case 36294:return Yf;case 36295:return jf;case 36296:return Zf;case 35678:case 36198:case 36298:case 36306:case 35682:return Kf;case 35679:case 36299:case 36307:return Jf;case 35680:case 36300:case 36308:case 36293:return $f;case 36289:case 36303:case 36311:case 36292:return Qf}}class td{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Uf(t.type)}}class nd{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ed(t.type)}}class id{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const Ts=/(\w+)(\])?(\[|\.)?/g;function Za(i,e){i.seq.push(e),i.map[e.id]=e}function rd(i,e,t){const n=i.name,r=n.length;for(Ts.lastIndex=0;;){const s=Ts.exec(n),a=Ts.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Za(t,c===void 0?new td(o,i,e):new nd(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new id(o),Za(t,h)),t=h}}}class Pr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);rd(s,a,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function Ka(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const sd=37297;let ad=0;function od(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Ja=new $e;function ld(i){ot._getMatrix(Ja,ot.workingColorSpace,i);const e=`mat3( ${Ja.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case Hi:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $a(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+od(i.getShaderSource(e),o)}else return s}function cd(i,e){const t=ld(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ud(i,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const br=new H;function hd(){ot.getLuminanceCoefficients(br);const i=br.x.toFixed(4),e=br.y.toFixed(4),t=br.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fd(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bi).join(`
`)}function dd(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function pd(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Bi(i){return i!==""}function Qa(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function eo(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const md=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ls(i){return i.replace(md,vd)}const gd=new Map;function vd(i,e){let t=Je[e];if(t===void 0){const n=gd.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ls(t)}const xd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function to(i){return i.replace(xd,_d)}function _d(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function no(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Md(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===1?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===2?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===3&&(e="SHADOWMAP_TYPE_VSM"),e}function yd(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case 301:case 302:e="ENVMAP_TYPE_CUBE";break;case 306:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Sd(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===302&&(e="ENVMAP_MODE_REFRACTION"),e}function bd(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case 0:e="ENVMAP_BLENDING_MULTIPLY";break;case 1:e="ENVMAP_BLENDING_MIX";break;case 2:e="ENVMAP_BLENDING_ADD";break}return e}function Ed(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Td(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Md(t),c=yd(t),u=Sd(t),h=bd(t),d=Ed(t),f=fd(t),g=dd(s),x=r.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Bi).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Bi).join(`
`),p.length>0&&(p+=`
`)):(m=[no(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bi).join(`
`),p=[no(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Je.tonemapping_pars_fragment:"",t.toneMapping!==0?ud("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,cd("linearToOutputTexel",t.outputColorSpace),hd(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bi).join(`
`)),a=Ls(a),a=Qa(a,t),a=eo(a,t),o=Ls(o),o=Qa(o,t),o=eo(o,t),a=to(a),o=to(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ws?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ws?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=y+m+a,v=y+p+o,P=Ka(r,r.VERTEX_SHADER,_),w=Ka(r,r.FRAGMENT_SHADER,v);r.attachShader(x,P),r.attachShader(x,w),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function T(F){if(i.debug.checkShaderErrors){const B=r.getProgramInfoLog(x)||"",S=r.getShaderInfoLog(P)||"",M=r.getShaderInfoLog(w)||"",R=B.trim(),A=S.trim(),N=M.trim();let U=!0,z=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,P,w);else{const X=$a(r,P,"vertex"),ee=$a(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+R+`
`+X+`
`+ee)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(A===""||N==="")&&(z=!1);z&&(F.diagnostics={runnable:U,programLog:R,vertexShader:{log:A,prefix:m},fragmentShader:{log:N,prefix:p}})}r.deleteShader(P),r.deleteShader(w),C=new Pr(r,x),E=pd(r,x)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,sd)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ad++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=w,this}let wd=0;class Ad{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Rd(e),t.set(e,n)),n}}class Rd{constructor(e){this.id=wd++,this.code=e,this.usedTimes=0}}function Cd(i,e,t,n,r,s,a){const o=new Os,l=new Ad,c=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,b,F,B,S){const M=B.fog,R=S.geometry,A=E.isMeshStandardMaterial?B.environment:null,N=(E.isMeshStandardMaterial?t:e).get(E.envMap||A),U=N&&N.mapping===306?N.image.height:null,z=g[E.type];E.precision!==null&&(f=r.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const X=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,ee=X!==void 0?X.length:0;let Y=0;R.morphAttributes.position!==void 0&&(Y=1),R.morphAttributes.normal!==void 0&&(Y=2),R.morphAttributes.color!==void 0&&(Y=3);let se,ce,_e,V;if(z){const Q=cn[z];se=Q.vertexShader,ce=Q.fragmentShader}else se=E.vertexShader,ce=E.fragmentShader,l.update(E),_e=l.getVertexShaderID(E),V=l.getFragmentShaderID(E);const G=i.getRenderTarget(),k=i.state.buffers.depth.getReversed(),q=S.isInstancedMesh===!0,j=S.isBatchedMesh===!0,ye=!!E.map,Pe=!!E.matcap,I=!!N,ue=!!E.aoMap,ge=!!E.lightMap,Se=!!E.bumpMap,fe=!!E.normalMap,be=!!E.displacementMap,he=!!E.emissiveMap,Ue=!!E.metalnessMap,Ke=!!E.roughnessMap,ke=E.anisotropy>0,O=E.clearcoat>0,D=E.dispersion>0,$=E.iridescence>0,re=E.sheen>0,le=E.transmission>0,ie=ke&&!!E.anisotropyMap,Fe=O&&!!E.clearcoatMap,xe=O&&!!E.clearcoatNormalMap,Ne=O&&!!E.clearcoatRoughnessMap,De=$&&!!E.iridescenceMap,me=$&&!!E.iridescenceThicknessMap,we=re&&!!E.sheenColorMap,He=re&&!!E.sheenRoughnessMap,ze=!!E.specularMap,Te=!!E.specularColorMap,je=!!E.specularIntensityMap,W=le&&!!E.transmissionMap,de=le&&!!E.thicknessMap,Me=!!E.gradientMap,Le=!!E.alphaMap,pe=E.alphaTest>0,oe=!!E.alphaHash,Be=!!E.extensions;let Ye=0;E.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ye=i.toneMapping);const K={shaderID:z,shaderType:E.type,shaderName:E.name,vertexShader:se,fragmentShader:ce,defines:E.defines,customVertexShaderID:_e,customFragmentShaderID:V,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:j,batchingColor:j&&S._colorsTexture!==null,instancing:q,instancingColor:q&&S.instanceColor!==null,instancingMorph:q&&S.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Jn,alphaToCoverage:!!E.alphaToCoverage,map:ye,matcap:Pe,envMap:I,envMapMode:I&&N.mapping,envMapCubeUVHeight:U,aoMap:ue,lightMap:ge,bumpMap:Se,normalMap:fe,displacementMap:d&&be,emissiveMap:he,normalMapObjectSpace:fe&&E.normalMapType===1,normalMapTangentSpace:fe&&E.normalMapType===0,metalnessMap:Ue,roughnessMap:Ke,anisotropy:ke,anisotropyMap:ie,clearcoat:O,clearcoatMap:Fe,clearcoatNormalMap:xe,clearcoatRoughnessMap:Ne,dispersion:D,iridescence:$,iridescenceMap:De,iridescenceThicknessMap:me,sheen:re,sheenColorMap:we,sheenRoughnessMap:He,specularMap:ze,specularColorMap:Te,specularIntensityMap:je,transmission:le,transmissionMap:W,thicknessMap:de,gradientMap:Me,opaque:E.transparent===!1&&E.blending===1&&E.alphaToCoverage===!1,alphaMap:Le,alphaTest:pe,alphaHash:oe,combine:E.combine,mapUv:ye&&x(E.map.channel),aoMapUv:ue&&x(E.aoMap.channel),lightMapUv:ge&&x(E.lightMap.channel),bumpMapUv:Se&&x(E.bumpMap.channel),normalMapUv:fe&&x(E.normalMap.channel),displacementMapUv:be&&x(E.displacementMap.channel),emissiveMapUv:he&&x(E.emissiveMap.channel),metalnessMapUv:Ue&&x(E.metalnessMap.channel),roughnessMapUv:Ke&&x(E.roughnessMap.channel),anisotropyMapUv:ie&&x(E.anisotropyMap.channel),clearcoatMapUv:Fe&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:xe&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:me&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:we&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:He&&x(E.sheenRoughnessMap.channel),specularMapUv:ze&&x(E.specularMap.channel),specularColorMapUv:Te&&x(E.specularColorMap.channel),specularIntensityMapUv:je&&x(E.specularIntensityMap.channel),transmissionMapUv:W&&x(E.transmissionMap.channel),thicknessMapUv:de&&x(E.thicknessMap.channel),alphaMapUv:Le&&x(E.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(fe||ke),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!R.attributes.uv&&(ye||Le),fog:!!M,useFog:E.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:k,skinning:S.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:Y,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ye,decodeVideoTexture:ye&&E.map.isVideoTexture===!0&&ot.getTransfer(E.map.colorSpace)===ft,decodeVideoTextureEmissive:he&&E.emissiveMap.isVideoTexture===!0&&ot.getTransfer(E.emissiveMap.colorSpace)===ft,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===2,flipSided:E.side===1,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Be&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&E.extensions.multiDraw===!0||j)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return K.vertexUv1s=c.has(1),K.vertexUv2s=c.has(2),K.vertexUv3s=c.has(3),c.clear(),K}function p(E){const b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(const F in E.defines)b.push(F),b.push(E.defines[F]);return E.isRawShaderMaterial===!1&&(y(b,E),_(b,E),b.push(i.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function y(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function _(E,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),E.push(o.mask)}function v(E){const b=g[E.type];let F;if(b){const B=cn[b];F=Gs.clone(B.uniforms)}else F=E.uniforms;return F}function P(E,b){let F;for(let B=0,S=u.length;B<S;B++){const M=u[B];if(M.cacheKey===b){F=M,++F.usedTimes;break}}return F===void 0&&(F=new Td(i,b,E,s),u.push(F)),F}function w(E){if(--E.usedTimes===0){const b=u.indexOf(E);u[b]=u[u.length-1],u.pop(),E.destroy()}}function T(E){l.remove(E)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:P,releaseProgram:w,releaseShaderCache:T,programs:u,dispose:C}}function Pd(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Dd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function io(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ro(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h,d,f,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function o(h,d,f,g,x,m){const p=a(h,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(h,d,f,g,x,m){const p=a(h,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||Dd),n.length>1&&n.sort(d||io),r.length>1&&r.sort(d||io)}function u(){for(let h=e,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function Ld(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new ro,i.set(n,[a])):r>=s.length?(a=new ro,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Id(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Ve};break;case"SpotLight":t={position:new H,direction:new H,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function Ud(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Fd=0;function Nd(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Bd(i){const e=new Id,t=Ud(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);const r=new H,s=new ht,a=new ht;function o(c){let u=0,h=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,_=0,v=0,P=0,w=0,T=0;c.sort(Nd);for(let E=0,b=c.length;E<b;E++){const F=c[E],B=F.color,S=F.intensity,M=F.distance,R=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)u+=B.r*S,h+=B.g*S,d+=B.b*S;else if(F.isLightProbe){for(let A=0;A<9;A++)n.probe[A].addScaledVector(F.sh.coefficients[A],S);T++}else if(F.isDirectionalLight){const A=e.get(F);if(A.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const N=F.shadow,U=t.get(F);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize=N.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=R,n.directionalShadowMatrix[f]=F.shadow.matrix,y++}n.directional[f]=A,f++}else if(F.isSpotLight){const A=e.get(F);A.position.setFromMatrixPosition(F.matrixWorld),A.color.copy(B).multiplyScalar(S),A.distance=M,A.coneCos=Math.cos(F.angle),A.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),A.decay=F.decay,n.spot[x]=A;const N=F.shadow;if(F.map&&(n.spotLightMap[P]=F.map,P++,N.updateMatrices(F),F.castShadow&&w++),n.spotLightMatrix[x]=N.matrix,F.castShadow){const U=t.get(F);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize=N.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=R,v++}x++}else if(F.isRectAreaLight){const A=e.get(F);A.color.copy(B).multiplyScalar(S),A.halfWidth.set(F.width*.5,0,0),A.halfHeight.set(0,F.height*.5,0),n.rectArea[m]=A,m++}else if(F.isPointLight){const A=e.get(F);if(A.color.copy(F.color).multiplyScalar(F.intensity),A.distance=F.distance,A.decay=F.decay,F.castShadow){const N=F.shadow,U=t.get(F);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize=N.mapSize,U.shadowCameraNear=N.camera.near,U.shadowCameraFar=N.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=R,n.pointShadowMatrix[g]=F.shadow.matrix,_++}n.point[g]=A,g++}else if(F.isHemisphereLight){const A=e.get(F);A.skyColor.copy(F.color).multiplyScalar(S),A.groundColor.copy(F.groundColor).multiplyScalar(S),n.hemi[p]=A,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==_||C.numSpotShadows!==v||C.numSpotMaps!==P||C.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+P-w,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,C.directionalLength=f,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=_,C.numSpotShadows=v,C.numSpotMaps=P,C.numLightProbes=T,n.version=Fd++)}function l(c,u){let h=0,d=0,f=0,g=0,x=0;const m=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const _=c[p];if(_.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(_.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),f++}else if(_.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),a.identity(),s.copy(_.matrixWorld),s.premultiply(m),a.extractRotation(s),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function so(i){const e=new Bd(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Od(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new so(i),e.set(r,[o])):s>=a.length?(o=new so(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const zd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kd=`uniform sampler2D shadow_pass;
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
}`;function Gd(i,e,t){let n=new Nr;const r=new Ce,s=new Ce,a=new Mt,o=new Po({depthPacking:3201}),l=new Do,c={},u=t.maxTextureSize,h={0:1,1:0,2:2},d=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:zd,fragmentShader:kd}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new yt;g.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Rt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let p=this.type;this.render=function(w,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const E=i.getRenderTarget(),b=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),B=i.state;B.setBlending(0),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const S=p!==3&&this.type===3,M=p===3&&this.type!==3;for(let R=0,A=w.length;R<A;R++){const N=w[R],U=N.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const z=U.getFrameExtents();if(r.multiply(z),s.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/z.x),r.x=s.x*z.x,U.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/z.y),r.y=s.y*z.y,U.mapSize.y=s.y)),U.map===null||S===!0||M===!0){const ee=this.type!==3?{minFilter:1003,magFilter:1003}:{};U.map!==null&&U.map.dispose(),U.map=new jt(r.x,r.y,ee),U.map.texture.name=N.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();const X=U.getViewportCount();for(let ee=0;ee<X;ee++){const Y=U.getViewport(ee);a.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),B.viewport(a),U.updateMatrices(N,ee),n=U.getFrustum(),v(T,C,U.camera,N,this.type)}U.isPointLightShadow!==!0&&this.type===3&&y(U,C),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,b,F)};function y(w,T){const C=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new jt(r.x,r.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,C,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,C,f,x,null)}function _(w,T,C,E){let b=null;const F=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)b=F;else if(b=C.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const B=b.uuid,S=T.uuid;let M=c[B];M===void 0&&(M={},c[B]=M);let R=M[S];R===void 0&&(R=b.clone(),M[S]=R,T.addEventListener("dispose",P)),b=R}if(b.visible=T.visible,b.wireframe=T.wireframe,E===3?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:h[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const B=i.properties.get(b);B.light=C}return b}function v(w,T,C,E,b){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===3)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const S=e.update(w),M=w.material;if(Array.isArray(M)){const R=S.groups;for(let A=0,N=R.length;A<N;A++){const U=R[A],z=M[U.materialIndex];if(z&&z.visible){const X=_(w,z,E,b);w.onBeforeShadow(i,w,T,C,S,X,U),i.renderBufferDirect(C,null,S,X,w,U),w.onAfterShadow(i,w,T,C,S,X,U)}}}else if(M.visible){const R=_(w,M,E,b);w.onBeforeShadow(i,w,T,C,S,R,null),i.renderBufferDirect(C,null,S,R,w,null),w.onAfterShadow(i,w,T,C,S,R,null)}}const B=w.children;for(let S=0,M=B.length;S<M;S++)v(B[S],T,C,E,b)}function P(w){w.target.removeEventListener("dispose",P);for(const C in c){const E=c[C],b=w.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}const Vd={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function Hd(i,e){function t(){let W=!1;const de=new Mt;let Me=null;const Le=new Mt(0,0,0,0);return{setMask:function(pe){Me!==pe&&!W&&(i.colorMask(pe,pe,pe,pe),Me=pe)},setLocked:function(pe){W=pe},setClear:function(pe,oe,Be,Ye,K){K===!0&&(pe*=Ye,oe*=Ye,Be*=Ye),de.set(pe,oe,Be,Ye),Le.equals(de)===!1&&(i.clearColor(pe,oe,Be,Ye),Le.copy(de))},reset:function(){W=!1,Me=null,Le.set(-1,0,0,0)}}}function n(){let W=!1,de=!1,Me=null,Le=null,pe=null;return{setReversed:function(oe){if(de!==oe){const Be=e.get("EXT_clip_control");oe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),de=oe;const Ye=pe;pe=null,this.setClear(Ye)}},getReversed:function(){return de},setTest:function(oe){oe?G(i.DEPTH_TEST):k(i.DEPTH_TEST)},setMask:function(oe){Me!==oe&&!W&&(i.depthMask(oe),Me=oe)},setFunc:function(oe){if(de&&(oe=Vd[oe]),Le!==oe){switch(oe){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=oe}},setLocked:function(oe){W=oe},setClear:function(oe){pe!==oe&&(de&&(oe=1-oe),i.clearDepth(oe),pe=oe)},reset:function(){W=!1,Me=null,Le=null,pe=null,de=!1}}}function r(){let W=!1,de=null,Me=null,Le=null,pe=null,oe=null,Be=null,Ye=null,K=null;return{setTest:function(Q){W||(Q?G(i.STENCIL_TEST):k(i.STENCIL_TEST))},setMask:function(Q){de!==Q&&!W&&(i.stencilMask(Q),de=Q)},setFunc:function(Q,ae,Ae){(Me!==Q||Le!==ae||pe!==Ae)&&(i.stencilFunc(Q,ae,Ae),Me=Q,Le=ae,pe=Ae)},setOp:function(Q,ae,Ae){(oe!==Q||Be!==ae||Ye!==Ae)&&(i.stencilOp(Q,ae,Ae),oe=Q,Be=ae,Ye=Ae)},setLocked:function(Q){W=Q},setClear:function(Q){K!==Q&&(i.clearStencil(Q),K=Q)},reset:function(){W=!1,de=null,Me=null,Le=null,pe=null,oe=null,Be=null,Ye=null,K=null}}}const s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,_=null,v=null,P=null,w=null,T=new Ve(0,0,0),C=0,E=!1,b=null,F=null,B=null,S=null,M=null;const R=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let A=!1,N=0;const U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(U)[1]),A=N>=1):U.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),A=N>=2);let z=null,X={};const ee=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),se=new Mt().fromArray(ee),ce=new Mt().fromArray(Y);function _e(W,de,Me,Le){const pe=new Uint8Array(4),oe=i.createTexture();i.bindTexture(W,oe),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<Me;Be++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(de+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return oe}const V={};V[i.TEXTURE_2D]=_e(i.TEXTURE_2D,i.TEXTURE_2D,1),V[i.TEXTURE_CUBE_MAP]=_e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[i.TEXTURE_2D_ARRAY]=_e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),V[i.TEXTURE_3D]=_e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),G(i.DEPTH_TEST),a.setFunc(3),Se(!1),fe(1),G(i.CULL_FACE),ue(0);function G(W){u[W]!==!0&&(i.enable(W),u[W]=!0)}function k(W){u[W]!==!1&&(i.disable(W),u[W]=!1)}function q(W,de){return h[W]!==de?(i.bindFramebuffer(W,de),h[W]=de,W===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=de),W===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=de),!0):!1}function j(W,de){let Me=f,Le=!1;if(W){Me=d.get(de),Me===void 0&&(Me=[],d.set(de,Me));const pe=W.textures;if(Me.length!==pe.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Be=pe.length;oe<Be;oe++)Me[oe]=i.COLOR_ATTACHMENT0+oe;Me.length=pe.length,Le=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Le=!0);Le&&i.drawBuffers(Me)}function ye(W){return g!==W?(i.useProgram(W),g=W,!0):!1}const Pe={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};Pe[103]=i.MIN,Pe[104]=i.MAX;const I={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function ue(W,de,Me,Le,pe,oe,Be,Ye,K,Q){if(W===0){x===!0&&(k(i.BLEND),x=!1);return}if(x===!1&&(G(i.BLEND),x=!0),W!==5){if(W!==m||Q!==E){if((p!==100||v!==100)&&(i.blendEquation(i.FUNC_ADD),p=100,v=100),Q)switch(W){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case 3:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}y=null,_=null,P=null,w=null,T.set(0,0,0),C=0,m=W,E=Q}return}pe=pe||de,oe=oe||Me,Be=Be||Le,(de!==p||pe!==v)&&(i.blendEquationSeparate(Pe[de],Pe[pe]),p=de,v=pe),(Me!==y||Le!==_||oe!==P||Be!==w)&&(i.blendFuncSeparate(I[Me],I[Le],I[oe],I[Be]),y=Me,_=Le,P=oe,w=Be),(Ye.equals(T)===!1||K!==C)&&(i.blendColor(Ye.r,Ye.g,Ye.b,K),T.copy(Ye),C=K),m=W,E=!1}function ge(W,de){W.side===2?k(i.CULL_FACE):G(i.CULL_FACE);let Me=W.side===1;de&&(Me=!Me),Se(Me),W.blending===1&&W.transparent===!1?ue(0):ue(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),s.setMask(W.colorWrite);const Le=W.stencilWrite;o.setTest(Le),Le&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),he(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):k(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(W){b!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),b=W)}function fe(W){W!==0?(G(i.CULL_FACE),W!==F&&(W===1?i.cullFace(i.BACK):W===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):k(i.CULL_FACE),F=W}function be(W){W!==B&&(A&&i.lineWidth(W),B=W)}function he(W,de,Me){W?(G(i.POLYGON_OFFSET_FILL),(S!==de||M!==Me)&&(i.polygonOffset(de,Me),S=de,M=Me)):k(i.POLYGON_OFFSET_FILL)}function Ue(W){W?G(i.SCISSOR_TEST):k(i.SCISSOR_TEST)}function Ke(W){W===void 0&&(W=i.TEXTURE0+R-1),z!==W&&(i.activeTexture(W),z=W)}function ke(W,de,Me){Me===void 0&&(z===null?Me=i.TEXTURE0+R-1:Me=z);let Le=X[Me];Le===void 0&&(Le={type:void 0,texture:void 0},X[Me]=Le),(Le.type!==W||Le.texture!==de)&&(z!==Me&&(i.activeTexture(Me),z=Me),i.bindTexture(W,de||V[W]),Le.type=W,Le.texture=de)}function O(){const W=X[z];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function D(){try{i.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function re(){try{i.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function le(){try{i.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function xe(){try{i.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ne(){try{i.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function De(){try{i.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function me(){try{i.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function we(W){se.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),se.copy(W))}function He(W){ce.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),ce.copy(W))}function ze(W,de){let Me=c.get(de);Me===void 0&&(Me=new WeakMap,c.set(de,Me));let Le=Me.get(W);Le===void 0&&(Le=i.getUniformBlockIndex(de,W.name),Me.set(W,Le))}function Te(W,de){const Le=c.get(de).get(W);l.get(de)!==Le&&(i.uniformBlockBinding(de,Le,W.__bindingPointIndex),l.set(de,Le))}function je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},z=null,X={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,_=null,v=null,P=null,w=null,T=new Ve(0,0,0),C=0,E=!1,b=null,F=null,B=null,S=null,M=null,se.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:G,disable:k,bindFramebuffer:q,drawBuffers:j,useProgram:ye,setBlending:ue,setMaterial:ge,setFlipSided:Se,setCullFace:fe,setLineWidth:be,setPolygonOffset:he,setScissorTest:Ue,activeTexture:Ke,bindTexture:ke,unbindTexture:O,compressedTexImage2D:D,compressedTexImage3D:$,texImage2D:De,texImage3D:me,updateUBOMapping:ze,uniformBlockBinding:Te,texStorage2D:xe,texStorage3D:Ne,texSubImage2D:re,texSubImage3D:le,compressedTexSubImage2D:ie,compressedTexSubImage3D:Fe,scissor:we,viewport:He,reset:je}}function Wd(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(O,D){return f?new OffscreenCanvas(O,D):Xi("canvas")}function x(O,D,$){let re=1;const le=ke(O);if((le.width>$||le.height>$)&&(re=$/Math.max(le.width,le.height)),re<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const ie=Math.floor(re*le.width),Fe=Math.floor(re*le.height);h===void 0&&(h=g(ie,Fe));const xe=D?g(ie,Fe):h;return xe.width=ie,xe.height=Fe,xe.getContext("2d").drawImage(O,0,0,ie,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ie+"x"+Fe+")."),xe}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),O;return O}function m(O){return O.generateMipmaps}function p(O){i.generateMipmap(O)}function y(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(O,D,$,re,le=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ie=D;if(D===i.RED&&($===i.FLOAT&&(ie=i.R32F),$===i.HALF_FLOAT&&(ie=i.R16F),$===i.UNSIGNED_BYTE&&(ie=i.R8)),D===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.R8UI),$===i.UNSIGNED_SHORT&&(ie=i.R16UI),$===i.UNSIGNED_INT&&(ie=i.R32UI),$===i.BYTE&&(ie=i.R8I),$===i.SHORT&&(ie=i.R16I),$===i.INT&&(ie=i.R32I)),D===i.RG&&($===i.FLOAT&&(ie=i.RG32F),$===i.HALF_FLOAT&&(ie=i.RG16F),$===i.UNSIGNED_BYTE&&(ie=i.RG8)),D===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.RG8UI),$===i.UNSIGNED_SHORT&&(ie=i.RG16UI),$===i.UNSIGNED_INT&&(ie=i.RG32UI),$===i.BYTE&&(ie=i.RG8I),$===i.SHORT&&(ie=i.RG16I),$===i.INT&&(ie=i.RG32I)),D===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),$===i.UNSIGNED_INT&&(ie=i.RGB32UI),$===i.BYTE&&(ie=i.RGB8I),$===i.SHORT&&(ie=i.RGB16I),$===i.INT&&(ie=i.RGB32I)),D===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),$===i.UNSIGNED_INT&&(ie=i.RGBA32UI),$===i.BYTE&&(ie=i.RGBA8I),$===i.SHORT&&(ie=i.RGBA16I),$===i.INT&&(ie=i.RGBA32I)),D===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),D===i.RGBA){const Fe=le?Hi:ot.getTransfer(re);$===i.FLOAT&&(ie=i.RGBA32F),$===i.HALF_FLOAT&&(ie=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ie=Fe===ft?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function v(O,D){let $;return O?D===null||D===1014||D===1020?$=i.DEPTH24_STENCIL8:D===1015?$=i.DEPTH32F_STENCIL8:D===1012&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===1014||D===1020?$=i.DEPTH_COMPONENT24:D===1015?$=i.DEPTH_COMPONENT32F:D===1012&&($=i.DEPTH_COMPONENT16),$}function P(O,D){return m(O)===!0||O.isFramebufferTexture&&O.minFilter!==1003&&O.minFilter!==1006?Math.log2(Math.max(D.width,D.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?D.mipmaps.length:1}function w(O){const D=O.target;D.removeEventListener("dispose",w),C(D),D.isVideoTexture&&u.delete(D)}function T(O){const D=O.target;D.removeEventListener("dispose",T),b(D)}function C(O){const D=n.get(O);if(D.__webglInit===void 0)return;const $=O.source,re=d.get($);if(re){const le=re[D.__cacheKey];le.usedTimes--,le.usedTimes===0&&E(O),Object.keys(re).length===0&&d.delete($)}n.remove(O)}function E(O){const D=n.get(O);i.deleteTexture(D.__webglTexture);const $=O.source,re=d.get($);delete re[D.__cacheKey],a.memory.textures--}function b(O){const D=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(D.__webglFramebuffer[re]))for(let le=0;le<D.__webglFramebuffer[re].length;le++)i.deleteFramebuffer(D.__webglFramebuffer[re][le]);else i.deleteFramebuffer(D.__webglFramebuffer[re]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[re])}else{if(Array.isArray(D.__webglFramebuffer))for(let re=0;re<D.__webglFramebuffer.length;re++)i.deleteFramebuffer(D.__webglFramebuffer[re]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let re=0;re<D.__webglColorRenderbuffer.length;re++)D.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[re]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}const $=O.textures;for(let re=0,le=$.length;re<le;re++){const ie=n.get($[re]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),a.memory.textures--),n.remove($[re])}n.remove(O)}let F=0;function B(){F=0}function S(){const O=F;return O>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+r.maxTextures),F+=1,O}function M(O){const D=[];return D.push(O.wrapS),D.push(O.wrapT),D.push(O.wrapR||0),D.push(O.magFilter),D.push(O.minFilter),D.push(O.anisotropy),D.push(O.internalFormat),D.push(O.format),D.push(O.type),D.push(O.generateMipmaps),D.push(O.premultiplyAlpha),D.push(O.flipY),D.push(O.unpackAlignment),D.push(O.colorSpace),D.join()}function R(O,D){const $=n.get(O);if(O.isVideoTexture&&Ue(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&$.__version!==O.version){const re=O.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V($,O,D);return}}else O.isExternalTexture&&($.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+D)}function A(O,D){const $=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&$.__version!==O.version){V($,O,D);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+D)}function N(O,D){const $=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&$.__version!==O.version){V($,O,D);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+D)}function U(O,D){const $=n.get(O);if(O.version>0&&$.__version!==O.version){G($,O,D);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+D)}const z={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},X={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},ee={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function Y(O,D){if(D.type===1015&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===1006||D.magFilter===1007||D.magFilter===1005||D.magFilter===1008||D.minFilter===1006||D.minFilter===1007||D.minFilter===1005||D.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,z[D.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,z[D.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,z[D.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,X[D.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,X[D.minFilter]),D.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,ee[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===1003||D.minFilter!==1005&&D.minFilter!==1008||D.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,r.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function se(O,D){let $=!1;O.__webglInit===void 0&&(O.__webglInit=!0,D.addEventListener("dispose",w));const re=D.source;let le=d.get(re);le===void 0&&(le={},d.set(re,le));const ie=M(D);if(ie!==O.__cacheKey){le[ie]===void 0&&(le[ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),le[ie].usedTimes++;const Fe=le[O.__cacheKey];Fe!==void 0&&(le[O.__cacheKey].usedTimes--,Fe.usedTimes===0&&E(D)),O.__cacheKey=ie,O.__webglTexture=le[ie].texture}return $}function ce(O,D,$){return Math.floor(Math.floor(O/$)/D)}function _e(O,D,$,re){const ie=O.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,$,re,D.data);else{ie.sort((me,we)=>me.start-we.start);let Fe=0;for(let me=1;me<ie.length;me++){const we=ie[Fe],He=ie[me],ze=we.start+we.count,Te=ce(He.start,D.width,4),je=ce(we.start,D.width,4);He.start<=ze+1&&Te===je&&ce(He.start+He.count-1,D.width,4)===Te?we.count=Math.max(we.count,He.start+He.count-we.start):(++Fe,ie[Fe]=He)}ie.length=Fe+1;const xe=i.getParameter(i.UNPACK_ROW_LENGTH),Ne=i.getParameter(i.UNPACK_SKIP_PIXELS),De=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let me=0,we=ie.length;me<we;me++){const He=ie[me],ze=Math.floor(He.start/4),Te=Math.ceil(He.count/4),je=ze%D.width,W=Math.floor(ze/D.width),de=Te,Me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,je),i.pixelStorei(i.UNPACK_SKIP_ROWS,W),t.texSubImage2D(i.TEXTURE_2D,0,je,W,de,Me,$,re,D.data)}O.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,xe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function V(O,D,$){let re=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(re=i.TEXTURE_3D);const le=se(O,D),ie=D.source;t.bindTexture(re,O.__webglTexture,i.TEXTURE0+$);const Fe=n.get(ie);if(ie.version!==Fe.__version||le===!0){t.activeTexture(i.TEXTURE0+$);const xe=ot.getPrimaries(ot.workingColorSpace),Ne=D.colorSpace===""?null:ot.getPrimaries(D.colorSpace),De=D.colorSpace===""||xe===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let me=x(D.image,!1,r.maxTextureSize);me=Ke(D,me);const we=s.convert(D.format,D.colorSpace),He=s.convert(D.type);let ze=_(D.internalFormat,we,He,D.colorSpace,D.isVideoTexture);Y(re,D);let Te;const je=D.mipmaps,W=D.isVideoTexture!==!0,de=Fe.__version===void 0||le===!0,Me=ie.dataReady,Le=P(D,me);if(D.isDepthTexture)ze=v(D.format===1027,D.type),de&&(W?t.texStorage2D(i.TEXTURE_2D,1,ze,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,ze,me.width,me.height,0,we,He,null));else if(D.isDataTexture)if(je.length>0){W&&de&&t.texStorage2D(i.TEXTURE_2D,Le,ze,je[0].width,je[0].height);for(let pe=0,oe=je.length;pe<oe;pe++)Te=je[pe],W?Me&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Te.width,Te.height,we,He,Te.data):t.texImage2D(i.TEXTURE_2D,pe,ze,Te.width,Te.height,0,we,He,Te.data);D.generateMipmaps=!1}else W?(de&&t.texStorage2D(i.TEXTURE_2D,Le,ze,me.width,me.height),Me&&_e(D,me,we,He)):t.texImage2D(i.TEXTURE_2D,0,ze,me.width,me.height,0,we,He,me.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){W&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,ze,je[0].width,je[0].height,me.depth);for(let pe=0,oe=je.length;pe<oe;pe++)if(Te=je[pe],D.format!==1023)if(we!==null)if(W){if(Me)if(D.layerUpdates.size>0){const Be=Na(Te.width,Te.height,D.format,D.type);for(const Ye of D.layerUpdates){const K=Te.data.subarray(Ye*Be/Te.data.BYTES_PER_ELEMENT,(Ye+1)*Be/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Ye,Te.width,Te.height,1,we,K)}D.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Te.width,Te.height,me.depth,we,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,ze,Te.width,Te.height,me.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Te.width,Te.height,me.depth,we,He,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,ze,Te.width,Te.height,me.depth,0,we,He,Te.data)}else{W&&de&&t.texStorage2D(i.TEXTURE_2D,Le,ze,je[0].width,je[0].height);for(let pe=0,oe=je.length;pe<oe;pe++)Te=je[pe],D.format!==1023?we!==null?W?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,Te.width,Te.height,we,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,ze,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Me&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Te.width,Te.height,we,He,Te.data):t.texImage2D(i.TEXTURE_2D,pe,ze,Te.width,Te.height,0,we,He,Te.data)}else if(D.isDataArrayTexture)if(W){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,ze,me.width,me.height,me.depth),Me)if(D.layerUpdates.size>0){const pe=Na(me.width,me.height,D.format,D.type);for(const oe of D.layerUpdates){const Be=me.data.subarray(oe*pe/me.data.BYTES_PER_ELEMENT,(oe+1)*pe/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,me.width,me.height,1,we,He,Be)}D.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,we,He,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,me.width,me.height,me.depth,0,we,He,me.data);else if(D.isData3DTexture)W?(de&&t.texStorage3D(i.TEXTURE_3D,Le,ze,me.width,me.height,me.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,we,He,me.data)):t.texImage3D(i.TEXTURE_3D,0,ze,me.width,me.height,me.depth,0,we,He,me.data);else if(D.isFramebufferTexture){if(de)if(W)t.texStorage2D(i.TEXTURE_2D,Le,ze,me.width,me.height);else{let pe=me.width,oe=me.height;for(let Be=0;Be<Le;Be++)t.texImage2D(i.TEXTURE_2D,Be,ze,pe,oe,0,we,He,null),pe>>=1,oe>>=1}}else if(je.length>0){if(W&&de){const pe=ke(je[0]);t.texStorage2D(i.TEXTURE_2D,Le,ze,pe.width,pe.height)}for(let pe=0,oe=je.length;pe<oe;pe++)Te=je[pe],W?Me&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,we,He,Te):t.texImage2D(i.TEXTURE_2D,pe,ze,we,He,Te);D.generateMipmaps=!1}else if(W){if(de){const pe=ke(me);t.texStorage2D(i.TEXTURE_2D,Le,ze,pe.width,pe.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,He,me)}else t.texImage2D(i.TEXTURE_2D,0,ze,we,He,me);m(D)&&p(re),Fe.__version=ie.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function G(O,D,$){if(D.image.length!==6)return;const re=se(O,D),le=D.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+$);const ie=n.get(le);if(le.version!==ie.__version||re===!0){t.activeTexture(i.TEXTURE0+$);const Fe=ot.getPrimaries(ot.workingColorSpace),xe=D.colorSpace===""?null:ot.getPrimaries(D.colorSpace),Ne=D.colorSpace===""||Fe===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);const De=D.isCompressedTexture||D.image[0].isCompressedTexture,me=D.image[0]&&D.image[0].isDataTexture,we=[];for(let oe=0;oe<6;oe++)!De&&!me?we[oe]=x(D.image[oe],!0,r.maxCubemapSize):we[oe]=me?D.image[oe].image:D.image[oe],we[oe]=Ke(D,we[oe]);const He=we[0],ze=s.convert(D.format,D.colorSpace),Te=s.convert(D.type),je=_(D.internalFormat,ze,Te,D.colorSpace),W=D.isVideoTexture!==!0,de=ie.__version===void 0||re===!0,Me=le.dataReady;let Le=P(D,He);Y(i.TEXTURE_CUBE_MAP,D);let pe;if(De){W&&de&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,je,He.width,He.height);for(let oe=0;oe<6;oe++){pe=we[oe].mipmaps;for(let Be=0;Be<pe.length;Be++){const Ye=pe[Be];D.format!==1023?ze!==null?W?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be,0,0,Ye.width,Ye.height,ze,Ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be,je,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be,0,0,Ye.width,Ye.height,ze,Te,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be,je,Ye.width,Ye.height,0,ze,Te,Ye.data)}}}else{if(pe=D.mipmaps,W&&de){pe.length>0&&Le++;const oe=ke(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,je,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(me){W?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,we[oe].width,we[oe].height,ze,Te,we[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,je,we[oe].width,we[oe].height,0,ze,Te,we[oe].data);for(let Be=0;Be<pe.length;Be++){const K=pe[Be].image[oe].image;W?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be+1,0,0,K.width,K.height,ze,Te,K.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be+1,je,K.width,K.height,0,ze,Te,K.data)}}else{W?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ze,Te,we[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,je,ze,Te,we[oe]);for(let Be=0;Be<pe.length;Be++){const Ye=pe[Be];W?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be+1,0,0,ze,Te,Ye.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be+1,je,ze,Te,Ye.image[oe])}}}m(D)&&p(i.TEXTURE_CUBE_MAP),ie.__version=le.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function k(O,D,$,re,le,ie){const Fe=s.convert($.format,$.colorSpace),xe=s.convert($.type),Ne=_($.internalFormat,Fe,xe,$.colorSpace),De=n.get(D),me=n.get($);if(me.__renderTarget=D,!De.__hasExternalTextures){const we=Math.max(1,D.width>>ie),He=Math.max(1,D.height>>ie);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,ie,Ne,we,He,D.depth,0,Fe,xe,null):t.texImage2D(le,ie,Ne,we,He,0,Fe,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),he(D)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,le,me.__webglTexture,0,be(D)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,le,me.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function q(O,D,$){if(i.bindRenderbuffer(i.RENDERBUFFER,O),D.depthBuffer){const re=D.depthTexture,le=re&&re.isDepthTexture?re.type:null,ie=v(D.stencilBuffer,le),Fe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=be(D);he(D)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,ie,D.width,D.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,ie,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,ie,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,O)}else{const re=D.textures;for(let le=0;le<re.length;le++){const ie=re[le],Fe=s.convert(ie.format,ie.colorSpace),xe=s.convert(ie.type),Ne=_(ie.internalFormat,Fe,xe,ie.colorSpace),De=be(D);$&&he(D)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,Ne,D.width,D.height):he(D)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,Ne,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function j(O,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const re=n.get(D.depthTexture);re.__renderTarget=D,(!re.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),R(D.depthTexture,0);const le=re.__webglTexture,ie=be(D);if(D.depthTexture.format===1026)he(D)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(D.depthTexture.format===1027)he(D)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function ye(O){const D=n.get(O),$=O.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==O.depthTexture){const re=O.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),re){const le=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,re.removeEventListener("dispose",le)};re.addEventListener("dispose",le),D.__depthDisposeCallback=le}D.__boundDepthTexture=re}if(O.depthTexture&&!D.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const re=O.texture.mipmaps;re&&re.length>0?j(D.__webglFramebuffer[0],O):j(D.__webglFramebuffer,O)}else if($){D.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[re]),D.__webglDepthbuffer[re]===void 0)D.__webglDepthbuffer[re]=i.createRenderbuffer(),q(D.__webglDepthbuffer[re],O,!1);else{const le=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=D.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ie)}}else{const re=O.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),q(D.__webglDepthbuffer,O,!1);else{const le=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ie)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(O,D,$){const re=n.get(O);D!==void 0&&k(re.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&ye(O)}function I(O){const D=O.texture,$=n.get(O),re=n.get(D);O.addEventListener("dispose",T);const le=O.textures,ie=O.isWebGLCubeRenderTarget===!0,Fe=le.length>1;if(Fe||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=D.version,a.memory.textures++),ie){$.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(D.mipmaps&&D.mipmaps.length>0){$.__webglFramebuffer[xe]=[];for(let Ne=0;Ne<D.mipmaps.length;Ne++)$.__webglFramebuffer[xe][Ne]=i.createFramebuffer()}else $.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){$.__webglFramebuffer=[];for(let xe=0;xe<D.mipmaps.length;xe++)$.__webglFramebuffer[xe]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Fe)for(let xe=0,Ne=le.length;xe<Ne;xe++){const De=n.get(le[xe]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),a.memory.textures++)}if(O.samples>0&&he(O)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let xe=0;xe<le.length;xe++){const Ne=le[xe];$.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[xe]);const De=s.convert(Ne.format,Ne.colorSpace),me=s.convert(Ne.type),we=_(Ne.internalFormat,De,me,Ne.colorSpace,O.isXRRenderTarget===!0),He=be(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,we,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,$.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),q($.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),Y(i.TEXTURE_CUBE_MAP,D);for(let xe=0;xe<6;xe++)if(D.mipmaps&&D.mipmaps.length>0)for(let Ne=0;Ne<D.mipmaps.length;Ne++)k($.__webglFramebuffer[xe][Ne],O,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne);else k($.__webglFramebuffer[xe],O,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(D)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let xe=0,Ne=le.length;xe<Ne;xe++){const De=le[xe],me=n.get(De);let we=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(we=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,me.__webglTexture),Y(we,De),k($.__webglFramebuffer,O,De,i.COLOR_ATTACHMENT0+xe,we,0),m(De)&&p(we)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(xe=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,re.__webglTexture),Y(xe,D),D.mipmaps&&D.mipmaps.length>0)for(let Ne=0;Ne<D.mipmaps.length;Ne++)k($.__webglFramebuffer[Ne],O,D,i.COLOR_ATTACHMENT0,xe,Ne);else k($.__webglFramebuffer,O,D,i.COLOR_ATTACHMENT0,xe,0);m(D)&&p(xe),t.unbindTexture()}O.depthBuffer&&ye(O)}function ue(O){const D=O.textures;for(let $=0,re=D.length;$<re;$++){const le=D[$];if(m(le)){const ie=y(O),Fe=n.get(le).__webglTexture;t.bindTexture(ie,Fe),p(ie),t.unbindTexture()}}}const ge=[],Se=[];function fe(O){if(O.samples>0){if(he(O)===!1){const D=O.textures,$=O.width,re=O.height;let le=i.COLOR_BUFFER_BIT;const ie=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=n.get(O),xe=D.length>1;if(xe)for(let De=0;De<D.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);const Ne=O.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let De=0;De<D.length;De++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[De]);const me=n.get(D[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,$,re,0,0,$,re,le,i.NEAREST),l===!0&&(ge.length=0,Se.length=0,ge.push(i.COLOR_ATTACHMENT0+De),O.depthBuffer&&O.resolveDepthBuffer===!1&&(ge.push(ie),Se.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Se)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let De=0;De<D.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[De]);const me=n.get(D[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){const D=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function be(O){return Math.min(r.maxSamples,O.samples)}function he(O){const D=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Ue(O){const D=a.render.frame;u.get(O)!==D&&(u.set(O,D),O.update())}function Ke(O,D){const $=O.colorSpace,re=O.format,le=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||$!==Jn&&$!==""&&(ot.getTransfer($)===ft?(re!==1023||le!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),D}function ke(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=S,this.resetTextureUnits=B,this.setTexture2D=R,this.setTexture2DArray=A,this.setTexture3D=N,this.setTextureCube=U,this.rebindTextures=Pe,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=k,this.useMultisampledRTT=he}function Wo(i,e){function t(n,r=""){let s;const a=ot.getTransfer(r);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===36196||n===37492)return a===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===37496)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===37808)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===36492)return a===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===36283)return s.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Xd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qd=`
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

}`;class Yd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Zs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new en({vertexShader:Xd,fragmentShader:qd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jd extends ti{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const x=typeof XRWebGLBinding<"u",m=new Yd,p={},y=t.getContextAttributes();let _=null,v=null;const P=[],w=[],T=new Ce;let C=null;const E=new Yt;E.viewport=new Mt;const b=new Yt;b.viewport=new Mt;const F=[E,b],B=new Oo;let S=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let G=P[V];return G===void 0&&(G=new Rr,P[V]=G),G.getTargetRaySpace()},this.getControllerGrip=function(V){let G=P[V];return G===void 0&&(G=new Rr,P[V]=G),G.getGripSpace()},this.getHand=function(V){let G=P[V];return G===void 0&&(G=new Rr,P[V]=G),G.getHandSpace()};function R(V){const G=w.indexOf(V.inputSource);if(G===-1)return;const k=P[G];k!==void 0&&(k.update(V.inputSource,V.frame,c||a),k.dispatchEvent({type:V.type,data:V.inputSource}))}function A(){r.removeEventListener("select",R),r.removeEventListener("selectstart",R),r.removeEventListener("selectend",R),r.removeEventListener("squeeze",R),r.removeEventListener("squeezestart",R),r.removeEventListener("squeezeend",R),r.removeEventListener("end",A),r.removeEventListener("inputsourceschange",N);for(let V=0;V<P.length;V++){const G=w[V];G!==null&&(w[V]=null,P[V].disconnect(G))}S=null,M=null,m.reset();for(const V in p)delete p[V];e.setRenderTarget(_),f=null,d=null,h=null,r=null,v=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",R),r.addEventListener("selectstart",R),r.addEventListener("selectend",R),r.addEventListener("squeeze",R),r.addEventListener("squeezestart",R),r.addEventListener("squeezeend",R),r.addEventListener("end",A),r.addEventListener("inputsourceschange",N),y.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,q=null,j=null;y.depth&&(j=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=y.stencil?1027:1026,q=y.stencil?1020:1014);const ye={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(ye),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new jt(d.textureWidth,d.textureHeight,{format:1023,type:1009,depthTexture:new Br(d.textureWidth,d.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const k={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,k),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new jt(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),_e.setContext(r),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(V){for(let G=0;G<V.removed.length;G++){const k=V.removed[G],q=w.indexOf(k);q>=0&&(w[q]=null,P[q].disconnect(k))}for(let G=0;G<V.added.length;G++){const k=V.added[G];let q=w.indexOf(k);if(q===-1){for(let ye=0;ye<P.length;ye++)if(ye>=w.length){w.push(k),q=ye;break}else if(w[ye]===null){w[ye]=k,q=ye;break}if(q===-1)break}const j=P[q];j&&j.connect(k)}}const U=new H,z=new H;function X(V,G,k){U.setFromMatrixPosition(G.matrixWorld),z.setFromMatrixPosition(k.matrixWorld);const q=U.distanceTo(z),j=G.projectionMatrix.elements,ye=k.projectionMatrix.elements,Pe=j[14]/(j[10]-1),I=j[14]/(j[10]+1),ue=(j[9]+1)/j[5],ge=(j[9]-1)/j[5],Se=(j[8]-1)/j[0],fe=(ye[8]+1)/ye[0],be=Pe*Se,he=Pe*fe,Ue=q/(-Se+fe),Ke=Ue*-Se;if(G.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Ke),V.translateZ(Ue),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),j[10]===-1)V.projectionMatrix.copy(G.projectionMatrix),V.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{const ke=Pe+Ue,O=I+Ue,D=be-Ke,$=he+(q-Ke),re=ue*I/O*ke,le=ge*I/O*ke;V.projectionMatrix.makePerspective(D,$,re,le,ke,O),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function ee(V,G){G===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(G.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let G=V.near,k=V.far;m.texture!==null&&(m.depthNear>0&&(G=m.depthNear),m.depthFar>0&&(k=m.depthFar)),B.near=b.near=E.near=G,B.far=b.far=E.far=k,(S!==B.near||M!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),S=B.near,M=B.far),B.layers.mask=V.layers.mask|6,E.layers.mask=B.layers.mask&3,b.layers.mask=B.layers.mask&5;const q=V.parent,j=B.cameras;ee(B,q);for(let ye=0;ye<j.length;ye++)ee(j[ye],q);j.length===2?X(B,E,b):B.projectionMatrix.copy(E.projectionMatrix),Y(V,B,q)};function Y(V,G,k){k===null?V.matrix.copy(G.matrixWorld):(V.matrix.copy(k.matrixWorld),V.matrix.invert(),V.matrix.multiply(G.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(G.projectionMatrix),V.projectionMatrixInverse.copy(G.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Wi*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(V){return p[V]};let se=null;function ce(V,G){if(u=G.getViewerPose(c||a),g=G,u!==null){const k=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let q=!1;k.length!==B.cameras.length&&(B.cameras.length=0,q=!0);for(let I=0;I<k.length;I++){const ue=k[I];let ge=null;if(f!==null)ge=f.getViewport(ue);else{const fe=h.getViewSubImage(d,ue);ge=fe.viewport,I===0&&(e.setRenderTargetTextures(v,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(v))}let Se=F[I];Se===void 0&&(Se=new Yt,Se.layers.enable(I),Se.viewport=new Mt,F[I]=Se),Se.matrix.fromArray(ue.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(ue.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(ge.x,ge.y,ge.width,ge.height),I===0&&(B.matrix.copy(Se.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),q===!0&&B.cameras.push(Se)}const j=r.enabledFeatures;if(j&&j.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=n.getBinding();const I=h.getDepthInformation(k[0]);I&&I.isValid&&I.texture&&m.init(I,r.renderState)}if(j&&j.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let I=0;I<k.length;I++){const ue=k[I].camera;if(ue){let ge=p[ue];ge||(ge=new Zs,p[ue]=ge);const Se=h.getCameraImage(ue);ge.sourceTexture=Se}}}}for(let k=0;k<P.length;k++){const q=w[k],j=P[k];q!==null&&j!==void 0&&j.update(q,G,c||a)}se&&se(V,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),g=null}const _e=new zo;_e.setAnimationLoop(ce),this.setAnimationLoop=function(V){se=V},this.dispose=function(){}}}const Xn=new Vt,Zd=new ht;function Kd(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,xo(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===1&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===1&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),_=y.envMap,v=y.envMapRotation;_&&(m.envMap.value=_,Xn.copy(v),Xn.x*=-1,Xn.y*=-1,Xn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Xn.y*=-1,Xn.z*=-1),m.envMapRotation.value.setFromMatrix4(Zd.makeRotationFromEuler(Xn)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===1&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Jd(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){const v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=r[y.id];v===void 0&&(g(y),v=u(y),r[y.id]=v,y.addEventListener("dispose",m));const P=_.program;n.updateUBOMapping(y,P);const w=e.render.frame;s[y.id]!==w&&(d(y),s[y.id]=w)}function u(y){const _=h();y.__bindingPointIndex=_;const v=i.createBuffer(),P=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,P,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function h(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const _=r[y.id],v=y.uniforms,P=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,T=v.length;w<T;w++){const C=Array.isArray(v[w])?v[w]:[v[w]];for(let E=0,b=C.length;E<b;E++){const F=C[E];if(f(F,w,E,P)===!0){const B=F.__offset,S=Array.isArray(F.value)?F.value:[F.value];let M=0;for(let R=0;R<S.length;R++){const A=S[R],N=x(A);typeof A=="number"||typeof A=="boolean"?(F.__data[0]=A,i.bufferSubData(i.UNIFORM_BUFFER,B+M,F.__data)):A.isMatrix3?(F.__data[0]=A.elements[0],F.__data[1]=A.elements[1],F.__data[2]=A.elements[2],F.__data[3]=0,F.__data[4]=A.elements[3],F.__data[5]=A.elements[4],F.__data[6]=A.elements[5],F.__data[7]=0,F.__data[8]=A.elements[6],F.__data[9]=A.elements[7],F.__data[10]=A.elements[8],F.__data[11]=0):(A.toArray(F.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,_,v,P){const w=y.value,T=_+"_"+v;if(P[T]===void 0)return typeof w=="number"||typeof w=="boolean"?P[T]=w:P[T]=w.clone(),!0;{const C=P[T];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return P[T]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(y){const _=y.uniforms;let v=0;const P=16;for(let T=0,C=_.length;T<C;T++){const E=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,F=E.length;b<F;b++){const B=E[b],S=Array.isArray(B.value)?B.value:[B.value];for(let M=0,R=S.length;M<R;M++){const A=S[M],N=x(A),U=v%P,z=U%N.boundary,X=U+z;v+=z,X!==0&&P-X<N.storage&&(v+=P-X),B.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=N.storage}}}const w=v%P;return w>0&&(v+=P-w),y.__size=v,y.__cache={},this}function x(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){const _=y.target;_.removeEventListener("dispose",m);const v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(const y in r)i.deleteBuffer(r[y]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}class Xo{constructor(e={}){const{canvas:t=ho(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let P=!1;this._outputColorSpace=Nt;let w=0,T=0,C=null,E=-1,b=null;const F=new Mt,B=new Mt;let S=null;const M=new Ve(0);let R=0,A=t.width,N=t.height,U=1,z=null,X=null;const ee=new Mt(0,0,A,N),Y=new Mt(0,0,A,N);let se=!1;const ce=new Nr;let _e=!1,V=!1;const G=new ht,k=new H,q=new Mt,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ye=!1;function Pe(){return C===null?U:1}let I=n;function ue(L,Z){return t.getContext(L,Z)}try{const L={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",pe,!1),I===null){const Z="webgl2";if(I=ue(Z,L),I===null)throw ue(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let ge,Se,fe,be,he,Ue,Ke,ke,O,D,$,re,le,ie,Fe,xe,Ne,De,me,we,He,ze,Te,je;function W(){ge=new cf(I),ge.init(),ze=new Wo(I,ge),Se=new tf(I,ge,e,ze),fe=new Hd(I,ge),Se.reversedDepthBuffer&&d&&fe.buffers.depth.setReversed(!0),be=new ff(I),he=new Pd,Ue=new Wd(I,ge,fe,he,Se,ze,be),Ke=new rf(v),ke=new lf(v),O=new vc(I),Te=new Qh(I,O),D=new uf(I,O,be,Te),$=new pf(I,D,O,be),me=new df(I,Se,Ue),xe=new nf(he),re=new Cd(v,Ke,ke,ge,Se,Te,xe),le=new Kd(v,he),ie=new Ld,Fe=new Od(ge),De=new $h(v,Ke,ke,fe,$,f,l),Ne=new Gd(v,$,Se),je=new Jd(I,be,Se,fe),we=new ef(I,ge,be),He=new hf(I,ge,be),be.programs=re.programs,v.capabilities=Se,v.extensions=ge,v.properties=he,v.renderLists=ie,v.shadowMap=Ne,v.state=fe,v.info=be}W();const de=new jd(v,I);this.xr=de,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const L=ge.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=ge.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(L){L!==void 0&&(U=L,this.setSize(A,N,!1))},this.getSize=function(L){return L.set(A,N)},this.setSize=function(L,Z,te=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}A=L,N=Z,t.width=Math.floor(L*U),t.height=Math.floor(Z*U),te===!0&&(t.style.width=L+"px",t.style.height=Z+"px"),this.setViewport(0,0,L,Z)},this.getDrawingBufferSize=function(L){return L.set(A*U,N*U).floor()},this.setDrawingBufferSize=function(L,Z,te){A=L,N=Z,U=te,t.width=Math.floor(L*te),t.height=Math.floor(Z*te),this.setViewport(0,0,L,Z)},this.getCurrentViewport=function(L){return L.copy(F)},this.getViewport=function(L){return L.copy(ee)},this.setViewport=function(L,Z,te,ne){L.isVector4?ee.set(L.x,L.y,L.z,L.w):ee.set(L,Z,te,ne),fe.viewport(F.copy(ee).multiplyScalar(U).round())},this.getScissor=function(L){return L.copy(Y)},this.setScissor=function(L,Z,te,ne){L.isVector4?Y.set(L.x,L.y,L.z,L.w):Y.set(L,Z,te,ne),fe.scissor(B.copy(Y).multiplyScalar(U).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(L){fe.setScissorTest(se=L)},this.setOpaqueSort=function(L){z=L},this.setTransparentSort=function(L){X=L},this.getClearColor=function(L){return L.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(L=!0,Z=!0,te=!0){let ne=0;if(L){let J=!1;if(C!==null){const ve=C.texture.format;J=ve===1033||ve===1031||ve===1029}if(J){const ve=C.texture.type,Re=ve===1009||ve===1014||ve===1012||ve===1020||ve===1017||ve===1018,Oe=De.getClearColor(),Ie=De.getClearAlpha(),Xe=Oe.r,qe=Oe.g,Ge=Oe.b;Re?(g[0]=Xe,g[1]=qe,g[2]=Ge,g[3]=Ie,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=Xe,x[1]=qe,x[2]=Ge,x[3]=Ie,I.clearBufferiv(I.COLOR,0,x))}else ne|=I.COLOR_BUFFER_BIT}Z&&(ne|=I.DEPTH_BUFFER_BIT),te&&(ne|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),De.dispose(),ie.dispose(),Fe.dispose(),he.dispose(),Ke.dispose(),ke.dispose(),$.dispose(),Te.dispose(),je.dispose(),re.dispose(),de.dispose(),de.removeEventListener("sessionstart",Ae),de.removeEventListener("sessionend",nt),ct.stop()};function Me(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const L=be.autoReset,Z=Ne.enabled,te=Ne.autoUpdate,ne=Ne.needsUpdate,J=Ne.type;W(),be.autoReset=L,Ne.enabled=Z,Ne.autoUpdate=te,Ne.needsUpdate=ne,Ne.type=J}function pe(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function oe(L){const Z=L.target;Z.removeEventListener("dispose",oe),Be(Z)}function Be(L){Ye(L),he.remove(L)}function Ye(L){const Z=he.get(L).programs;Z!==void 0&&(Z.forEach(function(te){re.releaseProgram(te)}),L.isShaderMaterial&&re.releaseShaderCache(L))}this.renderBufferDirect=function(L,Z,te,ne,J,ve){Z===null&&(Z=j);const Re=J.isMesh&&J.matrixWorld.determinant()<0,Oe=Ko(L,Z,te,ne,J);fe.setMaterial(ne,Re);let Ie=te.index,Xe=1;if(ne.wireframe===!0){if(Ie=D.getWireframeAttribute(te),Ie===void 0)return;Xe=2}const qe=te.drawRange,Ge=te.attributes.position;let tt=qe.start*Xe,pt=(qe.start+qe.count)*Xe;ve!==null&&(tt=Math.max(tt,ve.start*Xe),pt=Math.min(pt,(ve.start+ve.count)*Xe)),Ie!==null?(tt=Math.max(tt,0),pt=Math.min(pt,Ie.count)):Ge!=null&&(tt=Math.max(tt,0),pt=Math.min(pt,Ge.count));const At=pt-tt;if(At<0||At===1/0)return;Te.setup(J,ne,Oe,te,Ie);let _t,gt=we;if(Ie!==null&&(_t=O.get(Ie),gt=He,gt.setIndex(_t)),J.isMesh)ne.wireframe===!0?(fe.setLineWidth(ne.wireframeLinewidth*Pe()),gt.setMode(I.LINES)):gt.setMode(I.TRIANGLES);else if(J.isLine){let We=ne.linewidth;We===void 0&&(We=1),fe.setLineWidth(We*Pe()),J.isLineSegments?gt.setMode(I.LINES):J.isLineLoop?gt.setMode(I.LINE_LOOP):gt.setMode(I.LINE_STRIP)}else J.isPoints?gt.setMode(I.POINTS):J.isSprite&&gt.setMode(I.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)qi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(ge.get("WEBGL_multi_draw"))gt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const We=J._multiDrawStarts,bt=J._multiDrawCounts,ut=J._multiDrawCount,Kt=Ie?O.get(Ie).bytesPerElement:1,ii=he.get(ne).currentProgram.getUniforms();for(let Jt=0;Jt<ut;Jt++)ii.setValue(I,"_gl_DrawID",Jt),gt.render(We[Jt]/Kt,bt[Jt])}else if(J.isInstancedMesh)gt.renderInstances(tt,At,J.count);else if(te.isInstancedBufferGeometry){const We=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,bt=Math.min(te.instanceCount,We);gt.renderInstances(tt,At,bt)}else gt.render(tt,At)};function K(L,Z,te){L.transparent===!0&&L.side===2&&L.forceSinglePass===!1?(L.side=1,L.needsUpdate=!0,ni(L,Z,te),L.side=0,L.needsUpdate=!0,ni(L,Z,te),L.side=2):ni(L,Z,te)}this.compile=function(L,Z,te=null){te===null&&(te=L),p=Fe.get(te),p.init(Z),_.push(p),te.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),L!==te&&L.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();const ne=new Set;return L.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const ve=J.material;if(ve)if(Array.isArray(ve))for(let Re=0;Re<ve.length;Re++){const Oe=ve[Re];K(Oe,te,J),ne.add(Oe)}else K(ve,te,J),ne.add(ve)}),p=_.pop(),ne},this.compileAsync=function(L,Z,te=null){const ne=this.compile(L,Z,te);return new Promise(J=>{function ve(){if(ne.forEach(function(Re){he.get(Re).currentProgram.isReady()&&ne.delete(Re)}),ne.size===0){J(L);return}setTimeout(ve,10)}ge.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Q=null;function ae(L){Q&&Q(L)}function Ae(){ct.stop()}function nt(){ct.start()}const ct=new zo;ct.setAnimationLoop(ae),typeof self<"u"&&ct.setContext(self),this.setAnimationLoop=function(L){Q=L,de.setAnimationLoop(L),L===null?ct.stop():ct.start()},de.addEventListener("sessionstart",Ae),de.addEventListener("sessionend",nt),this.render=function(L,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(Z),Z=de.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,Z,C),p=Fe.get(L,_.length),p.init(Z),_.push(p),G.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),ce.setFromProjectionMatrix(G,2e3,Z.reversedDepth),V=this.localClippingEnabled,_e=xe.init(this.clippingPlanes,V),m=ie.get(L,y.length),m.init(),y.push(m),de.enabled===!0&&de.isPresenting===!0){const ve=v.xr.getDepthSensingMesh();ve!==null&&Qe(ve,Z,-1/0,v.sortObjects)}Qe(L,Z,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(z,X),ye=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,ye&&De.addToRenderList(m,L),this.info.render.frame++,_e===!0&&xe.beginShadows();const te=p.state.shadowsArray;Ne.render(te,L,Z),_e===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();const ne=m.opaque,J=m.transmissive;if(p.setupLights(),Z.isArrayCamera){const ve=Z.cameras;if(J.length>0)for(let Re=0,Oe=ve.length;Re<Oe;Re++){const Ie=ve[Re];Ot(ne,J,L,Ie)}ye&&De.render(L);for(let Re=0,Oe=ve.length;Re<Oe;Re++){const Ie=ve[Re];St(m,L,Ie,Ie.viewport)}}else J.length>0&&Ot(ne,J,L,Z),ye&&De.render(L),St(m,L,Z);C!==null&&T===0&&(Ue.updateMultisampleRenderTarget(C),Ue.updateRenderTargetMipmap(C)),L.isScene===!0&&L.onAfterRender(v,L,Z),Te.resetDefaultState(),E=-1,b=null,_.pop(),_.length>0?(p=_[_.length-1],_e===!0&&xe.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Qe(L,Z,te,ne){if(L.visible===!1)return;if(L.layers.test(Z.layers)){if(L.isGroup)te=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Z);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||ce.intersectsSprite(L)){ne&&q.setFromMatrixPosition(L.matrixWorld).applyMatrix4(G);const Re=$.update(L),Oe=L.material;Oe.visible&&m.push(L,Re,Oe,te,q.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||ce.intersectsObject(L))){const Re=$.update(L),Oe=L.material;if(ne&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),q.copy(L.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),q.copy(Re.boundingSphere.center)),q.applyMatrix4(L.matrixWorld).applyMatrix4(G)),Array.isArray(Oe)){const Ie=Re.groups;for(let Xe=0,qe=Ie.length;Xe<qe;Xe++){const Ge=Ie[Xe],tt=Oe[Ge.materialIndex];tt&&tt.visible&&m.push(L,Re,tt,te,q.z,Ge)}}else Oe.visible&&m.push(L,Re,Oe,te,q.z,null)}}const ve=L.children;for(let Re=0,Oe=ve.length;Re<Oe;Re++)Qe(ve[Re],Z,te,ne)}function St(L,Z,te,ne){const J=L.opaque,ve=L.transmissive,Re=L.transparent;p.setupLightsView(te),_e===!0&&xe.setGlobalState(v.clippingPlanes,te),ne&&fe.viewport(F.copy(ne)),J.length>0&&wt(J,Z,te),ve.length>0&&wt(ve,Z,te),Re.length>0&&wt(Re,Z,te),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Ot(L,Z,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ne.id]===void 0&&(p.state.transmissionRenderTarget[ne.id]=new jt(1,1,{generateMipmaps:!0,type:ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));const ve=p.state.transmissionRenderTarget[ne.id],Re=ne.viewport||F;ve.setSize(Re.z*v.transmissionResolutionScale,Re.w*v.transmissionResolutionScale);const Oe=v.getRenderTarget(),Ie=v.getActiveCubeFace(),Xe=v.getActiveMipmapLevel();v.setRenderTarget(ve),v.getClearColor(M),R=v.getClearAlpha(),R<1&&v.setClearColor(16777215,.5),v.clear(),ye&&De.render(te);const qe=v.toneMapping;v.toneMapping=0;const Ge=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),p.setupLightsView(ne),_e===!0&&xe.setGlobalState(v.clippingPlanes,ne),wt(L,te,ne),Ue.updateMultisampleRenderTarget(ve),Ue.updateRenderTargetMipmap(ve),ge.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let pt=0,At=Z.length;pt<At;pt++){const _t=Z[pt],gt=_t.object,We=_t.geometry,bt=_t.material,ut=_t.group;if(bt.side===2&&gt.layers.test(ne.layers)){const Kt=bt.side;bt.side=1,bt.needsUpdate=!0,Pt(gt,te,ne,We,bt,ut),bt.side=Kt,bt.needsUpdate=!0,tt=!0}}tt===!0&&(Ue.updateMultisampleRenderTarget(ve),Ue.updateRenderTargetMipmap(ve))}v.setRenderTarget(Oe,Ie,Xe),v.setClearColor(M,R),Ge!==void 0&&(ne.viewport=Ge),v.toneMapping=qe}function wt(L,Z,te){const ne=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,ve=L.length;J<ve;J++){const Re=L[J],Oe=Re.object,Ie=Re.geometry,Xe=Re.group;let qe=Re.material;qe.allowOverride===!0&&ne!==null&&(qe=ne),Oe.layers.test(te.layers)&&Pt(Oe,Z,te,Ie,qe,Xe)}}function Pt(L,Z,te,ne,J,ve){L.onBeforeRender(v,Z,te,ne,J,ve),L.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),J.onBeforeRender(v,Z,te,ne,L,ve),J.transparent===!0&&J.side===2&&J.forceSinglePass===!1?(J.side=1,J.needsUpdate=!0,v.renderBufferDirect(te,Z,ne,J,L,ve),J.side=0,J.needsUpdate=!0,v.renderBufferDirect(te,Z,ne,J,L,ve),J.side=2):v.renderBufferDirect(te,Z,ne,J,L,ve),L.onAfterRender(v,Z,te,ne,J,ve)}function ni(L,Z,te){Z.isScene!==!0&&(Z=j);const ne=he.get(L),J=p.state.lights,ve=p.state.shadowsArray,Re=J.state.version,Oe=re.getParameters(L,J.state,ve,Z,te),Ie=re.getProgramCacheKey(Oe);let Xe=ne.programs;ne.environment=L.isMeshStandardMaterial?Z.environment:null,ne.fog=Z.fog,ne.envMap=(L.isMeshStandardMaterial?ke:Ke).get(L.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&L.envMap===null?Z.environmentRotation:L.envMapRotation,Xe===void 0&&(L.addEventListener("dispose",oe),Xe=new Map,ne.programs=Xe);let qe=Xe.get(Ie);if(qe!==void 0){if(ne.currentProgram===qe&&ne.lightsStateVersion===Re)return Qi(L,Oe),qe}else Oe.uniforms=re.getUniforms(L),L.onBeforeCompile(Oe,v),qe=re.acquireProgram(Oe,Ie),Xe.set(Ie,qe),ne.uniforms=Oe.uniforms;const Ge=ne.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ge.clippingPlanes=xe.uniform),Qi(L,Oe),ne.needsLights=$o(L),ne.lightsStateVersion=Re,ne.needsLights&&(Ge.ambientLightColor.value=J.state.ambient,Ge.lightProbe.value=J.state.probe,Ge.directionalLights.value=J.state.directional,Ge.directionalLightShadows.value=J.state.directionalShadow,Ge.spotLights.value=J.state.spot,Ge.spotLightShadows.value=J.state.spotShadow,Ge.rectAreaLights.value=J.state.rectArea,Ge.ltc_1.value=J.state.rectAreaLTC1,Ge.ltc_2.value=J.state.rectAreaLTC2,Ge.pointLights.value=J.state.point,Ge.pointLightShadows.value=J.state.pointShadow,Ge.hemisphereLights.value=J.state.hemi,Ge.directionalShadowMap.value=J.state.directionalShadowMap,Ge.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ge.spotShadowMap.value=J.state.spotShadowMap,Ge.spotLightMatrix.value=J.state.spotLightMatrix,Ge.spotLightMap.value=J.state.spotLightMap,Ge.pointShadowMap.value=J.state.pointShadowMap,Ge.pointShadowMatrix.value=J.state.pointShadowMatrix),ne.currentProgram=qe,ne.uniformsList=null,qe}function $i(L){if(L.uniformsList===null){const Z=L.currentProgram.getUniforms();L.uniformsList=Pr.seqWithValue(Z.seq,L.uniforms)}return L.uniformsList}function Qi(L,Z){const te=he.get(L);te.outputColorSpace=Z.outputColorSpace,te.batching=Z.batching,te.batchingColor=Z.batchingColor,te.instancing=Z.instancing,te.instancingColor=Z.instancingColor,te.instancingMorph=Z.instancingMorph,te.skinning=Z.skinning,te.morphTargets=Z.morphTargets,te.morphNormals=Z.morphNormals,te.morphColors=Z.morphColors,te.morphTargetsCount=Z.morphTargetsCount,te.numClippingPlanes=Z.numClippingPlanes,te.numIntersection=Z.numClipIntersection,te.vertexAlphas=Z.vertexAlphas,te.vertexTangents=Z.vertexTangents,te.toneMapping=Z.toneMapping}function Ko(L,Z,te,ne,J){Z.isScene!==!0&&(Z=j),Ue.resetTextureUnits();const ve=Z.fog,Re=ne.isMeshStandardMaterial?Z.environment:null,Oe=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Jn,Ie=(ne.isMeshStandardMaterial?ke:Ke).get(ne.envMap||Re),Xe=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,qe=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ge=!!te.morphAttributes.position,tt=!!te.morphAttributes.normal,pt=!!te.morphAttributes.color;let At=0;ne.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(At=v.toneMapping);const _t=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,gt=_t!==void 0?_t.length:0,We=he.get(ne),bt=p.state.lights;if(_e===!0&&(V===!0||L!==b)){const Ht=L===b&&ne.id===E;xe.setState(ne,L,Ht)}let ut=!1;ne.version===We.__version?(We.needsLights&&We.lightsStateVersion!==bt.state.version||We.outputColorSpace!==Oe||J.isBatchedMesh&&We.batching===!1||!J.isBatchedMesh&&We.batching===!0||J.isBatchedMesh&&We.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&We.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&We.instancing===!1||!J.isInstancedMesh&&We.instancing===!0||J.isSkinnedMesh&&We.skinning===!1||!J.isSkinnedMesh&&We.skinning===!0||J.isInstancedMesh&&We.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&We.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&We.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&We.instancingMorph===!1&&J.morphTexture!==null||We.envMap!==Ie||ne.fog===!0&&We.fog!==ve||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==xe.numPlanes||We.numIntersection!==xe.numIntersection)||We.vertexAlphas!==Xe||We.vertexTangents!==qe||We.morphTargets!==Ge||We.morphNormals!==tt||We.morphColors!==pt||We.toneMapping!==At||We.morphTargetsCount!==gt)&&(ut=!0):(ut=!0,We.__version=ne.version);let Kt=We.currentProgram;ut===!0&&(Kt=ni(ne,Z,J));let ii=!1,Jt=!1,Ri=!1;const Et=Kt.getUniforms(),tn=We.uniforms;if(fe.useProgram(Kt.program)&&(ii=!0,Jt=!0,Ri=!0),ne.id!==E&&(E=ne.id,Jt=!0),ii||b!==L){fe.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Et.setValue(I,"projectionMatrix",L.projectionMatrix),Et.setValue(I,"viewMatrix",L.matrixWorldInverse);const qt=Et.map.cameraPosition;qt!==void 0&&qt.setValue(I,k.setFromMatrixPosition(L.matrixWorld)),Se.logarithmicDepthBuffer&&Et.setValue(I,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Et.setValue(I,"isOrthographic",L.isOrthographicCamera===!0),b!==L&&(b=L,Jt=!0,Ri=!0)}if(J.isSkinnedMesh){Et.setOptional(I,J,"bindMatrix"),Et.setOptional(I,J,"bindMatrixInverse");const Ht=J.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),Et.setValue(I,"boneTexture",Ht.boneTexture,Ue))}J.isBatchedMesh&&(Et.setOptional(I,J,"batchingTexture"),Et.setValue(I,"batchingTexture",J._matricesTexture,Ue),Et.setOptional(I,J,"batchingIdTexture"),Et.setValue(I,"batchingIdTexture",J._indirectTexture,Ue),Et.setOptional(I,J,"batchingColorTexture"),J._colorsTexture!==null&&Et.setValue(I,"batchingColorTexture",J._colorsTexture,Ue));const nn=te.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&me.update(J,te,Kt),(Jt||We.receiveShadow!==J.receiveShadow)&&(We.receiveShadow=J.receiveShadow,Et.setValue(I,"receiveShadow",J.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(tn.envMap.value=Ie,tn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&Z.environment!==null&&(tn.envMapIntensity.value=Z.environmentIntensity),Jt&&(Et.setValue(I,"toneMappingExposure",v.toneMappingExposure),We.needsLights&&Jo(tn,Ri),ve&&ne.fog===!0&&le.refreshFogUniforms(tn,ve),le.refreshMaterialUniforms(tn,ne,U,N,p.state.transmissionRenderTarget[L.id]),Pr.upload(I,$i(We),tn,Ue)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Pr.upload(I,$i(We),tn,Ue),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Et.setValue(I,"center",J.center),Et.setValue(I,"modelViewMatrix",J.modelViewMatrix),Et.setValue(I,"normalMatrix",J.normalMatrix),Et.setValue(I,"modelMatrix",J.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){const Ht=ne.uniformsGroups;for(let qt=0,jr=Ht.length;qt<jr;qt++){const zn=Ht[qt];je.update(zn,Kt),je.bind(zn,Kt)}}return Kt}function Jo(L,Z){L.ambientLightColor.needsUpdate=Z,L.lightProbe.needsUpdate=Z,L.directionalLights.needsUpdate=Z,L.directionalLightShadows.needsUpdate=Z,L.pointLights.needsUpdate=Z,L.pointLightShadows.needsUpdate=Z,L.spotLights.needsUpdate=Z,L.spotLightShadows.needsUpdate=Z,L.rectAreaLights.needsUpdate=Z,L.hemisphereLights.needsUpdate=Z}function $o(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(L,Z,te){const ne=he.get(L);ne.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),he.get(L.texture).__webglTexture=Z,he.get(L.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:te,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Z){const te=he.get(L);te.__webglFramebuffer=Z,te.__useDefaultFramebuffer=Z===void 0};const Qo=I.createFramebuffer();this.setRenderTarget=function(L,Z=0,te=0){C=L,w=Z,T=te;let ne=!0,J=null,ve=!1,Re=!1;if(L){const Ie=he.get(L);if(Ie.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(I.FRAMEBUFFER,null),ne=!1;else if(Ie.__webglFramebuffer===void 0)Ue.setupRenderTarget(L);else if(Ie.__hasExternalTextures)Ue.rebindTextures(L,he.get(L.texture).__webglTexture,he.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Ge=L.depthTexture;if(Ie.__boundDepthTexture!==Ge){if(Ge!==null&&he.has(Ge)&&(L.width!==Ge.image.width||L.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(L)}}const Xe=L.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Re=!0);const qe=he.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(qe[Z])?J=qe[Z][te]:J=qe[Z],ve=!0):L.samples>0&&Ue.useMultisampledRTT(L)===!1?J=he.get(L).__webglMultisampledFramebuffer:Array.isArray(qe)?J=qe[te]:J=qe,F.copy(L.viewport),B.copy(L.scissor),S=L.scissorTest}else F.copy(ee).multiplyScalar(U).floor(),B.copy(Y).multiplyScalar(U).floor(),S=se;if(te!==0&&(J=Qo),fe.bindFramebuffer(I.FRAMEBUFFER,J)&&ne&&fe.drawBuffers(L,J),fe.viewport(F),fe.scissor(B),fe.setScissorTest(S),ve){const Ie=he.get(L.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ie.__webglTexture,te)}else if(Re){const Ie=Z;for(let Xe=0;Xe<L.textures.length;Xe++){const qe=he.get(L.textures[Xe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Xe,qe.__webglTexture,te,Ie)}}else if(L!==null&&te!==0){const Ie=he.get(L.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ie.__webglTexture,te)}E=-1},this.readRenderTargetPixels=function(L,Z,te,ne,J,ve,Re,Oe=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=he.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Re!==void 0&&(Ie=Ie[Re]),Ie){fe.bindFramebuffer(I.FRAMEBUFFER,Ie);try{const Xe=L.textures[Oe],qe=Xe.format,Ge=Xe.type;if(!Se.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=L.width-ne&&te>=0&&te<=L.height-J&&(L.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Oe),I.readPixels(Z,te,ne,J,ze.convert(qe),ze.convert(Ge),ve))}finally{const Xe=C!==null?he.get(C).__webglFramebuffer:null;fe.bindFramebuffer(I.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(L,Z,te,ne,J,ve,Re,Oe=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=he.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Re!==void 0&&(Ie=Ie[Re]),Ie)if(Z>=0&&Z<=L.width-ne&&te>=0&&te<=L.height-J){fe.bindFramebuffer(I.FRAMEBUFFER,Ie);const Xe=L.textures[Oe],qe=Xe.format,Ge=Xe.type;if(!Se.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,tt),I.bufferData(I.PIXEL_PACK_BUFFER,ve.byteLength,I.STREAM_READ),L.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Oe),I.readPixels(Z,te,ne,J,ze.convert(qe),ze.convert(Ge),0);const pt=C!==null?he.get(C).__webglFramebuffer:null;fe.bindFramebuffer(I.FRAMEBUFFER,pt);const At=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await xl(I,At,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,tt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ve),I.deleteBuffer(tt),I.deleteSync(At),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Z=null,te=0){const ne=Math.pow(2,-te),J=Math.floor(L.image.width*ne),ve=Math.floor(L.image.height*ne),Re=Z!==null?Z.x:0,Oe=Z!==null?Z.y:0;Ue.setTexture2D(L,0),I.copyTexSubImage2D(I.TEXTURE_2D,te,0,0,Re,Oe,J,ve),fe.unbindTexture()};const el=I.createFramebuffer(),tl=I.createFramebuffer();this.copyTextureToTexture=function(L,Z,te=null,ne=null,J=0,ve=null){ve===null&&(J!==0?(qi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=J,J=0):ve=0);let Re,Oe,Ie,Xe,qe,Ge,tt,pt,At;const _t=L.isCompressedTexture?L.mipmaps[ve]:L.image;if(te!==null)Re=te.max.x-te.min.x,Oe=te.max.y-te.min.y,Ie=te.isBox3?te.max.z-te.min.z:1,Xe=te.min.x,qe=te.min.y,Ge=te.isBox3?te.min.z:0;else{const nn=Math.pow(2,-J);Re=Math.floor(_t.width*nn),Oe=Math.floor(_t.height*nn),L.isDataArrayTexture?Ie=_t.depth:L.isData3DTexture?Ie=Math.floor(_t.depth*nn):Ie=1,Xe=0,qe=0,Ge=0}ne!==null?(tt=ne.x,pt=ne.y,At=ne.z):(tt=0,pt=0,At=0);const gt=ze.convert(Z.format),We=ze.convert(Z.type);let bt;Z.isData3DTexture?(Ue.setTexture3D(Z,0),bt=I.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Ue.setTexture2DArray(Z,0),bt=I.TEXTURE_2D_ARRAY):(Ue.setTexture2D(Z,0),bt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,Z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,Z.unpackAlignment);const ut=I.getParameter(I.UNPACK_ROW_LENGTH),Kt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ii=I.getParameter(I.UNPACK_SKIP_PIXELS),Jt=I.getParameter(I.UNPACK_SKIP_ROWS),Ri=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,_t.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,_t.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Xe),I.pixelStorei(I.UNPACK_SKIP_ROWS,qe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ge);const Et=L.isDataArrayTexture||L.isData3DTexture,tn=Z.isDataArrayTexture||Z.isData3DTexture;if(L.isDepthTexture){const nn=he.get(L),Ht=he.get(Z),qt=he.get(nn.__renderTarget),jr=he.get(Ht.__renderTarget);fe.bindFramebuffer(I.READ_FRAMEBUFFER,qt.__webglFramebuffer),fe.bindFramebuffer(I.DRAW_FRAMEBUFFER,jr.__webglFramebuffer);for(let zn=0;zn<Ie;zn++)Et&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,he.get(L).__webglTexture,J,Ge+zn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,he.get(Z).__webglTexture,ve,At+zn)),I.blitFramebuffer(Xe,qe,Re,Oe,tt,pt,Re,Oe,I.DEPTH_BUFFER_BIT,I.NEAREST);fe.bindFramebuffer(I.READ_FRAMEBUFFER,null),fe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(J!==0||L.isRenderTargetTexture||he.has(L)){const nn=he.get(L),Ht=he.get(Z);fe.bindFramebuffer(I.READ_FRAMEBUFFER,el),fe.bindFramebuffer(I.DRAW_FRAMEBUFFER,tl);for(let qt=0;qt<Ie;qt++)Et?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,nn.__webglTexture,J,Ge+qt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,nn.__webglTexture,J),tn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ht.__webglTexture,ve,At+qt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ht.__webglTexture,ve),J!==0?I.blitFramebuffer(Xe,qe,Re,Oe,tt,pt,Re,Oe,I.COLOR_BUFFER_BIT,I.NEAREST):tn?I.copyTexSubImage3D(bt,ve,tt,pt,At+qt,Xe,qe,Re,Oe):I.copyTexSubImage2D(bt,ve,tt,pt,Xe,qe,Re,Oe);fe.bindFramebuffer(I.READ_FRAMEBUFFER,null),fe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else tn?L.isDataTexture||L.isData3DTexture?I.texSubImage3D(bt,ve,tt,pt,At,Re,Oe,Ie,gt,We,_t.data):Z.isCompressedArrayTexture?I.compressedTexSubImage3D(bt,ve,tt,pt,At,Re,Oe,Ie,gt,_t.data):I.texSubImage3D(bt,ve,tt,pt,At,Re,Oe,Ie,gt,We,_t):L.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ve,tt,pt,Re,Oe,gt,We,_t.data):L.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ve,tt,pt,_t.width,_t.height,gt,_t.data):I.texSubImage2D(I.TEXTURE_2D,ve,tt,pt,Re,Oe,gt,We,_t);I.pixelStorei(I.UNPACK_ROW_LENGTH,ut),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Kt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ii),I.pixelStorei(I.UNPACK_SKIP_ROWS,Jt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ri),ve===0&&Z.generateMipmaps&&I.generateMipmap(bt),fe.unbindTexture()},this.initRenderTarget=function(L){he.get(L).__webglFramebuffer===void 0&&Ue.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Ue.setTextureCube(L,0):L.isData3DTexture?Ue.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Ue.setTexture2DArray(L,0):Ue.setTexture2D(L,0),fe.unbindTexture()},this.resetState=function(){w=0,T=0,C=null,fe.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}const $d=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:4,AddEquation:100,AddOperation:2,AdditiveBlending:2,AgXToneMapping:6,AlphaFormat:1021,AlwaysCompare:519,AlwaysDepth:1,AlwaysStencilFunc:519,ArcCurve:Mo,ArrayCamera:Oo,BackSide:1,BasicDepthPacking:3200,Box3:Nn,BoxGeometry:On,BufferAttribute:Gt,BufferGeometry:yt,ByteType:1010,Cache:Cr,Camera:Vs,CanvasTexture:Fn,CatmullRomCurve3:Js,CineonToneMapping:3,CircleGeometry:Or,ClampToEdgeWrapping:1001,Color:Ve,ColorManagement:ot,ConstantAlphaFactor:213,ConstantColorFactor:211,CubeCamera:Hs,CubeReflectionMapping:301,CubeRefractionMapping:302,CubeTexture:Ws,CubeUVReflectionMapping:306,CubicBezierCurve:$s,CubicBezierCurve3:yo,CullFaceBack:1,CullFaceFront:2,CullFaceNone:0,Curve:fn,CurvePath:Eo,CustomBlending:5,CustomToneMapping:5,CylinderGeometry:Zn,Data3DTexture:mo,DataArrayTexture:Bs,DataTexture:Ys,DefaultLoadingManager:Io,DepthFormat:1026,DepthStencilFormat:1027,DepthTexture:Br,DirectionalLight:sa,DoubleSide:2,DstAlphaFactor:206,DstColorFactor:208,DynamicDrawUsage:35048,EllipseCurve:kr,EqualCompare:514,EqualDepth:4,EquirectangularReflectionMapping:303,EquirectangularRefractionMapping:304,Euler:Vt,EventDispatcher:ti,ExternalTexture:Zs,Float32BufferAttribute:Ze,FloatType:1015,FogExp2:Fr,FrontSide:0,Frustum:Nr,GLSL3:ws,GreaterCompare:516,GreaterDepth:6,GreaterEqualCompare:518,GreaterEqualDepth:5,Group:Fi,HalfFloatType:1016,HemisphereLight:No,IcosahedronGeometry:Gr,ImageLoader:Uo,ImageUtils:fo,InstancedBufferAttribute:As,InstancedBufferGeometry:Bo,InstancedMesh:js,IntType:1013,InterleavedBuffer:Bl,InterleavedBufferAttribute:qs,KeepStencilOp:7680,Layers:Os,LessCompare:513,LessDepth:2,LessEqualCompare:515,LessEqualDepth:3,Light:ra,LineCurve:Qs,LineCurve3:So,LinearFilter:1006,LinearMipMapLinearFilter:1008,LinearMipmapLinearFilter:1008,LinearMipmapNearestFilter:1007,LinearSRGBColorSpace:Jn,LinearToneMapping:1,LinearTransfer:Hi,Loader:Wr,LoadingManager:Lo,Material:Bn,MathUtils:Mi,Matrix3:$e,Matrix4:ht,MaxEquation:104,Mesh:Rt,MeshBasicMaterial:Un,MeshDepthMaterial:Po,MeshDistanceMaterial:Do,MeshLambertMaterial:gn,MeshPhongMaterial:Tn,MeshStandardMaterial:Co,MinEquation:103,MirroredRepeatWrapping:1002,MixOperation:1,MultiplyBlending:4,MultiplyOperation:0,NearestFilter:1003,NearestMipmapLinearFilter:1005,NearestMipmapNearestFilter:1004,NeutralToneMapping:7,NeverCompare:512,NeverDepth:0,NoBlending:0,NoColorSpace:"",NoToneMapping:0,NormalBlending:1,NotEqualCompare:517,NotEqualDepth:7,Object3D:Dt,ObjectSpaceNormalMap:1,OneFactor:201,OneMinusConstantAlphaFactor:214,OneMinusConstantColorFactor:212,OneMinusDstAlphaFactor:207,OneMinusDstColorFactor:209,OneMinusSrcAlphaFactor:205,OneMinusSrcColorFactor:203,OrthographicCamera:Ki,PCFShadowMap:1,PCFSoftShadowMap:2,PMREMGenerator:Ds,Path:Rs,PerspectiveCamera:Yt,Plane:En,PlaneGeometry:hn,PolyhedronGeometry:zr,QuadraticBezierCurve:ea,QuadraticBezierCurve3:bo,Quaternion:Zt,RED_GREEN_RGTC2_Format:36285,RED_RGTC1_Format:36283,REVISION:"180",RGBADepthPacking:3201,RGBAFormat:1023,RGBAIntegerFormat:1033,RGBA_ASTC_10x10_Format:37819,RGBA_ASTC_10x5_Format:37816,RGBA_ASTC_10x6_Format:37817,RGBA_ASTC_10x8_Format:37818,RGBA_ASTC_12x10_Format:37820,RGBA_ASTC_12x12_Format:37821,RGBA_ASTC_4x4_Format:37808,RGBA_ASTC_5x4_Format:37809,RGBA_ASTC_5x5_Format:37810,RGBA_ASTC_6x5_Format:37811,RGBA_ASTC_6x6_Format:37812,RGBA_ASTC_8x5_Format:37813,RGBA_ASTC_8x6_Format:37814,RGBA_ASTC_8x8_Format:37815,RGBA_BPTC_Format:36492,RGBA_ETC2_EAC_Format:37496,RGBA_PVRTC_2BPPV1_Format:35843,RGBA_PVRTC_4BPPV1_Format:35842,RGBA_S3TC_DXT1_Format:33777,RGBA_S3TC_DXT3_Format:33778,RGBA_S3TC_DXT5_Format:33779,RGBFormat:1022,RGB_BPTC_SIGNED_Format:36494,RGB_BPTC_UNSIGNED_Format:36495,RGB_ETC1_Format:36196,RGB_ETC2_Format:37492,RGB_PVRTC_2BPPV1_Format:35841,RGB_PVRTC_4BPPV1_Format:35840,RGB_S3TC_DXT1_Format:33776,RGFormat:1030,RGIntegerFormat:1031,Ray:go,RedFormat:1028,RedIntegerFormat:1029,ReinhardToneMapping:2,RenderTarget:po,RepeatWrapping:1e3,ReverseSubtractEquation:102,RingGeometry:ia,SIGNED_RED_GREEN_RGTC2_Format:36286,SIGNED_RED_RGTC1_Format:36284,SRGBColorSpace:Nt,SRGBTransfer:ft,Scene:_o,ShaderChunk:Je,ShaderLib:cn,ShaderMaterial:en,Shape:na,ShapeGeometry:Vr,ShapeUtils:Si,ShortType:1011,Source:Ur,Sphere:wi,SphereGeometry:Qn,SplineCurve:ta,SrcAlphaFactor:204,SrcAlphaSaturateFactor:210,SrcColorFactor:202,StaticDrawUsage:35044,SubtractEquation:101,SubtractiveBlending:3,TangentSpaceNormalMap:0,Texture:Bt,TextureLoader:Fo,TorusGeometry:Hr,Triangle:sn,UVMapping:300,Uint16BufferAttribute:zs,Uint32BufferAttribute:ks,UniformsLib:Ee,UniformsUtils:Gs,UnsignedByteType:1009,UnsignedInt101111Type:35899,UnsignedInt248Type:1020,UnsignedInt5999Type:35902,UnsignedIntType:1014,UnsignedShort4444Type:1017,UnsignedShort5551Type:1018,UnsignedShortType:1012,VSMShadowMap:3,Vector2:Ce,Vector3:H,Vector4:Mt,WebGLCoordinateSystem:2e3,WebGLCubeRenderTarget:Xs,WebGLRenderTarget:jt,WebGLRenderer:Xo,WebGLUtils:Wo,WebGPUCoordinateSystem:2001,WebXRController:Rr,ZeroFactor:200,createCanvasElement:ho},Symbol.toStringTag,{value:"Module"})),Er=1.2,Ft=[["求实楼","医政广场","实",1165,940,1212,940,1058,940,"从医政广场向西望，求实楼的玻璃幕墙收成六边形。白色外框里，层层水平遮阳板勾出整座楼的轮廓。"],["生命连廊","教学区","知",1224,687,1224,744,1271,606,"这条约 25 米高的连廊沿镜湖转弯，把北侧和东侧的教学组团连在一起。试着从空中找一找屋顶的菱形纹样。"],["精诚广场","北门","诚",1059,469,1059,443,1059,535,"沿北门中轴往南，求真楼在右，求知楼在左。穿过两栋楼之间的连廊，就能看到伸向镜湖的栈桥。"],["镜湖","湖心栈桥","镜",1058,622,1082,582,902,699,"镜湖南接坤溪，再向南流入思湖。站在折线栈桥上，能望见对岸的大学生活动中心和环湖连廊。"],["大学生活动中心","镜湖西岸","艺",845,784,878,784,900,691,"两片相交的椭圆体沿镜湖西岸展开。绕到湖边，可以看见弧形玻璃和白色横带在水面上的倒影。"],["思源餐厅","生活区","源",890,896,903,896,815,877,"餐厅藏在两座起伏的绿丘下。沿中庭走一圈，能看到弯曲的屋面步道和朝向红枫苑的生活区。"],["红枫苑","学生公寓","枫",733,946,751,951,678,882,"三幢红枫苑沿云杉路依次向南排开。以身后的思源餐厅为中心，西侧是公寓，南侧是体育馆。"],["体育场","田径跑道","行",858,1199,838,1179,912,1356,"体育馆南面是环形跑道，西侧分布篮球场和网球场。沿跑道绕场一圈，回望北侧的校园天际线。"]].map(([i,e,t,n,r,s,a,o,l,c],u)=>({id:u,name:i,area:e,seal:t,x:n,z:r,sx:s,sz:a,lx:o,lz:l,info:c})),jn=[[848,627],[878,605],[901,601],[916,628],[945,623],[951,592],[1006,583],[1038,596],[1053,602],[1069,605],[1094,598],[1108,610],[1142,608],[1151,668],[1207,683],[1212,707],[1152,723],[1152,748],[1181,747],[1181,726],[1200,730],[1200,759],[1150,759],[1140,721],[1060,724],[1055,753],[1017,748],[972,788],[949,817],[940,877],[954,971],[1019,1090],[1020,1132],[961,1150],[971,1185],[1069,1188],[1105,1193],[1085,1260],[1077,1408],[1081,1496],[1090,1607],[1080,1614],[965,1611],[963,1601],[1076,1600],[1064,1519],[1058,1449],[1065,1373],[1067,1230],[1035,1220],[1035,1193],[952,1190],[948,1106],[956,1093],[942,1023],[916,909],[921,868],[926,779],[866,718],[838,652]],wn=[jn,[[912,1498],[995,1496],[1025,1512],[1012,1585],[915,1585]],[[613,641],[611,631],[866,631],[866,647]],[[1206,685],[1476,685],[1476,707],[1206,708]],[[1480,418],[1502,418],[1499,878],[1474,878]],[[1475,999],[1501,999],[1490,2154],[1463,2142]],[[641,418],[653,425],[328,1968],[308,1972]],[[392,1977],[533,1975],[678,1650],[1453,1650],[1453,1681],[699,1681],[541,2016],[346,2016]],[[250,2120],[162,2090],[530,200],[560,200]]],ei=[[7,[[1082,550],[1082,633],[1040,613],[1040,550]]],[8,[[1032,637],[1083,568]]],[4,[[1043,761],[1043,615]]],[9,[[900,755],[937,764],[974,792],[993,811]]],[9,[[927,763],[942,792],[973,823]]],[16,[[900,1e3],[1030,1e3]]],[28,[[900,1165],[1110,1165]]],[19,[[1196,637],[1196,758]]],[14,[[1380,653],[1380,741]]],[14,[[1224,665],[1224,746]]],[12,[[1355,883],[1355,960]]],[14,[[883,1476],[1132,1476]]],[28,[[1410,892],[1543,892]]],[18,[[1410,980],[1543,980]]]],Dr=[[1344,763,119,31,5,0],[1344,839,119,31,5,0],[1301,801,24,46,5,1],[1391,801,25,46,5,0],[1300,599,183,46,5,0],[1174,459,132,33,5,1],[1119,494,21,40,5,0],[1230,496,20,43,5,1],[940,459,134,34,5,1],[884,496,21,41,5,1],[997,494,21,38,5,0],[1315,1042,196,36,5,1],[1255,1087,74,54,5,1],[1314,1133,193,36,5,1],[1399,1087,28,54,5,0],[771,476,86,63,4,3],[735,561,43,30,2,3],[706,770,98,31,9,2],[685,881,108,30,10,2],[658,994,107,30,10,2],[631,1106,109,30,10,2],[474,2090,69,69,5,1],[415,2090,26,99,5,0]],qo=[["求真楼",944,462],["求知楼",1177,462],["弘毅楼",1340,600],["求是楼",1350,800],["求瞻楼",1308,1067],["动物中心",774,478],["聚贤北苑",705,770],["体育馆",831,1095],["思湖",980,1103],["坤溪",931,870],["医政广场",1289,941],["东门",1432,940],["国际交流中心",458,2090]],Yo=[[686,413],[1454,406],[1452,2180],[389,2180],[317,2070]],Is=[[886,538],[967,527],[1056,524],[1159,535],[1200,552],[1235,583],[1264,638],[1273,711],[1273,865]],Qd=[[14,[[328,2058],[689,418],[1440,418],[1440,857],[1415,905],[1415,972],[1438,1010],[1438,1648]]],[14,[[497,1164],[1441,1164]]],[12,[[847,416],[851,641],[857,722]]],[12,[[1264,407],[1264,521],[1294,549],[1445,549]]],[11,[[681,611],[722,611],[875,568]]],[13,[[463,1625],[1441,1625]]],[11,[[586,1166],[537,1448],[485,1626]]],[12,[[1136,845],[1136,1038],[1200,1038],[1200,1166]]],[11,[[1135,856],[1438,856]]],[12,[[686,1670],[550,2026],[550,2155],[1430,2155],[1430,1705],[712,1705]]],[42,[[150,390],[637,311],[1013,301],[1709,303]]],[33,[[1541,50],[1541,2380]]],[36,[[95,2240],[1975,2240]]],[20,[[195,2230],[598,325]]]],ep=[[9,[[1059,298],[1059,560]]],[18,[[1131,939],[1568,939]]],[12,[[1057,827],[1057,1166]]],[9,[[1060,1078],[1221,1078]]],[9,[[975,820],[1402,820]]],[6,[[1214,560],[1214,857]]],[6,[[1150,561],[1150,735],[1084,798],[1010,761],[965,818],[969,905],[991,986],[992,1070]]],[7,[[865,599],[959,572],[1091,576],[1164,586],[1218,627]]],[8,[[648,801],[707,814],[771,799],[811,798],[863,774],[926,774],[950,798]]],[10,[[610,915],[658,930],[713,924],[776,949],[870,947]]],[11,[[598,1041],[661,1028],[716,1049],[764,1016],[856,1018],[916,1006]]],[10,[[666,1156],[674,1128],[721,1125],[737,1115],[737,977],[756,905],[781,830],[772,777]]],[9,[[775,793],[801,772],[864,756],[932,761],[963,787]]],[9,[[910,771],[921,821],[908,892],[920,977],[919,1122],[888,1160]]],[7,[[922,892],[769,898]]],[10,[[747,1170],[747,1442],[578,1442],[540,1626]]],[8,[[913,1170],[913,1620]]],[6,[[910,1331],[1080,1331]]],[8,[[1115,1151],[1115,1620]]],[8,[[895,1480],[1121,1480]]],[8,[[1006,1173],[1006,1487]]],[8,[[975,797],[1040,793],[1088,834],[1093,907]]]];function Ji(i,e,t){let n=!1;for(let r=0,s=t.length-1;r<t.length;s=r++){const[a,o]=t[r],[l,c]=t[s];e<o!=e<c&&i<(l-a)*(e-o)/(c-o)+a&&(n=!n)}return n}function qr(i,e,t,n){for(let r=1;r<n.length;r++){let[s,a]=n[r-1],o=n[r][0]-s,l=n[r][1]-a,c=Math.max(0,Math.min(1,((i-s)*o+(e-a)*l)/(o*o+l*l)));if((i-s-o*c)**2+(e-a-l*c)**2<t*t/4)return!0}return!1}function tp(i,e){return wn.some(t=>Ji(i,e,t))&&!ei.some(([t,n])=>qr(i,e,t,n))}function np(i,e){return(Ji(i,e,Yo)||i>1400&&i<1534&&e>878&&e<996||e>=311&&e<=420&&i>1033&&i<1087)&&!tp(i,e)}function ip(i,e,t){const n=new Co({map:i,roughness:.76,metalness:.015});return n.onBeforeCompile=r=>{const{grass:s,mineral:a,granite:o,road:l,poreNormal:c,rough:u}=e;Object.assign(r.uniforms,{lawnMap:{value:s},stoneMap:{value:a},granite:{value:o},asphalt:{value:l},normalPores:{value:c},roughTex:{value:u},...t}),r.vertexShader=`varying vec3 siteP;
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
  `)},n}function rp(i){const{box:e,metal:t,stone:n,terrain:r}=i;for(const s of[-1,1]){for(const[a,o]of[[1172,1256],[1266,1294],[1304,1382]]){const l=Math.round((o-a)/1.4),c=(o-a)/l;for(let u=0;u<l;u++){let h=a+(u+.5)*c;e(h,.059,939+s*7.62,c-.019,.13,.22,9803141,0,n),e(h,.056,939+s*8.72,c-.019,.12,.19,12105646,0,n)}for(const u of[a,o]){e(u,.094,939+s*5.73,.21,.188,3.99,11973805,0,n);for(const h of[5.9,8.8])r.shade(u,939+s*h,.83,1.3,.23)}}for(const a of[1169,1256,1266,1294,1304,1382])for(let o=0;o<22;o++){const l=9.51+o*1.42;Math.abs(l-36+.1009*(a-1170))<2.1||e(a,.026,939+s*l,.152,.07,1.4,9670532,0,n)}for(let a=1182;a<1392;a+=17.4){let o=939+s*3.186;e(a,.014,o,1.01,.025,.292,4212550,0,t);for(let l=0;l<9;l++)e(a+(l-4)*.103,.031,o,.054,.018,.229,1778726)}for(let a=0;a<12;a++){let o=1180+a*15;a===5||a===8||r.shade(o,939+s*13,2.14,2.07,.39)}}for(let s of[1129.7,1142.1])for(let a=865;a<1023;a+=1.72)Math.abs(a-939)>11&&e(s,.076,a,.19,.16,1.699,11184550,0,n);for(let s=-5;s<=5;s++)e(1136,.022,939+1.6*s,8,.029,.71,15329503)}function sp(i,e,t,n){const r=document.createElement("canvas");r.width=r.height=4096;const s=r.getContext("2d",{willReadFrequently:!0}),a=(M,R,A,N,U)=>{s.fillStyle=U,s.fillRect(M,R,A,N)},o=(M,R,A=0,N=!1)=>{s.beginPath(),M.forEach(([U,z],X)=>X?s.lineTo(U,z):s.moveTo(U,z)),N&&s.closePath(),A?(s.strokeStyle=R,s.lineWidth=A,s.stroke()):(s.fillStyle=R,s.fill())},l=(M,R,A,N,U,z=0,X=0)=>{s.beginPath(),s.ellipse(M,R,A,N,X,0,Math.PI*2),z?(s.lineWidth=z,s.strokeStyle=U,s.stroke()):(s.fillStyle=U,s.fill())},c=(M,R,A,N,U,z=0)=>{s.beginPath(),s.arc(M,R-N,A,Math.PI,Math.PI*2),s.arc(M,R+N,A,0,Math.PI),s.closePath(),z?(s.lineWidth=z,s.strokeStyle=U,s.stroke()):(s.fillStyle=U,s.fill())};s.scale(2,2),s.translate(0,-224),s.lineJoin=s.lineCap="round";const u="#91af57",h="#d3d0c7",d="#f7f6ea";a(0,224,2048,2048,"#789454"),o(Yo,u),a(1024,313,68,228,h),a(790,668,126,114,h),l(887,706,80,47,h,0,-.4),a(973,817,161,247,h),a(753,1028,162,135,h),a(680,655,130,82,h),a(1223,710,173,137,h),a(1147,890,392,99,h);for(let[M,R,A,N]of Dr)a(M-A/2-5,R-N/2-5,A+10,N+10,h);o(Is,"#c6c4bc",49);for(let[M,R]of ep)o(R,"#95977a",M+1),o(R,"#e2dccb",M);for(let[M,R]of Qd)o(R,"#c6c6bc",M+5),o(R,"#555960",M),o(R,"#d5d6d3",M-.9),o(R,"#606469",M-1.65),s.setLineDash([4,6]),o(R,M>28?"#dbc48a":"#b3b4ac",.4),s.setLineDash([]);for(let[M,R]of[[1136,939],[747,1164],[1416,940],[1058,418]])for(let A=-5;A<=5;A++)a(M-4,R+A*1.6,8,.78,d);for(const M of wn)o(M,"#bab99b",3,!0),o(M,"#418d96");for(let[M,R]of ei)o(R,"#f4eddb",M+.8),o(R,"#c9af88",M);for(let M of[-1,1]){let R=939+M*25;a(1169,R-16,227,32,u),a(1174,R-14,216,28,"#7d9c45");for(let A of[1256,1294,1382])a(A,R-16,10,32,h);o([[1170,R+M*11],[1388,R-M*11]],h,3),a(1441,R-6,78,12,u)}a(1172,931,222,16,"#83a644");for(let M of[1257,1295,1383])a(M,931,8,16,h);a(1150,936,247,7,h);for(let M of[893,984])a(1168,M,226,1.1,"#909899");a(1028,500,58,47,h),a(1045,451,26,59,u),a(747,1179,184,301,"#d6d8c5"),c(837,1329,74,67,"#bf5843");for(let M=0;M<9;M++)c(837,1329,61+M*1.52,67,"#fae0ca",.32);c(837,1329,60.6,67,"#79aa56");for(let M=0;M<12;M++)a(790,1247+M*13.7,94,13.7,M%2?"#6fa467":"#80b277");const f=(M,R=.45)=>o(M,d,R),g=(M,R,A,N)=>f([[M,R],[M+A,R],[M+A,R+N],[M,R+N],[M,R]]);g(789,1246,96,166),f([[789,1329],[885,1329]]),l(837,1329,12,12,d,.5);for(let M of[1,-1]){const R=1329-M*83;g(809,R,56,21*M),g(825,R,24,7*M),a(764,R+16*M,13,.8,d)}function x(M,R,A){if(a(M-15,R-25,30,50,A?"#518b80":"#c7756e"),a(M-12,R-21,24,42,A?"#3d80ad":"#339787"),g(M-12,R-21,24,42),f([[M-12,R],[M+12,R]]),A)g(M-9,R-21,18,42),g(M-9,R-13,18,26),f([[M,R-13],[M,R+13]]);else{l(M,R,3,3,d,.36);for(let N of[1,-1])l(M,R+N*13,3.5,3.5,"#bb6357"),a(M-3.5,R+N*13,7,N*8,"#bb6357"),l(M,R+N*13,3.5,3.5,d,.36),g(M-3.5,R+N*13,7,N*8)}}for(let M=0;M<6;M++)x(560+31*M,1210,!1),M<4&&(x(555+31*M,1264,!1),x(550+31*M,1320,!0),x(411+31*M,1870,!0));for(let M of[761,793])x(M,693,!1);const m=document.createElement("canvas");m.width=m.height=2048;let p=m.getContext("2d");p.drawImage(r,0,0,2048,2048),p.translate(0,-224),p.fillStyle="#132e35aa",p.fillRect(0,224,2048,2048),p.strokeStyle="#c8ddd4",p.fillStyle="#a5c4b8",p.lineWidth=1.7;for(let[M,R,A,N]of[...Dr,[1060,939,99,100],[829,1095,138,112]])p.fillRect(M-A/2,R-N/2,A,N),p.strokeRect(M-A/2,R-N/2,A,N);for(let[M,R,A,N,U]of[[887,704,32,46,-.55],[917,700,66,30,-.5],[837,847,54,41,0],[830,964,59,42,0]])p.beginPath(),p.ellipse(M,R,A,N,U,0,Math.PI*2),p.fill(),p.stroke();p.strokeStyle="#eac289",p.lineWidth=18,p.lineJoin="round",p.beginPath(),Is.forEach(([M,R])=>p.lineTo(M,R)),p.stroke();const y=s.getImageData(0,0,4096,4096).data;function _(M,R){let A=4*(Math.floor(M*2)+Math.floor((R-224)*2)*4096);return y[A+1]>y[A]+12&&y[A+1]>y[A+2]+42}function v(M,R,A,N=A,U=.56){s.save(),s.translate(M,R),s.scale(A,N);let z=s.createRadialGradient(0,0,0,0,0,1);z.addColorStop(0,"rgba(19,30,22,"+U+")"),z.addColorStop(.6,"rgba(23,36,27,"+U*.43+")"),z.addColorStop(1,"rgba(23,33,29,0)"),s.fillStyle=z,s.fillRect(-1,-1,2,2),s.restore()}for(let[M,R,A,N]of[...Dr,[1059,939,106,110],[829,1095,138,112],[895,706,108,80]])for(let U=0;U<7;U++)a(M-A/2-U,R-N/2-U,A+U*2,N+U*2,"rgba(45,50,42,0.075)");let P=new Fn(r);P.colorSpace=Nt,P.anisotropy=8;const w=ip(P,e,n);let T=new Rt(new hn(2048,2048),w);T.rotation.x=-Math.PI/2,T.position.set(1024,0,1248),T.receiveShadow=!0,i.add(T);const C=document.createElement("canvas");C.width=C.height=1024;const E=C.getContext("2d");let b=385,F=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296;E.fillStyle="#7f887f",E.fillRect(0,0,1024,1024);for(let M=0;M<1024;M+=128)for(let R=0;R<1024;R+=128){E.fillStyle=["#556e40","#617d52","#728650","#789259"][Math.floor(F()*4)],E.fillRect(M+5,R+4,118,120);for(let A=0;A<48;A++)E.fillStyle=A%2?"#30412550":"#25422659",E.beginPath(),E.arc(M+6+F()*116,R+5+F()*118,3+F()*7,0,Math.PI*2),E.fill()}const B=new Fn(C);B.colorSpace=Nt,B.wrapS=B.wrapT=1e3,B.repeat.set(6,6);let S=new Rt(new hn(9600,9600),new gn({map:B}));return S.rotation.x=-Math.PI/2,S.position.y=-.3,i.add(S),{map:m,shade:v,grass:_,surfaceMap:P,mesh:T}}function ap(i,e,t){const n=new Bo;let r=[],s=[];for(let c=0;c<3;c++){const u=c*2.0944,h=Math.cos(u),d=Math.sin(u);for(const[f,g,x]of[[-.016,0,.02],[.016,0,.02],[.01,.145,.082]])r.push(h*f-d*x,g*(1+c*.06),d*f+h*x),s.push(0,1,0)}n.setAttribute("position",new Ze(r,3)),n.setAttribute("normal",new Ze(s,3));const a=new gn({side:2}),o={value:216};a.onBeforeCompile=c=>{c.uniforms.patches={value:e.surfaceMap},c.uniforms.breeze=t.time,c.uniforms.density=o,c.vertexShader=`uniform sampler2D patches;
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
normal=normalize(mat3(viewMatrix)*vec3(0.,1.,0.));`)};const l=new Rt(n,a);return l.frustumCulled=!1,l.receiveShadow=!0,i.add(l),(c,u)=>{o.value=c===2?284:204,n.instanceCount=o.value*o.value,l.visible=c>0&&u.position.y<19}}function op(i,e){const t="directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]",n=Je.lights_fragment_begin;n.includes(t)&&!n.includes("campusNearCoord")&&(Je.lights_fragment_begin=n.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap\[ i \].+?;/,`#if NUM_DIR_LIGHT_SHADOWS == 2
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
   #endif`));const r=new sa(16777215,0);i.add(r,r.target),r.castShadow=!0;const s=r.shadow;Object.assign(s.camera,{left:-57,right:57,top:57,bottom:-57,near:4,far:1200}),s.camera.updateProjectionMatrix(),s.normalBias=.021,s.bias=-17e-6,s.mapSize.set(2048,2048),e.shadow.autoUpdate=s.autoUpdate=!1;const a=new H(1e4,0,0),o=new H,l=new H,c=new H,u=new H;function h(d,f,g){const x=d.dot(f);d.addScaledVector(f,Math.round(x/g)*g-x)}return(d,f,g,x,m)=>{r.visible=g>0;const p=g===2?3072:2048;p!==s.mapSize.x&&(s.mapSize.set(p,p),s.map&&(s.map.dispose(),s.map=null),x=!0),x&&(e.shadow.needsUpdate=!0),r.visible&&(d.getWorldDirection(l),o.copy(d.position).addScaledVector(l,14),o.y=Math.max(2,o.y),!(!x&&a.distanceToSquared(o)<324)&&(a.copy(o),c.set(f.z,0,-f.x).normalize(),u.crossVectors(f,c).normalize(),h(o,c,114/p),h(o,u,114/p),r.target.position.copy(o),r.position.copy(o).addScaledVector(f,.65),r.target.updateMatrixWorld(),s.needsUpdate=m.shadowMap.needsUpdate=!0))}}function lp(i,e){const t=new Rt(new Qn(2500,72,44),new en({side:1,depthWrite:!1,uniforms:e,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}",fragmentShader:`varying vec3 p;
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
  }`}));return t.renderOrder=-100,t.frustumCulled=!1,i.add(t),t}function cp(i,e,t){const n=new jt(1,1,{format:1028,depthBuffer:!1}),r=new Ki(-1,1,1,-1,.1,2);r.layers.set(7);const s=new Ce,a={shadowBase:{value:s},shadowMask:{value:n.texture},shadowStrength:{value:0},sunVector:t.sunVector};Object.assign(t,a);const o=new en({uniforms:a,depthWrite:!1,depthTest:!1,side:2,vertexShader:`uniform vec2 shadowBase;
  uniform vec3 sunVector;
  void main(){
   vec4 p=instanceMatrix*vec4(position,1.);
   vec2 foot=p.xz-p.y*sunVector.xz/max(sunVector.y,.1);
   gl_Position=vec4((foot-shadowBase)/43.,0.,1.);
  }`,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),l=new H;return(c,u)=>{if(a.shadowStrength.value=u===0||c.position.y>39||t.night.value>.5?0:1,!a.shadowStrength.value)return;let h=u===2?2048:1280;n.setSize(h,h),c.getWorldDirection(l),s.set(c.position.x+17*l.x,c.position.z+17*l.z).multiplyScalar(h/86).round().multiplyScalar(86/h);const d=e.overrideMaterial,f=i.getRenderTarget();e.overrideMaterial=o,i.setRenderTarget(n),i.render(e,r),i.setRenderTarget(f),e.overrideMaterial=d}}const up=new Ki(-1,1,1,-1,0,1);class hp extends yt{constructor(){super(),this.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ze([0,2,0,0,2,0],2))}}const fp=new hp;class dp{constructor(e){this._mesh=new Rt(fp,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,up)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const pp=`
varying vec2 tc;
void main(){tc=uv;gl_Position=vec4(position.xy,0.,1.);}
`;function Tr(i,e){return new dp(new en({uniforms:i,vertexShader:pp,fragmentShader:e,depthTest:!1,depthWrite:!1}))}const mp=`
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
`,gp=`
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
`,vp=`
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
`,xp=`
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
`;function _p(i,e,t){const n=i.extensions.has("EXT_color_buffer_float")&&i.capabilities.maxSamples>=2;let r=null,s=!1;const a=new jt(1,1,{type:1016,samples:4,depthTexture:new Br(1,1,1014)}),o=new jt(1,1,{format:1028,depthBuffer:!1}),l=new jt(1,1,{type:1016,minFilter:1008,generateMipmaps:!0,depthBuffer:!1}),c=new jt(1,1,{type:1016,depthBuffer:!1}),u=new H,h={scatter:{value:c.texture},lightSource:{value:new H},img:{value:a.texture},depths:{value:a.depthTexture},aoTex:{value:o.texture},bloom:{value:l.texture},night:t.night,dusk:t.dusk,texel:{value:new Ce},range:{value:new Ce(e.near,e.far)},lens:{value:new Ce}},d=Tr(h,mp),f=Tr(h,gp),g=Tr(h,vp),x=Tr(h,xp);function m(y){if(s=n&&y>0,!s)return;const _=i.domElement.width,v=i.domElement.height;r!==y&&(a.dispose(),a.samples=Math.min(4,i.capabilities.maxSamples),r=y),a.setSize(_,v);const P=y===2?1:.68;o.setSize(Math.ceil(_*P),Math.ceil(v*P)),l.setSize(Math.ceil(_/4),Math.ceil(v/4)),c.setSize(l.width,l.height),h.texel.value.set(1/_,1/v)}function p(y){if(!s){i.render(y,e);return}const _=e.projectionMatrix.elements;h.lens.value.set(1/_[0],1/_[5]),i.setRenderTarget(a),i.render(y,e),i.setRenderTarget(o),d.render(i),i.setRenderTarget(l),f.render(i),u.copy(e.position).addScaledVector(t.sunVector.value,1200).project(e);const v=Math.max(Math.abs(u.x),Math.abs(u.y));let P=u.z<1&&t.night.value===0?1-Mi.smoothstep(v,.94,1.055):0;h.lightSource.value.set(.5+u.x*.5,.5+u.y*.5,P),P>0&&(i.setRenderTarget(c),g.render(i)),i.setRenderTarget(null),x.render(i)}return{resize:m,draw:p}}const Mp=`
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
`,yp=`
 vec3 outN=inverseTransformDirection(normal,viewMatrix);
 vec2 coord=facadeUV(sitePoint,outN);
 vec3 sight=normalize(sitePoint-cameraPosition);
 float fres=pow(1.-abs(dot(sight,outN)),4.);
`,Sp=`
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
`;function wr(i,e,t,n,r){return i.onBeforeCompile=s=>{Object.assign(s.uniforms,e),s.vertexShader=`varying vec3 sitePoint;
`+s.vertexShader.replace("#include <project_vertex>",`
   #include <project_vertex>
   vec4 localP=vec4(transformed,1.);
   #ifdef USE_INSTANCING
   localP=instanceMatrix*localP;
   #endif
   sitePoint=(modelMatrix*localP).xyz;
  `),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+Mp+n+`
`).replace("#include <opaque_fragment>",yp+r+`
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>t,i}function bp(i,e){let t={...e,poreMap:{value:i.mineral},pigmentMap:{value:i.stone},grainMap:{value:i.wood},reliefMap:{value:i.poreNormal},roughMap:{value:i.rough},apronMap:{value:i.granite}};const n=wr(new Tn({specular:8827587,shininess:72,side:2}),e,"CurtainWall","uniform samplerCube plazaMap; uniform float probeReady;",Sp),r=wr(new Tn({specular:2698024,shininess:14,side:2}),t,"Stone","uniform sampler2D poreMap,pigmentMap,reliefMap,roughMap,apronMap;",`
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
  `),s=wr(new Tn({specular:14936045,shininess:75,side:2}),t,"Metal","uniform sampler2D poreMap;",`
  vec3 ray=reflect(sight,outN);
  float groove=texture2D(poreMap,coord*vec2(.08,2.4)).r;
  vec3 ref=mix(vec3(.086,.11,.12)*(1.-night*.76),dome(ray,4.),smoothstep(-.3,.22,ray.y));
  outgoingLight=outgoingLight*(.79+groove*.25)+ref*(.16+.32*fres);
  `),a=wr(new Tn({specular:4535851,shininess:24,side:2}),t,"Timber","uniform sampler2D grainMap;",`
  vec3 timber=texture2D(grainMap,coord*vec2(.30,.51)).rgb;
  outgoingLight*=.51+clamp(timber*vec3(1.8,4.5,8.),vec3(.02),vec3(1.36));
  `);return{glass:n,stone:r,metal:s,wood:a}}const vt=(i,e,t)=>new H(i,e,t),xt=Math.PI*2;function Ep(i,e,t,n,r){const s=new On,a=new Zn(1,1,1,10),o=new Qn(1,12,8),l=new hn,c=new gn,u=new gn({side:2}),h=new Un({color:16774087}),{glass:d,metal:f,stone:g,wood:x}=bp(e,t);g.shadowSide=f.shadowSide=x.shadowSide=1;const m=new Map,p=new Dt,y=[],_=[];function v(N,U,z,X,ee,Y,se,ce,_e,V=0){let G=N.id+"_"+U.id+"_"+Math.floor(X/230)+"_"+Math.floor(Y/230),k=m.get(G);k||m.set(G,k={geo:N,mat:U,m:[],c:[]}),p.position.set(X,ee,Y),p.scale.set(se,ce,_e),typeof V=="number"?p.rotation.set(0,V,0):p.quaternion.copy(V),p.updateMatrix(),k.m.push(p.matrix.clone()),k.c.push(new Ve(z))}const P=(N,U,z,X,ee,Y,se,ce=0,_e=c)=>v(s,_e,se,N,U,z,X,ee,Y,ce),w=(N,U,z,X,ee,Y,se,ce=0,_e=c)=>v(o,_e,se,N,U,z,X,ee,Y,ce),T=(N,U,z,X,ee,Y,se=c)=>v(a,se,Y,N,U,z,X,ee,X),C=(N,U,z,X,ee=!1,Y=c)=>{let se=vt(...N),ce=vt(...U),_e=se.clone().lerp(ce,.5),V=ce.sub(se),G=new Zt().setFromUnitVectors(vt(0,1,0),V.clone().normalize());v(ee?s:a,Y,X,_e.x,_e.y,_e.z,z,V.length(),z,G)};function E(N,U,z=u,X=[0,0,1,0,1,1,0,1]){let ee=new yt;ee.setAttribute("position",new Ze(N.flat(),3)),ee.setAttribute("uv",new Ze(X,2)),ee.setIndex([0,1,2,0,2,3]),ee.computeVertexNormals();for(let Y=0;Y<4;Y++)b.push({geo:ee,mat:z,c:U,i:Y})}const b=[];function F(N,U,z,X,ee,Y,se=0,ce="#19375b",_e=!1){const V=document.createElement("canvas");V.width=_e?170:1024,V.height=_e?860:Math.max(110,Math.round(1024*Y/ee));let G=V.getContext("2d");if(G.textAlign="center",G.textBaseline="middle",N==="NMU"&&!e.logo){const j="南京医科大学",ye=V.width/j.length;G.font="bold "+Math.min(ye,V.height*.93)+'px KaiTi,STKaiti,"Microsoft YaHei",serif',G.fillStyle=ce,Array.from(j).forEach((Pe,I)=>G.fillText(Pe,(I+.5)*ye,V.height*.53,ye))}else if(N==="NMU"){G.imageSmoothingQuality="high",G.drawImage(e.logo.image,65,3,215,42,0,0,V.width,V.height);const j=G.getImageData(0,0,V.width,V.height);for(let ye=3;ye<j.data.length;ye+=4)j.data[ye]=(j.data[ye]-100)*1.9+124;G.putImageData(j,0,0),G.globalCompositeOperation="source-in",G.fillStyle=ce,G.fillRect(0,0,V.width,V.height)}else G.font="bold "+(_e?142:Math.min(V.height*.9,V.width/N.length))+'px "Microsoft YaHei",sans-serif',G.fillStyle=ce,_e?[...N].forEach((j,ye)=>G.fillText(j,85,(ye+.5)*860/N.length)):G.fillText(N,V.width/2,V.height*.52,V.width);let k=new Fn(V);k.colorSpace=Nt,k.anisotropy=8;const q=new Rt(l,new Un({map:k,transparent:!0,side:z>80?0:2,depthWrite:!1}));return(z>80||N==="NMU"||N.includes("求 实"))&&(q.material.onBeforeCompile=j=>{j.uniforms.night=t.night,j.fragmentShader=`uniform float night;
`+j.fragmentShader.replace("#include <opaque_fragment>",`
     outgoingLight=mix(outgoingLight,vec3(1.36,1.15,.808),night);
     diffuseColor.a=smoothstep(.055,.89,diffuseColor.a);
     #include <opaque_fragment>
    `)}),q.position.set(U,z,X),q.scale.set(ee,Y,1),q.rotation.y=se,i.add(q),q}function B(N,U,z,X,ee){y.push([N,U,z/2,X/2,ee])}function S(N){_.push(N)}function M(N,U){let z=0;for(const X of _)z=Math.max(z,X(N,U)||0);return z}function R(N,U,z=1.9){return y.some(([X,ee,Y,se,ce])=>Math.abs(N-X)<Y+.48&&Math.abs(U-ee)<se+.48&&z<ce+.75)}function A(){for(let{geo:N,mat:U,m:z,c:X}of m.values()){let ee=new js(N,U,z.length);z.forEach((Y,se)=>{ee.setMatrixAt(se,Y),ee.setColorAt(se,X[se])}),ee.castShadow=U!==h&&!U.transparent,ee.receiveShadow=!0,i.add(ee)}for(let N of new Set(b.map(U=>U.mat))){let U=[],z=[],X=[],ee=[],Y=[];for(let V of b)if(V.mat===N){let{position:G,normal:k,uv:q}=V.geo.attributes,j=V.i,ye=U.length/3;U.push(G.getX(j),G.getY(j),G.getZ(j)),z.push(k.getX(j),k.getY(j),k.getZ(j)),X.push(...new Ve(V.c).toArray()),Y.push(q.getX(j),q.getY(j)),j===0&&ee.push(ye,ye+1,ye+2,ye,ye+2,ye+3)}let se=new yt;for(let[V,G]of Object.entries({position:U,normal:z,color:X,uv:Y}))se.setAttribute(V,new Ze(G,V==="uv"?2:3));se.setIndex(ee);let ce=N.clone();ce.vertexColors=!0,ce.onBeforeCompile=N.onBeforeCompile,ce.customProgramCacheKey=N.customProgramCacheKey.bind(N),ce.side=2,ce.shadowSide=2;let _e=new Rt(se,ce);_e.castShadow=_e.receiveShadow=!0,i.add(_e)}m.clear(),b.length=0}return{scene:i,assets:e,env:t,terrain:n,rnd:r,add:v,planeG:l,solid:c,glass:d,stone:g,metal:f,wood:x,glow:h,box:P,ball:w,cyl:T,beam:C,quad:E,sign:F,block:B,blocked:R,surface:S,level:M,finish:A}}function Tp(i,e){function t(r,s,a,o,l,c){i.save(),i.translate(r,s),i.rotate(a);for(let u of[-1,1]){let h=c*(u<0?.8:1),d=i.createLinearGradient(0,0,0,-l);const f=g=>"rgb("+h*g+","+(h+9)*g+","+h*.92*g+")";d.addColorStop(0,f(.62)),d.addColorStop(.7,f(1)),d.addColorStop(1,f(.96)),i.fillStyle=d,i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(o*u,-l*.25,o*.58*u,-l*.74,0,-l),i.lineTo(-u,-l*.39),i.fill(),i.lineWidth=.7,i.strokeStyle="rgba(245,255,221,.28)";for(let g=0;g<4;g++)i.beginPath(),i.moveTo(0,-l*(.16+g*.15)),i.lineTo(o*u*.48,-l*(.31+g*.15)),i.stroke()}i.beginPath(),i.moveTo(0,0),i.lineTo(0,-l*.86),i.stroke(),i.restore()}function n(r,s,a,o,l){let c=a;for(let u=0;u<l;u++){let h=(u+.5)/l,d=r+Math.sin(c)*o/l,f=s-Math.cos(c)*o/l;i.lineWidth=3.7-h*2.9,i.strokeStyle="#99917b",i.beginPath(),i.moveTo(r,s),i.lineTo(d,f),i.stroke();for(let g of[-1,1]){const x=(.72+e()*.43)*(79+19*(1-h));t(d,f+(g<0?4:-6),c+g*(.54+.72*e()),x*(.22+.24*e()),x,160+e()*90)}c+=.22*(e()-.6),r=d,s=f}t(r,s,c,28,83,254)}n(260,457,-.68,191,5),n(260,432,.63,220,5),n(254,509,.05,392,10)}function wp(i){const e={p:[],uv:[],c:[],i:[]},t={p:[],uv:[],c:[],i:[],n:[]},n=vt(0,1,0);function r(l,c,u){const h=c.clone().sub(l).normalize(),d=h.clone().cross(n).normalize(),f=d.clone().cross(h);let g=e.p.length/3;for(let x=0;x<=4;x++){let m=x*Math.PI/2,p=u*Math.sin(m),y=u*Math.cos(m);for(let v=0;v<2;v++){const P=v?.52:1,w=(v?c:l).clone().addScaledVector(d,p*P).addScaledVector(f,y*P);e.p.push(w.x,w.y,w.z),e.uv.push(x/4,v),e.c.push(.68,.7,.68)}const _=g+x*2;x<4&&e.i.push(_,_+1,_+3,_,_+3,_+2)}}function s(l,c,u){let h=.16+i()*.095,d=h*(.63+i()*.48),f=i()*xt;const g=c.clone().cross(n).normalize().applyAxisAngle(c,f),x=g.clone().cross(c);let m=(.72+.76*i())*(.8+.26*u.y),p=t.p.length/3,y=i()*.56;for(let _=0;_<4;_++){let v=_%2,P=_>>1,w=l.clone().addScaledVector(c,P*h).addScaledVector(g,d*(v-.5));const T=u.clone().addScaledVector(x,.5).addScaledVector(g,(v-.5)*.5).normalize();t.p.push(w.x,w.y,w.z),t.n.push(T.x,T.y,T.z),t.uv.push(v,P);let C=m*(P?1.48:.54);t.c.push(C*(.88+y),C,C*(1.19-y*.81))}t.i.push(p,p+1,p+3,p,p+3,p+2)}const a=xt*i();for(let l=0;l<22;l++){const c=(l+.4)/22,u=l*2.4+a+i()*.43,h=vt(0,-.8+c*.98,0),d=vt(Math.cos(u)*.34,-.63+c*1.11,Math.sin(u)*.34);r(h,d,.021-i()*.007);for(let f=0;f<6;f++){let g=u+(f/6-.42)*1.36,x=-.69+1.43*c+(i()-.5)*.48,m=vt(Math.cos(g)*Math.cos(x*1.66),Math.sin(x*1.66),Math.sin(g)*Math.cos(x*1.66)),p=m.clone().multiplyScalar(.55+i()*.13);r(d,p,.011);for(let y=0;y<5;y++){const _=()=>vt(i()-.5,i()-.5,i()-.5);let v=m.clone().addScaledVector(_(),.43).normalize(),P=v.clone().multiplyScalar(.76+.12*i());r(p,P,.005);for(let w=0;w<5;w++){const T=v.clone().addScaledVector(_(),2.23).normalize();s(P.clone().lerp(p,Math.pow(i(),2)*.79),T,v)}}}}function o(l){let c=new yt;for(let[u,h,d]of[["position",l.p,3],["color",l.c,3],["uv",l.uv,2]])c.setAttribute(u,new Ze(h,d));return c.setIndex(l.i),l.n?c.setAttribute("normal",new Ze(l.n,3)):c.computeVertexNormals(),c}return{leaf:o(t),wood:o(e)}}function Ap(i,e,t){let n=4009;const r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,s=Array.from({length:3},()=>wp(r)),a=e(Tp,i.env.time);a.vertexColors=!0,a.alphaTest=.195,a.alphaToCoverage=!0;const o=t.clone();return o.vertexColors=!0,o.side=2,o.onBeforeCompile=t.onBeforeCompile,(l,c,u,h,d,f)=>{const g=s[Math.floor(r()*s.length)],x=r()*xt,m=new Ve(7968855).offsetHSL((r()-.5)*.052,(r()-.5)*.042,(r()-.5)*.041);i.add(g.leaf,a,m,l,c,u,h,d,f,x),i.add(g.wood,o,10056545,l,c,u,h,d,f,x)}}function jo(i,e){const t=document.createElement("canvas");t.width=t.height=i;let n=2731;e(t.getContext("2d"),()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);const r=new Fn(t);return r.colorSpace=Nt,r.anisotropy=4,r}function Rp(i,e){function t(n,r,s,a,o,l){i.save(),i.translate(n,r),i.rotate(s);for(const c of[-1,1]){const u=l*(c===1?1:.8);i.fillStyle="rgb("+u+","+u+","+u*.87+")",i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(c*o,-a*.38,c*o*.55,-a*.68,0,-a),i.lineTo(-c*.35,-a*.35),i.closePath(),i.fill()}i.restore()}for(let n=0;n<38;n++){let r=n*2.4,s=.46+.52*e(),a=Math.cos(r)*170*s,o=Math.sin(r)*171*s;const l=255+a,c=248+o,u=(.86+e()*.27)*(.91-o*55e-5),h=(e()-.5)*1.27;let d=256+a*.56,f=270+o*.56;for(let g=-2;g<8;g++){const x=l+g*Math.cos(r+h)*7,m=c+g*Math.sin(r+h)*6;i.lineWidth=1.6,i.strokeStyle="#777064",i.beginPath(),i.moveTo(d,f),i.lineTo(x,m),i.stroke(),d=x,f=m;for(let p of[-1,1]){if(g===7&&p===1)continue;const y=r+h+Math.PI/2+p*(.32+1.24*e()),_=14+16*e();t(x,m,y,_,_*(.26+e()*.18),(157+e()*94)*u)}}}}function Cp(i,e){for(let t=0;t<27;t++){let n=t*2.4,r=Math.sqrt(e())*185,s=256+Math.sin(n)*r,a=256+Math.cos(n)*r*.8,o=(.64+e()*.56)*23;i.save(),i.translate(s,a),i.scale(1,.59+e()*.41),i.rotate(n);for(let l=0;l<10;l++){const c=195+Math.floor(e()*60),u=i.createLinearGradient(0,0,0,-o);u.addColorStop(0,"#976d57"),u.addColorStop(.55,"rgb("+c+","+c+","+c+")"),u.addColorStop(1,"#fffcfa"),i.fillStyle=u,i.beginPath(),i.ellipse(0,-o*.62,o*(.23+.14*e()),o*(.45+.19*e()),0,0,xt),i.fill(),i.rotate(xt/10)}i.fillStyle="#ffb435",i.beginPath(),i.arc(0,0,o*.39,0,xt),i.fill(),i.fillStyle="#a4541d",i.beginPath(),i.arc(0,0,o*.18,0,xt),i.fill(),i.restore()}}function Pp(i,e){for(let t=0;t<64;t++){let n=(e()-.5)*472,r=172+e()*328,s=256+n*.4,a=118+e()*134;i.fillStyle="rgb("+a+","+a+","+a*.7+")",i.beginPath(),i.moveTo(s,512),i.quadraticCurveTo(s+n*.16,501-r*.7,256+n,512-r),i.quadraticCurveTo(s+n*.16+14,510-r*.7,s+8,512),i.fill()}}function Dp(i,e){i.fillStyle="#b9aa98",i.fillRect(0,0,256,256);for(let t=0;t<1180;t++){let n=e()*256,r=e()*256,s=e()*43+8;i.lineWidth=e()*2.9+.32,i.strokeStyle=e()>.48?"rgba(63,49,42,.46)":"rgba(245,236,216,.38)";for(let a of[r,r-256])i.beginPath(),i.moveTo(n,a),i.lineTo(n+2,a+s*.52),i.lineTo(n-.6,a+s),i.stroke()}}function Ar(i,e){const t=new gn({map:jo(512,i),alphaTest:.245,side:2,alphaToCoverage:!0});return t.onBeforeCompile=n=>{n.uniforms.breeze=e,n.vertexShader=`uniform float breeze;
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
  `)},t}function Lp(i){const{add:e,block:t,env:n,terrain:r,planeG:s,rnd:a,beam:o,cyl:l}=i,c=Ar(Rp,n.time),u=Ar(Cp,n.time),h=Ar(Pp,n.time),d=new Tn({map:i.assets.bark?.clone()??jo(256,Dp),shininess:7,specular:2368806});d.map.wrapS=d.map.wrapT=1e3,d.map.repeat.set(1.42,1.76),d.bumpMap=d.map,d.bumpScale=.059,d.onBeforeCompile=A=>{A.vertexShader=`varying float barkHeight;
`+A.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    barkHeight=(instanceMatrix*vec4(transformed,1.)).y;
  `),A.fragmentShader=`varying float barkHeight;
`+A.fragmentShader.replace("#include <map_fragment>",`
    #include <map_fragment>
    diffuseColor.rgb*=mix(vec3(.23,.18,.13),vec3(.87,.90,.91),smoothstep(-.01,1.10,barkHeight));
  `)};const f=Ap(i,Ar,d),g=new Zn(.68,1,1,10,2,!0),x=new Zn(.31,1,1,5,1,!0),m=new Zn(1,1,1,22),p=new Or(1,5),y=new hn(1,1,2,2),_=y.attributes.position;for(let A=0;A<_.count;A++){const N=_.getX(A),U=_.getY(A);_.setZ(A,.11-.38*N*N-.21*U*U)}y.computeVertexNormals();const v=vt(0,1,0),P=new Zt,w=new Vt,T=[7969373,9608808,7441232,5996637,7836757,7377495,7375193],C=new Ve(11647860),E=new Ve(3365187);function b(A,N,U,z,X){const ee=N.clone().sub(A),Y=ee.length(),se=A.clone().lerp(N,.5);P.setFromUnitVectors(v,ee.normalize()),e(z,d,X,se.x,se.y,se.z,U,Y,U,P)}function F(A,N,U,z,X,ee,Y=h){P.setFromEuler(w.set((a()-.5)*.74,a()*Math.PI,(a()-.5)*.43,"YXZ")),e(s,Y,ee,A,N,U,z,X,1,P)}function B(A,N,U,z,X,ee){for(let Y=0;Y<2;Y++){let se=a()*Math.PI+Y*1.55;P.setFromEuler(w.set(-.6-a()*.77,se,a()*2,"YXZ")),e(y,u,ee,A,N+Y*.05,U,z,X,1,P),P.setFromEuler(w.set(-.24-a()*.7,se,a()*.63,"YXZ")),e(y,c,Y?5739838:8432712,A,N-X*.35,U,z*1.3,X*1.47,1,P)}}function S(A,N,U,z,X,ee,Y,se,ce=!1){const _e=xt*a(),V=Math.min(1.64,8.1/Math.sqrt(se)),G=new Ve;for(let k=0;k<se;k++){const q=2*(k+.5)/se-1,j=_e+k*2.399963+.2*a(),ye=Math.sqrt(1-q*q),Pe=(ce?.72:.66)+a()*(ce?.17:.36),I=Pe*ye*(ce?1:.95+.12*Math.sin(5*j+q*3)+.095*Math.cos(7*j)),ue=I*Math.sin(j),ge=q*Pe,Se=I*Math.cos(j),fe=V*(.78+a()*.54)*z,be=.5+.5*q;if(G.copy(Y),Y.g>Y.r&&G.lerp(q<0?E:C,Math.abs(q)*(q<0?.71:.5)),G.multiplyScalar((.58+a()*.55)*(.61+1.18*be)*(.62+Pe*.7)),P.setFromEuler(w.set(-q*.86+(a()-.5)*1.76,j+(a()-.5)*2.4,a()*xt,"YXZ")),e(y,c,G,A+z*ue,N+X*ge,U+ee*Se,fe,fe*(.77+a()*.38),fe,P),X>1.3&&k%3===0){const he=se>150?1.32:1.18;P.setFromEuler(w.set(.72*q,j+1.31,_e+q*2,"YXZ")),e(y,c,G.multiplyScalar(.61),A+z*ue*.59,N+X*ge*.61,U+ee*Se*.59,fe*he,fe*he,fe,P)}}}function M(A,N,U=10,z=U*.34,X=0,ee=1){const Y=new Ve(T[Math.floor(a()*T.length)]);X===1&&Y.setHex(6592327).offsetHSL((a()-.5)*.018,0,(a()-.5)*.045),X===2&&Y.setHex(a()>.5?12219449:10900533),X===3&&Y.setHex(4355921);const se=U*(.96+a()*.08),ce=z*(.94+.1*a()),_e=X===3?se*.41:X===1?se*.337:Math.min(se*.36,z*1.13),V=se-_e,G=vt(A,-.08,N),k=vt(A+(a()-.5)*.26,V-_e*.89,N+(a()-.5)*.24);if(r.shade(A,N,z*1.81,z*1.81,.57),ee&&r.shade(A,N,1.08,1.08,.69),ee){const Pe=i.assets.bark?13353401:10525579;if(b(G,k,se*.023,g,Pe),b(k,vt(A,V+_e*.66,N),se*.014,x,Pe),ee>1){t(A,N,.36,.36,k.y),e(m,i.solid,7562579,A,.029,N,.88,.058,.88),e(m,d,9531991,A,.052,N,.818,.064,.818);for(let I=0;I<64;I++){const ue=I*2.4,ge=Math.sqrt(.02+I/64)*.83;P.setFromEuler(w.set(-Math.PI/2+.18*Math.cos(ue),ue*1.36,0,"YXZ")),e(p,i.solid,[7426350,8413241,4797482,5981993][I%4],A+Math.sin(ue)*ge,.096,N+Math.cos(ue)*ge,.046,.021,1,P)}b(G,vt(A,.43,N),se*.031,g,Pe);for(let I=0;I<6;I++){const ue=I*2.4;b(vt(A,.29,N),vt(A+Math.sin(ue)*.58,-.036,N+Math.cos(ue)*.58),se*.014,x,Pe)}l(A,1.86,N,se*.021,.13,3881264);for(let I=0;I<3;I++){const ue=I*xt/3+.5;o([A+Math.cos(ue)*1.22,.07,N+Math.sin(ue)*1.22],[A+Math.cos(ue)*.15,1.88,N+Math.sin(ue)*.15],.046,8545348)}}for(let I=0;I<(ee>1?8:4);I++){let ue=I*2.4+a()*.62,ge=Math.cos(ue)*ce,Se=Math.sin(ue)*ce;const fe=vt(A+ge*.37,k.y+_e*(.36+a()*.52),N+Se*.37);b(k,fe,se*.0075,g,Pe),ee>1&&(b(fe,vt(A+ge*.87,V+_e*(a()*.87-.48),N+Se*.87),se*.0067,x,Pe),b(fe,vt(A+ge*.49+Se*.3,V+_e*.33,N+Se*.49-ge*.3),se*.0055,x,Pe))}}else l(A,V*.5,N,se*.014,V,6575170);const q=ce*(.9+a()*.17),j=A>1428&&A<1470&&Math.abs(N-939)<72,ye=X!==2&&A>1160&&A<1381&&Math.abs(Math.abs(N-939)-41)<.3;if(ee>1||j||ye){f(A,V,N,ce,_e,q);const Pe=ee>1?222:ee?50:16;for(let I=0;I<1+Pe*8;I++)a()}else S(A,V,N,ce,_e,q,Y,ee?50:16,X===1)}function R(A,N,U,z=5669169){const X=Math.abs(N-939)<7&&A>1171&&A<1400,ee=new Ve(X?6915658:z).multiplyScalar(.88+a()*.25);r.shade(A,N,U*1.73,U*1.58,.72),S(A,U*.47,N,U*.92,U*.53,U*.87,ee,X?47:15,!0)}return{tuft:F,tree:M,hedge:R,bloom:B}}class Yr extends Rt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Yt;const n=this,r=t.color!==void 0?new Ve(t.color):new Ve(8355711),s=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||Yr.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new En,h=new H,d=new H,f=new H,g=new ht,x=new H(0,0,-1),m=new Mt,p=new H,y=new H,_=new Mt,v=new ht,P=this.camera,w=new jt(s,a,{samples:c,type:1016}),T=new en({name:l.name!==void 0?l.name:"unspecified",uniforms:Gs.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});T.uniforms.tDiffuse.value=w.texture,T.uniforms.color.value=r,T.uniforms.textureMatrix.value=v,this.material=T,this.onBeforeRender=function(C,E,b){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(b.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(d,f),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(d),g.extractRotation(b.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(f),y.subVectors(d,x),y.reflect(h).negate(),y.add(d),P.position.copy(p),P.up.set(0,1,0),P.up.applyMatrix4(g),P.up.reflect(h),P.lookAt(y),P.far=b.far,P.updateMatrixWorld(),P.projectionMatrix.copy(b.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(P.projectionMatrix),v.multiply(P.matrixWorldInverse),v.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(P.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const B=P.projectionMatrix;_.x=(Math.sign(m.x)+B.elements[8])/B.elements[0],_.y=(Math.sign(m.y)+B.elements[9])/B.elements[5],_.z=-1,_.w=(1+B.elements[10])/B.elements[14],m.multiplyScalar(2/m.dot(_)),B.elements[2]=m.x,B.elements[6]=m.y,B.elements[10]=m.z+1-o,B.elements[14]=m.w,n.visible=!1;const S=C.getRenderTarget(),M=C.xr.enabled,R=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(w),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(E,P),C.xr.enabled=M,C.shadowMap.autoUpdate=R,C.setRenderTarget(S);const A=b.viewport;A!==void 0&&C.state.viewport(A),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}}Yr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Ip(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new yt;let c=0;for(let u=0;u<i.length;++u){const h=i[u];let d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0;const h=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(const u in s){const h=ao(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let x=0;x<a[u].length;++x)f.push(a[u][x][d]);const g=ao(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function ao(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){const u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const a=new e(s),o=new Gt(a,t,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<t;g++){const x=u.getComponent(d,g);o.setComponent(d+h,g,x)}}else a.set(u.array,l);l+=u.count*t}return r!==void 0&&(o.gpuType=r),o}function Up(){const e=new Float32Array(65536),t=new Uint8Array(256*256*4);let n=669;for(let o=8;o<=64;o*=2){let l=Float32Array.from({length:o*o},()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296-.5),c=(h,d)=>l[h%o+d%o*o],u=8/o;for(let h=0;h<256;h++)for(let d=0;d<256;d++){let f=d/256*o,g=h/256*o,x=Math.floor(f),m=Math.floor(g),p=f-x,y=g-m;p*=p*(3-2*p),y*=y*(3-2*y),e[d+h*256]+=u*((c(x,m)*(1-p)+c(x+1,m)*p)*(1-y)+(c(x,m+1)*(1-p)+c(x+1,m+1)*p)*y)}}const r=(o,l)=>e[(o+256)%256+(l+256)%256*256],s=o=>Math.min(255,Math.max(0,Math.round((.5+o)*255)));for(let o=0;o<256;o++)for(let l=0;l<256;l++){let c=(l+o*256)*4;t[c]=s((r(l+1,o)-r(l-1,o))*3.2),t[c+1]=s((r(l,o+1)-r(l,o-1))*3.2),t[c+2]=s(r(l,o)),t[c+3]=255}let a=new Ys(t,256,256,1023);return a.wrapS=a.wrapT=1e3,a.magFilter=1006,a.minFilter=1008,a.generateMipmaps=!0,a.needsUpdate=!0,a}function Fp(){const i=document.createElement("canvas");i.width=i.height=2048;const e=i.getContext("2d");e.fillStyle="white",e.fillRect(0,0,2048,2048),e.translate(0,-224),e.lineCap=e.lineJoin="round";for(let t of wn){e.beginPath(),t.forEach(([n,r])=>e.lineTo(n,r)),e.closePath(),e.strokeStyle="rgba(0,0,0,.084)";for(let n=29;n>0;n-=2)e.lineWidth=n,e.stroke()}for(let[t,n]of ei){e.beginPath(),n.forEach(([r,s])=>e.lineTo(r,s)),e.strokeStyle="rgba(0,0,0,.31)";for(let r=0;r<6;r++)e.lineWidth=t+r,e.stroke()}for(let[t,n,r,s,a]of[[916,700,64,33,-.51],[887,701,32,45,-.59]]){e.beginPath(),e.ellipse(t,n,r,s,a,0,Math.PI*2),e.fillStyle="black",e.fill();for(let o=0;o<8;o++)e.strokeStyle="rgba(0,0,0,.125)",e.lineWidth=2*o,e.stroke()}return new Fn(i)}const Np=`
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
}`;function Bp(i,e,t){const n=Ip(wn.map(f=>new Vr(new na(f.map(([g,x])=>new Ce(g,-x)))))),r=new Yr(n,{textureWidth:1152,textureHeight:648,multisample:0,clipBias:1e-4});r.rotation.x=-Math.PI/2,r.position.y=.116;let s=r.material;Object.assign(s.uniforms,{time:e.time,wetness:e.wetness,dusk:e.dusk,night:e.night,sunVector:e.sunVector,haze:{value:new Ve},shallow:{value:Fp()},ripples:{value:Up()}}),s.vertexShader=`varying vec2 p;
`+s.vertexShader.replace("vUv =","p=vec2(position.x,-position.y); vUv ="),s.fragmentShader=Np;const a=r.getRenderTarget();a.texture.generateMipmaps=!0,a.texture.minFilter=1008,r.renderOrder=-95,r.frustumCulled=!1,e.floorMatrix.value=s.uniforms.textureMatrix.value;let o=r.onBeforeRender,l=0,c=-1,u=-1,h=new H,d=new Zt;return r.onBeforeRender=function(f,g,x,...m){const p=r.getRenderTarget(),y=t.quality,_=e.night.value+e.dusk.value*2+4*e.wetness.value+x.fov*.01+x.aspect*.001;let v=y!==c||u!==_;if(y!==c){c=y;let C=[640,1152,1792][y];p.setSize(C,Math.round(C*.625))}u=_,s.uniforms.haze.value.copy(g.fog.color);const P=x.position.distanceToSquared(h)>.03||d.angleTo(x.quaternion)>.002,w=x.position.x<1240&&x.position.z<1200;let T=P&&(w||e.wetness.value>0)&&y>0?1:y===2?2:y===1?3:6;if(v||l++%T===0){h.copy(x.position),d.copy(x.quaternion),t.terrain.mesh.visible=!1;try{o.call(this,f,g,x,...m)}finally{t.terrain.mesh.visible=!0}e.floorMap.value=p.texture,e.wetReady.value=1}},i.add(r),r}function Op(){const i=new gn({transparent:!0,depthWrite:!1,side:2,opacity:.94});return i.defines={USE_UV:""},i.forceSinglePass=!0,i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <alphatest_fragment>",`
   vec2 span=max(fwidth(vUv),vec2(.0001));
   vec2 edge=abs(fract(vUv+.5)-.5);
   vec2 radius=max(span*.52,vec2(.023));
   vec2 strand=(1.-smoothstep(radius-span*.49,radius+span*.49,edge));
   strand*=min(vec2(1.),vec2(.045)/span)*(1.-smoothstep(.21,.64,span));
   diffuseColor.a*=1.-(1.-strand.x)*(1.-strand.y);
   if(diffuseColor.a<.006) discard;
  `)},i}function Zo(){const i=[],e=[],t=[];function n(s,a,o){const l=i.length/3;for(let c=0;c<=a;c++)for(let u=0;u<=s;u++){let[h,d,f,g,x]=o(u/s,c/a);if(i.push(h,d,f),e.push(g,x),u&&c){const m=l+c*(s+1)+u;t.push(m-s-2,m-s-1,m,m-s-2,m,m-1)}}}function r(){const s=new yt;return s.setAttribute("position",new Ze(i,3)),s.setAttribute("uv",new Ze(e,2)),s.setIndex(t),s.computeVertexNormals(),s}return{patch:n,geometry:r}}function zp(){const i=Zo(),e=n=>2.47-1.22*n+.09*Math.sin(n*Math.PI),t=n=>Math.sin(Math.PI*n);i.patch(14,8,(n,r)=>[(n-.5)*8.8,.065+r*3.01,e(r)+.21*t(n)*t(r),55*n,20*r]),i.patch(14,4,(n,r)=>[(n-.5)*8.8,3.075-.078*t(n)*t(r),1.25*r,55*n,8*r]);for(let n of[-1,1])i.patch(5,8,(r,s)=>[n*(4.4+.059*t(r)*t(s)),.065+s*3.01,r*e(s),r*e(s)/.16,20*s]);return i.geometry()}function kp(){const i=Zo();return i.patch(24,7,(e,t)=>{const n=e*Math.PI*2,r=.292-.143*Math.sin(t*1.94);return[r*Math.sin(n),-.014-t*.516,r*Math.cos(n),e*12+t*3.5,e*12-t*3.5]}),i.geometry()}function Gp(i){const{add:e,box:t,beam:n,cyl:r,terrain:s}=i,a=Op(),o=new Tn({shininess:38,specular:5527127}),l=15790572,c=14212829,u=14832418,h=zp(),d=kp(),f=new Hr(.295,.021,7,28),g=new Zt().setFromAxisAngle(new H(1,0,0),Math.PI/2);for(const x of[1246,1412]){const m=x<1329?-1:1,p=(y,_,v)=>[837+y,_,x+m*v];e(h,a,16250605,837,0,x,1,1,1,m>0?0:Math.PI),n(p(-4.4,3.1,0),p(4.4,3.1,0),.095,l,!1,o),n(p(-4.4,.061,2.47),p(4.4,.061,2.47),.049,c,!1,o),n(p(-4.4,3.074,1.25),p(4.4,3.074,1.25),.019,c);for(const y of[-4.4,4.4])r(...p(y,1.55,0),.095,3.1,l,o),r(...p(y,.069,0),.125,.134,c,o),n(p(y,.062,0),p(y,.062,2.47),.052,c,!1,o),n(p(y,3.076,0),p(y,3.076,1.25),.042,l,!1,o),n(p(y,3.076,1.25),p(y,.062,2.47),.034,c,!1,o),n(p(y,2.56,0),p(y,3.076,.76),.029,l,!1,o),s.shade(837+y,x,.47,.51,.5)}for(const[x,m,p]of[[560,1210,6],[555,1264,4],[761,693,2]])for(let y=0;y<p;y++)for(let _ of[-1,1]){const v=x+31*y,P=m+_*19.905,w=m+_*19.45;e(f,o,u,v,3.55,w,1,1,1,g),e(d,a,16448246,v,3.55,w,1,1,1),t(v,3.55,P-_*.022,.22,.18,.054,u,0,o),t(v,3.533,w+_*.37,.145,.045,.217,u,0,o);for(let T of[-1,1])t(v+T*.35,3.826,P,.044,.56,.021,16645366),t(v,3.826+T*.258,P,.74,.044,.021,16645366),t(v+T*1.178,4,P,.045,1.35,.026,3560278),t(v,4+T*.653,P,2.4,.044,.026,3560278),n([v,3.094,m+_*22],[v+T*.68,3.96,m+_*20.1],.043,3560278);t(v,3.344,m+_*20,2.421,.092,.224,2185821)}}const oa=Math.PI*2;function Vp(i){const e=new Tn({specular:2565928,shininess:13});return e.onBeforeCompile=t=>{t.uniforms.graniteChip={value:i.assets.granite},t.uniforms.weathering={value:i.assets.mineral},t.uniforms.damp=i.env.wetness,t.vertexShader=`varying vec3 shorePoint;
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
specularStrength*=.57+3.*damp;`)},e}function Hp(i,e){const t=[],n=[],r=[],s=new yt;for(let o=0;o<14;o++){const l=o*2.39996,c=Math.cos(l),u=Math.sin(l),h=.61+e()*.66,d=.16+e()*.72,f=.026+e()*.03,g=.63+e()*.4;for(let x=0;x<=3;x++){const m=x/3,p=.021+.11*m+d*m*m,y=h*m*(1-.67*d*m*m),_=f*(x===3?.018:x===0?.67:1),v=t.length/3;for(let P of[-1,1])t.push(c*p+u*_*P,y,u*p-c*_*P),n.push(g*(.18+m*.93),g*(.24+m*.88),.38+m*.18);x&&r.push(v-2,v-1,v,v-1,v+1,v)}}s.setAttribute("position",new Ze(t,3)),s.setAttribute("color",new Ze(n,3)),s.setIndex(r),s.computeVertexNormals();const a=new gn({side:2,vertexColors:!0});return a.onBeforeCompile=o=>{o.uniforms.windClock=i.env.time,o.vertexShader=`uniform float windClock;
`+o.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   float wave=windClock*1.82+dot(instanceMatrix[3].xz,vec2(.54,.37));
   transformed.x+=position.y*position.y*(.044*sin(wave)+.025*sin(2.7*wave));
  `)},(o,l,c,u,h)=>i.add(s,a,h,o,.028,l,u,c,u,e()*oa)}function Wp(i,e,t){const{box:n,beam:r,metal:s,stone:a,add:o}=i,l=new Gr(1,0),c=l.attributes.position;for(let u=0;u<c.count;u++){const h=c.getX(u),d=c.getY(u),f=c.getZ(u);c.setXYZ(u,h+.19*d*f,Math.min(.62,d-.14*h),f+.14*h*d)}l.computeVertexNormals();for(let u=0;u<jn.length;u++){if(u>27&&u<57)continue;const[h,d]=jn[u],[f,g]=jn[(u+1)%jn.length],x=Math.hypot(f-h,g-d),m=(f-h)/x,p=(g-d)/x,y=Math.atan2(-p,m),_=(w,T,C)=>[h+w*m-C*p,T,d+w*p+C*m],v=Math.ceil(x/1.88),P=x/v;for(let w=0;w<v;w++){const T=(w+.5)*P,[C,,E]=_(T,0,0);if(ei.some(([B,S])=>qr(C,E,B+2.3,S))||C>1205&&E>684&&E<708||C<866&&E>631&&E<646||(n(..._(T,.108,-.075),P+.01,.235,.58,7434076,y,a),n(..._(T,.264,-.075),P-.017,.131,.735,w%3?13880762:13158070,y,a),C<940&&E>656))continue;const b=Math.sin(T*.26+u*4.7)+.54*Math.sin(T*.49+u);if(b<-.47)continue;const F=Math.min(1.33,.54+.41*b+e()*.41);for(let B=0;B<4;B++){const S=T+P*(e()-.5),M=.34+F*e(),[R,,A]=_(S,0,M);if(!Ji(R,A,jn))continue;const N=.19+.54*e();if(o(l,a,[9538680,6381393,8747880,11315096][B],R,.049,A,N,N*(.38+.6*e()),N*(.55+.39*e()),e()*oa),b<.05&&B>0)continue;const U=.52+F*(.24+.78*e());if(t(R,A,U,.68+e()*.52,B%2?10139489:7640644),e()<.32){const z=[R+.19,U*.87,A-.13];r([R,.08,A],z,.021,8622148,!0),r(z,[R+.22,U*.87+.22,A-.15],.035,9134641)}}if(b>.1){const[B,,S]=_(T,0,-1.06-e());i.terrain.grass(B,S)&&t(B,S,.44+e()*.54,1.22,10202185)}else w%4===0&&n(..._(T,.186,.223),.42,.062,.046,4740688,y,s)}}}function Us(i,e,t,n){const{cyl:r,glow:s,metal:a}=i;if(r(e,t+.06,n,.177,.12,4148299,a),r(e,t+.46,n,.126,.88,3161665,a),r(e,t+.87,n,.132,.152,16765593,s),r(e,t+.988,n,.154,.097,4410441,a),i.gleam){for(let l of[0,Math.PI*.5])i.add(i.planeG,i.gleam,16758899,e,t+.87,n,2.3,1.9,1,l);const o=new Zt().setFromAxisAngle(new H(1,0,0),-Math.PI/2);i.add(i.planeG,i.gleam,16764545,e,t+.042,n,4.48,4.48,1,o)}}function Xp(i){const{quad:e,beam:t,cyl:n,metal:r,stone:s,wood:a}=i,o=-.51,l=Math.cos(o),c=Math.sin(o);function u(h,d,f){const g=h/152*oa,x=(63+f)*Math.cos(g),m=(32+f)*Math.sin(g);return[916+x*l-m*c,d,700+x*c+m*l]}for(let h=-45;h<39;h++){let d=function(x,m,p,y,_,v){e([u(h,x,m),u(h+1,x,m),u(h+1,p,y),u(h,p,y)],_,v)};d(.43,-.72,.43,3.72,h%6===1?12564133:13221549,s),d(.43,3.72,.43,4.18,14735558,s),d(.41,4.18,.23,4.18,11644575,s),d(.23,4.03,.23,4.18,6441270,a),d(.23,4.03,-.02,4.03,3951950,s);const[f,,g]=u(h,.43,3.92);if(Ji(f,g,jn)){n(f,.969,g,.047,1.1,3491665,r),n(f,.51,g,.089,.16,5003860,r),t(u(h,1.52,3.92),u(h+1,1.52,3.92),.111,11173978,!0,a);for(let x of[.72,1.03,1.32])t(u(h,x,3.92),u(h+1,x,3.92),.035,8425873,!0,r);if(h%5===0){const[x,,m]=u(h,.43,3.43);Us(i,x,.43,m)}}}}function qp(i,e,t){const{box:n,metal:r,stone:s,wood:a}=i;for(let[o,l,c,u]of[[1043,761,1,4],[1082,550,-1,7],[1040,550,-1,7]]){const h=(d,f,g,x,m)=>n(o,x*.5,l+d*c,f,x,g,m,0,s);h(.47,u+.5,.94,.297,11908262),h(1.29,u+1.5,.7,.264,13026230),h(4.8,u+5.8,6.32,.225,13814716);for(let d of[-1,1]){Us(i,o+d*(u*.5+.41),.21,l+1.18*c);const f=o+d*(u*.5+2.18),g=l+4.72*c;n(f,.225,g,1.18,.18,6.14,10722961,0,s);for(let x of[-1.34,1.34])n(f,.47,g+x,.84,.41,.26,3425351,0,r);for(let x=-2;x<=2;x++)n(f+x*.18,.714,g,.162,.11,3.84,x%2?10382146:11892555,0,a);n(o+d*(u*.5+1.38),.225,g,.16,.028,6.14,8290681,0,s),i.terrain.shade(f,g,1.56,3.55,.55)}}n(1043,.1125,773.23,5.68,.225,8.55,13814716,0,s);for(let o of[-1,1]){n(1043+o*2.84,.122,773.23,.32,.244,8.55,9277574,0,s),Us(i,1043+o*3.15,.01,773.65);for(let l=0;l<74;l++){const c=1043+o*(5.04+e()*2.54),u=756+e()*15.6;i.terrain.grass(c,u)&&(t(c,u,.54+e()*.81,.8+e()*.68,l%3?7509052:10664280),i.terrain.shade(c,u,.95,.86,.42))}}i.surface((o,l)=>o>1038.1&&o<1047.9&&l>761&&l<769?l<762.64?.29:.225:Math.abs(o-1043)<3&&l>=769&&l<=777.5?.225:(Math.abs(o-1040)<6.4||Math.abs(o-1082)<6.4)&&l>542&&l<550?l>548.36?.29:.225:0)}function Yp(i){let e=46971;const t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,n=Hp(i,t),r={...i,stone:Vp(i)};Wp(r,t,n),Xp(i),qp(r,t,n)}function jp(i){const e=new Tn({specular:3288615,shininess:31});return e.onBeforeCompile=t=>{t.uniforms.grain={value:i.assets.wood},t.uniforms.rain=i.env.wetness,t.vertexShader=`varying vec4 strip;varying vec3 plank;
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
specularStrength*=.58+rain*2.73;`)},e}function Zp(i,e,t,n){let r=[[0,1]];for(const s of n){if(s===t)continue;let a=0,o=1;for(const l of[s.long,s.across]){const c=(i[0]-s.cx)*l[0]+(i[2]-s.cz)*l[1],u=(e[0]-i[0])*l[0]+(e[2]-i[2])*l[1],h=l[2]+.018;if(Math.abs(u)<1e-6){Math.abs(c)>h&&(a=2);continue}const d=(-h-c)/u,f=(h-c)/u;a=Math.max(a,Math.min(d,f)),o=Math.min(o,Math.max(d,f))}a>=o||(r=r.flatMap(([l,c])=>[[l,Math.min(c,a)],[Math.max(l,o),c]].filter(([u,h])=>h-u>1e-5)))}return r}function Kp(i){const{box:e,cyl:t,metal:n,glow:r}=i,s=jp(i),a=[];for(let[u,h]of ei.slice(0,6))for(let d=1;d<h.length;d++){let[f,g]=h[d-1],[x,m]=h[d],p=Math.hypot(x-f,m-g),y=(x-f)/p,_=(m-g)/p,v=d>1?u*.5:0,P=d<h.length-1?u*.5:0,w=(f+x+y*(P-v))*.5,T=(g+m+_*(P-v))*.5;a.push({cx:w,cz:T,long:[y,_,(p+v+P)*.5],across:[-_,y,u*.5],w:u})}const o=3754315;let l=19;const c=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296;for(const[u,h]of a.entries()){let{cx:d,cz:f,long:[g,x,m],across:[p,y,_],w:v}=h,P=.314+u*.008,w=(b,F,B=P)=>[d+b*g+F*p,B,f+b*x+F*y],T=Math.atan2(-x,g);e(d,P-.142,f,m*2,.16,v+.09,o,T,n);const C=Math.ceil(2*m/.346),E=m*2/C;for(let b=0;b<C;b++){const F=-m+E*(b+.5),B=[12223578,12618080,12222806,13012582,12026720][Math.floor(c()*5)];e(...w(F,0,P-.046),E-.012,.092,v,B,T,s)}for(const b of[-1,1]){const F=[[w(-m,_*b),w(m,_*b)]],B=w(m*b,-_),S=w(m*b,_);F.push([B,S]);for(const[M,[R,A]]of F.entries()){const N=Math.hypot(A[0]-R[0],A[2]-R[2]),U=(A[0]-R[0])/N,z=(A[2]-R[2])/N,X=Math.atan2(-z,U);for(const[ee,Y]of Zp(R,A,h,a)){let se=(Y-ee)*N;if(se<.16)continue;const ce=(k,q)=>[R[0]+U*(N*ee+se*k),P+q,R[2]+z*(N*ee+se*k)];let[_e,,V]=ce(.5,0);if(M&&!wn.some(k=>Ji(_e,V,k)))continue;e(...ce(.5,-.098),se,.127,.22,2240308,X,n),e(...ce(.5,-.039),se,.038,.23,10058071,X,n),e(...ce(.5,.02),se,.14,.178,o,X,n),e(...ce(.5,1.218),se+.055,.105,.176,11563330,X,s),e(...ce(.5,1.159),se,.019,.157,5519399,X,s),e(...ce(.5,1.12),se,.054,.086,o,X,n);for(let k of[.27,.48,.69,.9])e(...ce(.5,k),se,.031,.031,10071212,X,n);let G=Math.max(1,Math.ceil(se/2.35));for(let k=0;k<=G;k++){const q=k/G;if(e(...ce(q,.574),.087,1.15,.091,o,X,n),e(...ce(q,.1),.2,.15,.16,5333857,X,n),e(...ce(q,1.078),.145,.098,.118,6911348,X,n),e(...ce(q,.057),.284,.048,.251,2504249,X,n),u<5){for(const j of[-.099,.099])e(...ce(q+j/se,.089),.03,.026,.197,8622476,X,n);k%2===0&&k>0&&k<G&&(t(...ce(q,-.157),.145,.369,3489860,n),t(...ce(q,-.082),.16,.046,7700605,n))}k%3===0&&se>5&&(e(...ce(q,.965),.154,.21,.148,2570817,X,n),e(...ce(q,.969),.156,.094,.15,16770762,X,r),i.gleam&&u<5&&(i.add(i.planeG,i.gleam,16760189,...ce(q,.972),1.72,1.32,1,X),i.add(i.planeG,i.gleam,16764557,...ce(q,.972),1.47,1.19,1,X+Math.PI/2)))}}}}}Yp(i),i.surface((u,h)=>ei.slice(0,6).some(([d,f])=>qr(u,h,d,f))?.366:0)}function Jp(i){const{rnd:e,assets:t,terrain:n,scene:r,box:s,ball:a,cyl:o,beam:l,quad:c,sign:u,block:h,add:d,planeG:f,glow:g,env:x,glass:m}=i,p=document.createElement("canvas");p.width=p.height=128;let y=p.getContext("2d"),_=y.createRadialGradient(64,64,0,64,64,64);for(let[S,M]of[[0,1],[.12,.65],[.43,.22],[1,0]])_.addColorStop(S,"rgba(255,236,167,"+M+")");y.fillStyle=_,y.fillRect(0,0,128,128);const v=new Un({map:new Fn(p),transparent:!0,opacity:0,depthWrite:!1,blending:2,side:2}),P=new Zt().setFromAxisAngle(vt(1,0,0),-Math.PI/2);i.gleam=v;const{tree:w,tuft:T,bloom:C,hedge:E}=Lp(i);function b(S,M,R=6){o(S,R*.5,M,.085,R,4740186),o(S,.39,M,.173,.78,4870742),s(S,R,M,1.4,.14,.36,4674390),s(S,R-.09,M,1.27,.075,.33,16775123,0,g),d(f,v,16768435,S,.13,M,13,12,1,P),d(f,v,16772043,S,R,M,5,5,1),d(f,v,16772043,S,R,M,5,5,1,Math.PI/2)}function F(S,M,R){let A=Math.cos(R),N=Math.sin(R);const U=(z,X,ee,Y,se,ce,_e)=>s(S+z*A+ee*N,X,M+ee*A-z*N,Y,se,ce,_e,R,_e===11101759?i.wood:i.metal);for(let z=0;z<4;z++)U(0,.61,.18*z-.27,2.9,.093,.155,11101759);for(let z=0;z<3;z++)U(0,.87+z*.16,-.32,2.9,.132,.08,11101759);for(let z of[-1,1])U(z*1.11,.3,0,.1,.6,.58,3687243),U(z*1.11,.83,-.33,.1,.86,.09,3687243);n.shade(S,M,2,1)}for(let S of[-1,1]){for(let M=0;M<14;M++){let R=1180+15*M,A=939+S*13;if(!(Math.abs(R-1261)<4||Math.abs(R-1299)<4)){w(R,A,8.58,2.69,1,2);for(let N=0;N<7;N++)E(R-3+N,A+S*2.5,.63);M%3===0&&(b(R+5,939+S*16,6.6),F(R+6,939+S*18,S<0?0:Math.PI))}}for(let M=0;M<20;M++){let R=1169+M*11,A=939+S*41;w(R,A,9+e()*4,3.55,M%5===2?2:0,1),M%3===0&&b(R,A+S*4,7)}for(let M of[1181,1216,1250,1309,1344,1379]){let R=939+S*24;s(M,.25,R,26,.5,4.5,11974055,0,i.stone),s(M,.54,R,25.3,.22,3.84,5600557);for(let A=0;A<36;A++)E(M+e()*24-12,R+e()*2.8-1.4,.54+e()*.47,A%2?7704108:5599020);for(let A=0;A<134;A++){let N=M+e()*24-12,U=R+e()*3.3-1.65;C(N,1.02+e()*.33,U,.95,.85,[16408656,16751446,16773089,15157828][A%4])}}for(let M=0;M<13;M++)w(1033+(S+1)*26,342+11.6*M,9.3,3.1,1,1);for(let M=0;M<18;M++)w(1150+15*M,939+S*64,10+e()*3,3.6,0,1);for(const[M,R]of[[1172,1256],[1266,1294],[1304,1382]]){for(let A=M+1.4;A<R-1;A+=1.91)E(A,939+S*6,1.14);for(let A=M;A<R;A+=1.6){let N=Math.min(1.6,R-A);N>.05&&s(A+N*.5,.096,939+S*3.72,N-.017,.192,.25,11183771,0,i.stone)}for(let A=M+.33;A<R-.27;A+=.39){let N=939+S*(4.17+e()*.46),U=Math.sin(A*.73)+Math.sin(A*2.2)*.23;const z=U>.76?16770735:U>-.04?16751178:U>-.46?16738113:16530486;T(A,.34,N,.94,.81,8824896),C(A,.49+e()*.31,N,.72,.65,z)}}for(let M=1175;M<=1380;M+=10.5){if(Math.abs(M-1260)<6||Math.abs(M-1299)<6)continue;let R=939+S*3.72;s(M,.251,R,.42,.16,.201,5393218,0,i.metal),s(M,.26,R-S*.107,.342,.09,.028,16763012,0,g),d(f,v,16760454,M,.27,R-S*.138,1.12,.81,1,Math.PI/2),d(f,v,16762756,M,.28,R,.94,.76,1)}for(let M of[1170,1253,1306,1397])for(let R of[7,20]){const A=939+R*S;d(f,v,16760691,M,.08,A,7,7,1,P),o(M,.46,A,.27,.92,3687243),o(M,.76,A,.28,.11,16775642,g)}}for(let S=1465;S<1501;S+=1.18)for(let M=934;M<945;M+=1.23)E(S,M,.5,5733431),C(S,.71,M,1.5,.85,e()>.3?14567221:16216884);for(let S=0;S<1610;S++){let M=337+e()*1140,R=362+e()*1800;!n.grass(M,R)||!n.grass(M+2,R+2)||M>1130&&M<1410&&R>875&&R<1010||R>1160&&M>746&&M<929&&R<1480||M>1035&&M<1080&&R>405&&R<589||M>1440&&R>870&&R<1005||M>1204&&M<1234&&R>650&&R<792||R>1198&&R<1614&&M>1121&&M<1410&&e()<.8||M>752&&R>762&&R<1160&&M<914||w(M,R,7+e()*10,2.2+e()*3.2,e()<.09?2:e()<.17?3:0,R<1170?1:0)}for(let S=0;S<430;S++){let M=739+e()*551,R=553+e()*524;if(!(R>880&&M>1135||!n.grass(M,R)||M>1212&&M<1238&&R>650&&R<740))for(let A=0;A<4;A++)E(M+e()*4,R+e()*3,.42+e()*1.22)}for(let S=695;S<1430;S+=12)w(S,393,9+e()*7,4.3,0,0);for(let S=398;S<2180;S+=14)w(S>911&&S<969?1448:1460,S,10+e()*4,3.5,0,0),w(1579,S,10+e()*7,4.6,0,0),(S<880||S>999)&&b(1446,S,8);for(let S=0;S<29;S++)b(559+S*30,1154,8),w(560+S*30,1148,10,3,0,1),S<7&&F(1214,589+37*S,Math.PI/2);for(let S=0;S<wn[0].length;S++){const[M,R]=wn[0][S],[A,N]=wn[0][(S+1)%wn[0].length];let U=Math.hypot(M-A,R-N),z=(A-M)/U,X=(N-R)/U;const ee=S<35?.18:.115;if(l([M,ee,R],[A,ee,N],.26,12498854,!0),!(S>39||U<3))for(let Y=.1;Y<U;Y+=1.3){let se=M+Y*z,ce=R+Y*X;if(!ei.some(([_e,V])=>qr(se,ce,_e+6,V))&&!(Math.sin(Y/8+S*13)>.18))for(let _e=0;_e<5;_e++){const V=S<28?1.34+.21*Math.sin(Y*.58):0;let G=se+1.35*(e()-.5)-X*V,k=ce+1.35*(e()-.5)+z*V,q=(.6+e()*.66)*(S<28?.71:1);T(G,q*.62,k,.75,q*1.62,_e%2?9939012:8558142),_e%2===0&&l([G,.05,k],[G+e()*.3,q*1.4,k+.12],.033,10724434,!0)}}}for(let S=164;S<1900;S+=11)w(S,258+e()*17,12+e()*13,5.5,0,0),(S<530||S>1360)&&w(S,342+e()*8,11+e()*12,5,0,0);for(let S=280;S<1990;S+=11)w(548-(S-280)*.214+e()*21,S,10+e()*15,5,0,0),w(1652+e()*38,S,10+e()*14,5,0,0);for(let S=836;S<1225;S+=14)for(let M of[572,784])!n.grass(S,M)||S>1020&&S<1097||w(S,M,8+e()*4,3.72,0,1);for(let S=0;S<10;S++){let M=876+13*S;if(!(M>900&&M<978))for(let R of[1456,1500])E(R,M,1.76)}for(let S=0;S<36;S++){let M=S/36*xt,R=1057+152*Math.cos(M),A=688+114*Math.sin(M);if(!(!n.grass(R,A)||R<952||A<572)){w(R,A,8+e()*6,3.4,S%7===0?2:0,1);for(let N=0;N<6;N++)E(R-4+e()*8,A+e()*4,1+e()*.52)}}for(let S=760;S<1420;S+=14)for(let M of[379,407])w(S,M,10+e()*7,4.5,B(S),0);function B(S){return S%3===0?3:0}for(let S=0;S<21;S++){const M=1148+S*12;S>=10&&S<=11||w(M,736,9.25,3.1,S%7===2?2:0,1)}for(let S=0;S<19;S++){let M=784+S*13;S===9||S===11||S===12||w(727,M,10,3.1,S%5===0?2:0,1)}for(let S=0;S<14;S++){let M=796+9*S;M<872&&w(M,1016,8.5,2.86,0,1),S%2===1&&F(M,1008,Math.PI)}for(let S of[778,824,852,916,957,1004])b(748,S);for(let S of[985,1044,1094,1129,1160,1194])b(S,808),F(S,802,Math.PI);for(let[S,M,R,A]of[[1170,950,"医政广场",1.57],[1218,746,"镜湖",3.14],[859,762,"大学生活动中心",0],[903,905,"思源餐厅",1.57],[725,946,"红枫苑",1.57],[1067,439,"精诚广场",3.14],[858,1184,"体育场",3.14],[1407,963,"求瞻楼",1.57],[1258,865,"求是楼",0]])s(S,1.78,M,2.1,3.56,.44,1456980,A),s(S,3.25,M,2.13,.13,.47,15384174,A),s(S,1.13,M,1.8,1.82,.49,15132383,A),u(R,S+Math.sin(A)*.27,2.62,M+Math.cos(A)*.27,1.92,.48,A,"#ffffff"),u("NMU",S+Math.sin(A)*.27,1.51,M+Math.cos(A)*.27,1.64,.4,A),u("常州校区",S+Math.sin(A)*.27,1.08,M+Math.cos(A)*.27,1.22,.28,A),h(S,M,.78,.78,3.5);for(let[S,M]of[[1138,886],[1202,1010],[687,804],[795,1032],[928,1178],[1371,861]])for(let R=0;R<7;R++){let A=S+R*1.15,N=M+e()*.6,U=[16759123,4758714,4478820][R%3],z=(X,ee)=>[A,X,N+ee];for(let X of[-1,1]){for(let ee=0;ee<16;ee++){let Y=se=>z(.405+Math.sin(se*xt/16)*.39,X*.66+Math.cos(se*xt/16)*.39);l(Y(ee),Y(ee+1),.041,2307388)}l(z(.42,X*.66),z(1,X*.28),.042,U),l(z(.42,X*.66),z(.43,-.04),.049,U)}l(z(.42,-.04),z(1,-.28),.05,U),l(z(.98,-.28),z(.98,.29),.045,U),l(z(1,.28),z(1.34,.18),.036,4543578),s(A,1.34,N+.18,.59,.076,.083,1846322),s(A,1.08,N-.28,.24,.11,.32,2504510),n.shade(A,N,.6,1.3,.7)}Kp(i);for(let S=0;S<17;S++)for(let M of[-1,1]){let R=1242+S*11;if(!(R>1301&&R<1345)){o(837+M*81,1.84,R,.088,3.68,3627088),s(837+M*81,3.55,R,.144,.126,11,3627088);for(let A=0;A<18;A++)s(837+M*81,1.8,R-5.5+A*.617,.032,3.5,.032,4743518)}}Gp(i);for(let S of[760,914])for(let M of[1216,1442]){o(S,12,M,.35,24,8556694);for(let R=0;R<12;R++)s(S+(R%4-1.5)*1.1,24-Math.floor(R/4),M,.92,.8,.3,16775397,0,g)}for(let[S,M,R]of[[560,1210,6],[555,1264,4],[761,693,2]])for(let A=0;A<R;A++)for(let N of[-1,1]){let U=S+A*31;o(U,1.96,M+N*22,.16,3.97,2706253),s(U,4,M+N*20,2.4,1.35,.17,14018027),s(U,3.61,M+N*20.9,.28,.29,2.4,2706253)}for(let S=0;S<155;S++){let M=e()*xt,R=900+Math.cos(M)*(950+e()*690),A=1175+Math.sin(M)*(1180+e()*620),N=14+Math.pow(e(),2)*105,U=30+e()*50,z=24+e()*23;s(R,N*.5,A,U,N,z,e()>.5?10201519:12565172),s(R,N+2,A,U*.68,4.4,z*.77,10331046),s(R,N+.4,A,U+1,.95,z+1,12830404);for(let X=6;X<N;X+=5)s(R,X,A,U+.5,2.2,z+.5,6583685);for(let X=-1;X<=1;X++)s(R+X*U*.31,N*.5,A,2.11,N,z+1.2,12171694),s(R,N*.5,A+X*z*.31,U+1.2,N,2.11,12171694)}for(let S=0;S<430;S++){const M=e()*xt,R=930+Math.cos(M)*(955+e()*570),A=1235+Math.sin(M)*(1120+e()*610);if(R>186&&R<1690&&A>204&&A<2290)continue;const N=21+e()*61,U=12+e()*34,z=7+e()*21;s(R,z*.5,A,N,z,U,9147531),s(R,z+.5,A,N+2.2,1.18,U+2.2,S%3?12239298:9215658),S%2&&s(R,z*.54,A,N+.85,z*.49,U+.85,6583163);for(let X=0;X<4;X++)a(R+(e()-.5)*N*2,5,A+U*.63+11,11+e()*14,5+e()*13,8+e()*14,4613172)}return Bp(r,x,i)}const mt=15789798,at=6583163,lt=12306121,pn=2314346,la=11164475,Kn=7554869;function Vi(i,e,t,n,r=0,s=2){const a=s*1.72;e(r,t+1.85,n,a*2+.34,3.7,.46,3492438,i.metal),e(r,t+1.72,n+.26,a*2,3.38,.11,1196899,i.glass),e(r,t+3.46,n+.32,a*2+.42,.23,.31,8228504,i.metal),e(r,t+.068,n+.56,a*2+.65,.13,1.03,11974320,i.stone);for(let o=0;o<=s*2;o++){let l=r-a+o*1.72;if(e(l,t+1.73,n+.35,.092,3.42,.132,5464172,i.metal),o%2)for(let c of[-1,1]){e(l+c*.18,t+1.64,n+.52,.051,1.19,.055,12830664,i.metal);for(const u of[-.48,.48])e(l+c*.18,t+1.64+u,n+.416,.052,.04,.2,9016216,i.metal)}}for(let o=0;o<2;o++)e(r,t+1.22+o*.093,n+.34,a*2,o?.025:.085,.025,9549252);e(r,t+.23,n+.36,a*2,.19,.095,at,i.metal)}function $p(i){Qp(i),em(i),tm(i),nm(i),im(i)}function Qp(i){const{box:e,quad:t,glass:n,sign:r,block:s,surface:a,beam:o,cyl:l,terrain:c,metal:u,wood:h,stone:d}=i,f=1059,g=939;s(f,g,92,92,83),e(f,.25,g,124,.5,127,13882318,0,d),a((x,m)=>{let p=Math.abs(x-f),y=Math.abs(m-g);return p<62&&y<63.5?.52:y<31&&p<65?Math.max(0,.52-(p-62)*.17):0}),e(f,71.9,g,81,1.2,81,10660785,0,u),e(f,72.63,g,43,.54,43,at,0,u),e(f,73,g,41,.32,41,3233909,0,n);for(let x=-20;x<=20;x+=4)e(f+x,73.23,g,.21,.24,41,lt,0,u),e(f,73.24,g+x,41,.23,.21,lt,0,u);for(let x of[-1,1])for(let m of[-1,1])e(f+x*42,41,g+m*42,6.1,81,6.1,mt,0,d),e(f+x*28,75,g+m*28,9,5,9,10791596,0,u),e(f+x*28,77.7,g+m*28,9.5,.42,9.5,lt,0,u),e(f+x*37.3,76.69,g+m*37.3,17.25,8.72,17.25,13619147,0,d);for(let x=0;x<4;x++){const m=x*Math.PI/2,p=Math.cos(m),y=Math.sin(m),_=(T,C,E)=>[f+T*p+E*y,C,g-T*y+E*p],v=(T,C,E,b,F,B,S,M)=>e(..._(T,C,E),b,F,B,S,m,M);v(0,81.8,42,92,1.6,8,9017510,u),v(0,81.95,45.97,92,1.35,.15,12700110,d),v(0,82.64,45.91,92.2,.17,.5,at,u),v(0,81.03,41.76,91.6,.12,8.34,8491420,u),v(0,72.65,41,59,1.4,6,lt,u),v(0,73.44,41,59,.18,6.25,at,u),v(0,39,35,65,66,7,2441815),v(0,73.03,34.5,58,1.07,7,9871265,u),v(0,73.54,37.42,58,.24,.52,6319992,u);for(let T of[-1,1]){v(T*29,77.3,34,3,7.8,4,at,u),v(T*29,80.6,39,3.2,1.3,11,at,u),v(T*12,75.9,27,13,6.6,6,9938086,u),v(T*12,79.26,27,13.3,.2,6.3,lt,u);for(let C=0;C<8;C++)for(let E of[23.96,30.04])v(T*12,74+C*.61,E,11.4,.26,.28,4806498,u)}for(let[T,C,E,b,F]of[[.5,28,45.6,9,46],[9,29,46,37,46],[37,39,46,46,46],[46,39,46,72,46],[72,29,46,81,46]]){let B=b===9?29:b===37||b===46?39:29;for(let S of[-1,1]){const M=_(S*C,T,E),R=_(S*B,b,F),A=_(S*46,b,46),N=_(S*46,T,46);t([M,N,A,R],15000542,d),t([M,R,_(S*B,b,36),_(S*C,T,36)],12240068,d),o(_(S*C,T,E+.06),_(S*B,b,F+.06),.19,11056568,!0,u)}}const P=T=>T<37?29+(T-9)*10/28:T>46?39-(T-46)*10/26:39,w=T=>42.2+Math.min(T-9,72-T)*.114;for(let[T,C]of[[9,37],[37,40.5],[40.5,46],[46,72]]){const E=(b,F)=>_(b*P(F),F,w(F));t([E(-1,T),E(1,T),E(1,C),E(-1,C)],1333624,n);for(let b=-38;b<=38;b+=2){let F=Math.max(T,9+(Math.abs(b)-29)*2.8),B=Math.min(C,72-(Math.abs(b)-29)*2.6);B>F&&o(_(b,F,w(F)+.065),_(b,B,w(B)+.065),.084,1191230,!0)}}for(let T=0;T<=30;T++){let C=9+T*2.1,E=P(C)*2;v(0,C,w(C)+.58,E+.7,.093,1.29,T%2?5269111:8887208,u),v(0,C-.088,w(C)+.082,E,.134,.16,1519426),v(0,C+.006,w(C)+1.24,E+.79,.069,.088,14213344,u);for(let b=-24;b<=24;b+=8)v(b,C-.114,w(C)+.56,.094,.16,1.02,3162964,u)}v(0,4.7,39,61,8.6,1,731712,n),v(0,9.1,44,58,1.1,9.2,12240326,u),v(0,8.8,48.6,58,.18,.2,at,u),v(0,8.47,44,55,.17,8.25,7885629,h);for(let T=-27;T<=27;T+=.72)v(T,8.31,44,.28,.19,8.13,9662032,h);for(let T of[41.5,46.5])v(0,8.14,T,54,.09,.14,16768688,i.glow);for(let T=-27;T<=27;T+=3)v(T,4.5,39.6,.14,8.5,.22,at,u),T!==0&&Math.abs(T)%9===0&&(v(T,4.5,43,1.4,8.4,1.65,14737884,d),v(T,.91,43,1.5,.84,1.75,at,u),v(T,8.11,43,1.7,.35,1.98,11581627,u),v(T,4.5,43.84,.1,7.7,.08,lt,u));v(0,6.4,39.7,56,.15,.3,mt,u),v(0,4.8,40.32,16.3,.31,1.65,8885660,u),Vi(i,v,.5,40,0,4);for(let T of[-1,1]){v(7.1*T,2.58,40.1,.4,4.21,1.15,2636356,u),v(7.1*T,2.58,40.68,.27,4.21,.038,9478051,u);for(let C of[41.2,42.8])v(6.9*T,.531,C,.068,.07,1.61,9015955,u);for(let C of[4,13,22])v(T*C,8.17,44.16,.63,.12,.63,2633013),v(T*C,8.1,44.16,.54,.051,.54,16773850,i.glow)}v(0,4.58,40.67,14.46,.15,.16,2308165,u),v(0,4.51,40.69,12.8,.045,.12,16777202,i.glow),v(0,.516,42.14,13.8,.027,3.17,2962742);for(let T=-14;T<=14;T++)v(0,.537,42.12+T*.098,13.72,.015,.018,at,u);v(0,7.48,47.84,14,1.58,.36,15000800,d),v(0,6.64,47.91,14.3,.12,.59,7899540,u),r("求 实 楼",..._(0,7.45,48.08),7,1.43,m,"#274989");for(let T of[-1,1]){v(16*T,.52,54,.21,.045,16,7694167,d),v(26*T,.52,54,.21,.045,16,7694167,d),v(28*T,.97,55,2.65,.94,7,9934483,d),v(28*T,1.47,55,2.88,.16,7.3,13354943,d),v(28*T,1.62,55,2.43,.22,6.78,4741178);for(let C=-2;C<=2;C++)i.ball(..._(28*T,2,55+C*1.25),1,.69,.95,5469483)}}for(let x of[-1,1]){for(let m=0;m<5;m++){const p=.48-.091*m;e(f+x*(62.3+.6*m),p/2,g,.6,p,62,12565945,0,d),e(f+x*(62.58+.6*m),p-.017,g,.11,.049,62,14736851,0,u)}for(let m of[-30,30,-12,12]){for(let p of[0,1])l(f+x*(61.4+3.3*p),1.04-.38*p,g+m,.057,1.16,at,u);o([f+x*61.4,1.61,g+m],[f+x*64.7,1.23,g+m],.066,lt,!1,u)}}for(let x of[Math.PI/2,-Math.PI/2]){let m=Math.sin(x);for(let p=-12;p<=12;p+=2)e(f+m*45.9,86,g+p,.093,7,.085,at,0,u),p%6===0&&o([f+m*41.4,82.6,g+p],[f+m*45.9,88.4,g+p],.13,at,!0,u);for(let p of[83.55,85.48,88.4])e(f+m*45.9,p,g,.15,.08,25,at,0,u);r("NMU",f+46.48*m,87.92,g,29.3,5.23,x,"#113667"),r("NANJING MEDICAL UNIVERSITY",f+46.46*m,84.34,g,26,1.37,x,"#102e50")}for(let x of[-1,1]){e(f+x*34,73.28,939,11,1.5,62,11646902);for(let m=-24;m<=24;m+=6){let p=f+x*34,y=g+m;e(p,75,y,4.5,2.8,4.5,lt,0,u),l(p,76.5,y,1.68,.16,at,u),l(p,76.61,y,1.46,.12,2569022),l(p,76.68,y,.25,.11,lt,u);for(let _=0;_<6;_++)e(p,76.73,y,3.05,.057,.058,lt,_*Math.PI/6,u)}}for(let x=0;x<3;x++)e(1155,.14+x*.22,939,6-x,.28,11-x,10067101);l(1155,14,939,.122,27,lt),c.shade(1155,939,6,8)}function em(i){let{box:e,block:t,glass:n,sign:r,terrain:s,rnd:a,stone:o,metal:l,wood:c}=i;for(let[u,h,d,f,g,x]of Dr){let m=x===2,p=m?3.87:5.35,y=g*p+(m?3:0);t(u,h,d,f,y),e(u,y*.5,h,d-1.7,y,f-1.7,1455691,0,n),e(u,.23,h,d+1,.46,f+1,at,0,o),e(u,y-.1,h,d+1,.8,f+1,mt,0,o),e(u,y+.37,h,d-1,.25,f-1,m?11646132:5800266);for(let _=0;_<4;_++){let v=_*Math.PI/2,P=Math.cos(v),w=Math.sin(v),T=_%2?f:d,C=(_%2?d:f)*.5;const E=(S,M,R,A,N,U,z,X)=>e(u+S*P+R*w,M,h-S*w+R*P,A,N,U,z,v,X),b=T>54&&_%2===0;for(let S=1;S<g;S++){let M=S*p+(m?3:0);if(E(0,M,C-.4,T,m?.59:.5,m?2.95:1,m?14934752:lt,m?o:l),m){E(0,M+.82,C+.96,T,.83,.085,7768985,l),E(0,M+1.36,C+1,T,.085,.126,lt,l),E(0,M-.29,C+.84,T,.055,.23,4738903,l);for(let R=1;R<T;R+=2.24)E(R-T/2,M+.82,C+1.05,.055,1.04,.085,lt,l)}else E(0,M+.24,C-.46,T,.095,1.13,11581885,l),E(0,M-.4,C-.61,T,.26,.55,2636098,l)}let F=Math.round(T/(m?4.5:x===1?3.9:1.94)),B=m?6.2:8.3;for(let S=0;S<=F;S++){let M=(S/F-.5)*(T-1);if(m){if((!b||Math.abs(M)>5.6)&&E(M,B*.5,C-.46,.64,B,1.1,Kn,o),E(M,(y+B)*.5,C-.18,.33,y-B,2.6,S%4===0?9528403:mt,o),S%5===0){E(M,y*.5+2.7,C+.02,1.8,y-5,1.8,mt,o);for(let R=0;R<4;R++)E(M-.57+R*.38,y*.5+3.1,C+.97,.16,y-6.5,.26,lt,l)}}else{let R=x===0?S%2?la:9786173:mt;E(M,(y+B)*.5,C,x===0?.32:1.45,y-B,1.66,R,x===0?l:o),x===0&&E(M,(y+B)*.5,C+.82,.15,y-B,.08,12412994,l),S%2===0&&(!b||Math.abs(M)>6.7)&&(E(M,2.98,C-.4,x===1?2.49:2.75,5.96,1.24,11571831,o),E(M,.365,C-.34,x===1?2.52:2.78,.73,1.27,7763055,o))}}E(0,B,C-.36,T,.7,2,mt,o),E(0,B-.46,C-.16,T,.15,1.71,3492954,l);for(let S of[-1,1])E(S*(T/2-1),y/2+.4,C-.39,1.92,y-.8,1.35,mt,o),!m&&T>40&&E(S*(T/2-3.6),(y+B)/2,C+.17,7.3,y-B,1.74,mt,o);if(_%2&&m&&E(-T*.35,y/2+2,C+.3,8,y-4,2,mt,o),E(0,y+.7,C,T,.76,.46,mt,o),E(0,y+1.13,C,T+.6,.16,.66,lt,l),b){E(0,5.8,C+1,15.5,.55,6,mt,o),E(0,5.42,C+1.5,15,.14,4.9,8738369,c),E(0,5.34,C+3.79,14.52,.06,.11,16772566,i.glow),E(0,5.61,C+4,15.5,.09,.13,at,l);for(let S of[-1,1])E(S*6.6,2.7,C+3,.41,5.38,.5,at,l),E(S*6.6,.56,C+3,.62,1.12,.73,8815227,o);for(let S=0;S<3;S++)E(0,(3-S)*.075,C+1.53+.38*S,17.6+S*.5,(3-S)*.15,4.1+S*.74,11973548,o);Vi(i,E,.46,C+.34,0,3),s.shade(u+w*(C+1),h+P*(C+1),_%2?5:10,_%2?10:5,.48)}}for(let _=0;_<Math.ceil(d/11);_++){let v=u-d*.38+a()*d*.76,P=h-f*.23+a()*f*.46;e(v,y+1.56,P,5.1,2.4,3.5,lt);for(let w=-1;w<=1;w++)e(v+w*1.5,y+2.82,P,1.23,.14,2,at)}}for(let[u,h,d,f,g]of[["求是楼",1399.7,17.4,855.8,0],["弘毅楼",1387.8,17.5,623.3,0],["求瞻楼",1409,17.6,1022,-Math.PI],["求知楼",1236,17.3,476.9,0],["求真楼",878,17.3,477.05,0],["红枫苑",740.6,32,892,1.57],["红枫苑",713.2,32,1005,1.57],["红枫苑",687.1,32,1117,1.57],["聚贤北苑",756.7,30,781,1.57]])r(u,h,d,f,2.4,11,g,"#1e3153",!0)}function tm(i){let{box:e,quad:t,beam:n,block:r,glass:s,terrain:a,metal:o}=i,l=new Js(Is.map(([f,g])=>vt(f,0,g)));const c=64;function u(f,g,x){let m=l.getPointAt(f),p=l.getTangentAt(f);return[m.x-p.z*g,x,m.z+p.x*g]}function h(f,g,x){return u(f/c,g,x)}function d(f){if(f<0||f>=c)return!1;let[g,,x]=h(f,4,0);return!(g>=1010&&g<1108&&x<562||x>628||f>32&&f<39)}for(let f=0;f<c;f++){let g=function(_,v,P,w,T,C){t([h(f,_,v),h(f+1,_,v),h(f+1,P,w),h(f,P,w)],T,C)};g(-15,30,15,30,13473406),g(-15,28.6,15,28.6,9593675,i.wood);for(let _=-14;_<=14;_+=2)n(h(f,_,28.49),h(f+1,_,28.49),.15,Kn,!0,o);for(let _ of[-13,13])n(h(f,_,28.47),h(f+1,_,28.47),.105,16768176,!0,i.glow);for(let _ of[-15,15])g(_,28.6,_,30,mt,o),g(_,30.015,_*.89,30.015,10200233,o),n(h(f,_,28.63),h(f+1,_,28.63),.163,6517890,!0,o),n(h(f,_,30.05),h(f+1,_,30.05),.24,lt,!0,o),f%2===0&&n(h(f,_,30.12),h(f+2,-_,30.12),.15,mt,!0,o);if(f===0||f===c-1){const _=f===0?0:c;t([h(_,-15,28.6),h(_,15,28.6),h(_,15,30),h(_,-15,30)],mt,o)}f%2===0&&n(h(f,-14,28.1),h(f,14,28.1),.83,Kn,!0,o);let[x,,m]=h(f,4,0);if(a.shade(x,m,19,21,.16),f%2===0)for(let _ of[-11,11]){let[v,,P]=h(f,_,0);r(v,P,1.2,1.2,29),e(v,14.35,P,1.11,28.7,1.11,la,0,o),e(v,27.5,P,1.41,.46,1.41,Kn,0,o),e(v,.53,P,1.49,1.06,1.49,9078144,0,i.stone),a.shade(v,P,3,3,.61)}if(!d(f))continue;for(let _ of[f,f+1])if(!d(_===f?f-1:f+1)){t([h(_,-18,0),h(_,5,0),h(_,5,28),h(_,-18,28)],pn,s);for(let v=-18;v<=5;v+=2.3)n(h(_,v,0),h(_,v,28),.185,at,!0,o);for(let v=0;v<28;v+=5.45)n(h(_,-18,v),h(_,5,v),.35,lt,!0,o)}g(5,0,5,28,pn,s),g(-18,0,-18,28,pn,s),g(5,27.9,-18,27.9,6783059);for(let _=0;_<=5;_++)g(5.2,_*5.45,5.2,_*5.45+.52,_===0?at:lt);for(let _=0;_<4;_++)n(h(f+_/4,5.15,0),h(f+_/4,5.15,28),.12,at,!0);let[p,,y]=h(f,-6,0);r(p,y,12,20,29)}}function nm(i){let{quad:e,box:t,glass:n,terrain:r,block:s,beam:a,cyl:o,sign:l,assets:c,metal:u,stone:h,wood:d}=i;function f(w,T,C,E,b,F,B=!1){function S(M,R,A=1){let N=C*Math.cos(M/76*xt)*A,U=E*Math.sin(M/76*xt)*A;return[w+N*Math.cos(b)-U*Math.sin(b),R,T+U*Math.cos(b)+N*Math.sin(b)]}for(let M=0;M<76;M++){const R=(U,z,X,ee,Y)=>e([S(M,U,X),S(M+1,U,X),S(M+1,z,X),S(M,z,X)],ee,Y);if(R(0,F,.985,B?14071196:pn,B?d:n),B&&a(S(M,16),S(M,F),.12,Kn,!0,u),a(S(M,F+.055),S(M+1,F+.055),.25,mt,!0,u),a(S(M,F+.39,.976),S(M+1,F+.39,.976),.13,lt,!0,u),M%2===0&&a(S(M,F,.976),S(M,F+.4,.976),.12,at,!0,u),!B){const U=Math.sin(M/76*xt)>.37&&C<45;for(let z of[1,8,15.5,22.2])if(z<F+.3&&!U){const X=Math.min(z+1.5,F),ee=Math.max(z-1.2,0);R(ee,X,1,mt,u);for(let Y of[X,ee])e([S(M,Y),S(M+1,Y),S(M+1,Y,.98),S(M,Y,.98)],Y===X?lt:at,u),a(S(M,Y),S(M+1,Y),.094,lt,!0,u)}if(a(S(M,0,.987),S(M,F,.987),.13,at,!0,u),U){R(7,F,1,mt,u);for(let z=0;z<6;z++)a(S(M+z/6,7,1.002),S(M+z/6,F,1.002),.13,15264230,!0,u);a(S(M,7),S(M+1,7),.24,lt,!0,u)}else{for(let z=1;z<=3;z++)a(S(M+z/4,0,.985),S(M+z/4,F,.985),.066,3822434,!0,u);for(let z of[5.3,12.5,19.2])z<F&&a(S(M,z,.987),S(M+1,z,.987),.128,at,!0,u)}}e([S(M,F),S(M+1,F),[w,F,T],[w,F,T]],B?14734788:11779010);let[A,,N]=S(M,0,.91);s(A,N,10,10,F)}s(w,T,C*1.38,E*1.4,F)}f(916,700,63,32,-.51,16.8),f(887,701,31,45,-.59,22),f(886,701,25,36,-.59,25.8,!0);const g=l("大学生活动中心",894,19.47,701,19.3,2.55,0,"#1b2b44"),x=new hn(1,1,32,1),m=x.attributes.position,p=Math.cos(-.59),y=Math.sin(-.59),_=y*y/31**2+p*p/45**2;for(let w=0;w<m.count;w++){let T=m.getX(w)*19.3+7,C=2*T*p*y*(1/31**2-1/45**2),E=T*T*(p*p/31**2+y*y/45**2)-1;m.setZ(w,(-C+Math.sqrt(C*C-4*_*E))/(2*_)+.275)}g.geometry=x;const v=(w,T,C,E,b,F,B,S)=>t(895+w,T,745+C,E,b,F,B,0,S);v(0,5.8,-2.5,31,.65,15,mt,u),v(0,5.42,-2.3,30.8,.15,14.5,10516052,d),v(0,5.28,4,30,.086,.12,16767397,i.glow),v(0,2.83,-4.4,26,5.31,10,pn,n);for(let w=-6;w<=6;w++)v(2.09*w,2.94,.71,.125,4.96,.22,lt,u);Vi(i,v,.58,1.05,0,3);for(let w of[-1,1])o(895+14*w,2.93,747,.29,5.85,lt,u),o(895+14*w,.68,747,.46,1.36,at,u);for(let w=0;w<4;w++)v(0,.075*(4-w),1+w*.43,33,.15*(4-w),7+.86*w,11316910,h);r.shade(895,748,20,7,.38);for(let[w,T,C]of[[830,846,-.23],[826,959,.26]]){let F=function(S,M){let[R,A,N]=b(S,M);return[R,A,N]};const E=S=>6.5+7.5*(1-S*S),b=(S,M,R=0,A=E(M))=>{let N=Math.cos(S/72*xt)*71*M,U=Math.sin(S/72*xt)*43*M;return[w+N*Math.cos(C)-U*Math.sin(C),A+R,T+U*Math.cos(C)+N*Math.sin(C)]};let B=new gn({map:c.grass,color:12517275,side:2});c.grass.wrapS=c.grass.wrapT=1e3;for(let S=0;S<72;S++){e([b(S,1,0,0),b(S+1,1,0,0),b(S+1,1),b(S,1)],pn,n);for(let A=1;A<=10;A++){let N=A*.1,U=[F(S,N-.1),F(S,N),F(S+1,N),F(S+1,N-.1)];e(U,12255147,B,U.flatMap(([z,X,ee])=>[z*.06,ee*.06]))}for(let A of[1,.869,.751,.64])if(A===1||S<13||S>59){const N=A-(A===1?.057:.023);if(e([b(S,A,.17),b(S+1,A,.17),b(S+1,N,.17),b(S,N,.17)],14799789,h),a(b(S,A,.12),b(S+1,A,.12),.34,15721678,!0,h),A===1){a(b(S,A,1.42),b(S+1,A,1.42),.086,lt,!0,u),a(b(S,A,.71),b(S+1,A,.71),.055,lt,!0,u);for(let U=0;U<2;U++)a(b(S+U*.5,A,.1),b(S+U*.5,A,1.42),.074,at,!0,u)}}a(b(S,1,-.7),b(S+1,1,-.7),.98,mt,!0,u),a(b(S,1,-1.26),b(S+1,1,-1.26),.21,Kn,!0,d),a(b(S,1,0,3.8),b(S+1,1,0,3.8),.135,at,!0,u);for(let A=0;A<3;A++)a(b(S+A/3,1,0,0),b(S+A/3,1),.103,at,!0,u);let[M,,R]=b(S,.94);s(M,R,10,8,8)}s(w,T,106,58,13);for(let S=0;S<25;S++){let M=13+4*Math.sin(S/24*Math.PI);t(w+S-14,M-2,T,1,4,7,pn,0,n),t(w+S-14,M,T,1.05,.7,7.5,mt)}}const P=(w,T,C,E,b,F,B,S)=>t(843+w,T,891+C,E,b,F,B,0,S);P(0,5,-2,23,.48,10,11638377,d),P(0,2.45,-3.4,22,4.89,6.9,2642788,n),P(0,6.15,1.94,17,1.91,.24,14867151,h),Vi(i,P,.11,.21,0,3);for(let w of[-1,1])o(843+10*w,2.5,892,.17,5,lt);l("思 源 餐 厅",843,6.17,893.14,14,1.69,0,"#2b3b46"),s(829,1095,130,105,25),t(829,10.6,1095,130,21,104,pn,0,n);for(let w=0;w<4;w++){let T=w*Math.PI/2,C=w%2?104:130,E=w%2?65:52;const b=(B,S,M)=>[829+B*Math.cos(T)+M*Math.sin(T),S,1095-B*Math.sin(T)+M*Math.cos(T)],F=(B,S,M,R,A,N,U,z)=>t(...b(B,S,M),R,A,N,U,T,z);for(let B=0;B<=C;B+=2){const S=B-C/2;let M=Math.abs(S)<7;F(S,M?11.5:9,E+.6,.67,M?12:17,1.7,mt,u)}Vi(i,F,.13,E+.4,0,3),F(0,5.42,E+1.5,16,.58,4.1,12947298,d),F(0,5.09,E+3.36,15.6,.09,.13,16769469,i.glow),F(0,20,E+1,C+5,2.2,5,Kn,u),F(0,21.17,E+1,C+5,.21,5.1,lt,u);for(let B of[-1,1])t(...b(C/2*B,10,E),3.5,21,3.5,la,T);e([b(-C/2-4,21,E+4),b(C/2+4,21,E+4),b(0,28,0),b(0,28,0)],12108492);for(let B=0;B<24;B++)a(b((B/24-.5)*C,21.18,E+4),b(0,28.18,0),.09,lt)}l("体 育 馆",829,19.8,1150,15,2.2,0,"#ffffff")}function im(i){let{box:e,sign:t,glass:n,block:r,stone:s,metal:a,beam:o}=i;e(1461.6,2.35,939,3.8,4.7,30,15657701,0,s);const l=-Math.atan(1.27/4.7),c=new Zt().setFromEuler(new Vt(l,Math.PI/2,0,"YXZ"));i.add(i.planeG,s,16052974,1464.225,2.4,939,30,Math.hypot(4.7,1.27),1,c);for(let d of[924,954])i.quad([[1463.5,0,d],[1464.86,0,d],[1463.59,4.75,d],[1463.5,4.75,d]],mt,s);e(1461.6,4.8,939,4.18,.18,30.3,mt,0,s),e(1462.35,.17,939,5.28,.34,30.36,11251369,0,s),r(1462,939,5.6,30,5);function u(d,f,g,x,m){const p=1464.86-(f-.05)*1.27/4.7;t(d,p+.05,f,939,g,x,Math.PI/2,m).rotateX(l)}u("NMU",3.21,23,2.68,"#a77122"),u("N A N J I N G    M E D I C A L    U N I V E R S I T Y",1.52,24,2.26,"#715a3f");for(let d of[894,987])e(1491,.26,d,70,.5,.55,11382439);for(let d of[911,968])for(let f=0;f<9;f++){let g=1445+f*1.8;h(g,d)}function h(d,f){i.cyl(d,.58,f,.115,1.16,7503492),i.cyl(d,1.07,f,.122,.13,13944209)}for(let d of[-1,1]){let f=939+d*37;e(1434,3.5,f,15,7,10,mt,0,s),e(1435,2.95,f,13.4,5.95,10.2,pn,0,n),e(1442,3,f,2.2,6,9.9,14604230,0,s),e(1443.18,3.56,f,.22,4.8,5.8,pn,0,n);for(let g=-1;g<=1;g++)e(1443.34,3.53,f+2.87*g,.22,4.83,.15,at,0,a);e(1443.47,4.49,f,.14,.14,5.91,at,0,a),e(1443.28,6.23,f,1.14,.58,10.2,mt,0,s),e(1435,7.1,f,17.9,.23,10.18,lt,0,a),e(1435,.45,f,17.7,.9,10.43,10987169,0,s);for(let g=-3;g<=3;g++)e(1435+g*1.9,3.21,f,.14,4.72,10.37,at,0,a);r(1434,939+d*37,15,10,7);for(let g=0;g<10;g++){const x=939+d*(24+g*.81);if(e(1433,1.23,x,.38,2.46,.14,lt,0,a),e(1433,.17,x,.48,.34,.43,2174521,0,a),g<9)for(let m of[-1,1])o([1433.25,1.27+m,x],[1433.25,1.27-m,x+d*.81],.083,at,!0,a)}e(1059+d*22,3.5,425,5,7,12,mt),r(1059+d*22,425,5,12,7)}e(1059,7,425,57,1,13,mt),t("NMU",1059,7.94,418.3,16,3,Math.PI)}let oo=3726;const lo=()=>(oo=Math.imul(1664525,oo)+1013904223>>>0)/4294967296;async function rm(i){const e=new Xo({canvas:i,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0}),t=new Yt(53,1,.36,3200),n=new _o;e.shadowMap.enabled=!0,e.shadowMap.type=2,e.shadowMap.autoUpdate=!1;const r=new Fo,s={};await Promise.all(Object.entries({day:"afternoon.jpg",bluehour:"bluehour.jpg",sunset:"sunset.jpg",logo:"njmu.png",grass:"grass_ground.jpg",stone:"grey_plaster.jpg",bark:"japanese_camphor_bark.jpg",mineral:"gravel_concrete.jpg",granite:"granite_tile_03.jpg",wood:"wood_table.jpg",road:"clean_asphalt.jpg",poreNormal:"stone_normal.jpg",rough:"stone_rough.jpg"}).map(async([M,R])=>{if(M==="logo")return;let A=await r.loadAsync(window.INLINE?.[R]||"./"+R);A.colorSpace=M==="poreNormal"||M==="rough"?"":Nt,A.wrapS=A.wrapT=1e3,A.anisotropy=4,s[M]=A}));const a=new Xs(512,{generateMipmaps:!0,minFilter:1008}),o=new Hs(.55,3e3,a);o.position.set(1121,10,939);let l=!0;const c={wetness:{value:0},floorMap:{value:null},floorMatrix:{value:new ht},wetReady:{value:0},airTint:{value:new Ve},plazaMap:{value:null},probeReady:{value:0},sunVector:{value:vt(1,1,1)},panorama:{value:s.day},night:{value:0},dusk:{value:0},time:{value:0}},u=lp(n,c),h=new No(14150399,16772563,1.55),d=new sa(16773592,2);n.add(d,d.target,h),d.castShadow=!0;const f=d.shadow;f.mapSize.set(4096,4096),Object.assign(f.camera,{left:-337,right:337,top:337,bottom:-337,near:15,far:1800}),f.camera.updateProjectionMatrix(),f.normalBias=.1,f.bias=-63e-6;const g=op(n,d),x=cp(e,n,c),m=sp(n,s,lo,c),p=Ep(n,s,c,m,lo);p.camera=t,p.quality=1,$p(p);const y=Jp(p);rp(p),p.finish(),n.fog=new Fr(13821166,89e-5);let _=vt(-1e4,0,-1e4),v=vt(1,.85,-.63);const P=ap(n,m,c),w=_p(e,t,c);let T=1;function C(){let M=innerWidth,R=innerHeight,A=T===0?Math.min(devicePixelRatio,1.4)*.75:T===2?Math.min(2,Math.max(1.35,devicePixelRatio)):Math.min(devicePixelRatio,1.4),N=T===0?165e4:T===1?3456e3:53e5;e.setPixelRatio(Math.min(A,Math.sqrt(N/(M*R)))),e.setSize(M,R,!1),t.aspect=M/R,t.updateProjectionMatrix(),w.resize(T)}function E(M){T=M,p.quality=M,C(),l=!0,f.mapSize.setScalar(M===2?4096:M===0?2048:4096),f.map&&(f.map.dispose(),f.map=null),e.shadowMap.needsUpdate=!0}function b(M){c.panorama.value=[s.day,s.sunset,s.bluehour][M],c.night.value=M===2?1:0,c.dusk.value=M===1?1:0,p.gleam.opacity=[0,.12,.61][M],p.gleam.visible=M!==0,p.glow.color.set(16772290).multiplyScalar([1,1.28,2.45][M]),d.color.set([16771795,16758136,9415139][M]),d.intensity=[3.59,3.71,.51][M],h.intensity=[1.49,1.17,.46][M],h.color.set([13230335,14540031,9679598][M]),h.groundColor.set([13945011,16763821,11834515][M]),n.fog.color.set([11782362,16762788,3226716][M]),c.airTint.value.copy(n.fog.color),v.set(...[[-.41,.85,1],[-1,.408,.024],[-1,.48,-.48]][M]).normalize().multiplyScalar(850),c.sunVector.value.copy(v).normalize(),l=!0,_.x=-1e4}b(0),C(),window.addEventListener("resize",C);function F(M){c.time.value=M,u.position.copy(t.position),n.fog.density=89e-5-28e-5*Mi.smoothstep(t.position.y,55,265);const R=Math.hypot(t.position.x-_.x,t.position.z-_.z)>147;g(t,v,T,l||R,e),R&&(_.copy(t.position),_.y=0,d.position.copy(_).add(v),d.target.position.copy(_),d.target.updateMatrixWorld(),e.shadowMap.needsUpdate=!0),l&&(P(0,t),c.plazaMap.value=null,c.probeReady.value=0,T>0&&(y.visible=!1,u.position.copy(o.position),o.update(e,n),u.position.copy(t.position),y.visible=!0,c.plazaMap.value=a.texture,c.probeReady.value=1),l=!1),P(T,t),x(t,T),w.draw(n)}function B(M){c.wetness.value=Number(M),l=!0}function S(M,R){return np(M,R)&&!p.blocked(M,R,2.06)}return{world:p,renderer:e,scene:n,camera:t,render:F,lighting:b,detail:E,wet:B,safe:S,map:m.map,water:y}}function sm(i,e,t,n,r,s=1,a=0,o){const l=new i.Group,c=2*Math.PI,u=2.005;l.name="CampusGate",l.position.set(t,n,r),l.rotation.y=a,l.scale.setScalar(s),e.add(l);const h={clockSec:{value:0},brightness:{value:1},metre:{value:s}};function d(V,G){const k=new i.Mesh(V,G);return l.add(k),k}const f=[],g=[],x=new Map,m=7443883,p=12573409,y=1585477,_=860210,v=13762559,P=3799807,w=2201599;function T(V,G,k,q=0,j=c){const ye=Math.max(1,Math.ceil((j-q)*28));function Pe(I,ue,ge,Se,fe){const be=Math.cos(I),he=Math.sin(I),[Ue,Ke]=ue;x.has(fe)||x.set(fe,new i.Color(fe));const ke=x.get(fe);G?V.push(be*Ue,Ke,-he*Ue,be*ge,Se,-he*ge,ke.r,ke.g,ke.b):V.push(be*Ue,u+he*Ue,Ke,be*ge,he*ge,Se,ke.r,ke.g,ke.b)}for(let I=0;I<k.length;I++){const ue=k[I],ge=k[(I+1)%k.length],Se=ue[2],fe=ge[0]-ue[0],be=ge[1]-ue[1],he=1/Math.hypot(fe,be),Ue=(Ke,ke)=>Pe(Ke,ke,-be*he,fe*he,Se);for(let Ke=0;Ke<ye;Ke++){const ke=q+(j-q)*Ke/ye,O=q+(j-q)*(Ke+1)/ye;Ue(ke,ue),Ue(ke,ge),Ue(O,ge),Ue(O,ge),Ue(O,ue),Ue(ke,ue)}}if(j-q<c-.001)for(const I of[q,j]){let fe=function(be){Pe(I,be,0,0,be[2]),V.splice(V.length-6,3,ge,G?0:Se,G?-Se:0)};const ue=I===q?-1:1,ge=-ue*Math.sin(I),Se=ue*Math.cos(I);for(let be=1;be<k.length-1;be++)fe(k[0]),fe(k[I===q?be:be+1]),fe(k[I===q?be+1:be])}}function C(V,G,k,q,j,ye,Pe,I=0,ue=!1){T(V,ue,[[G-k,I-q,j],[G-k,I+q,j],[G+k,I+q,j],[G+k,I-q,j]],ye,Pe)}T(f,!0,[[0,-.045,y],[0,.061,y],[1.12,.061,m],[1.14,.053,_],[1.23,.053,p],[1.25,.064,m],[1.36,.064,y],[1.49,.021,_],[1.49,-.045,_]]),C(g,1.184,.024,.004,P,0,c,.055,!0),C(g,1.419,.007,.003,w,0,c,.047,!0);for(let V=0;V<48;V++){const G=V*c/48,k=V%4===0;C(k?g:f,1.305,k?.039:.017,.002,k?v:p,G-.008,G+.008,.065,!0)}C(f,2.216,.045,.069,_),C(g,2.11,.031,.044,P),C(g,2.078,.008,.048,v),C(g,1.993,.01,.012,w);for(let V=0;V<16;V++){const G=V*c/16,k=V%4===0?1:0,q=G-.189,j=G+.189,ye=2.298+.052*k,Pe=.092+.022*k;T(f,!1,[[2.157,-Pe+.023,y],[2.157,Pe-.023,p],[2.18,Pe,m],[ye-.026,Pe,y],[ye,Pe-.026,_],[ye,-Pe+.026,y],[ye-.026,-Pe,m],[2.18,-Pe,p]],q,j);for(const I of[-1,1])if(C(f,2.222,.025,.003,y,q+.016,j-.016,I*(Pe+.002)),C(g,2.222,.009,.003,k?v:w,q+.03,j-.046,I*(Pe+.006)),k)for(let ue=-1;ue<=1;ue++)C(g,2.287,.028,.002,P,G+.027*ue-.005,G+.027*ue+.005,I*(Pe+.004));C(g,2.22,.021,.082,P,j+.002,j+.012),C(g,1.993,.005,.016,v,q+.05,q+.1,.014)}function E(V,G){const k=new i.BufferGeometry,q=new i.InterleavedBuffer(new Float32Array(V),9);for(const[j,ye]of[["position",0],["normal",3],["color",6]])k.setAttribute(j,new i.InterleavedBufferAttribute(q,3,ye));return d(k,G)}E(f,new i.MeshStandardMaterial({vertexColors:!0,metalness:.42,roughness:.31,emissive:333090}));const b=new i.MeshBasicMaterial({vertexColors:!0,toneMapped:!1});E(g,b);const F=`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    uniform float clockSec,metre;
    varying vec2 v;
    varying float intensity;`,B=`
    #include <logdepthbuf_pars_fragment>
    uniform float clockSec,brightness;
    varying vec2 v;
    varying float intensity;
    void main(){`,S=`
      gl_FragColor=vec4(col,clamp(intensity*brightness*alpha,0.,1.));
      #include <logdepthbuf_fragment>
      #include <colorspace_fragment>
    }`;function M(V,G,k){const q=new i.ShaderMaterial({uniforms:h,vertexShader:F+G,fragmentShader:B+k+S,depthWrite:!1,transparent:!0,blending:i.AdditiveBlending,side:i.DoubleSide,toneMapped:!1});q.forceSinglePass=!0,q.userData.worldDepth=!0;const j=d(V,q);return j.renderOrder=5,j}const R=`
    void main(){
      v=position.xy;
      intensity=1.;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      #include <logdepthbuf_vertex>
    }`;let A=!1,N=null;const U=new i.Vector3;function z(){A=!0,new i.TextureLoader().load(o,V=>{V.colorSpace=i.SRGBColorSpace,h.viewImage={value:V},h.offset={value:new i.Vector2},h.visibility={value:0};const G=new i.ShaderMaterial({uniforms:h,vertexShader:F+R,fragmentShader:`
          uniform sampler2D viewImage;
          uniform vec2 offset;
          uniform float visibility;
          `+B+`
          float r=length(v)*.5;
          float edge=smoothstep(.68,1.,r);
          float ripple=.012*sin(31.*r-2.4*clockSec)*edge;
          vec2 uv=vec2(.5)+v*vec2(.103,.232)*(1.+ripple)+offset;
          vec3 col=texture2D(viewImage,uv).rgb;
          col=mix(col,vec3(.08,.69,.95),.055+.34*edge);
          float alpha=visibility*(.975-.42*edge);
          `+S,transparent:!0,depthWrite:!1,toneMapped:!1});G.userData.worldDepth=!0,N=d(new i.CircleGeometry(2.005,112),G),N.position.y=u,N.renderOrder=4})}const X=M(new i.RingGeometry(1.18,2.79,112),R,`
    float r=length(v),a=atan(v.y,v.x);
    float travel=pow(.5+.5*cos(a*3.-clockSec*1.55),12.);
    float wave=sin(a*9.+clockSec*2.1)*.012+cos(a*5.-clockSec*1.7)*.01;
    float d=abs(r-2.08),e=abs(r-1.99);
    float w=max(.004,fwidth(r));
    float ribbon=abs(r-1.937-wave);
    float fringe=(1.-smoothstep(.003,.003+w,ribbon))*min(1.,.01/w);
    float alpha=.58*exp(-12.*d)+.23*exp(-24.*e)+.22*exp(-5.*d)
      +travel*.52*exp(-7.*e)+fringe*(.13+.73*travel);
    vec3 col=mix(vec3(.005,.19,1.),vec3(.037,.98,1.),.33+.6*travel);
  `);X.position.y=u;const ee=M(new i.RingGeometry(.03,2.55,96),R,`
    float r=length(v),d=abs(r-1.18);
    float sweep=fract(clockSec*.43),w=abs(r-.25-1.87*sweep);
    float alpha=.56*exp(-10.*d)+.13*exp(-2.8*d)
      +.28*exp(-70.*w)*sin(sweep*3.14159)
      +.24*exp(-abs(v.y)*3.5)*(1.-smoothstep(.85,1.84,r));
    vec3 col=vec3(.004,.56,1.);
  `);ee.rotation.x=-Math.PI/2,ee.position.y=.071;const Y=128,se=new i.InstancedBufferGeometry,ce=new i.PlaneGeometry(2,2);se.setAttribute("position",ce.attributes.position),se.setIndex(ce.index);const _e=new Float32Array(Y*4);for(let V=0;V<_e.length;V++)_e[V]=Math.sin(22+V*78.233)*43758.5453%1*.5+.5;return se.setAttribute("seed",new i.InstancedBufferAttribute(_e,4)),se.instanceCount=Y,se.boundingSphere=new i.Sphere(new i.Vector3(0,u,0),2.75),M(se,`
    attribute vec4 seed;
    void main(){
      float phase=fract(seed.x+clockSec*(.21+.23*seed.w));
      float a=6.2831853*seed.y+phase*(.57+seed.w);
      float r=2.065-phase*phase*(.17+.78*seed.z);
      vec3 p=vec3(cos(a)*r,2.005+sin(a)*r,(seed.w-.5)*(.38+phase));
      if(seed.z<.29)p=vec3((seed.y-.5)*2.9,.075+phase*2.,(seed.w-.5)*1.55);
      v=position.xy;
      intensity=sin(phase*PI)*smoothstep(.055,.18,p.y);
      vec4 eye=modelViewMatrix*vec4(p,1.);
      eye.xy+=v*metre*(.029+.053*seed.w);
      gl_Position=projectionMatrix*eye;
      #include <logdepthbuf_vertex>
    }`,`
    float d=dot(v,v);
    float alpha=.92*exp(-29.*d)+.33*exp(-4.8*d);
    vec3 col=mix(vec3(.48,1.,1.),vec3(.015,.48,1.),smoothstep(.01,.15,d));
  `),function(V,G){h.clockSec.value=V;const k=e.fog?.color,q=k?i.MathUtils.smoothstep(k.g,.055,.54):1;if(h.brightness.value=.76+.24*q,b.color.setScalar(.84+.16*q+.04*Math.sin(V*2.8)),G?.position){const j=G.position.distanceTo(l.position)/s;l.visible=j<900,!A&&j<34&&z(),N&&(l.worldToLocal(U.copy(G.position)),N.visible=j<33&&U.z>.6,N.visible&&(h.offset.value.set(-.12*Math.tanh(U.x/6),-.014*Math.tanh((U.y-u)/3)),h.visibility.value=i.MathUtils.smoothstep(U.z,.6,2)*(1-i.MathUtils.smoothstep(j,18,33))))}}}function am(i,e){const t=i==="cczu",n={cczu:{url:"https://surroundcczu.cn/",name:"常州大学",campus:"西太湖校区",point:"卓越大道南端",tag:"CCZU"},njmu:{url:"https://zoranges.github.io/njmu-changzhou/",name:"南京医科大学",campus:"常州校区",point:"北门 · 精诚广场",tag:"NJMU"}},r=n[i],s="cczu",a=n[s],o={teacher:"教职工",visitor:"访客",alumni:"校友",student:"学生"},l=["校园日常","赤焰校队","晴海来信","极夜巡航","春樱锦书","森野远行","星旅信使"],c="https://8.155.137.222:5011/",u="jinghu.visitor.v1",h=G=>document.getElementById(G),d=()=>Date.now(),f=G=>typeof G=="string"&&/^[0-9a-f]{32}$/.test(G);function g(G){if(!G||typeof G.name!="string"||!/^[-\p{L}\p{M}\p{N} _·]{1,12}$/u.test(G.name)||!["male","female"].includes(G.gender)||!Object.hasOwn(o,G.role))return null;const k=Number(G.outfit);return{name:G.name,role:G.role,gender:G.gender,outfit:Number.isInteger(k)&&l[k]?k:0}}function x(){if(!location.hash.startsWith("#cross="))return null;const G=location.hash.slice(1);try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}if(G.length>600)return null;const k=new URLSearchParams(G);return k.get("cross")!=="1"||k.get("from")!==s?null:{trip:f(k.get("trip"))?k.get("trip"):"",card:g(Object.fromEntries(k)),mirror:k.get("mirror")==="1",at:d()}}const m=x();let p=m;try{if(m)sessionStorage.setItem(u,JSON.stringify(m));else{const G=JSON.parse(sessionStorage.getItem(u));G&&G.at<=d()&&d()-G.at<864e5?p={card:g(G.card),mirror:G.mirror===!0,trip:f(G.trip)?G.trip:""}:sessionStorage.removeItem(u)}}catch{}let y,_,v,P,w,T,C,E,b,F,B=!1,S=1/0;const M=G=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+G+'"/></svg>',R=M("M4 19v-9a8 8 0 1 1 16 0v9M1 22h22M8 18v-8a4 4 0 1 1 8 0v8M10 16l2-2 2 2m-2-2v6"),A=M("M3 12h17m-7-7 7 7-7 7"),N=M("M19 10a7 7 0 1 0-14 0c0 5 7 12 7 12s7-7 7-12M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0"),U=()=>p?.card;function z(G,k){G.replaceChildren();const q=document.createElement("span"),j=document.createElement("div");if(q.className="cl-face",q.innerHTML=R,k){const I=new Image;I.alt="",I.src="./passport/"+k.gender+"-"+k.outfit+".webp",k.outfit===6&&(I.className="cl-star"),I.onload=()=>q.replaceChildren(I)}const ye=document.createElement("b"),Pe=document.createElement("small");ye.textContent=k?k.name:"镜湖访客",Pe.textContent=k?o[k.role]+"  ·  "+l[k.outfit]:"校园集章保存在本机",j.append(ye,Pe),G.append(q,j)}function X(G,k){clearTimeout(b),E.replaceChildren(),k&&z(E,k);const q=document.createElement("strong");q.textContent=G,E.append(q),E.hidden=!1,b=setTimeout(()=>E.hidden=!0,k?4900:2800)}function ee(G){S=G;const k=!(G<=8&&Y());v.hidden!==k&&(v.hidden=k)}function Y(){return!B&&!_.open&&!document.hidden&&!document.body.classList.contains("director-mode")&&y.canAct()}function se(){if(!Y()){!_.open&&t&&X("请先回到步行状态，再使用传送门");return}y.beforeOpen(),v.hidden=!0,E.hidden=!0;const G=U();z(C,G),h("cl-photo").src=e,h("cl-note").textContent=p?.trip?"回到西太湖后，将尝试恢复原角色和穿搭。":"首次进入西太湖联机校园，需要登记昵称并选择角色。",T.textContent="",w.hidden=S<=8,_.showModal(),h("cl-close").focus({preventScroll:!0})}function ce(){clearTimeout(F),B=!1,_.classList.remove("cl-jump"),P.disabled=w.disabled=!1,P.innerHTML="确认传送"+A}function _e(){if(B||!_.open)return;if(!navigator.onLine){T.textContent="当前离线，请连接网络后重试。";return}const G=new URLSearchParams({cross:"1",from:i});p?.trip&&G.set("trip",p.trip);const k=(p?.mirror?c:a.url)+"#"+G;B=!0,P.disabled=w.disabled=!0,_.classList.add("cl-jump"),P.textContent="正在前往"+a.name,T.textContent="",F=setTimeout(()=>{try{location.assign(k)}catch{ce(),T.textContent="未能打开目的地，请重试。";return}F=setTimeout(()=>{ce(),T.textContent="连接较慢，可重试或关闭。"},15e3)},matchMedia("(prefers-reduced-motion: reduce)").matches?0:580)}function V(G){y=G,document.body.insertAdjacentHTML("beforeend",'<dialog id="cl-dialog" aria-labelledby="cl-title"><div class="cl-scene"><img id="cl-photo" alt=""><div class="cl-ticket">'+R+'跨校传送</div><button id="cl-close" type="button" aria-label="关闭传送门">'+M("M6 6l12 12M18 6 6 18")+'</button><div class="cl-title"><div>'+r.tag+" <i></i> "+a.tag+'</div><h2 id="cl-title">'+a.name+"<span>"+a.campus+'</span></h2></div></div><div class="cl-body"><div class="cl-route">'+N+"<b>"+r.point+"</b><i></i><strong>"+a.point+'</strong></div><div class="cl-info"><div id="cl-pass"></div><p id="cl-note"></p></div><div id="cl-status" role="status"></div><div class="cl-actions"><button type="button" id="cl-locate">'+N+'定位到门前</button><button type="button" id="cl-go"></button></div></div></dialog><button id="cl-prompt" aria-haspopup="dialog" type="button" hidden><kbd>E</kbd>'+R+"前往"+a.name+A+'</button><div id="cl-arrive" role="status" hidden></div>'),_=h("cl-dialog"),P=h("cl-go"),w=h("cl-locate"),v=h("cl-prompt"),T=h("cl-status"),C=h("cl-pass"),E=h("cl-arrive"),ce();function k(){B||_.close()}_.oncancel=q=>{q.preventDefault(),k()},_.onclick=q=>{q.target===_&&k()},_.onclose=()=>{y.refresh?.(),ee(S)},h("cl-close").onclick=k,P.onclick=_e,w.onclick=()=>{k(),y.approach()===!1&&X("请先回到步行状态")},v.onclick=se,window.addEventListener("keydown",q=>{if(_.open){q.stopImmediatePropagation(),q.code==="Escape"&&(q.preventDefault(),k());return}q.repeat||q.ctrlKey||q.altKey||q.metaKey||q.defaultPrevented||q.isComposing||q.target?.isContentEditable||q.target?.matches?.("input,select,textarea")||!Y()||(q.code==="KeyE"&&S<=8||t)&&(q.preventDefault(),q.stopImmediatePropagation(),se())},!0),window.addEventListener("pageshow",q=>{q.persisted&&(ce(),k(),y.refresh?.())}),m&&y.arrive()!==!1&&X("已抵达 "+r.point,U())}return{init:V,open:se,tick:ee,scenery:e,arrival:!!m,returnId:m?.trip,get leaving(){return B}}}const om=""+new URL("cczu-BMzh0HLH.webp",import.meta.url).href;function Sn(i,e=12){const t=[],n=[],r=[];for(let a=0;a<i.length;a++){let[o,l,c,u=0,h=1]=i[a];for(let d=0;d<e;d++){let f=xt*d/e;if(t.push(Math.sin(f)*l,o,u+Math.cos(f)*c),n.push(h,h,h),a){let g=a*e+d,x=a*e+(d+1)%e;r.push(g-e,x-e,g,g,x-e,x)}}}let s=new yt;return s.setAttribute("position",new Ze(t,3)),s.setAttribute("color",new Ze(n,3)),s.setIndex(r),s.computeVertexNormals(),s}function lm(i){const e=new gn({vertexColors:!0}),t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d"),r=n.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"#ffffffee"),r.addColorStop(.5,"#ffffffa0"),r.addColorStop(1,"#ffffff00"),n.fillStyle=r,n.fillRect(0,0,64,64);const s=new Un({map:new Fn(t),transparent:!0,depthWrite:!1,opacity:.45}),a=[];function o(y,_,v=e){if(v===e&&!y.getAttribute("color")){let w=new Float32Array(y.getAttribute("position").count*3).fill(1);y.setAttribute("color",new Gt(w,3))}const P=new js(y,v,_);return P.frustumCulled=!1,P.receiveShadow=v===e,v===e&&P.layers.enable(7),P.instanceMatrix.setUsage(35048),P.setColorAt(0,new Ve),P.instanceColor.setUsage(35048),P.count=0,i.add(P),a.push(P),P}const l={oval:o(new Qn(1,10,7),2600),low:o(new Qn(1,6,4),1240),rect:o(new On,920),mark:o(new hn(2,2),520,s),sleeve:o(Sn([[-.077,0,0],[-.043,.066,.071,0,.65],[.014,.075,.082],[.031,.071,.079,0,.79],[.079,.08,.091],[.28,.083,.094],[.434,.094,.092],[.501,.091,.089],[.579,.062,.066],[.614,0,0]],11),144),cuff:o(Sn([[-.01,0,0],[.002,.049,.057,0,.71],[.05,.055,.061],[.061,.061,.064,0,.9],[.089,.067,.076],[.102,.066,.074,0,.84],[.354,.071,.082],[.448,.07,.078],[.515,.07,.075,0,.81],[.583,0,0]],11),144),top:o(Sn([[-.035,0,0,0,.47],[-.034,.214,.148,0,.75],[.006,.222,.149,0,.8],[.017,.232,.159],[.14,.208,.148],[.22,.204,.143,.004,.89],[.39,.231,.152,.017],[.518,.243,.134,.013],[.571,.19,.104,.017,.95],[.602,.093,.091,.021,.72],[.603,0,0]],16),72),face:o(Sn([[-.131,0,0,.062,.58],[-.12,.061,.067,.052,.72],[-.071,.104,.106,.022,.96],[-.014,.112,.124,.01],[.013,.116,.121,.009,.89],[.062,.112,.123,.014],[.119,.086,.09,0,.88],[.149,0,0]],18),72),pack:o(Sn([[-.246,0,0],[-.236,.134,.088,0,.61],[-.195,.185,.127,0,.89],[.074,.183,.13],[.174,.157,.113],[.226,.102,.078],[.234,0,0]]),72),thigh:o(Sn([[-.063,0,0,0,.7],[-.03,.073,.084],[.05,.081,.092,0,.83],[.136,.095,.098],[.34,.101,.122],[.427,.109,.129,0,.77],[.541,.102,.096,0,.52],[.554,0,0]],10),144),shin:o(Sn([[-.043,0,0],[.022,.071,.079,0,.81],[.053,.076,.082],[.07,.071,.085,.005,.88],[.137,.068,.077],[.311,.084,.098,-.01],[.412,.078,.079],[.481,.081,.091,.014,.83],[.532,.063,.068],[.56,0,0]],10),144),sole:o(Sn([[0,0,0],[.004,.082,.173,.065,.72],[.038,.088,.18,.064],[.045,.078,.176,.067],[.05,0,0]],12),144),shoe:o(Sn([[.032,0,0],[.04,.081,.171,.065,.69],[.072,.077,.164,.058],[.109,.075,.103,.009],[.135,.065,.08,.003,.81],[.14,0,0]],12),144)};let c=new Map,u=new ht,h=vt(),d=vt(),f=new Zt,g=new Vt;function x(y,_,v,P,w,T,C,E,b=0,F=0,B=0){let S=c.get(E);S||(S=new Ve(E),c.set(E,S)),f.setFromEuler(g.set(b,F,B,"YXZ")),u.compose(h.set(_,v,P),f,d.set(w,T,C)),y.setColorAt(y.count,S),y.setMatrixAt(y.count++,u)}function m(){for(const y of a)y.count=0}function p(){for(const y of a)y.visible=y.count>0,y.visible&&(y.instanceMatrix.clearUpdateRanges(),y.instanceMatrix.addUpdateRange(0,y.count*16),y.instanceColor.clearUpdateRanges(),y.instanceColor.addUpdateRange(0,y.count*3),y.instanceMatrix.needsUpdate=y.instanceColor.needsUpdate=!0)}return{shapes:l,put:x,begin:m,finish:p}}const co=[[15130830,4349298,5460039,15657699,1],[3298427,3619396,2566965,15328216,0],[12412748,3555927,13020807,3487550,2],[5273198,13746598,3880242,15855843,3],[15121009,3163217,7951173,15130836,1],[13819629,4409686,3555926,4802884,0],[5198682,4017761,4735046,15328986,3],[12164761,14537147,4806482,15723229,2]];function cm(){let i=69823;const e=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,t=[];for(let[n,r,s,a,o]of[[1170,940.92,1390,940.92,4],[1170,937.64,1390,937.64,3],[1176,930.83,1394,930.83,4],[1177,947.17,1391,947.17,4],[1145,879,1145,1020,4],[1162,856,1358,856,3],[1032,433,1032,554,3],[1056,1045,1056,1150,3],[900,758,825,773,2],[734,940,734,1091,3],[891,1162,1044,1162,3],[1223,689,1223,802,3],[1173,819,1081,819,2],[748,808,654,803,3],[838,1233,838,1369,2],[1043,623,1043,751,2],[1082,561,1082,624,2],[1386,920,1270,914,2]])for(let l=0;l<o;l++){const c=t.length,u=c<7?[1,0,5,2,3,4,6][c]:Math.floor(e()*co.length),h=[.063,.278,.618,.859,.132,.349,.795][c]??(l+.25+e()*.5)/o,d=l%2?2-h:h;let f=.932+e()*.105;t.push({x:n,z:r,u:s,v:a,id:c,start:d,size:f,dir:Math.atan2(s-n,a-r),len:Math.hypot(n-s,r-a),speed:1.36+e()*.51,offset:(e()-.5)*(Math.abs(r-939)>8&&Math.abs(r-939)<9?.22:.56),width:.93+e()*.14,phase:e(),style:co[u],skin:[15317146,15712930,14262402,15314828][c%4],hair:c%3===1?3615011:2498855})}return t}const um=[-1,1],hm=i=>Math.max(0,Math.min(i,1));function fm(i,e){const{shapes:t,put:n,begin:r,finish:s}=lm(i),a=cm(),o=i.children.find(u=>u.isDirectionalLight);let l=0,c;return u=>{const h=e.camera?.position;let d=c===void 0?0:Math.min(.09,u-c);l+=d,c=u;const f=e.quality??1,g=Math.max(1,o?.position.y||1),x=o?(o.target.position.x-o.position.x)/g:-.76,m=o?(o.target.position.z-o.position.z)/g:-1,p=Math.atan2(x,m),y=Math.hypot(x,m);r();for(let _ of a){let j=function(ue,ge,Se,fe,be,he,Ue,Ke,ke=0,O=0,D=0){n(ue,E+(T*ge+C*fe)*R,M+Se*R,b+(T*fe-C*ge)*R,be*R,he*R,Ue*R,Ke,ke,w+D,O)},ye=function(ue,ge,Se,fe,be,he,Ue,Ke,ke){const O=Math.hypot(ge-fe,Se-be),D=Math.atan2(Se-be,ge-fe);ke&&S?j(ke,ue,fe,be,he,O/.5,Ue,Ke,D):j(q,ue,(ge+fe)/2,(Se+be)/2,he,O*.61,Ue,Ke,D)},Pe=function(ue,ge,Se,fe,be,he){n(t.mark,E+(T*ue+C*Se)*R,M+ge,b+(T*Se-C*ue)*R,fe*R,be*R,1,1252648,-Math.PI/2,he)};const v=(_.start+l*_.speed/_.len)%2,P=v>1?2-v:v,w=_.dir+(v>1?Math.PI:0),T=Math.cos(w),C=Math.sin(w);let E=_.x+(_.u-_.x)*P+T*_.offset,b=_.z+(_.v-_.z)*P-C*_.offset;const F=h?Math.hypot(h.x-E,h.z-b,h.y-1):15;if(F>[185,345,495][f])continue;if(F<7){const ue=(h.x-E)*T-(h.z-b)*C;_.avoid||(_.avoid=ue<0?1:-1);const ge=hm((7-F)/4)*Math.min(2.08,Math.max(0,1.36+_.avoid*ue))*_.avoid;_.dodge=(_.dodge??ge)*Math.exp(-9*d)+ge*(1-Math.exp(-9*d)),E+=T*_.dodge,b-=C*_.dodge}else _.avoid=0,_.dodge=0;const B=F<[20,39,58][f],S=F<[57,106,150][f],M=e.level(E,b),R=_.size,A=_.width,N=_.skin,U=_.hair,[z,X,ee,Y,se]=_.style,ce=(_.phase+l*_.speed/(1.58*R))%1,_e=Math.cos(ce*xt),G=1.037+.041*Math.sin(ce*xt)**2,k=.023*Math.sin(ce*xt),q=S?t.oval:t.low;if(Pe(0,.031,0,.57,.39,w),S&&(f===0||F>54||M>.1)&&e.env.night.value<.5){const ue=R*x,ge=R*m;n(t.mark,E+ue,M+.026,b+ge,.42*R,(y+.38)*R,1,2699323,-Math.PI/2,p),n(t.mark,E+1.54*ue,M+.027,b+1.54*ge,.39*R,(y*.67+.16)*R,1,1779506,-Math.PI/2,p)}const I=G+.031;S?j(t.top,k,I,0,A,1,1,z,.042):j(q,k,I+.27,.018,.25*A,.36,.158,z),j(q,k,I+.2,-.196,.172,.24,.111,ee),S?(j(t.pack,k,I+.21,-.208,1,1,1,ee,.055),j(q,k,I+.62,.04,.077,.13,.08,N),j(t.face,k,I+.774,.053,1,1,1,N)):j(q,k,I+.78,.054,.12,.152,.137,N),j(q,k,I+.843,.048,.127,.102,.141,U),(se===1||se===2)&&(j(q,k,I+.735,-.031,.138,.164,.092,U),se===1?j(q,k,I+.821,-.126,.068,.079,.077,U):j(q,k-.014,I+.643,-.043,.144,.121,.093,U,.12)),B&&(j(q,k,I+.785,-.025,.129,.128,.075,U),j(q,k-.03,I+.866,.145,.093,.042,.058,U,-.05,.32),j(q,k+.063,I+.848,.137,.058,.054,.045,U,0,-.49),j(q,k,I+.75,.186,.015,.025,.016,N),j(q,k,I+.706,.182,.025,.0047,.006,9591119),j(q,k,I+.597,.032,.118,.046,.105,14737110),j(q,k,I+.585,.022,.128,.043,.119,z),j(q,k,I+.09,-.303,.148,.107,.073,ee),j(t.rect,k,I+.132,-.369,.165,.01,.007,10856612),j(t.rect,k,I+.267,-.34,.069,.031,.006,11641730),_.id%3===0&&(j(t.rect,k,I+.135,.165,.009,.25,.019,10460309,.021),j(t.rect,k,I+.33,.184,.009,.175,.027,10460309,.114),j(t.rect,k,I+.498,.171,.009,.187,.027,10460309,-.249),j(t.rect,k+.006,I+.529,.169,.014,.038,.023,14407632,0,-.38)),_.id%2===0&&(j(t.rect,k+.077,I+.395,.178,.052,.023,.009,14278623,.025,0,.21),j(t.rect,k+.077,I+.378,.178,.046,.007,.009,ee,.025,0,.21)),se===3&&(j(q,k,I+.864,.047,.138,.106,.15,ee),j(q,k,I+.843,.208,.112,.014,.086,ee,.11)));for(let ue of um){B&&(j(q,k+ue*.111,I+.756,.057,.021,.034,.026,N),j(q,k+ue*.045,I+.77,.176,.012,.0085,.006,3154983),j(q,k+ue*.047,I+.797,.174,.024,.0051,.006,U,0,-ue*.095,ue*.28),j(q,k+ue*.109,I+.804,.054,.016,.065,.053,U),j(q,k+ue*.14*A,I+.384,.146,.027,.202,.016,ee,.095,-ue*.067),j(q,k+ue*.14*A,I+.537,.028,.027,.055,.142,ee),j(t.rect,k+ue*.132*A,I+.47,-.135,.045,.204,.029,ee,.68,-ue*.12),j(t.rect,k+ue*.14*A,I+.27,.137,.052,.038,.033,3423040));let ge=(ce+(ue>0?.5:0))%1,Se=ge<.5?1-4*ge:-Math.cos((ge-.5)*xt),fe=ge<.5?0:Math.sin((ge-.5)*xt),be=.395*Se,he=.115+.166*fe,Ue=G-he,Ke=Math.hypot(Ue,be),ke=Math.sqrt(Math.max(1e-4,.505**2-.25*Ke*Ke))/Ke,O=(G+he)*.5+be*ke,D=.5*be+Ue*ke,$=ue*.114*A+k*.4;if(ye($,G,0,O,D,S?A:.105,S?1:.115,X,t.thigh),ye($,O,D,he,be,S?A:.087,S?1:.09,X,t.shin),S){let De=fe*(.19-.27*Se);j(t.sole,$,he-.115,be,.97,1,1,14605782,De),j(t.shoe,$,he-.115,be,.97,1,1,Y,De),Pe($,.023,be+.03,.19,.265,w),B&&j(t.rect,$,he-.031,be+.132,.084,.014,.04,14473676,De+.3)}else j(q,$,he-.05,be+.052,.085,.067,.166,Y);let re=ue*_e,le=ue*.247*A+k,ie=-.025+re*.115,Fe=.075+re*.24,xe=I+.167+re*re*.021,Ne=I-.135+re*re*.041;ye(le,I+.47,.034,xe,ie,S?.93:.085,S?1:.09,z,t.sleeve),ye(le,xe,ie,Ne,Fe,S?1:.066,S?1:.069,_.id%4===2?N:z,t.cuff),j(q,le,Ne-.052,Fe+.025,.048,.094,.055,N,-.18),B&&j(q,le-ue*.031,Ne-.046,Fe+.065,.022,.046,.018,N,-.18)}}s()}}function dm(i){const t=new Gt(new Float32Array(462),3).setUsage(35048);let n=[];for(let a=0;a<11;a++){const o=14*a;for(let l of[0,1]){let c=o+4+l*5;n.push(o,c,o+2,o+2,c,c+1,c,c+2,c+1,c+1,c+2,c+3,c+2,c+4,c+3)}n.push(o,o+1,o+2,o,o+2,o+3)}const r=new yt;r.setAttribute("position",t),r.setIndex(n);const s=new Rt(r,new Un({color:3884884,side:2}));return s.frustumCulled=!1,i.add(s),a=>{for(let o=0;o<11;o++){let m=function(P,w,T,C){t.setXYZ(14*o+P,c+w*f+C*g,h+T+w*x,u+C*f-w*g)};const l=a*.099+o*.022;let c=1034+(163+5*o)*Math.sin(l),u=740+(133+3*o)*Math.cos(l),h=64+Math.sin(l*2+o*.55)*6+Math.cos(a*.26+o)*1.5,d=Math.atan2(163*Math.cos(l),-133*Math.sin(l))+.06*Math.cos(o+a);const f=Math.cos(d),g=Math.sin(d),x=.18+.16*Math.cos(o*.78+a*.56);m(0,0,0,.44),m(1,.17,.01,-.47),m(2,0,.02,-.29),m(3,-.17,.01,-.47);const p=a*10.5+o*12,y=Math.max(.04,Math.sin(a*1.15+o*.8))*.48,_=.19+y*Math.sin(p),v=.09+1.7*y*Math.sin(p-.66);for(let P of[0,1]){let w=P?1:-1,T=4+P*5;m(T,.39*w,_*.77,.32),m(T+1,.38*w,_*.77,-.14),m(T+2,.66*w,_,.24),m(T+3,.66*w,_,-.06),m(T+4,(1.11-.15*Math.abs(v))*w,v,-.24)}}t.needsUpdate=!0}}function pm(i,e){const t=fm(i,e),n=dm(i);return r=>{t(r),n(r)}}let dn;function mm(i){try{if(dn??=new AudioContext,dn.state==="suspended"&&dn.resume(),!i)return;let e=i==="step"?.138:.28,t=dn.createBuffer(1,dn.sampleRate*e,dn.sampleRate),n=t.getChannelData(0);for(let a=0;a<n.length;a++){let o=a/dn.sampleRate;n[a]=(Math.random()*2-1)*Math.exp(-o*38)*(i==="step"?.13:.65),i==="shot"&&o>.125&&(n[a]+=(Math.random()*2-1)*Math.exp(-(o-.125)*55)*.31)}let r=dn.createBufferSource(),s=dn.createBiquadFilter();s.type="lowpass",s.frequency.value=i==="step"?520:i==="shot"?2700:995,r.buffer=t,r.connect(s),s.connect(dn.destination),r.start()}catch{}}const gm=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];const vm=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];const xm=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];const _m=[["path",{d:"M16 7h.01"}],["path",{d:"M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20"}],["path",{d:"m20 7 2 .5-2 .5"}],["path",{d:"M10 18v3"}],["path",{d:"M14 17.75V21"}],["path",{d:"M7 18a6 6 0 0 0 3.84-10.61"}]];const Mm=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];const ym=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];const Sm=[["path",{d:"M20 6 9 17l-5-5"}]];const bm=[["path",{d:"m6 9 6 6 6-6"}]];const Em=[["path",{d:"m9 18 6-6-6-6"}]];const Tm=[["path",{d:"m18 15-6-6-6 6"}]];const wm=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];const Am=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}],["circle",{cx:"12",cy:"12",r:"10"}]];const Rm=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];const Cm=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];const Pm=[["circle",{cx:"12",cy:"12",r:"1"}],["circle",{cx:"19",cy:"12",r:"1"}],["circle",{cx:"5",cy:"12",r:"1"}]];const Dm=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}]];const Lm=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];const Im=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];const Um=[["path",{d:"M10 18v-7"}],["path",{d:"M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];const Fm=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]];const Nm=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];const Bm=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];const Om=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const zm=[["path",{d:"M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15"}],["path",{d:"M11 12 5.12 2.2"}],["path",{d:"m13 12 5.88-9.8"}],["path",{d:"M8 7h8"}],["circle",{cx:"12",cy:"17",r:"5"}],["path",{d:"M12 18v-2h-.5"}]];const km=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];const Gm=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const Vm=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];const Hm=[["path",{d:"M13 5H19V11"}],["path",{d:"M19 5L5 19"}]];const Wm=[["polygon",{points:"3 11 22 2 13 21 11 13 3 11"}]];const Xm=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"}]];const qm=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const Ym=[["circle",{cx:"6",cy:"19",r:"3"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"}],["circle",{cx:"18",cy:"5",r:"3"}]];const jm=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];const Zm=[["path",{d:"M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13"}],["path",{d:"M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z"}],["path",{d:"M5 22h14"}]];const Km=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"}]];const Jm=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];const $m=[["path",{d:"M12 10V2"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m16 6-4 4-4-4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];const Qm=[["line",{x1:"10",x2:"14",y1:"2",y2:"2"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11"}],["circle",{cx:"12",cy:"14",r:"8"}]];const e0=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];const t0=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];const n0=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],i0={Map:Bm,MapPin:Nm,Camera:ym,Sun:Jm,Sunset:$m,Moon:Gm,SlidersHorizontal:jm,Stamp:Zm,ChevronRight:Em,ChevronsUp:wm,Footprints:Im,Bird:_m,Mouse:Vm,Navigation:Wm,Check:Sm,X:n0,Maximize:Om,Minimize:km,Plane:Xm,Route:Ym,Compass:Am,VolumeX:t0,Volume2:e0,ArrowUp:xm,ArrowDown:gm,BookOpen:Mm,Focus:Lm,Star:Km,Flag:Dm,RotateCcw:qm,LocateFixed:Fm,Timer:Qm,MoveUpRight:Hm,ArrowRight:vm,Ellipsis:Pm,Download:Rm,Landmark:Um,Medal:zm,ChevronUp:Tm,ChevronDown:bm,Droplets:Cm};function rt(i,e=20){const t=i0[i].map(([n,r])=>"<"+n+" "+Object.entries(r).map(([s,a])=>s+'="'+a+'"').join(" ")+"/>").join("");return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="'+e+'" height="'+e+'" aria-hidden="true">'+t+"</svg>"}const st=i=>document.querySelector(i),it=(i,e,t,n="")=>`<button data-act="${i}" class="${n}" aria-label="${e}" title="${e}">${t}</button>`;function r0(i){document.body.insertAdjacentHTML("beforeend",`
 <div id="hud">
  <div id="brand">
   ${i?'<img src="'+i+'" alt="南京医科大学"><i></i><div>常州校区<small>CHANGZHOU</small></div>':'<span class="walk-title"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M7 33V6h34v27M15 11h18l5 12-5 10H15l-5-10zM15 16h18M12 21h24M12 26h24M14 30h20M4 38q5-3 10 0t10 0 10 0 10 0M8 43q4-2 8 0t8 0 8 0 8 0"/></svg>镜湖漫游</span><i></i><div>常州校区<small>非官方作品</small></div>'}
  </div>
  <div id="heading"><canvas width="688" height="114"></canvas><b></b></div>
  <div id="top">
   ${it("light","切换时段  T","","glass light")}
   ${it("wet","切换雨后路面  R",rt("Droplets",18),"glass rain")}
   <div class="glass tools">
   ${it("shot","保存照片  P",rt("Camera",21))}
   ${it("full","全屏",rt("Maximize"))}
   ${it("options","设置与帮助  H",rt("SlidersHorizontal"))}
   </div>
  </div>
  <button id="radar" aria-label="校园地图" title="校园地图  M" data-act="map">
    <div id="ring"><canvas width="340" height="340"></canvas><strong>N</strong><i></i></div>
    <div class="mapicon">${rt("Map",18)}</div>
    <div class="place">${rt("MapPin",15)}<span></span></div>
  </button>
  <div id="corner">
   ${it("book","集章手册  B",`
    <div class="booktop"><span class="stamp">${rt("Stamp",19)}</span><b>校园集章</b><span class="score"></span>${rt("ChevronRight",17)}</div>
    <div class="segments"></div>
    <div class="next"></div>`,"glass book")}
   <div id="modes" class="glass">
   ${it("walk","步行  F",rt("Footprints",17)+"步行")}
   ${it("fly","飞行  F",rt("Bird",18)+"飞行")}
   </div>
  </div>
  <div id="keys"></div>
  <button id="marker" data-act="target"><span></span><i></i><b></b></button>
  <button id="interact" class="hidden" data-act="collect"></button>
  <div id="alt"></div>
  <div id="stick"><span></span></div>
  <div id="vertical"><button data-key="Space">${rt("ChevronUp")}</button><button data-key="KeyQ">${rt("ChevronDown")}</button></div>
  <div id="race" class="glass hidden"></div>
 </div>
 <div id="notice"></div>
 <div id="overlay" class="hidden"><section id="panel" role="dialog" aria-modal="true"></section></div>
 <button id="restore" data-act="restore" class="hidden" aria-label="恢复界面">${rt("Focus",18)}</button>
 `)}const Ti=Math.PI*2,Lr="#ffdc90",Ir="#8bf4da";function Fs(i,e,t,n){i.save(),i.translate(e,t),i.scale(n/16,n/16),i.lineCap="round",i.lineJoin="round",i.beginPath(),i.arc(0,0,16,0,Ti),i.fillStyle="#06394e",i.fill(),i.strokeStyle="#52dcff",i.lineWidth=3,i.stroke(),i.strokeStyle="#f0ffff",i.beginPath(),i.moveTo(-6,6),i.lineTo(6,-6),i.moveTo(-4,-6),i.lineTo(6,-6),i.lineTo(6,4),i.stroke(),i.restore()}function s0(i,e,t,n,r,s,a){let o=i.getContext("2d");o.setTransform(1,0,0,1,0,0),o.clearRect(0,0,340,340),o.translate(170,170),o.drawImage(e,t.x-193,t.z-224-193,386,386,-170,-170,340,340),o.fillStyle="#143e4f46",o.fillRect(-170,-170,340,340);function l(c,u,h,d){o.beginPath(),o.arc(c,u,h,0,Ti),o.fillStyle=d,o.fill()}for(let c of[...Ft,r]){let u=(c.x-t.x)*.881,h=(c.z-t.z)*.881,d=Math.max(1,Math.hypot(u,h)/151);d>1&&c!==r||(c===r&&(o.strokeStyle=Lr,o.setLineDash([7,6]),o.lineWidth=3,o.beginPath(),o.moveTo(0,0),o.lineTo(u/d,h/d),o.stroke(),o.setLineDash([]),l(u/d,h/d,18,"#ffda8d45")),l(u/d,h/d,c===r?11:8,"#0a3946"),l(u/d,h/d,c===r?8:5,c===r?Lr:s.includes(c.id)?Ir:"#e1ebeb"))}if(a){const c=(a.x-t.x)*.881,u=(a.z-t.z)*.881,h=Math.max(1,Math.hypot(c,u)/147),d=c/h,f=u/h;if(Math.hypot(d,f)<38)o.strokeStyle="#52dcff",o.lineWidth=3,o.beginPath(),o.moveTo(d,f),o.lineTo(d-36,f-26),o.stroke(),Fs(o,d-36,f-26,15);else{const g=(r.x-t.x)*.881,x=(r.z-t.z)*.881,m=Math.max(1,Math.hypot(g,x)/151),p=Math.hypot(d-g/m,f-x/m)<28?.78:1;Fs(o,d*p,f*p,h>1?12:15)}}o.rotate(-n),o.fillStyle="#63ffe755",o.beginPath(),o.moveTo(0,0),o.arc(0,0,68,-2.16,-.98),o.fill(),o.beginPath(),o.moveTo(0,-21),o.lineTo(15,15),o.lineTo(0,9),o.lineTo(-15,15),o.closePath(),o.fillStyle=Ir,o.strokeStyle="#0f414c",o.lineWidth=5,o.stroke(),o.fill(),o.lineWidth=2,o.strokeStyle="white",o.stroke()}function a0(i,e,t,n){let r=i.getContext("2d");r.setTransform(2,0,0,2,0,0),r.clearRect(0,0,344,57);const s=-e*360/Ti;for(let l=Math.floor(s/5)-14;l<=Math.ceil(s/5)+14;l++){let c=172+(l*5-s)*2.77;r.globalAlpha=Math.min(1,Math.max(0,1.55-Math.abs(c-172)/106)),r.fillStyle="#fff",r.textAlign="center",r.fillRect(c,31,1.25,l%9===0?10:l%3===0?7:4),l%9===0&&(r.font="600 14px Arial,Microsoft YaHei",r.fillText(["北","东北","东","东南","南","西南","西","西北"][(l/9%8+8)%8],c,22))}r.globalAlpha=1;let a=Math.atan2(t.x-n.x,n.z-t.z)+e,o=2.77*Math.atan2(Math.sin(a),Math.cos(a))*360/Ti;Math.abs(o)<165&&(r.translate(172+o,34),r.rotate(Math.PI/4),r.fillStyle=Lr,r.fillRect(-3,-3,6,6))}function o0(i,e,t,n,r,s,a,o){const l=i.getContext("2d"),c=i.width,u=i.height,h=a?2020:1168,d=a?934:959,f=a?1252:926,g=u/h;let x=y=>(y-d)*g+c*.5,m=y=>(y-f)*g+u*.5;l.drawImage(e,x(0),m(224),2048*g,2048*g),l.textAlign="center",l.textBaseline="middle",l.shadowColor="#173040",l.shadowBlur=6,l.font="600 23px Microsoft YaHei";for(let[y,_,v]of qo)l.fillStyle="#eeffff",(!a||["国际交流中心","体育馆","东门","求知楼","求瞻楼"].includes(y))&&l.fillText(y,x(_),m(v));l.fillStyle="#ffffffb5",l.font="21px Microsoft YaHei",l.fillText("延 政 西 大 道",x(1017),m(305)),l.fillText("规划用地",x(1268),m(1354)),a&&(l.fillText("规划科研用地",x(1040),m(1915)),l.fillText("环 湖 北 路",x(1020),m(2241))),l.save(),l.translate(x(t.x),m(t.z)),l.rotate(-n),l.beginPath(),l.moveTo(0,-25),l.lineTo(16,17),l.lineTo(0,9),l.lineTo(-16,17),l.closePath(),l.fillStyle=Ir,l.fill(),l.restore();let p=[];for(let y of Ft){let _=x(y.x),v=m(y.z),P=y===r?Lr:s.includes(y.id)?Ir:"#eaf8f1";l.fillStyle=P,l.beginPath(),l.arc(_,v,y===r?26:21,0,Ti),l.fill(),l.shadowBlur=0,l.fillStyle="#143847",l.font="bold 24px Arial",l.fillText(y.id+1,_,v+1),l.shadowBlur=6,a||(l.fillStyle=P,l.font="bold 24px Microsoft YaHei",l.fillText(y.name,_,v+(y.id===6||y.id===4||y.id===1||o&&y.id===2?40:-40))),p.push([_,v,y.id])}if(l.shadowBlur=0,o){const y=x(o.x),_=m(o.z),v=y-137,P=_-(a?27:43);l.save(),l.strokeStyle="#58e5ff",l.lineWidth=3,l.beginPath(),l.moveTo(y,_),l.lineTo(y-44,P),l.lineTo(v,P),l.stroke(),l.beginPath(),l.arc(y,_,5,0,Ti),l.fillStyle="#58e5ff",l.fill(),l.beginPath(),l.roundRect(v-81,P-25,162,50,25),l.fillStyle="#06394e",l.fill(),l.stroke(),Fs(l,v-54,P,16),l.fillStyle="#defbff",l.font="bold 25px Microsoft YaHei",l.fillText("跨校传送",v+19,P+1),l.restore(),p.push([v-37,P,"portal"],[v+37,P,"portal"])}return l.fillStyle="white",l.fillText("↑ N",48,42),l.fillRect(35,u-37,120*g,4),l.fillText("100 m",35+60*g,u-61),p}const bn=am("njmu",om);l0().catch(i=>{console.error(i),st("#status").textContent="加载失败，请使用支持 WebGL 2 的新版 Chrome 或 Edge 打开。"});async function l0(){const i=st("#world"),{world:e,scene:t,camera:n,safe:r,render:s,lighting:a,map:o,detail:l,wet:c}=await rm(i),u=pm(t,e);r0(e.assets.logo?.image.src);const h="jinghu-walk.1";let d={};try{d=JSON.parse(localStorage.getItem(h)||"{}")}catch{}const f=()=>{try{localStorage.setItem(h,JSON.stringify(d))}catch{}};let g=d.stamps??=[],x=0,m=d.quality??(matchMedia("(pointer:coarse)").matches?0:1),p=d.audio??!0,y=d.afterRain??!0;c(y);const _=K=>{p&&mm(K)};let v=Ft.find(K=>!g.includes(K.id))??Ft[0],P=v.id,w=!1,T="",C=!1,E=Math.PI/2,b=.129,F={},B=null,S={x:0,y:0},M=null,R=0,A=0,N=0,U=null,z=null,X=!1,ee;const Y=n.position,se=vt(),ce=st("#overlay"),_e=st("#panel"),V=st("#hud"),G=(K,Q)=>Math.atan2(Y.x-K,Y.z-Q),k=(K,Q,ae)=>Math.max(Q,Math.min(ae,K)),q=K=>Math.atan2(Math.sin(K),Math.cos(K)),j=K=>Math.hypot(Y.x-K.x,Y.z-K.z)/Er,ye=(K,Q)=>e.level(K,Q)+2.07,Pe=bn?{x:1046,z:438}:null,I=Pe&&sm($d,t,Pe.x,e.level(Pe.x,Pe.z),Pe.z,Er,0,bn.scenery),ue=()=>Math.hypot(Y.x-Pe.x,Y.z-Pe.z,Y.y-ye(Pe.x,Pe.z))/Er,ge=()=>innerWidth/innerHeight<.8?71:53;let Se=0;const fe=K=>it("seal-"+K.id,K.name,'<span class="seal">'+K.seal+"</span>"+K.name,g.includes(K.id)?"":"unseen");function be(K,Q=2300){clearTimeout(ee),st("#notice").textContent=K,st("#notice").classList.add("show"),ee=setTimeout(()=>st("#notice").classList.remove("show"),Q)}function he(){st(".score").innerHTML="<strong>"+g.length+"</strong> / 8",st(".segments").innerHTML=Ft.map(K=>'<i class="'+(g.includes(K.id)?"done":"")+'"></i>').join(""),st(".light").innerHTML=rt(["Sun","Sunset","Moon"][x],19)+"<span>"+["晴昼","日落","夜景"][x]+"</span>",st(".rain").setAttribute("aria-pressed",String(y)),st(".rain").title=(y?"切换到干燥路面":"切换到雨后路面")+"  R",V.classList.toggle("flying",C),st("[data-act=walk]").classList.toggle("on",!C),st("[data-act=fly]").classList.toggle("on",C),st("#keys").innerHTML="<span><kbd>W A S D</kbd>移动</span><span>"+rt("Mouse",17)+"拖动视角</span><span><kbd>Shift</kbd>加速</span>"+(C?"<span><kbd>空格 / Q</kbd>升降</span>":"<span><kbd>F</kbd>飞行</span>")+"<span><kbd>M</kbd>地图</span>",z&&(st("#keys").innerHTML="<span><kbd>Shift</kbd>冲刺</span><span><kbd>Esc</kbd>结束挑战</span>")}function Ue(){F={},B=null,M=null,S.x=S.y=0,st("#stick span").style.transform=""}function Ke(K,Q,ae,Ae,nt=!1){Ue(),T=K,ce.classList.remove("hidden"),_e.className=nt?"wide":"",_e.innerHTML="<header>"+rt(ae,23)+Q+it("close","关闭",rt("X",18),"close")+"</header>"+Ae,_e.scrollTop=0}function ke(){T="",ce.classList.add("hidden"),_e.innerHTML="",Ue()}function O(){const K=(Q,ae,Ae)=>'<div class="choices">'+ae.map((nt,ct)=>it(Q+"-"+ct,nt,nt,"choice "+(ct===Ae?"on":""))).join("")+"</div>";Ke("options","设置与操作","SlidersHorizontal",'<div class="row">时段'+K("light",["晴昼","日落","夜景"],x)+'</div><div class="row">画质'+K("quality",["流畅","均衡","精细"],m)+'</div><div class="row">路面'+K("wet",["干燥","雨后"],y?1:0)+'</div><div class="row">动作音效'+it("audio","切换动作音效",rt(p?"Volume2":"VolumeX",16)+(p?"开启":"关闭"),"choice")+'</div><p class="notes">拖动观察，WASD 或左下摇杆移动，按住 Shift 加速。R 切换雨后地面。按 F 飞行，空格上升，Q 下降。方向键也可以转向，滚轮调整焦距。<br>数字键 1 / 2 / 3 查看全景、湖畔和东门，4 / 5 / 6 近看门厅、栈桥和活动中心。按 M 选目的地，靠近标记后按 E 集章。B 打开手册，P 保存照片，C 隐藏界面，Esc 返回。到体育场还能挑战环场跑。</p><small>依据南京医科大学 2026.8 总平面图和校方影像制作。室外场景为近似复原，规划楼未建模。游戏路线仅供探索。</small><div class="btns">'+it("home","返回医政广场",rt("LocateFixed",17)+"回到起点","minor")+it("restore","隐藏界面",rt("Focus",17)+"纯净视角","primary")+"</div>")}function D(){Ke("book","校园集章　"+g.length+" / 8","Stamp","<p>"+(g.length===8?"你已集齐全部印章，可以保存镜湖纪念卡。":"在地标附近收集印章。集齐八枚，解锁校园纪念卡。")+'</p><div class="journal">'+Ft.map(fe).join("")+'</div><div class="btns">'+it("map","打开地图",rt("Map",17)+"校园地图","minor")+(g.length===8?it("postcard","保存纪念卡",rt("Download",17)+"纪念卡","primary"):it("go-"+v.id,"前往目的地",rt("Bird",17)+"飞往"+v.name,"primary"))+"</div>")}function $(){const K=st("#atlas"),Q=o0(K,o,Y,E,Ft[P],g,w,Pe);K.onclick=ae=>{let Ae=K.getBoundingClientRect(),nt=Math.min(Ae.width/K.width,Ae.height/K.height),ct=(ae.clientX-Ae.left-Ae.width/2)/nt+K.width/2,Qe=(ae.clientY-Ae.top-Ae.height/2)/nt+K.height/2;const[St,Ot,wt]=Q.sort(([Pt,ni],[$i,Qi])=>Math.hypot(Pt-ct,ni-Qe)-Math.hypot($i-ct,Qi-Qe))[0];if(Math.hypot(St-ct,Ot-Qe)<67){if(wt==="portal")return de("portal");P=wt,re()}}}function re(){let K=Ft[P];const Q=bn?'<div class="campus-map-actions">'+it("cross","跨校传送 · 常州大学",rt("MoveUpRight",17)+"跨校传送 · 常州大学","campus-map-link")+it("portal","定位到北门传送门",rt("LocateFixed",16)+"定位到门前","campus-map-locate")+"</div>":"";Ke("map","校园地图","Map",'<div class="atlas"><canvas id="atlas" width="1070" height="1168"></canvas><div>'+Q+'<div class="stations">'+Ft.map(ae=>it("select-"+ae.id,ae.name,'<span class="number">'+(g.includes(ae.id)?rt("Check",14):ae.id+1)+"</span>"+ae.name+"<span>"+Math.round(j(ae))+" m</span>","station "+(ae===K?"selected ":"")+(g.includes(ae.id)?"obtained":""))).join("")+'</div><div class="btns">'+it("route-"+K.id,"设为目标",rt("Navigation",16)+"设为目标","minor")+it("go-"+K.id,"飞往"+K.name,rt("Bird",16)+"飞往这里","primary")+'</div><div class="btns smallbuttons">'+it("view-1","校园鸟瞰",rt("Bird",15)+"全景")+it("view-2","镜湖远眺","湖畔")+it("view-3","查看东门","东门")+it("view-4","求实楼门厅","门厅")+it("view-5","镜湖栈桥","栈桥")+it("view-6","大学生活动中心","活动中心")+'</div><div class="row">'+it("extent","切换地图范围",rt("Map",16)+(w?"查看核心区":"查看全校"))+"<small>2026.8 校区平面示意</small></div></div></div>",!0),$()}function le(K,Q=!1){let ae=Ft[K],Ae=g.includes(K);Ke("info",Q?"新印章已收录":Ae?"校园手册":"待探索地点","Stamp",'<div class="detail '+(Ae?"":"unseen")+'"><span class="seal">'+ae.seal+"</span><h2>"+ae.name+"</h2><small>"+ae.area+"　·　"+(Ae?"已收集":"尚未集章")+'</small><p class="notes">'+ae.info+"</p></div>"+(K===7&&Ae?'<div class="row"><span>环场计时跑　'+(d.best?"最佳 "+d.best+" 秒":"")+"</span>"+it("race","开始环场跑",rt("Timer",17)+"开始挑战","choice on")+"</div>":"")+'<div class="btns">'+it("close","继续漫游","继续漫游","minor")+(Ae&&g.length===8?it("postcard","保存纪念卡",rt("Medal",18)+"保存纪念卡","primary"):it("go-"+(Ae?v.id:K),Ae?"飞往下一站":"前往地标",rt("Bird",18)+(Ae?"飞往下一站":"前往这里"),"primary"))+"</div>")}function ie(){return z?z.gates[z.i]:v}function Fe(){return Ft.filter(Q=>j(Q)<12&&Y.y<10).sort((Q,ae)=>j(Q)-j(ae))[0]}function xe(){if(z||U)return;let K=Fe();if(!K){be("靠近地标至 12 米内，降到地面附近即可集章");return}let Q=!g.includes(K.id);Q&&(g.push(K.id),d.stamps=g,f(),_("stamp"),g.includes(v.id)&&(v=[...Ft.slice(K.id+1),...Ft].find(ae=>!g.includes(ae.id))??K),he()),le(K.id,Q)}function Ne(K=!1){_("shot");let Q=document.createElement("canvas"),ae=Q.getContext("2d");if(Q.width=i.width,Q.height=i.height,ae.drawImage(i,0,0),K){let nt=Q.width,ct=Q.height,Qe=Math.min(nt/16,ct/10);ae.fillStyle="#092a3ddb",ae.fillRect(0,ct-Qe*2,nt,Qe*2),ae.textAlign="center",ae.fillStyle="white",ae.font="bold "+Qe*.34+"px Microsoft YaHei",ae.fillText("镜湖漫游   ·   南京医科大学常州校区",nt/2,ct-Qe*1.37),ae.fillStyle=ae.strokeStyle="#ffda95",ae.lineWidth=2,ae.font="600 "+Qe*.47+"px KaiTi,serif";for(let St=0;St<8;St++){let Ot=nt/2+(St-3.5)*Qe*1.2;ae.strokeRect(Ot-Qe*.37,ct-Qe*1.04,Qe*.74,Qe*.74),ae.fillText(Ft[St].seal,Ot,ct-Qe*.5)}}let Ae=document.createElement("a");Ae.download="镜湖漫游-"+(K?"集章纪念卡":oe())+"-"+Date.now()+".png",Ae.href=Q.toDataURL("image/png"),Ae.click(),be(K?"已生成八枚印章纪念卡":"已拍摄无界面照片")}function De(){z=null,U=null,ke(),C=!1,Y.set(1276,5.4,939),E=Math.PI*.5,b=.129,Se=0,n.fov=ge(),n.updateProjectionMatrix(),he()}function me(){De();const{x:K,z:Q}=Pe;Y.set(K,ye(K,Q+6.75),Q+6.75),E=0,b=.061;const ae=Mi.radToDeg(2*Math.atan(3.19/(6.75*n.aspect)));ae>n.fov&&(Se=n.fov=Math.min(105,ae),n.updateProjectionMatrix())}function we(){De(),Y.set(1059,ye(1059,445),445),E=Math.PI,b=.075}function He(K){De();let[Q,ae,Ae,nt,ct,Qe]=[[0],[1456,259,1177,1007,7,836],[1134,35,769,926,9,663],[1506,3.1,923,1350,16,939],[1132,2.2,948,1101,5,939],[1058,2.5,622,908,10,691],[845,2.1,784,900,12,691]][K];Y.set(Q,ae,Ae),E=G(nt,Qe),b=Math.atan2(ct-ae,Math.hypot(nt-Q,Qe-Ae)),C=K===1||K===2,he()}function ze(K){ke(),v=K,z=null,C=!0,U={elapsed:0,duration:k(j(K)*.005+1.8,2.1,4),start:Y.clone(),prev:E,tilt:b},he()}function Te(K){let Q=U,ae=v,Ae=Math.min(1,(Q.elapsed+=K)/Q.duration);const nt=Pt=>Pt*Pt*(3-2*Pt);let ct=nt(k((Ae-.17)/.66,0,1)),Qe=nt(Ae),St=Math.sin(Math.PI*Ae),Ot=Math.atan2(ae.x-ae.lx,ae.z-ae.lz),wt=[.405,.13,.09,.075,.13,.07,.23,-.04][ae.id];Y.x=Q.start.x+(ae.x-Q.start.x)*ct,Y.z=Q.start.z+(ae.z-Q.start.z)*ct,Y.y=Q.start.y*(1-Qe)+ye(ae.x,ae.z)*Qe+St*146,E=Q.prev+q(Ot-Q.prev)*Qe,b=Q.tilt*(1-Qe)+wt*Qe-.72*St,Ae>=1&&(U=null,C=!1,he(),be("已抵达"+ae.name,1400))}function je(K){if(z){be("按 Esc 结束环场跑后即可飞行");return}if(U&&(U=null),K)C||(Y.y=Math.max(15,Y.y+12)),b=Math.min(b,-.15),C=!0;else{if(!r(Y.x,Y.z)){be("下方是楼体或水面，请移到空地再降落");return}C=!1,Y.y=ye(Y.x,Y.z),b=.045}he()}function W(){ke();let K=[];function Q(ae,Ae){K.push({x:ae,z:Ae,name:"跑道 "+(K.length+1),id:30+K.length})}for(let ae=1;ae<=4;ae++)Q(837+67*Math.sin(ae*Math.PI/8),1262-67*Math.cos(ae*Math.PI/8));Q(904,1329),Q(904,1396);for(let ae=1;ae<=8;ae++)Q(837+67*Math.cos(ae*Math.PI/8),1396+67*Math.sin(ae*Math.PI/8));Q(770,1329),Q(770,1262);for(let ae=1;ae<=4;ae++)Q(837-67*Math.cos(ae*Math.PI/8),1262-67*Math.sin(ae*Math.PI/8));C=!1,U=null,Y.set(837,2.07,1195),E=-Math.PI/2,b=-.055,v=Ft[7],z={gates:K,i:0,t:0},be("顺时针跑过 20 个路标，开始移动后计时"),he()}function de(K){let[Q,ae]=K.split("-"),Ae=Number(ae);if(Q==="options"&&O(),Q==="close"&&ke(),Q==="light"&&(x=ae===void 0?(x+1)%3:Ae,a(x),he(),T==="options"&&O()),Q==="wet"&&(d.afterRain=y=ae===void 0?!y:!!Ae,c(y),f(),he(),T==="options"?O():X||be(y?"雨后 · 路面积水":"干燥路面",1200)),Q==="quality"&&(d.quality=m=Ae,l(Ae),f(),O()),Q==="audio"&&(d.audio=p=!p,f(),_("stamp"),O()),Q==="full"&&(document.fullscreenEnabled?(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>be("浏览器未允许进入全屏")):be("当前浏览器不支持全屏")),Q==="restore"&&(ke(),X=!X,V.classList.toggle("hidden",X),st("#restore").classList.toggle("hidden",!X||matchMedia("(pointer:fine)").matches)),(Q==="shot"||Q==="postcard")&&Ne(Q==="postcard"),Q==="home"&&De(),Q==="race"&&W(),(Q==="fly"||Q==="walk")&&je(Q==="fly"),Q==="target"&&!T){if(z){E=G(ie().x,ie().z);return}Fe()===v?xe():le(v.id)}if(Q==="collect"&&xe(),Q==="book"&&D(),Q==="map"&&(P=v.id,re()),bn&&(Q==="portal"||Q==="cross")){if(z||U){be(z?"请先结束环场跑":"请先结束自动飞行");return}Q==="portal"?me():(ke(),bn.open())}Q==="extent"&&(w=!w,re()),Q==="select"&&(P=Ae,re()),Q==="seal"&&le(Ae),Q==="go"&&ze(Ft[Ae]),Q==="view"&&He(Ae),Q==="route"&&(z=null,v=Ft[Ae],ke(),he(),be("已标记"+v.name))}document.addEventListener("click",K=>{let Q=K.target.closest("[data-act]");Q?(Q.blur(),de(Q.dataset.act)):K.target===ce&&ke()}),document.addEventListener("fullscreenchange",()=>{st("[data-act=full]").innerHTML=rt(document.fullscreenElement?"Minimize":"Maximize")}),window.addEventListener("keydown",K=>{const Q=K.code;if(K.ctrlKey||K.metaKey||K.altKey||((Q==="Space"||Q.startsWith("Arrow"))&&K.preventDefault(),K.repeat))return;if(T){["Escape","KeyM","KeyH","KeyB","KeyE"].includes(Q)&&ke();return}if(Q==="Escape"){X?de("restore"):U?(U=null,be("已切换为自由飞行")):z?(z=null,he(),be("已结束挑战")):O();return}F[Q]=!0,Q==="KeyF"&&je(!C),/^Digit[1-6]$/.test(Q)&&He(Number(Q[5]));const ae={KeyM:"map",KeyH:"options",KeyB:"book",KeyT:"light",KeyE:"collect",KeyC:"restore",KeyP:"shot",KeyR:"wet",Home:"home"};ae[Q]&&de(ae[Q])}),window.addEventListener("keyup",K=>F[K.code]=!1),window.addEventListener("blur",Ue),i.onpointerdown=K=>{B||U||(_(),i.setPointerCapture(K.pointerId),B={id:K.pointerId,x:K.clientX,y:K.clientY})},i.onpointermove=K=>{B?.id===K.pointerId&&(E-=(K.clientX-B.x)*.0041,b=k(b-(K.clientY-B.y)*.0035,-1.48,1.47),B.x=K.clientX,B.y=K.clientY)},i.onpointerup=i.onpointercancel=i.onlostpointercapture=()=>B=null,i.onwheel=K=>{T||(Se=0,n.fov=k(n.fov+K.deltaY*.024,32,85),n.updateProjectionMatrix())};const Me=st("#stick");function Le(K){if(M!==K.pointerId)return;let Q=Me.getBoundingClientRect(),ae=(K.clientX-Q.left-Q.width/2)/38,Ae=(K.clientY-Q.top-Q.height/2)/38,nt=Math.max(1,Math.hypot(ae,Ae));S={x:ae/nt,y:Ae/nt},st("#stick span").style.transform="translate("+S.x*34+"px,"+S.y*34+"px)"}Me.onpointerdown=K=>{M=K.pointerId,Me.setPointerCapture(M),Le(K)},Me.onpointermove=Le,Me.onlostpointercapture=()=>{M=null,S={x:0,y:0},st("#stick span").style.transform=""};for(let K of document.querySelectorAll("[data-key]"))K.onpointerdown=Q=>{K.setPointerCapture(Q.pointerId),F[K.dataset.key]=!0},K.onlostpointercapture=()=>F[K.dataset.key]=!1;function pe(K){let Q=wt=>F[wt]?1:0;E+=(Q("ArrowLeft")-Q("ArrowRight"))*K*1.86,b=k(b+(Q("ArrowUp")-Q("ArrowDown"))*K*1.53,-1.48,1.47);let ae=Q("KeyW")-Q("KeyS")-S.y,Ae=Q("KeyD")-Q("KeyA")+S.x,nt=F.ShiftLeft||F.ShiftRight||Math.hypot(S.x,S.y)>.88?2.4:1,ct=K*nt*(C?32:z?8.3:5.9)/Math.max(1,Math.hypot(Ae,ae)),Qe=(Ae*Math.cos(E)-ae*Math.sin(E))*ct,St=(-Ae*Math.sin(E)-ae*Math.cos(E))*ct,Ot=Y.clone();if(C){let wt=k(Y.y+K*nt*23*(Q("Space")-Q("KeyQ")),2.6,620);e.blocked(Y.x,Y.z,wt)||(Y.y=wt),e.blocked(Y.x+Qe,Y.z,Y.y)||(Y.x=k(Y.x+Qe,126,1680)),e.blocked(Y.x,Y.z+St,Y.y)||(Y.z=k(Y.z+St,240,2252))}else{Qe&&r(Y.x+Qe,Y.z)&&(Y.x+=Qe),St&&r(Y.x,Y.z+St)&&(Y.z+=St);let wt=Math.hypot(Y.x-Ot.x,Y.z-Ot.z);if(wt>.002){let Pt=R;R+=wt,Math.floor(R/1.52)>Math.floor(Pt/1.52)&&_("step"),Y.y+=(ye(Y.x,Y.z)+Math.sin(R*3.85)*.044-Y.y)*Math.min(K*8,1)}if(z&&((wt>.002||z.t>0)&&(z.t+=K),j(ie())<8.9&&(_("stamp"),++z.i===z.gates.length))){let Pt=Number(z.t.toFixed(2));(!d.best||Pt<d.best)&&(d.best=Pt,f()),z=null,he(),Ke("finish","环场挑战完成","Medal","<h2>"+Pt+" 秒</h2><p>最佳成绩　"+d.best+' 秒</p><div class="btns">'+it("close","继续漫游","继续漫游","minor")+it("race","再跑一圈","再跑一圈","primary")+"</div>")}}}function oe(){if(Y.x>1140&&Y.x<1450&&Y.z>880&&Y.z<1002)return"医政广场";if(Y.z>1570&&Y.x>580)return"南部规划区";let K=[...Ft,...qo.map(([Q,ae,Ae])=>({name:Q,x:ae,z:Ae}))].sort((Q,ae)=>j(Q)-j(ae))[0];return j(K)<136?K.name:"常州校区"}function Be(){const K=ie(),Q=Math.round(j(K)),ae=Fe(),Ae=st("#marker"),nt=st("#interact");let ct=ae&&!z&&!U;ct&&nt.dataset.state!==ae.name+g.length&&(nt.dataset.state=ae.name+g.length,nt.innerHTML="<kbd>E</kbd>"+(g.includes(ae.id)?"查看":"集章　")+ae.name),nt.classList.toggle("hidden",!ct),st("#alt").textContent=C?U?"正在飞往"+K.name:"高度 "+Math.round(Y.y/Er)+" m":"",st(".place span").textContent=oe(),st(".next").innerHTML="<span>"+(z?"挑战":g.length===8?"已集齐":"下一站")+"</span>"+K.name+"<em>"+Q+" m</em>",st("#race").classList.toggle("hidden",!z),z&&(st("#race").textContent=z.i+1+" / 20　"+z.t.toFixed(1)+" s");const Qe=se.set(K.x,3.3,K.z).project(n);let St=(Qe.x+1)*innerWidth/2,Ot=(1-Qe.y)*innerHeight/2;const wt=q(G(K.x,K.z)-E),Pt=Qe.z>1||Qe.z<-1||St<86||St>innerWidth-86;Pt?(St=wt>0?89:innerWidth-89,Ot=innerHeight*.51):Ot=k(Ot,innerHeight*.29,innerHeight*.76),Ae.style.left=St+"px",Ae.style.top=Ot+"px",Ae.classList.toggle("hidden",!!U||!!ct&&ae===K||!!Pe&&ue()<=8),Ae.classList.toggle("edge",Pt),Ae.querySelector("span").innerHTML=(Pt&&wt>0?"‹":rt(z?"Flag":"MapPin",15))+K.name+"<em>"+Q+" m</em>"+(Pt&&wt<0?"›":""),s0(st("#ring canvas"),o,Y,E,K,g,Pe),a0(st("#heading canvas"),E,K,Y)}function Ye(K){const Q=K/1e3,ae=Math.min(.066,Math.max(0,Q-A));if(A=Q,!T){if(U?Te(ae):pe(ae),Se){const Ae=Mi.smoothstep(ue(),6,11),nt=Mi.lerp(Se,ge(),Ae);n.fov!==nt&&(n.fov=nt,n.updateProjectionMatrix()),Ae===1&&(Se=0)}n.rotation.set(b,E,0,"YXZ"),I&&I(Q,n),u(Q),s(Q),!X&&Q-N>1/36&&(Be(),N=Q)}bn&&bn.tick(ue()),requestAnimationFrame(Ye)}De(),l(m),bn&&bn.init({campus:"njmu",approach:me,arrive:we,canAct:()=>!T&&!z&&!U&&!X,beforeOpen:ke,profile:()=>null}),Ye(performance.now()),st("#loading").remove()}
