(()=>{var Rm=Object.defineProperty;var Pm=(s,t)=>{for(var e in t)Rm(s,e,{get:t[e],enumerable:!0})};var pf=0,lu=1,mf=2;var Qs=1,gf=2,Xr=3,Ms=0,gi=1,pe=2,js=0,Ss=1,on=2,cu=3,hu=4,vf=5;var tr=100,xf=101,_f=102,yf=103,Mf=104,Sf=200,bf=201,wf=202,Tf=203,uu=204,du=205,Af=206,Ef=207,Cf=208,Rf=209,Pf=210,If=211,Lf=212,Df=213,Nf=214,ol=0,ll=1,cl=2,Ir=3,hl=4,ul=5,dl=6,fl=7,Gl=0,Ff=1,Uf=2,zi=0,fu=1,pu=2,mu=3,gu=4,vu=5,xu=6,_u=7;var yu=300,es=301,bs=302,Ja=303,Ka=304,en=1e3,Un=1001,pl=1002,Oe=1003,Vl=1004;var Mu=1005;var We=1006,Of=1007;var Ri=1008;var bi=1009,Su=1010,bu=1011,ws=1012,Hl=1013,En=1014,vi=1015,Pi=1016,Wl=1017,ql=1018,er=1020,wu=35902,Tu=35899,Au=1021,Eu=1022,$i=1023,nn=1026,kn=1027,Ts=1028,Xl=1029,As=1030,Yl=1031;var $l=1033,Qa=33776,ja=33777,to=33778,eo=33779,Zl=35840,Jl=35841,Kl=35842,Ql=35843,jl=36196,tc=37492,ec=37496,ic=37488,nc=37489,io=37490,sc=37491,rc=37808,ac=37809,oc=37810,lc=37811,cc=37812,hc=37813,uc=37814,dc=37815,fc=37816,pc=37817,mc=37818,gc=37819,vc=37820,xc=37821,_c=36492,yc=36494,Mc=36495,Sc=36283,bc=36284,no=36285,wc=36286;var Sa=2300,ml=2301,rl=2302,Jh=2303,Kh=2400,Qh=2401,jh=2402;var Bf=3200;var so=0,zf=1,Cn="",Je="srgb",ba="srgb-linear",wa="linear",Te="srgb";var al=7680;var kf=519,Gf=512,Vf=513,Hf=514,ro=515,Wf=516,qf=517,Cu=518,Ru=519,Pu=35044,ln=35048;var Iu="300 es",ji=2e3,Lr=2001;function Im(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Lm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Lm.Float16Array=Float16Array);function Dm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ta(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Xf(){let s=Ta("canvas");return s.style.display="block",s}var Pd={},Dr=null;function Aa(...s){let t="THREE."+s.shift();Dr?Dr("log",t,...s):console.log(t,...s)}function Yf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function te(...s){s=Yf(s);let t="THREE."+s.shift();if(Dr)Dr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Jt(...s){s=Yf(s);let t="THREE."+s.shift();if(Dr)Dr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function tn(...s){let t=s.join(" ");t in Pd||(Pd[t]=!0,te(...s))}function $f(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Zf={[ol]:ol,[cl]:dl,[hl]:hl,[Ir]:ul,[ll]:ll,[dl]:cl,[fl]:fl,[ul]:Ir},Bn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},yi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sh=Math.PI/180,Ea=180/Math.PI;function Es(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yi[s&255]+yi[s>>8&255]+yi[s>>16&255]+yi[s>>24&255]+"-"+yi[t&255]+yi[t>>8&255]+"-"+yi[t>>16&15|64]+yi[t>>24&255]+"-"+yi[e&63|128]+yi[e>>8&255]+"-"+yi[e>>16&255]+yi[e>>24&255]+yi[i&255]+yi[i>>8&255]+yi[i>>16&255]+yi[i>>24&255]).toLowerCase()}function he(s,t,e){return Math.max(t,Math.min(e,s))}function Nm(s,t){return(s%t+t)%t}function bh(s,t,e){return(1-e)*s+e*t}function Tc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Ac(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Kf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var ct=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*_;g<0&&(u=-u,f=-f,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let x=Math.acos(g),b=Math.sin(x);m=Math.sin(m*x)/b,o=Math.sin(o*x)/b,l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+_*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+_*o;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(r/2),u=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Id.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Id.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=n+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return wh.copy(this).projectOnVector(t),this.sub(wh)}reflect(t){return this.sub(wh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wh=new I,Id=new Ye,ne=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],_=n[0],g=n[3],m=n[6],x=n[1],b=n[4],S=n[7],y=n[2],M=n[5],v=n[8];return r[0]=a*_+o*x+l*y,r[3]=a*g+o*b+l*M,r[6]=a*m+o*S+l*v,r[1]=c*_+h*x+d*y,r[4]=c*g+h*b+d*M,r[7]=c*m+h*S+d*v,r[2]=u*_+f*x+p*y,r[5]=u*g+f*b+p*M,r[8]=u*m+f*S+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+i*u+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=d*_,t[1]=(n*c-h*i)*_,t[2]=(o*i-n*a)*_,t[3]=u*_,t[4]=(h*e-n*l)*_,t[5]=(n*r-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return tn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Th.makeScale(t,e)),this}rotate(t){return tn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Th.makeRotation(-t)),this}translate(t,e){return tn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Th.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Th=new ne,Ld=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dd=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fm(){let s={enabled:!0,workingColorSpace:ba,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Te&&(n.r=Qn(n.r),n.g=Qn(n.g),n.b=Qn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Te&&(n.r=Pr(n.r),n.g=Pr(n.g),n.b=Pr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Cn?wa:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ba]:{primaries:t,whitePoint:i,transfer:wa,toXYZ:Ld,fromXYZ:Dd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:i,transfer:Te,toXYZ:Ld,fromXYZ:Dd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),s}var ve=Fm();function Qn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Pr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var dr,gl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{dr===void 0&&(dr=Ta("canvas")),dr.width=t.width,dr.height=t.height;let n=dr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=dr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ta("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Qn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Qn(e[i]/255)*255):e[i]=Qn(e[i]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Um=0,Nr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Ah(n[a].image)):r.push(Ah(n[a]))}else r=Ah(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ah(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?gl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var Om=0,Eh=new I,di=class s extends Bn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Un,n=Un,r=We,a=Ri,o=$i,l=bi,c=s.DEFAULT_ANISOTROPY,h=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Es(),this.name="",this.source=new Nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Eh).x}get height(){return this.source.getSize(Eh).y}get depth(){return this.source.getSize(Eh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case en:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case pl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case en:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case pl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};di.DEFAULT_IMAGE=null;di.DEFAULT_MAPPING=yu;di.DEFAULT_ANISOTROPY=1;var xe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,S=(f+1)/2,y=(m+1)/2,M=(h+u)/4,v=(d+_)/4,w=(p+g)/4;return b>S&&b>y?b<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(b),n=M/i,r=v/i):S>y?S<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(S),i=M/n,r=w/n):y<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(y),i=v/r,n=w/r),this.set(i,n,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(d-_)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vl=class extends Bn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new di({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Nr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ge=class extends vl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},qs=class extends di{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xl=class extends di{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ee=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,h,d,u,f,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,d,u,f,p,_,g)}set(t,e,i,n,r,a,o,l,c,h,d,u,f,p,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/fr.setFromMatrixColumn(t,0).length(),r=1/fr.setFromMatrixColumn(t,1).length(),a=1/fr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u+_*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,_=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bm,t,zm)}lookAt(t,e,i){let n=this.elements;return Vi.subVectors(t,e),Vi.lengthSq()===0&&(Vi.z=1),Vi.normalize(),ds.crossVectors(i,Vi),ds.lengthSq()===0&&(Math.abs(i.z)===1?Vi.x+=1e-4:Vi.z+=1e-4,Vi.normalize(),ds.crossVectors(i,Vi)),ds.normalize(),Co.crossVectors(Vi,ds),n[0]=ds.x,n[4]=Co.x,n[8]=Vi.x,n[1]=ds.y,n[5]=Co.y,n[9]=Vi.y,n[2]=ds.z,n[6]=Co.z,n[10]=Vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],_=i[6],g=i[10],m=i[14],x=i[3],b=i[7],S=i[11],y=i[15],M=n[0],v=n[4],w=n[8],R=n[12],C=n[1],L=n[5],N=n[9],D=n[13],O=n[2],k=n[6],V=n[10],G=n[14],Y=n[3],q=n[7],et=n[11],H=n[15];return r[0]=a*M+o*C+l*O+c*Y,r[4]=a*v+o*L+l*k+c*q,r[8]=a*w+o*N+l*V+c*et,r[12]=a*R+o*D+l*G+c*H,r[1]=h*M+d*C+u*O+f*Y,r[5]=h*v+d*L+u*k+f*q,r[9]=h*w+d*N+u*V+f*et,r[13]=h*R+d*D+u*G+f*H,r[2]=p*M+_*C+g*O+m*Y,r[6]=p*v+_*L+g*k+m*q,r[10]=p*w+_*N+g*V+m*et,r[14]=p*R+_*D+g*G+m*H,r[3]=x*M+b*C+S*O+y*Y,r[7]=x*v+b*L+S*k+y*q,r[11]=x*w+b*N+S*V+y*et,r[15]=x*R+b*D+S*G+y*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],_=t[7],g=t[11],m=t[15],x=l*f-c*u,b=o*f-c*d,S=o*u-l*d,y=a*f-c*h,M=a*u-l*h,v=a*d-o*h;return e*(_*x-g*b+m*S)-i*(p*x-g*y+m*M)+n*(p*b-_*y+m*v)-r*(p*S-_*M+g*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],_=t[13],g=t[14],m=t[15],x=e*o-i*a,b=e*l-n*a,S=e*c-r*a,y=i*l-n*o,M=i*c-r*o,v=n*c-r*l,w=h*_-d*p,R=h*g-u*p,C=h*m-f*p,L=d*g-u*_,N=d*m-f*_,D=u*m-f*g,O=x*D-b*N+S*L+y*C-M*R+v*w;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return t[0]=(o*D-l*N+c*L)*k,t[1]=(n*N-i*D-r*L)*k,t[2]=(_*v-g*M+m*y)*k,t[3]=(u*M-d*v-f*y)*k,t[4]=(l*C-a*D-c*R)*k,t[5]=(e*D-n*C+r*R)*k,t[6]=(g*S-p*v-m*b)*k,t[7]=(h*v-u*S+f*b)*k,t[8]=(a*N-o*C+c*w)*k,t[9]=(i*C-e*N-r*w)*k,t[10]=(p*M-_*S+m*x)*k,t[11]=(d*S-h*M-f*x)*k,t[12]=(o*R-a*L-l*w)*k,t[13]=(e*L-i*R+n*w)*k,t[14]=(_*b-p*y-g*x)*k,t[15]=(h*y-d*b+u*x)*k,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,_=a*h,g=a*d,m=o*d,x=l*c,b=l*h,S=l*d,y=i.x,M=i.y,v=i.z;return n[0]=(1-(_+m))*y,n[1]=(f+S)*y,n[2]=(p-b)*y,n[3]=0,n[4]=(f-S)*M,n[5]=(1-(u+m))*M,n[6]=(g+x)*M,n[7]=0,n[8]=(p+b)*v,n[9]=(g-x)*v,n[10]=(1-(u+_))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=fr.set(n[0],n[1],n[2]).length(),o=fr.set(n[4],n[5],n[6]).length(),l=fr.set(n[8],n[9],n[10]).length();r<0&&(a=-a),xn.copy(this);let c=1/a,h=1/o,d=1/l;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=d,xn.elements[9]*=d,xn.elements[10]*=d,e.setFromRotationMatrix(xn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=ji,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===ji)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Lr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=ji,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===ji)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Lr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},fr=new I,xn=new ee,Bm=new I(0,0,0),zm=new I(1,1,1),ds=new I,Co=new I,Vi=new I,Nd=new ee,Fd=new Ye,Fi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Nd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fd.setFromEuler(this),this.setFromQuaternion(Fd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var Ca=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},km=0,Ud=new I,pr=new Ye,Yn=new ee,Ro=new I,ha=new I,Gm=new I,Vm=new Ye,Od=new I(1,0,0),Bd=new I(0,1,0),zd=new I(0,0,1),kd={type:"added"},Hm={type:"removed"},mr={type:"childadded",child:null},Ch={type:"childremoved",child:null},Rh=!0,Ph=!0,fi=class s extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new Fi,i=new Ye,n=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ee},normalMatrix:{value:new ne}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=Rh,this.matrixWorldAutoUpdate=Ph,this.matrixWorldNeedsUpdate=!1,this.layers=new Ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.multiply(pr),this}rotateOnWorldAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.premultiply(pr),this}rotateX(t){return this.rotateOnAxis(Od,t)}rotateY(t){return this.rotateOnAxis(Bd,t)}rotateZ(t){return this.rotateOnAxis(zd,t)}translateOnAxis(t,e){return Ud.copy(t).applyQuaternion(this.quaternion),this.position.add(Ud.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Od,t)}translateY(t){return this.translateOnAxis(Bd,t)}translateZ(t){return this.translateOnAxis(zd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ro.copy(t):Ro.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(ha,Ro,this.up):Yn.lookAt(Ro,ha,this.up),this.quaternion.setFromRotationMatrix(Yn),n&&(Yn.extractRotation(n.matrixWorld),pr.setFromRotationMatrix(Yn),this.quaternion.premultiply(pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kd),mr.child=t,this.dispatchEvent(mr),mr.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hm),Ch.child=t,this.dispatchEvent(Ch),Ch.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kd),mr.child=t,this.dispatchEvent(mr),mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,t,Gm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,Vm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ph}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ph=t}};fi.DEFAULT_UP=new I(0,1,0);var De=class extends fi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wm={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wm)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new De;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},ks={h:0,s:0,l:0};function Ih(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var $t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,ve.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ve.workingColorSpace){if(t=Nm(t,1),e=he(e,0,1),i=he(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ih(a,r,t+1/3),this.g=Ih(a,r,t),this.b=Ih(a,r,t-1/3)}return ve.colorSpaceToWorking(this,n),this}setStyle(t,e=Je){function i(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let i=Qf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return ve.workingToColorSpace(Mi.copy(this),t),Math.round(he(Mi.r*255,0,255))*65536+Math.round(he(Mi.g*255,0,255))*256+Math.round(he(Mi.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(Mi.copy(this),e);let i=Mi.r,n=Mi.g,r=Mi.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(Mi.copy(this),e),t.r=Mi.r,t.g=Mi.g,t.b=Mi.b,t}getStyle(t=Je){ve.workingToColorSpace(Mi.copy(this),t);let e=Mi.r,i=Mi.g,n=Mi.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(_n),this.setHSL(_n.h+t,_n.s+e,_n.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(_n),t.getHSL(ks),_n.s===0&&(_n.h=ks.h),ks.s===0&&(ks.h=_n.h);let i=bh(_n.h,ks.h,e),n=bh(_n.s,ks.s,e),r=bh(_n.l,ks.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mi=new $t;$t.NAMES=Qf;var Ui=class extends fi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},yn=new I,$n=new I,Lh=new I,Zn=new I,gr=new I,vr=new I,Gd=new I,Dh=new I,Nh=new I,Fh=new I,Uh=new xe,Oh=new xe,Bh=new xe,Ur=class s{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),yn.subVectors(t,e),n.cross(yn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){yn.subVectors(n,e),$n.subVectors(i,e),Lh.subVectors(t,e);let a=yn.dot(yn),o=yn.dot($n),l=yn.dot(Lh),c=$n.dot($n),h=$n.dot(Lh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Uh.setScalar(0),Oh.setScalar(0),Bh.setScalar(0),Uh.fromBufferAttribute(t,e),Oh.fromBufferAttribute(t,i),Bh.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Uh,r.x),a.addScaledVector(Oh,r.y),a.addScaledVector(Bh,r.z),a}static isFrontFacing(t,e,i,n){return yn.subVectors(i,e),$n.subVectors(t,e),yn.cross($n).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),yn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;gr.subVectors(n,i),vr.subVectors(r,i),Dh.subVectors(t,i);let l=gr.dot(Dh),c=vr.dot(Dh);if(l<=0&&c<=0)return e.copy(i);Nh.subVectors(t,n);let h=gr.dot(Nh),d=vr.dot(Nh);if(h>=0&&d<=h)return e.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(gr,a);Fh.subVectors(t,r);let f=gr.dot(Fh),p=vr.dot(Fh);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(vr,o);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Gd.subVectors(r,n),o=(d-h)/(d-h+(f-p)),e.copy(n).addScaledVector(Gd,o);let m=1/(g+_+u);return a=_*m,o=u*m,e.copy(i).addScaledVector(gr,a).addScaledVector(vr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Po.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Po.copy(i.boundingBox)),Po.applyMatrix4(t.matrixWorld),this.union(Po)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ua),Io.subVectors(this.max,ua),xr.subVectors(t.a,ua),_r.subVectors(t.b,ua),yr.subVectors(t.c,ua),!zh(qm,xr,_r,yr,Io)))return!1;fs.subVectors(_r,xr),ps.subVectors(yr,_r),Gs.subVectors(xr,yr);let e=[0,-fs.z,fs.y,0,-ps.z,ps.y,0,-Gs.z,Gs.y,fs.z,0,-fs.x,ps.z,0,-ps.x,Gs.z,0,-Gs.x,-fs.y,fs.x,0,-ps.y,ps.x,0,-Gs.y,Gs.x,0];return zh(e,xr,_r,yr,Io)?(Lo.crossVectors(fs,ps),e=[Lo.x,Lo.y,Lo.z],zh(e,xr,_r,yr,Io)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Jn=[new I,new I,new I,new I,new I,new I,new I,new I],Mn=new I,Po=new sn,xr=new I,_r=new I,yr=new I,fs=new I,ps=new I,Gs=new I,ua=new I,Io=new I,Lo=new I,Vs=new I,qm=[1,0,0,0,1,0,0,0,1];function zh(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Vs.fromArray(s,r);let o=n.x*Math.abs(Vs.x)+n.y*Math.abs(Vs.y)+n.z*Math.abs(Vs.z),l=t.dot(Vs),c=e.dot(Vs),h=i.dot(Vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var je=new I,Do=new ct,Xm=0,Ae=class extends Bn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Pu,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=t!==void 0?Ac(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Do.fromBufferAttribute(this,e),Do.applyMatrix3(t),this.setXY(e,Do.x,Do.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Kf(t,this.array)}};var Or=class extends Ae{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Br=class extends Ae{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Qt=class extends Ae{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ym=new sn,da=new I,kh=new I,qi=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ym.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;da.subVectors(t,this.center);let e=da.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(da,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(da.copy(t.center).add(kh)),this.expandByPoint(da.copy(t.center).sub(kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$m=0,Qi=new ee,Gh=new fi,Mr=new I,Hi=new sn,fa=new sn,Nn=new I,No=new I,Fo=new I,ye=class s extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Im(t)?Br:Or)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qi.makeRotationFromQuaternion(t),this.applyMatrix4(Qi),this}rotateX(t){return Qi.makeRotationX(t),this.applyMatrix4(Qi),this}rotateY(t){return Qi.makeRotationY(t),this.applyMatrix4(Qi),this}rotateZ(t){return Qi.makeRotationZ(t),this.applyMatrix4(Qi),this}translate(t,e,i){return Qi.makeTranslation(t,e,i),this.applyMatrix4(Qi),this}scale(t,e,i){return Qi.makeScale(t,e,i),this.applyMatrix4(Qi),this}lookAt(t){return Gh.lookAt(t),Gh.updateMatrix(),this.applyMatrix4(Gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Hi.setFromBufferAttribute(r),this.morphTargetsRelative?(No.addVectors(this.boundingBox.min,Hi.min),Fo.addVectors(this.boundingBox.max,Hi.max),this.boundingBox.expandByPoint(No),this.boundingBox.expandByPoint(Fo)):(this.boundingBox.expandByPoint(Hi.min),this.boundingBox.expandByPoint(Hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(Hi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];fa.setFromBufferAttribute(o),this.morphTargetsRelative?(No.addVectors(Hi.min,fa.min),Fo.addVectors(Hi.max,fa.max),Hi.expandByPoint(No),Hi.expandByPoint(Fo)):(Hi.expandByPoint(fa.min),Hi.expandByPoint(fa.max))}Hi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Nn.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Nn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Nn.fromBufferAttribute(o,c),l&&(Mr.fromBufferAttribute(t,c),Nn.add(Mr)),n=Math.max(n,i.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ae(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new I,l[R]=new I;let h=new I,d=new I,u=new I,f=new ct,p=new ct,_=new ct,g=new I,m=new I;function x(R,C,L){c[R]=c[C]=c[L]=1,h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,L),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,C),_.fromBufferAttribute(r,L),d.sub(h),u.sub(h),p.sub(f),_.sub(f);let N=1/(p.x*_.y-_.x*p.y);isFinite(N)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(N),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(N),o[R].add(g),o[C].add(g),o[L].add(g),l[R].add(m),l[C].add(m),l[L].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,C=b.length;R<C;++R){let L=b[R],N=L.start,D=L.count;for(let O=N,k=Math.min(t.count,N+D);O<k;O+=3)x(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let S=new I,y=new I,M=new I,v=new I;function w(R){M.fromBufferAttribute(n,R),v.copy(M);let C=o[R];S.copy(C),S.sub(M.multiplyScalar(M.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(v.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(v,S).normalize()),y.crossVectors(v,C);let N=y.dot(l[R])<0?-1:1;a.setXYZW(R,S.x,S.y,S.z,N)}for(let R=0,C=i.count;R<C;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Nn.fromBufferAttribute(t,e),Nn.normalize(),t.setXYZ(e,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new Ae(u,h,d)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ra=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pu,this.updateRanges=[],this.version=0,this.uuid=Es()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Vd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Vd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Vd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Es()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Ci=new I,zr=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?Ac(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ci.fromBufferAttribute(this,e),Ci.applyMatrix4(t),this.setXYZ(e,Ci.x,Ci.y,Ci.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ci.fromBufferAttribute(this,e),Ci.applyNormalMatrix(t),this.setXYZ(e,Ci.x,Ci.y,Ci.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ci.fromBufferAttribute(this,e),Ci.transformDirection(t),this.setXYZ(e,Ci.x,Ci.y,Ci.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Kf(t,this.data.array)}},Vh=new I,Zm=new I,Jm=new ne,Wi=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Vh.subVectors(i,e).cross(Zm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Vh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Jm.getNormalMatrix(t),n=this.coplanarPoint(Vh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Km=0,zn=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=Ss,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uu,this.blendDst=du,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=al,this.stencilZFail=al,this.stencilZPass=al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Wi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ct().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},kr=class extends zn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Sr,pa=new I,br=new I,wr=new I,Tr=new ct,ma=new ct,jf=new ee,Uo=new I,ga=new I,Oo=new I,Hd=new ct,Hh=new ct,Wd=new ct,Pa=class extends fi{constructor(t=new kr){if(super(),this.isSprite=!0,this.type="Sprite",Sr===void 0){Sr=new ye;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ra(e,5);Sr.setIndex([0,1,2,0,2,3]),Sr.setAttribute("position",new zr(i,3,0,!1)),Sr.setAttribute("uv",new zr(i,2,3,!1))}this.geometry=Sr,this.material=t,this.center=new ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),br.setFromMatrixScale(this.matrixWorld),jf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),wr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&br.multiplyScalar(-wr.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;Bo(Uo.set(-.5,-.5,0),wr,a,br,n,r),Bo(ga.set(.5,-.5,0),wr,a,br,n,r),Bo(Oo.set(.5,.5,0),wr,a,br,n,r),Hd.set(0,0),Hh.set(1,0),Wd.set(1,1);let o=t.ray.intersectTriangle(Uo,ga,Oo,!1,pa);if(o===null&&(Bo(ga.set(-.5,.5,0),wr,a,br,n,r),Hh.set(0,1),o=t.ray.intersectTriangle(Uo,Oo,ga,!1,pa),o===null))return;let l=t.ray.origin.distanceTo(pa);l<t.near||l>t.far||e.push({distance:l,point:pa.clone(),uv:Ur.getInterpolation(pa,Uo,ga,Oo,Hd,Hh,Wd,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Bo(s,t,e,i,n,r){Tr.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(ma.x=r*Tr.x-n*Tr.y,ma.y=n*Tr.x+r*Tr.y):ma.copy(Tr),s.copy(t),s.x+=ma.x,s.y+=ma.y,s.applyMatrix4(jf)}var Kn=new I,Wh=new I,zo=new I,ko=new I,_l=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Wh.copy(t).add(e).multiplyScalar(.5),zo.copy(e).sub(t).normalize(),ko.copy(this.origin).sub(Wh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(zo),o=ko.dot(this.direction),l=-ko.dot(zo),c=ko.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Wh).addScaledVector(zo,u),f}intersectSphere(t,e){if(t.radius<0)return null;Kn.subVectors(t.center,this.origin);let i=Kn.dot(this.direction),n=Kn.dot(Kn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,_=e.y-a.y,g=e.z-a.z,m=i.x-a.x,x=i.y-a.y,b=i.z-a.z,S=Math.abs(l),y=Math.abs(c),M=Math.abs(h),v,w,R,C,L,N,D,O,k,V,G,Y;if(S>=y&&S>=M?(R=l,N=d,k=p,Y=m,l>=0?(v=c,w=h,C=u,L=f,D=_,O=g,V=x,G=b):(v=h,w=c,C=f,L=u,D=g,O=_,V=b,G=x)):y>=M?(R=c,N=u,k=_,Y=x,c>=0?(v=h,w=l,C=f,L=d,D=g,O=p,V=b,G=m):(v=l,w=h,C=d,L=f,D=p,O=g,V=m,G=b)):(R=h,N=f,k=g,Y=b,h>=0?(v=l,w=c,C=d,L=u,D=p,O=_,V=m,G=x):(v=c,w=l,C=u,L=d,D=_,O=p,V=x,G=m)),R===0)return null;let q=v/R,et=w/R,H=1/R,lt=C-q*N,bt=L-et*N,$=D-q*k,Z=O-et*k,J=V-q*Y,tt=G-et*Y,A=J*Z-tt*$,U=lt*tt-bt*J,it=$*bt-Z*lt;if(n){if(A<0||U<0||it<0)return null}else if((A<0||U<0||it<0)&&(A>0||U>0||it>0))return null;let st=A+U+it;if(st===0)return null;let It=H*(A*N+U*k+it*Y);return(st>0?It<0:It>0)?null:this.at(It/st,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sn=class extends zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qd=new ee,Hs=new _l,Go=new qi,Xd=new I,Vo=new I,Ho=new I,Wo=new I,Yd=new I,$d=new I,Zd=new I,qo=new ct,Xo=new ct,Yo=new ct,qh=new xe,$o=new xe,Jd=new I,Zo=new I,Xt=class extends fi{constructor(t=new ye,e=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){$o.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(qh.fromBufferAttribute(a[c],e),o?$o.addScaledVector(qh,d):$o.addScaledVector(qh.sub(i),d))}i.add($o)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Go.copy(i.boundingSphere),Go.applyMatrix4(r),Hs.copy(t.ray).recast(t.near),!(Go.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(Go,Xd)===null||Hs.origin.distanceToSquared(Xd)>(t.far-t.near)**2))&&(qd.copy(r).invert(),Hs.copy(t.ray).applyMatrix4(qd),!(i.boundingBox!==null&&Hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Hs)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let g=u[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let S=x,y=b;S<y;S+=3){let M=o.getX(S),v=o.getX(S+1),w=o.getX(S+2);n=Jo(this,m,t,i,c,h,d,M,v,w),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let x=o.getX(g),b=o.getX(g+1),S=o.getX(g+2);n=Jo(this,a,t,i,c,h,d,x,b,S),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let g=u[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=x,y=b;S<y;S+=3){let M=S,v=S+1,w=S+2;n=Jo(this,m,t,i,c,h,d,M,v,w),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let x=g,b=g+1,S=g+2;n=Jo(this,a,t,i,c,h,d,x,b,S),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function Qm(s,t,e,i,n,r,a,o){let l;if(t.side===gi?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Ms,o),l===null)return null;Zo.copy(o),Zo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Zo);return c<e.near||c>e.far?null:{distance:c,point:Zo.clone(),object:s}}function Jo(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,Vo),s.getVertexAttribute("position",l,Ho),s.getVertexAttribute("position",c,Wo);let h=Qm(s,t,e,i,Vo,Ho,Wo,Jd);if(h){let d=new I;Ur.getBarycoord(Jd,Vo,Ho,Wo,d),n&&(s.getVertexAttribute("uv",o,qo),s.getVertexAttribute("uv",l,Xo),s.getVertexAttribute("uv",c,Yo),h.uv=new ct().addScaledVector(qo,d.x).addScaledVector(Xo,d.y).addScaledVector(Yo,d.z)),r&&(s.getVertexAttribute("uv1",o,qo),s.getVertexAttribute("uv1",l,Xo),s.getVertexAttribute("uv1",c,Yo),h.uv1=new ct().addScaledVector(qo,d.x).addScaledVector(Xo,d.y).addScaledVector(Yo,d.z)),a&&(s.getVertexAttribute("normal",o,Yd),s.getVertexAttribute("normal",l,$d),s.getVertexAttribute("normal",c,Zd),h.normal=new I().addScaledVector(Yd,d.x).addScaledVector($d,d.y).addScaledVector(Zd,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new I,materialIndex:0};Ur.getNormal(Vo,Ho,Wo,u.normal),h.face=u,h.barycoord=d}return h}var bn=class extends di{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Oe,h=Oe,d,u){super(null,a,o,l,c,h,n,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class extends Ae{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ar=new ee,Kd=new ee,Ko=[],Qd=new sn,jm=new ee,va=new Xt,xa=new qi,jn=class extends Xt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,jm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ar),Qd.copy(t.boundingBox).applyMatrix4(Ar),this.boundingBox.union(Qd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ar),xa.copy(t.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(xa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xa.copy(this.boundingSphere),xa.applyMatrix4(i),t.ray.intersectsSphere(xa)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Ar),Kd.multiplyMatrices(i,Ar),va.matrixWorld=Kd,va.raycast(t,Ko);for(let a=0,o=Ko.length;a<o;a++){let l=Ko[a];l.instanceId=r,l.object=this,e.push(l)}Ko.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new bn(new Float32Array(n*this.count),n,this.count,Ts,vi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ws=new qi,t0=new ct(.5,.5),Qo=new I,Oi=class{constructor(t=new Wi,e=new Wi,i=new Wi,n=new Wi,r=new Wi,a=new Wi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ji,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],_=r[9],g=r[10],m=r[11],x=r[12],b=r[13],S=r[14],y=r[15];if(n[0].setComponents(c-a,f-h,m-p,y-x).normalize(),n[1].setComponents(c+a,f+h,m+p,y+x).normalize(),n[2].setComponents(c+o,f+d,m+_,y+b).normalize(),n[3].setComponents(c-o,f-d,m-_,y-b).normalize(),i)n[4].setComponents(l,u,g,S).normalize(),n[5].setComponents(c-l,f-u,m-g,y-S).normalize();else if(n[4].setComponents(c-l,f-u,m-g,y-S).normalize(),e===ji)n[5].setComponents(c+l,f+u,m+g,y+S).normalize();else if(e===Lr)n[5].setComponents(l,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(t){Ws.center.set(0,0,0);let e=t0.distanceTo(t.center);return Ws.radius=.7071067811865476+e,Ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Qo.x=n.normal.x>0?t.max.x:t.min.x,Qo.y=n.normal.y>0?t.max.y:t.min.y,Qo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jd=new ee,yl=class s{constructor(){this.coordinateSystem=ji,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];jd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Oi),i[n].setFromProjectionMatrix(jd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Oi),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ia=class extends di{constructor(t=[],e=es,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ts=class extends di{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wn=class extends di{constructor(t,e,i=En,n,r,a,o=Oe,l=Oe,c,h=nn,d=1){if(h!==nn&&h!==kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},La=class extends wn{constructor(t,e=En,i=es,n,r,a=Oe,o=Oe,l,c=nn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Da=class extends di{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ci=class s extends ye{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2));function p(_,g,m,x,b,S,y,M,v,w,R){let C=S/v,L=y/w,N=S/2,D=y/2,O=M/2,k=v+1,V=w+1,G=0,Y=0,q=new I;for(let et=0;et<V;et++){let H=et*L-D;for(let lt=0;lt<k;lt++){let bt=lt*C-N;q[_]=bt*x,q[g]=H*b,q[m]=O,c.push(q.x,q.y,q.z),q[_]=0,q[g]=0,q[m]=M>0?1:-1,h.push(q.x,q.y,q.z),d.push(lt/v),d.push(1-et/w),G+=1}}for(let et=0;et<w;et++)for(let H=0;H<v;H++){let lt=u+H+k*et,bt=u+H+k*(et+1),$=u+(H+1)+k*(et+1),Z=u+(H+1)+k*et;l.push(lt,bt,Z),l.push(bt,$,Z),Y+=6}o.addGroup(f,Y,R),f+=Y,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Si=class s extends ye{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,_=[],g=i/2,m=0;x(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(f,2));function x(){let S=new I,y=new I,M=0,v=(e-t)/i;for(let w=0;w<=r;w++){let R=[],C=w/r,L=C*(e-t)+t;for(let N=0;N<=n;N++){let D=N/n,O=D*l+o,k=Math.sin(O),V=Math.cos(O);y.x=L*k,y.y=-C*i+g,y.z=L*V,d.push(y.x,y.y,y.z),S.set(k,v,V).normalize(),u.push(S.x,S.y,S.z),f.push(D,1-C),R.push(p++)}_.push(R)}for(let w=0;w<n;w++)for(let R=0;R<r;R++){let C=_[R][w],L=_[R+1][w],N=_[R+1][w+1],D=_[R][w+1];(t>0||R!==0)&&(h.push(C,L,D),M+=3),(e>0||R!==r-1)&&(h.push(L,N,D),M+=3)}c.addGroup(m,M,0),m+=M}function b(S){let y=p,M=new ct,v=new I,w=0,R=S===!0?t:e,C=S===!0?1:-1;for(let N=1;N<=n;N++)d.push(0,g*C,0),u.push(0,C,0),f.push(.5,.5),p++;let L=p;for(let N=0;N<=n;N++){let O=N/n*l+o,k=Math.cos(O),V=Math.sin(O);v.x=R*V,v.y=g*C,v.z=R*k,d.push(v.x,v.y,v.z),u.push(0,C,0),M.x=k*.5+.5,M.y=V*.5*C+.5,f.push(M.x,M.y),p++}for(let N=0;N<n;N++){let D=y+N,O=L+N;S===!0?h.push(O,O+1,D):h.push(O+1,O,D),w+=3}c.addGroup(m,w,S===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ml=class s extends ye{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let b=new I,S=new I,y=new I;for(let M=0;M<e.length;M+=3)f(e[M+0],b),f(e[M+1],S),f(e[M+2],y),l(b,S,y,x)}function l(x,b,S,y){let M=y+1,v=[];for(let w=0;w<=M;w++){v[w]=[];let R=x.clone().lerp(S,w/M),C=b.clone().lerp(S,w/M),L=M-w;for(let N=0;N<=L;N++)N===0&&w===M?v[w][N]=R:v[w][N]=R.clone().lerp(C,N/L)}for(let w=0;w<M;w++)for(let R=0;R<2*(M-w)-1;R++){let C=Math.floor(R/2);R%2===0?(u(v[w][C+1]),u(v[w+1][C]),u(v[w][C])):(u(v[w][C+1]),u(v[w+1][C+1]),u(v[w+1][C]))}}function c(x){let b=new I;for(let S=0;S<r.length;S+=3)b.x=r[S+0],b.y=r[S+1],b.z=r[S+2],b.normalize().multiplyScalar(x),r[S+0]=b.x,r[S+1]=b.y,r[S+2]=b.z}function h(){let x=new I;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];let S=g(x)/2/Math.PI+.5,y=m(x)/Math.PI+.5;a.push(S,1-y)}p(),d()}function d(){for(let x=0;x<a.length;x+=6){let b=a[x+0],S=a[x+2],y=a[x+4],M=Math.max(b,S,y),v=Math.min(b,S,y);M>.9&&v<.1&&(b<.2&&(a[x+0]+=1),S<.2&&(a[x+2]+=1),y<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,b){let S=x*3;b.x=t[S+0],b.y=t[S+1],b.z=t[S+2]}function p(){let x=new I,b=new I,S=new I,y=new I,M=new ct,v=new ct,w=new ct;for(let R=0,C=0;R<r.length;R+=9,C+=6){x.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),S.set(r[R+6],r[R+7],r[R+8]),M.set(a[C+0],a[C+1]),v.set(a[C+2],a[C+3]),w.set(a[C+4],a[C+5]),y.copy(x).add(b).add(S).divideScalar(3);let L=g(y);_(M,C+0,x,L),_(v,C+2,b,L),_(w,C+4,S,L)}}function _(x,b,S,y){y<0&&x.x===1&&(a[b]=x.x-1),S.x===0&&S.z===0&&(a[b]=y/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],u=i[n+1]-h,f=(a-h)/u;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new ct:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new I,n=[],r=[],a=[],o=new I,l=new ee;for(let f=0;f<=t;f++){let p=f/t;n[f]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(he(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(he(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Gr=class extends mi{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Sl=class extends Gr{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Lu(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,n(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var tf=new I,ef=new I,Xh=new Lu,Yh=new Lu,$h=new Lu,Vr=class extends mi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new I){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(ef.subVectors(n[0],n[1]).add(n[0]),c=ef);let d=n[o%r],u=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(tf.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=tf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Xh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,_,g),Yh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,_,g),$h.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(Xh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Yh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),$h.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Xh.calc(l),Yh.calc(l),$h.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new I().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function nf(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function e0(s,t){let e=1-s;return e*e*t}function i0(s,t){return 2*(1-s)*s*t}function n0(s,t){return s*s*t}function ya(s,t,e,i){return e0(s,t)+i0(s,e)+n0(s,i)}function s0(s,t){let e=1-s;return e*e*e*t}function r0(s,t){let e=1-s;return 3*e*e*s*t}function a0(s,t){return 3*(1-s)*s*s*t}function o0(s,t){return s*s*s*t}function Ma(s,t,e,i,n){return s0(s,t)+r0(s,e)+a0(s,i)+o0(s,n)}var Na=class extends mi{constructor(t=new ct,e=new ct,i=new ct,n=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new ct){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ma(t,n.x,r.x,a.x,o.x),Ma(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bl=class extends mi{constructor(t=new I,e=new I,i=new I,n=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new I){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ma(t,n.x,r.x,a.x,o.x),Ma(t,n.y,r.y,a.y,o.y),Ma(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fa=class extends mi{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wl=class extends mi{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends mi{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(ya(t,n.x,r.x,a.x),ya(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends mi{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(ya(t,n.x,r.x,a.x),ya(t,n.y,r.y,a.y),ya(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ba=class extends mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],d=n[a>n.length-3?n.length-1:a+2];return i.set(nf(o,l.x,c.x,h.x,d.x),nf(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new ct().fromArray(n))}return this}},Tl=Object.freeze({__proto__:null,ArcCurve:Sl,CatmullRomCurve3:Vr,CubicBezierCurve:Na,CubicBezierCurve3:bl,EllipseCurve:Gr,LineCurve:Fa,LineCurve3:wl,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:Oa,SplineCurve:Ba}),Al=class extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Tl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Xs=class extends Al{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Fa(this.currentPoint.clone(),new ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Ua(this.currentPoint.clone(),new ct(t,e),new ct(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new Na(this.currentPoint.clone(),new ct(t,e),new ct(i,n),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ba(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){let c=new Gr(t,e,i,n,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},rn=class extends Xs{constructor(t){super(t),this.uuid=Es(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Xs().fromJSON(n))}return this}};function l0(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=tp(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=f0(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,d=l;for(let u=e;u<n;u+=e){let f=s[u],p=s[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return za(r,a,e,o,l,c,0),a}function tp(s,t,e,i,n){let r;if(n===w0(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=sf(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=sf(a/i|0,s[a],s[a+1],r);return r&&Hr(r,r.next)&&(Ga(r),r=r.next),r}function Ys(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Hr(e,e.next)||He(e.prev,e,e.next)===0)){if(Ga(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function za(s,t,e,i,n,r,a){if(!s)return;!a&&r&&x0(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?h0(s,i,n,r):c0(s)){t.push(l.i,s.i,c.i),Ga(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=u0(Ys(s),t),za(s,t,e,i,n,r,2)):a===2&&d0(s,t,e,i,n,r):za(Ys(s),t,e,i,n,r,1);break}}}function c0(s){let t=s.prev,e=s,i=s.next;if(He(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(n,r,a),d=Math.min(o,l,c),u=Math.max(n,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&_a(n,o,r,l,a,c,p.x,p.y)&&He(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function h0(s,t,e,i){let n=s.prev,r=s,a=s.next;if(He(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,h=n.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),_=Math.max(o,l,c),g=Math.max(h,d,u),m=tu(f,p,t,e,i),x=tu(_,g,t,e,i),b=s.prevZ,S=s.nextZ;for(;b&&b.z>=m&&S&&S.z<=x;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=g&&b!==n&&b!==a&&_a(o,h,l,d,c,u,b.x,b.y)&&He(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=f&&S.x<=_&&S.y>=p&&S.y<=g&&S!==n&&S!==a&&_a(o,h,l,d,c,u,S.x,S.y)&&He(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=g&&b!==n&&b!==a&&_a(o,h,l,d,c,u,b.x,b.y)&&He(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=x;){if(S.x>=f&&S.x<=_&&S.y>=p&&S.y<=g&&S!==n&&S!==a&&_a(o,h,l,d,c,u,S.x,S.y)&&He(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function u0(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Hr(i,n)&&ip(i,e,e.next,n)&&ka(i,n)&&ka(n,i)&&(t.push(i.i,e.i,n.i),Ga(e),Ga(e.next),e=s=n),e=e.next}while(e!==s);return Ys(e)}function d0(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&M0(a,o)){let l=np(a,o);a=Ys(a,a.next),l=Ys(l,l.next),za(a,t,e,i,n,r,0),za(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function f0(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=tp(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(y0(c))}n.sort(p0);for(let r=0;r<n.length;r++)e=m0(n[r],e);return e}function p0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function m0(s,t){let e=g0(s,t);if(!e)return t;let i=np(e,s);return Ys(i,i.next),Ys(e,e.next)}function g0(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(Hr(s,e))return e;do{if(Hr(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let d=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&ep(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let d=Math.abs(n-e.y)/(i-e.x);ka(e,s)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&v0(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function v0(s,t){return He(s.prev,s,t.prev)<0&&He(t.next,s,s.next)<0}function x0(s,t,e,i){let n=s;do n.z===0&&(n.z=tu(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,_0(n)}function _0(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function tu(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function y0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ep(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function _a(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&ep(s,t,e,i,n,r,a,o)}function M0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!S0(s,t)&&(ka(s,t)&&ka(t,s)&&b0(s,t)&&(He(s.prev,s,t.prev)||He(s,t.prev,t))||Hr(s,t)&&He(s.prev,s,s.next)>0&&He(t.prev,t,t.next)>0)}function He(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Hr(s,t){return s.x===t.x&&s.y===t.y}function ip(s,t,e,i){let n=tl(He(s,t,e)),r=tl(He(s,t,i)),a=tl(He(e,i,s)),o=tl(He(e,i,t));return!!(n!==r&&a!==o||n===0&&jo(s,e,t)||r===0&&jo(s,i,t)||a===0&&jo(e,s,i)||o===0&&jo(e,t,i))}function jo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function tl(s){return s>0?1:s<0?-1:0}function S0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&ip(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ka(s,t){return He(s.prev,s,s.next)<0?He(s,t,s.next)>=0&&He(s,s.prev,t)>=0:He(s,t,s.prev)<0||He(s,s.next,t)<0}function b0(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function np(s,t){let e=eu(s.i,s.x,s.y),i=eu(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function sf(s,t,e,i){let n=eu(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ga(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function eu(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function w0(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var iu=class{static triangulate(t,e,i=2){return l0(t,e,i)}},On=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];rf(t),af(i,t);let a=t.length;e.forEach(rf);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,af(i,e[l]);let o=iu.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function rf(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function af(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Va=class s extends ye{constructor(t=new rn([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Qt(n,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:T0,b,S=!1,y,M,v,w;if(m){b=m.getSpacedPoints(h),S=!0,u=!1;let Q=m.isCatmullRomCurve3?m.closed:!1;y=m.computeFrenetFrames(h,Q),M=new I,v=new I,w=new I}u||(g=0,f=0,p=0,_=0);let R=o.extractPoints(c),C=R.shape,L=R.holes;!On.isClockWise(C)&&(C=C.reverse());for(let Q=0,gt=L.length;Q<gt;Q++){let ut=L[Q];On.isClockWise(ut)&&(L[Q]=ut.reverse())}function D(Q){let ut=10000000000000001e-36,Pt=Q[0];for(let _t=1;_t<=Q.length;_t++){let Zt=_t%Q.length,zt=Q[Zt],ae=zt.x-Pt.x,de=zt.y-Pt.y,_e=ae*ae+de*de,B=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(Pt.x),Math.abs(Pt.y)),ke=ut*B*B;if(_e<=ke){Q.splice(Zt,1),_t--;continue}Pt=zt}}D(C),L.forEach(D);let O=L.length,k=C;for(let Q=0;Q<O;Q++){let gt=L[Q];C=C.concat(gt)}function V(Q,gt,ut){return gt||Jt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(gt,ut)}let G=C.length;function Y(Q,gt,ut){let Pt,_t,Zt,zt=Q.x-gt.x,ae=Q.y-gt.y,de=ut.x-Q.x,_e=ut.y-Q.y,B=zt*zt+ae*ae,ke=zt*_e-ae*de;if(Math.abs(ke)>Number.EPSILON){let le=Math.sqrt(B),Ee=Math.sqrt(de*de+_e*_e),Mt=gt.x-ae/le,Ve=gt.y+zt/le,qt=ut.x-_e/Ee,Kt=ut.y+de/Ee,P=((qt-Mt)*_e-(Kt-Ve)*de)/(zt*_e-ae*de);Pt=Mt+zt*P-Q.x,_t=Ve+ae*P-Q.y;let T=Pt*Pt+_t*_t;if(T<=2)return new ct(Pt,_t);Zt=Math.sqrt(T/2)}else{let le=!1;zt>Number.EPSILON?de>Number.EPSILON&&(le=!0):zt<-Number.EPSILON?de<-Number.EPSILON&&(le=!0):Math.sign(ae)===Math.sign(_e)&&(le=!0),le?(Pt=-ae,_t=zt,Zt=Math.sqrt(B)):(Pt=zt,_t=ae,Zt=Math.sqrt(B/2))}return new ct(Pt/Zt,_t/Zt)}let q=[];for(let Q=0,gt=k.length,ut=gt-1,Pt=Q+1;Q<gt;Q++,ut++,Pt++)ut===gt&&(ut=0),Pt===gt&&(Pt=0),q[Q]=Y(k[Q],k[ut],k[Pt]);let et=[],H,lt=q.concat();for(let Q=0,gt=O;Q<gt;Q++){let ut=L[Q];H=[];for(let Pt=0,_t=ut.length,Zt=_t-1,zt=Pt+1;Pt<_t;Pt++,Zt++,zt++)Zt===_t&&(Zt=0),zt===_t&&(zt=0),H[Pt]=Y(ut[Pt],ut[Zt],ut[zt]);et.push(H),lt=lt.concat(H)}let bt;if(g===0)bt=On.triangulateShape(k,L);else{let Q=[],gt=[];for(let ut=0;ut<g;ut++){let Pt=ut/g,_t=f*Math.cos(Pt*Math.PI/2),Zt=p*Math.sin(Pt*Math.PI/2)+_;for(let zt=0,ae=k.length;zt<ae;zt++){let de=V(k[zt],q[zt],Zt);U(de.x,de.y,-_t),Pt===0&&Q.push(de)}for(let zt=0,ae=O;zt<ae;zt++){let de=L[zt];H=et[zt];let _e=[];for(let B=0,ke=de.length;B<ke;B++){let le=V(de[B],H[B],Zt);U(le.x,le.y,-_t),Pt===0&&_e.push(le)}Pt===0&&gt.push(_e)}}bt=On.triangulateShape(Q,gt)}let $=bt.length,Z=p+_;for(let Q=0;Q<G;Q++){let gt=u?V(C[Q],lt[Q],Z):C[Q];S?(v.copy(y.normals[0]).multiplyScalar(gt.x),M.copy(y.binormals[0]).multiplyScalar(gt.y),w.copy(b[0]).add(v).add(M),U(w.x,w.y,w.z)):U(gt.x,gt.y,0)}for(let Q=1;Q<=h;Q++)for(let gt=0;gt<G;gt++){let ut=u?V(C[gt],lt[gt],Z):C[gt];S?(v.copy(y.normals[Q]).multiplyScalar(ut.x),M.copy(y.binormals[Q]).multiplyScalar(ut.y),w.copy(b[Q]).add(v).add(M),U(w.x,w.y,w.z)):U(ut.x,ut.y,d/h*Q)}for(let Q=g-1;Q>=0;Q--){let gt=Q/g,ut=f*Math.cos(gt*Math.PI/2),Pt=p*Math.sin(gt*Math.PI/2)+_;for(let _t=0,Zt=k.length;_t<Zt;_t++){let zt=V(k[_t],q[_t],Pt);U(zt.x,zt.y,d+ut)}for(let _t=0,Zt=L.length;_t<Zt;_t++){let zt=L[_t];H=et[_t];for(let ae=0,de=zt.length;ae<de;ae++){let _e=V(zt[ae],H[ae],Pt);S?U(_e.x,_e.y+b[h-1].y,b[h-1].x+ut):U(_e.x,_e.y,d+ut)}}}J(),tt();function J(){let Q=n.length/3;if(u){let gt=0,ut=G*gt;for(let Pt=0;Pt<$;Pt++){let _t=bt[Pt];it(_t[2]+ut,_t[1]+ut,_t[0]+ut)}gt=h+g*2,ut=G*gt;for(let Pt=0;Pt<$;Pt++){let _t=bt[Pt];it(_t[0]+ut,_t[1]+ut,_t[2]+ut)}}else{for(let gt=0;gt<$;gt++){let ut=bt[gt];it(ut[2],ut[1],ut[0])}for(let gt=0;gt<$;gt++){let ut=bt[gt];it(ut[0]+G*h,ut[1]+G*h,ut[2]+G*h)}}i.addGroup(Q,n.length/3-Q,0)}function tt(){let Q=n.length/3,gt=0;A(k,gt),gt+=k.length;for(let ut=0,Pt=L.length;ut<Pt;ut++){let _t=L[ut];A(_t,gt),gt+=_t.length}i.addGroup(Q,n.length/3-Q,1)}function A(Q,gt){let ut=Q.length;for(;--ut>=0;){let Pt=ut,_t=ut-1;_t<0&&(_t=Q.length-1);for(let Zt=0,zt=h+g*2;Zt<zt;Zt++){let ae=G*Zt,de=G*(Zt+1),_e=gt+Pt+ae,B=gt+_t+ae,ke=gt+_t+de,le=gt+Pt+de;st(_e,B,ke,le)}}}function U(Q,gt,ut){l.push(Q),l.push(gt),l.push(ut)}function it(Q,gt,ut){It(Q),It(gt),It(ut);let Pt=n.length/3,_t=x.generateTopUV(i,n,Pt-3,Pt-2,Pt-1);Lt(_t[0]),Lt(_t[1]),Lt(_t[2])}function st(Q,gt,ut,Pt){It(Q),It(gt),It(Pt),It(gt),It(ut),It(Pt);let _t=n.length/3,Zt=x.generateSideWallUV(i,n,_t-6,_t-3,_t-2,_t-1);Lt(Zt[0]),Lt(Zt[1]),Lt(Zt[3]),Lt(Zt[1]),Lt(Zt[2]),Lt(Zt[3])}function It(Q){n.push(l[Q*3+0]),n.push(l[Q*3+1]),n.push(l[Q*3+2])}function Lt(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return A0(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Tl[n.type]().fromJSON(n)),new s(i,t.options)}},T0={generateTopUV:function(s,t,e,i,n){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new ct(r,a),new ct(o,l),new ct(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[n*3],f=t[n*3+1],p=t[n*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ct(a,1-l),new ct(c,1-d),new ct(u,1-p),new ct(_,1-m)]:[new ct(o,1-l),new ct(h,1-d),new ct(f,1-p),new ct(g,1-m)]}};function A0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ha=class s extends Ml{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},$s=class s extends ye{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=he(n,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new I,u=new ct,f=new I,p=new I,_=new I,g=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let x=0;x<=e;x++){let b=i+x*h*n,S=Math.sin(b),y=Math.cos(b);for(let M=0;M<=t.length-1;M++){d.x=t[M].x*S,d.y=t[M].y,d.z=t[M].x*y,a.push(d.x,d.y,d.z),u.x=x/e,u.y=M/(t.length-1),o.push(u.x,u.y);let v=l[3*M+0]*S,w=l[3*M+1],R=l[3*M+0]*y;c.push(v,w,R)}}for(let x=0;x<e;x++)for(let b=0;b<t.length-1;b++){let S=b+x*t.length,y=S,M=S+t.length,v=S+t.length+1,w=S+1;r.push(y,M,w),r.push(v,w,M)}this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("uv",new Qt(o,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var ti=class s extends ye{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let x=m*u-a;for(let b=0;b<c;b++){let S=b*d-r;p.push(S,-x,0),_.push(0,0,1),g.push(b/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let b=x+c*m,S=x+c*(m+1),y=x+1+c*(m+1),M=x+1+c*m;f.push(b,S,M),f.push(S,y,M)}this.setIndex(f),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Zs=class s extends ye{constructor(t=new rn([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],n=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Qt(n,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(a,2));function c(h){let d=n.length/3,u=h.extractPoints(e),f=u.shape,p=u.holes;On.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let x=p[g];On.isClockWise(x)===!0&&(p[g]=x.reverse())}let _=On.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let x=p[g];f=f.concat(x)}for(let g=0,m=f.length;g<m;g++){let x=f[g];n.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let g=0,m=_.length;g<m;g++){let x=_[g],b=x[0]+d,S=x[1]+d,y=x[2]+d;i.push(b,S,y),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return E0(e,t)}static fromJSON(t,e){let i=[];for(let n=0,r=t.shapes.length;n<r;n++){let a=e[t.shapes[n]];i.push(a)}return new s(i,t.curveSegments)}};function E0(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,i=s.length;e<i;e++){let n=s[e];t.shapes.push(n.uuid)}else t.shapes.push(s.uuid);return t}var gs=class s extends ye{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new I,u=new I,f=[],p=[],_=[],g=[];for(let m=0;m<=i;m++){let x=[],b=m/i,S=a+b*o,y=t*Math.cos(S),M=Math.sqrt(t*t-y*y),v=0;m===0&&a===0?v=.5/e:m===i&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let R=w/e,C=n+R*r;d.x=-M*Math.cos(C),d.y=y,d.z=M*Math.sin(C),p.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),g.push(R+v,1-b),x.push(c++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){let b=h[m][x+1],S=h[m][x],y=h[m+1][x],M=h[m+1][x+1];(m!==0||a>0)&&f.push(b,S,M),(m!==i-1||l<Math.PI)&&f.push(S,y,M)}this.setIndex(f),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Tn=class s extends ye{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],d=[],u=new I,f=new I,p=new I;for(let _=0;_<=i;_++){let g=a+_/i*o;for(let m=0;m<=n;m++){let x=m/n*r;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(m/n),d.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=n;g++){let m=(n+1)*_+g-1,x=(n+1)*(_-1)+g-1,b=(n+1)*(_-1)+g,S=(n+1)*_+g;l.push(m,x,S),l.push(x,b,S)}this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var vs=class s extends ye{constructor(t=new Oa(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new ct,h=new I,d=[],u=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(f,2));function _(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),x(),m()}function g(b){h=t.getPointAt(b/e,h);let S=a.normals[b],y=a.binormals[b];for(let M=0;M<=n;M++){let v=M/n*Math.PI*2,w=Math.sin(v),R=-Math.cos(v);l.x=R*S.x+w*y.x,l.y=R*S.y+w*y.y,l.z=R*S.z+w*y.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let b=1;b<=e;b++)for(let S=1;S<=n;S++){let y=(n+1)*(b-1)+(S-1),M=(n+1)*b+(S-1),v=(n+1)*b+S,w=(n+1)*(b-1)+S;p.push(y,M,w),p.push(M,v,w)}}function x(){for(let b=0;b<=e;b++)for(let S=0;S<=n;S++)c.x=b/e,c.y=S/n,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Tl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ir(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(of(n))n.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(of(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function wi(s){let t={};for(let e=0;e<s.length;e++){let i=ir(s[e]);for(let n in i)t[n]=i[n]}return t}function of(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function C0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Du(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var sp={clone:ir,merge:wi},R0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R0,this.fragmentShader=P0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=C0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new $t().setHex(n.value);break;case"v2":this.uniforms[i].value=new ct().fromArray(n.value);break;case"v3":this.uniforms[i].value=new I().fromArray(n.value);break;case"v4":this.uniforms[i].value=new xe().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ne().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ee().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},El=class extends be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bi=class extends zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=so,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Js=class extends Bi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new $t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return he(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return tn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){tn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Xi=class extends zn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=so,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Cl=class extends zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rl=class extends zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Er(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function el(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var xs=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pl=class extends xs{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qh:r=t,o=2*e-i;break;case jh:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Qh:a=t,l=2*i-e;break;case jh:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),_=p*p,g=_*p,m=-u*g+2*u*_-u*p,x=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*p+1,b=(-1-f)*g+(1.5+f)*_+.5*p,S=f*g-f*_;for(let y=0;y!==o;++y)r[y]=m*a[h+y]+x*a[c+y]+b*a[l+y]+S*a[d+y];return r}},Il=class extends xs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Ll=class extends xs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Dl=class extends xs{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(n-e),_=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let _=a[c+p],g=a[l+p],m=f*u+p*2,x=d[m],b=d[m+1],S=t*u+p*2,y=h[S],M=h[S+1],v=L0(i,e,x,y,n);r[p]=rp(v,_,b,M,g)}return r}};function rp(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function I0(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function L0(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=rp(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=I0(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Yi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Er(e,this.TimeBufferType),this.values=Er(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Er(t.times,Array),values:Er(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),el(t.settings)&&(i.settings={inTangents:Er(t.settings.inTangents,Array),outTangents:Er(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Dl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Sa:e=this.InterpolantFactoryMethodDiscrete;break;case ml:e=this.InterpolantFactoryMethodLinear;break;case rl:e=this.InterpolantFactoryMethodSmooth;break;case Jh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return te("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sa;case this.InterpolantFactoryMethodLinear:return ml;case this.InterpolantFactoryMethodSmooth:return rl;case this.InterpolantFactoryMethodBezier:return Jh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;el(this.settings)&&(lf(this.settings.inTangents,t),lf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;el(this.settings)&&(cf(this.settings.inTangents,t),cf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Dm(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===rl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let _=e[d+p];if(_!==e[u+p]||_!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,el(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function lf(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function cf(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Yi.prototype.ValueTypeName="";Yi.prototype.TimeBufferType=Float32Array;Yi.prototype.ValueBufferType=Float32Array;Yi.prototype.DefaultInterpolation=ml;var _s=class extends Yi{constructor(t,e,i){super(t,e,i)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Sa;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends Yi{constructor(t,e,i,n){super(t,e,i,n)}};Nl.prototype.ValueTypeName="color";var Fl=class extends Yi{constructor(t,e,i,n){super(t,e,i,n)}};Fl.prototype.ValueTypeName="number";var Ul=class extends xs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ye.slerpFlat(r,0,a,c-o,a,c,l);return r}},Wa=class extends Yi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}};Wa.prototype.ValueTypeName="quaternion";Wa.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Yi{constructor(t,e,i){super(t,e,i)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Sa;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends Yi{constructor(t,e,i,n){super(t,e,i,n)}};Ol.prototype.ValueTypeName="vector";var Bl=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ap=new Bl,zl=class{constructor(t){this.manager=t!==void 0?t:ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};zl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ks=class extends fi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},qa=class extends Ks{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Zh=new ee,hf=new I,uf=new I,Wr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=bi,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;hf.setFromMatrixPosition(t.matrixWorld),e.position.copy(hf),uf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Zh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Zh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===Lr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Zh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},il=new I,nl=new Ye,Fn=new I,Xa=class extends fi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(il,nl,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,nl,Fn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(il,nl,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,nl,Fn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},ms=new I,df=new ct,ff=new ct,si=class extends Xa{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ea*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ea*2*Math.atan(Math.tan(Sh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ms.x,ms.y).multiplyScalar(-t/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ms.x,ms.y).multiplyScalar(-t/ms.z)}getViewSize(t,e){return this.getViewBounds(t,df,ff),e.subVectors(ff,df)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sh*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},nu=class extends Wr{constructor(){super(new si(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=Ea*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||n!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=n,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Ya=class extends Ks{constructor(t,e,i=0,n=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new nu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},su=class extends Wr{constructor(){super(new si(90,1,.5,500)),this.isPointLightShadow=!0}},$a=class extends Ks{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new su}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},An=class extends Xa{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ru=class extends Wr{constructor(){super(new An(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Za=class extends Ks{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.shadow=new ru}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var an=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Cr=-90,Rr=1,qr=class extends fi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new si(Cr,Rr,t,e);n.layers=this.layers,this.add(n);let r=new si(Cr,Rr,t,e);r.layers=this.layers,this.add(r);let a=new si(Cr,Rr,t,e);a.layers=this.layers,this.add(a);let o=new si(Cr,Rr,t,e);o.layers=this.layers,this.add(o);let l=new si(Cr,Rr,t,e);l.layers=this.layers,this.add(l);let c=new si(Cr,Rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ji)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},kl=class extends si{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Nu="\\[\\]\\.:\\/",D0=new RegExp("["+Nu+"]","g"),Fu="[^"+Nu+"]",N0="[^"+Nu.replace("\\.","")+"]",F0=/((?:WC+[\/:])*)/.source.replace("WC",Fu),U0=/(WCOD+)?/.source.replace("WCOD",N0),O0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fu),B0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fu),z0=new RegExp("^"+F0+U0+O0+B0+"$"),k0=["material","materials","bones","map"],sl=["__proto__","constructor","prototype"],au=class{constructor(t,e,i){let n=i||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ue=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(D0,"")}static parseTrackName(t){let e=z0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);k0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(sl.includes(i)||sl.includes(e.objectIndex)||sl.includes(n)||sl.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=au;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vy=new Float32Array(1);var ou=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};function Uu(s,t,e,i){let n=G0(i);switch(e){case Au:return s*t;case Ts:return s*t/n.components*n.byteLength;case Xl:return s*t/n.components*n.byteLength;case As:return s*t*2/n.components*n.byteLength;case Yl:return s*t*2/n.components*n.byteLength;case Eu:return s*t*3/n.components*n.byteLength;case $i:return s*t*4/n.components*n.byteLength;case $l:return s*t*4/n.components*n.byteLength;case Qa:case ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case to:case eo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Jl:case Ql:return Math.max(s,16)*Math.max(t,8)/4;case Zl:case Kl:return Math.max(s,8)*Math.max(t,8)/2;case jl:case tc:case ic:case nc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ec:case io:case sc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case oc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case lc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case cc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case hc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case uc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case dc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case fc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case pc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case mc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case gc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case vc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case xc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case _c:case yc:case Mc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Sc:case bc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case no:case wc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function G0(s){switch(s){case bi:case Su:return{byteLength:1,components:1};case ws:case bu:case Pi:return{byteLength:2,components:1};case Wl:case ql:return{byteLength:2,components:4};case En:case Hl:case vi:return{byteLength:4,components:1};case wu:case Tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Cp(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Y0(s){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,d);else{u.sort(n);let f=0;for(let p=1;p<u.length;p++){let _=u[f],g=u[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,_=u.length;p<_;p++){let g=u[p];s.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var $0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z0=`#ifdef USE_ALPHAHASH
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
#endif`,J0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,j0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tg=`#ifdef USE_AOMAP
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
#endif`,eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ig=`#ifdef USE_BATCHING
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
#endif`,ng=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,og=`#ifdef USE_IRIDESCENCE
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
#endif`,lg=`#ifdef USE_BUMPMAP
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
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vg=`#define PI 3.141592653589793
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
} // validated`,xg=`vec3 transformedNormal = objectNormal;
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
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bg="gl_FragColor = linearToOutputTexel( gl_FragColor );",wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ng=`#ifdef USE_GRADIENTMAP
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
}`,Fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zg=`#ifdef USE_ANISOTROPY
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
#endif`,kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wg=`PhysicalMaterial material;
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
#endif`,qg=`uniform sampler2D dfgLUT;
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
}`,Xg=`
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
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ev=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nv=`#if defined( USE_POINTS_UV )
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
#endif`,sv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,av=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ov=`#if defined( USE_MORPHCOLORS )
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
#endif`,lv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cv=`#ifdef USE_MORPHTARGETS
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
#endif`,hv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gv=`#ifdef USE_NORMALMAP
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
#endif`,vv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_v=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Av=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ev=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lv=`float getShadowMask() {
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
}`,Dv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nv=`#ifdef USE_SKINNING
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
#endif`,Fv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uv=`#ifdef USE_SKINNING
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
#endif`,Ov=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gv=`#ifdef USE_TRANSMISSION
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
#endif`,Vv=`#ifdef USE_TRANSMISSION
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
#endif`,Hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$v=`uniform sampler2D t2D;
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
}`,Zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jv=`uniform float backgroundBlurriness;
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
}`,Kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jv=`#include <common>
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
}`,tx=`#if DEPTH_PACKING == 3200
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
}`,ex=`#define DISTANCE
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
}`,ix=`#define DISTANCE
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`uniform float scale;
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
}`,ax=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#define LAMBERT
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
}`,hx=`#define LAMBERT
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
}`,ux=`#define MATCAP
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
}`,dx=`#define MATCAP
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
}`,fx=`#define NORMAL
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
}`,px=`#define NORMAL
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
}`,mx=`#define PHONG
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
}`,gx=`#define PHONG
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
}`,vx=`#define STANDARD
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
}`,xx=`#define STANDARD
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
}`,_x=`#define TOON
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
}`,yx=`#define TOON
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
}`,Mx=`uniform float size;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,bx=`#include <common>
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
}`,wx=`uniform vec3 color;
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
}`,Tx=`uniform float rotation;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:$0,alphahash_pars_fragment:Z0,alphamap_fragment:J0,alphamap_pars_fragment:K0,alphatest_fragment:Q0,alphatest_pars_fragment:j0,aomap_fragment:tg,aomap_pars_fragment:eg,batching_pars_vertex:ig,batching_vertex:ng,begin_vertex:sg,beginnormal_vertex:rg,bsdfs:ag,iridescence_fragment:og,bumpmap_pars_fragment:lg,clipping_planes_fragment:cg,clipping_planes_pars_fragment:hg,clipping_planes_pars_vertex:ug,clipping_planes_vertex:dg,color_fragment:fg,color_pars_fragment:pg,color_pars_vertex:mg,color_vertex:gg,common:vg,defaultnormal_vertex:xg,displacementmap_pars_vertex:_g,displacementmap_vertex:yg,emissivemap_fragment:Mg,emissivemap_pars_fragment:Sg,colorspace_fragment:bg,colorspace_pars_fragment:wg,envmap_fragment:Tg,envmap_common_pars_fragment:Ag,envmap_pars_fragment:Eg,envmap_pars_vertex:Cg,envmap_physical_pars_fragment:zg,envmap_vertex:Rg,fog_vertex:Pg,fog_pars_vertex:Ig,fog_fragment:Lg,fog_pars_fragment:Dg,gradientmap_pars_fragment:Ng,lightmap_pars_fragment:Fg,lights_lambert_fragment:Ug,lights_lambert_pars_fragment:Og,lights_pars_begin:Bg,lights_toon_fragment:kg,lights_toon_pars_fragment:Gg,lights_phong_fragment:Vg,lights_phong_pars_fragment:Hg,lights_physical_fragment:Wg,lights_physical_pars_fragment:qg,lights_fragment_begin:Xg,lights_fragment_maps:Yg,lights_fragment_end:$g,lightprobes_pars_fragment:Zg,logdepthbuf_fragment:Jg,logdepthbuf_pars_fragment:Kg,logdepthbuf_pars_vertex:Qg,logdepthbuf_vertex:jg,map_fragment:tv,map_pars_fragment:ev,map_particle_fragment:iv,map_particle_pars_fragment:nv,metalnessmap_fragment:sv,metalnessmap_pars_fragment:rv,morphinstance_vertex:av,morphcolor_vertex:ov,morphnormal_vertex:lv,morphtarget_pars_vertex:cv,morphtarget_vertex:hv,normal_fragment_begin:uv,normal_fragment_maps:dv,normal_pars_fragment:fv,normal_pars_vertex:pv,normal_vertex:mv,normalmap_pars_fragment:gv,clearcoat_normal_fragment_begin:vv,clearcoat_normal_fragment_maps:xv,clearcoat_pars_fragment:_v,iridescence_pars_fragment:yv,opaque_fragment:Mv,packing:Sv,premultiplied_alpha_fragment:bv,project_vertex:wv,dithering_fragment:Tv,dithering_pars_fragment:Av,roughnessmap_fragment:Ev,roughnessmap_pars_fragment:Cv,shadowmap_pars_fragment:Rv,shadowmap_pars_vertex:Pv,shadowmap_vertex:Iv,shadowmask_pars_fragment:Lv,skinbase_vertex:Dv,skinning_pars_vertex:Nv,skinning_vertex:Fv,skinnormal_vertex:Uv,specularmap_fragment:Ov,specularmap_pars_fragment:Bv,tonemapping_fragment:zv,tonemapping_pars_fragment:kv,transmission_fragment:Gv,transmission_pars_fragment:Vv,uv_pars_fragment:Hv,uv_pars_vertex:Wv,uv_vertex:qv,worldpos_vertex:Xv,background_vert:Yv,background_frag:$v,backgroundCube_vert:Zv,backgroundCube_frag:Jv,cube_vert:Kv,cube_frag:Qv,depth_vert:jv,depth_frag:tx,distance_vert:ex,distance_frag:ix,equirect_vert:nx,equirect_frag:sx,linedashed_vert:rx,linedashed_frag:ax,meshbasic_vert:ox,meshbasic_frag:lx,meshlambert_vert:cx,meshlambert_frag:hx,meshmatcap_vert:ux,meshmatcap_frag:dx,meshnormal_vert:fx,meshnormal_frag:px,meshphong_vert:mx,meshphong_frag:gx,meshphysical_vert:vx,meshphysical_frag:xx,meshtoon_vert:_x,meshtoon_frag:yx,points_vert:Mx,points_frag:Sx,shadow_vert:bx,shadow_frag:wx,sprite_vert:Tx,sprite_frag:Ax},lo=class extends Ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Ia(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ci(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gi,blending:js});r.uniforms.tEquirect.value=e;let a=new Xt(n,r),o=e.minFilter;return e.minFilter===Ri&&(e.minFilter=We),new qr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Rc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new qr(1,10,null),this._boxMesh=new Xt(new ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===es||t.mapping===bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=lp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=op(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=op(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Pc(s,t,e){return new lo(s,{minFilter:Ri,generateMipmaps:t,type:Pi,colorSpace:ba,depthBuffer:e})}function Zr(s,t,e){return new be({name:s,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:gi,blending:js,depthTest:!1,depthWrite:!1})}function op(s){return Zr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lp(s){return Zr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ex=256,cp=256,Cx=512,zu=class{constructor(t){this._cubeMapGenerator=new Rc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Tc(6/r),16),Ex),o=Math.min(2*a,cp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Pc(a,!1,!1),i.texture.minFilter=We);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Rx());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===es||t.mapping===bs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Tc(n),cp),Cx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Pc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Rx(){return Zr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ft={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Vn={basic:{uniforms:wi([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:wi([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:wi([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:wi([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:wi([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new $t(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:wi([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:wi([Ft.points,Ft.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:wi([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:wi([Ft.common,Ft.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:wi([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:wi([Ft.sprite,Ft.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:wi([Ft.common,Ft.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:wi([Ft.lights,Ft.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Vn.physical={uniforms:wi([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Ec={r:0,b:0,g:0},Px=new ee,Rp=new ne;Rp.set(-1,0,0,0,1,0,0,0,1);function Ix(s,t,e,i,n,r){let a=new $t(0),o=n===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function _(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let v=M.mapping;(v===es||v===bs||v===Ja||v===Ka)&&y.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(y):M=t.get(M)}return M}function g(y){let M=y.background,v=f.get(y);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(y,v));let w=y.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==w){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new zu(s)),v.renderTarget=p.fromTexture(M,w,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=w}return v.renderTarget.texture}function m(y){let M=!1,v=_(y);v===null?b(a,o):v&&v.isColor&&(b(v,1),M=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(y,M){let v=_(M);v&&v.isCubeTexture?(c===void 0&&(c=new Xt(new ci(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:ir(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Px.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rp),c.material.toneMapped=ve.getTransfer(v.colorSpace)!==Te,(h!==v||d!==v.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Xt(new ti(2,2),new be({name:"BackgroundMaterial",uniforms:ir(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ve.getTransfer(v.colorSpace)!==Te,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function b(y,M){y.getRGB(Ec,Du(s)),e.buffers.color.setClear(Ec.r,Ec.g,Ec.b,M,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),o=M,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,b(a,o)},render:m,addToRenderList:x,dispose:S}}function Lx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,a=!1;function o(L,N,D,O,k){let V=!1,G=d(L,O,D,N);r!==G&&(r=G,c(r.object)),V=f(L,O,D,k),V&&p(L,O,D,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,S(L,N,D,O),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function d(L,N,D,O){let k=O.wireframe===!0,V=i[N.id];V===void 0&&(V={},i[N.id]=V);let G=L.isInstancedMesh===!0?L.id:0,Y=V[G];Y===void 0&&(Y={},V[G]=Y);let q=Y[D.id];q===void 0&&(q={},Y[D.id]=q);let et=q[k];return et===void 0&&(et=u(l()),q[k]=et),et}function u(L){let N=[],D=[],O=[];for(let k=0;k<e;k++)N[k]=0,D[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:O,object:L,attributes:{},index:null}}function f(L,N,D,O){let k=r.attributes,V=N.attributes,G=0,Y=D.getAttributes();for(let q in Y)if(Y[q].location>=0){let H=k[q],lt=V[q];if(lt===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(lt=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(lt=L.instanceColor)),H===void 0||H.attribute!==lt||lt&&H.data!==lt.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function p(L,N,D,O){let k={},V=N.attributes,G=0,Y=D.getAttributes();for(let q in Y)if(Y[q].location>=0){let H=V[q];H===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(H=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(H=L.instanceColor));let lt={};lt.attribute=H,H&&H.data&&(lt.data=H.data),k[q]=lt,G++}r.attributes=k,r.attributesNum=G,r.index=O}function _(){let L=r.newAttributes;for(let N=0,D=L.length;N<D;N++)L[N]=0}function g(L){m(L,0)}function m(L,N){let D=r.newAttributes,O=r.enabledAttributes,k=r.attributeDivisors;D[L]=1,O[L]===0&&(s.enableVertexAttribArray(L),O[L]=1),k[L]!==N&&(s.vertexAttribDivisor(L,N),k[L]=N)}function x(){let L=r.newAttributes,N=r.enabledAttributes;for(let D=0,O=N.length;D<O;D++)N[D]!==L[D]&&(s.disableVertexAttribArray(D),N[D]=0)}function b(L,N,D,O,k,V,G){G===!0?s.vertexAttribIPointer(L,N,D,k,V):s.vertexAttribPointer(L,N,D,O,k,V)}function S(L,N,D,O){_();let k=O.attributes,V=D.getAttributes(),G=N.defaultAttributeValues;for(let Y in V){let q=V[Y];if(q.location>=0){let et=k[Y];if(et===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(et=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(et=L.instanceColor)),et!==void 0){let H=et.normalized,lt=et.itemSize,bt=t.get(et);if(bt===void 0)continue;let $=bt.buffer,Z=bt.type,J=bt.bytesPerElement,tt=Z===s.INT||Z===s.UNSIGNED_INT||et.gpuType===Hl;if(et.isInterleavedBufferAttribute){let A=et.data,U=A.isInterleavedBuffer===!0?A.stride:A.itemSize,it=et.offset;if(A.isInstancedInterleavedBuffer||A.isInstancedBufferAttribute){for(let st=0;st<q.locationSize;st++)m(q.location+st,A.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=A.meshPerAttribute*A.count)}else for(let st=0;st<q.locationSize;st++)g(q.location+st);s.bindBuffer(s.ARRAY_BUFFER,$);for(let st=0;st<q.locationSize;st++)b(q.location+st,lt/q.locationSize,Z,H,U*J,(it+lt/q.locationSize*st)*J,tt)}else{if(et.isInstancedBufferAttribute){for(let A=0;A<q.locationSize;A++)m(q.location+A,et.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let A=0;A<q.locationSize;A++)g(q.location+A);s.bindBuffer(s.ARRAY_BUFFER,$);for(let A=0;A<q.locationSize;A++)b(q.location+A,lt/q.locationSize,Z,H,lt*J,lt/q.locationSize*A*J,tt)}}else if(G!==void 0){let H=G[Y];if(H!==void 0)switch(H.length){case 2:s.vertexAttrib2fv(q.location,H);break;case 3:s.vertexAttrib3fv(q.location,H);break;case 4:s.vertexAttrib4fv(q.location,H);break;default:s.vertexAttrib1fv(q.location,H)}}}}x()}function y(){R();for(let L in i){let N=i[L];for(let D in N){let O=N[D];for(let k in O){let V=O[k];for(let G in V)h(V[G].object),delete V[G];delete O[k]}}delete i[L]}}function M(L){if(i[L.id]===void 0)return;let N=i[L.id];for(let D in N){let O=N[D];for(let k in O){let V=O[k];for(let G in V)h(V[G].object),delete V[G];delete O[k]}}delete i[L.id]}function v(L){for(let N in i){let D=i[N];for(let O in D){let k=D[O];if(k[L.id]===void 0)continue;let V=k[L.id];for(let G in V)h(V[G].object),delete V[G];delete k[L.id]}}}function w(L){for(let N in i){let D=i[N],O=L.isInstancedMesh===!0?L.id:0,k=D[O];if(k!==void 0){for(let V in k){let G=k[V];for(let Y in G)h(G[Y].object),delete G[Y];delete k[V]}delete D[O],Object.keys(D).length===0&&delete i[N]}}}function R(){C(),a=!0,r!==n&&(r=n,c(r.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:C,dispose:y,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function Dx(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Nx(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(v){return!(v!==$i&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let w=v===Pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==bi&&v!==vi&&!w&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(te("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:S,maxSamples:y,samples:M}}function Fx(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Wi,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!n||p===null||p.length===0||r&&!g)r?h(null):c();else{let x=r?0:i,b=x*4,S=m.clippingState||null;l.value=S,S=h(p,u,b,f);for(let y=0;y!==b;++y)S[y]=e[y];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=f+_*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,S=f;b!==_;++b,S+=4)a.copy(d[b]).applyMatrix4(x,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var hp=256,Ux=3,Ox=20,Pp=256,Ip=16,Bx=3,zx=new I,kx=new $t,$r=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Rc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=zx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(kx));let g=new qr(i,n,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(hp,Tc(t))}_fromTexture(t,e){t.mapping===es||t.mapping===bs?this._setSize(t.image.length===0?hp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Pc(t,!1,!1),i=Math.log2(t)-Ux;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Pc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Gx(),this._integrationMaterial=Vx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ip);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-Bx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Pp*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Hx());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Gx(){return Zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pp}u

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
	`)}function Vx(){return Zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ip}},`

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
	`)}function Hx(){return Zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ox}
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
	`)}function Wx(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ja||f===Ka)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new lo(p.height);return _.fromEquirectangularTexture(s,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Ja||f===Ka,_=f===es||f===bs;if(p||_){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new $r(s)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let x=u.image;return p&&x&&x.height>0||_&&x&&l(x)?(i===null&&(i=new $r(s)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Ja?u.mapping=es:f===Ka&&(u.mapping=bs),u}function l(u){let f=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function qx(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&tn("WebGLRenderer: "+i+" extension not supported."),n}}}function Xx(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return n[_.id]!==void 0||(_.addEventListener("dispose",o),n[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)t.update(_[g],s.ARRAY_BUFFER)}function d(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let x=_!==null?_.count:g.count-1,b=g.count>=65535?Br:Or,S=new b(Math.ceil(x/3)*6,1),y=S.array;if(_!==null){let v=_.array;m=_.version;for(let w=0,R=0;w<x;w+=3){let C=v[w+0],L=v[w+1],N=v[w+2];y[R++]=C,y[R++]=L,y[R++]=L,y[R++]=N,y[R++]=N,y[R++]=C}}else{m=g.version;for(let v=0,w=0;v<x;v+=3){let R=v+0,C=v+1,L=v+2;y[w++]=R,y[w++]=C,y[w++]=C,y[w++]=L,y[w++]=L,y[w++]=R}}S.version=m;let M=r.get(p);M&&t.remove(M),r.set(p,S)}function u(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in n){let _=n[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Yx(s,t,e){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let _=0;for(let g=0;g<f;g++)_+=u[g];e.update(_,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $x(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Zx(s,t,e){let i=new WeakMap,n=new xe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let R=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let S=o.attributes.position.count*b,y=1;S>t.maxTextureSize&&(y=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let M=new Float32Array(S*y*4*d),v=new qs(M,S,y,d);v.type=vi,v.needsUpdate=!0;let w=b*4;for(let C=0;C<d;C++){let L=g[C],N=m[C],D=x[C],O=S*y*4*C;for(let k=0;k<L.count;k++){let V=k*w;f===!0&&(n.fromBufferAttribute(L,k),M[O+V+0]=n.x,M[O+V+1]=n.y,M[O+V+2]=n.z,M[O+V+3]=0),p===!0&&(n.fromBufferAttribute(N,k),M[O+V+4]=n.x,M[O+V+5]=n.y,M[O+V+6]=n.z,M[O+V+7]=0),_===!0&&(n.fromBufferAttribute(D,k),M[O+V+8]=n.x,M[O+V+9]=n.y,M[O+V+10]=n.z,M[O+V+11]=D.itemSize===4?n.w:1)}}u={count:d,texture:v,size:new ct(S,y)},i.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Jx(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Kx={[fu]:"LINEAR_TONE_MAPPING",[pu]:"REINHARD_TONE_MAPPING",[mu]:"CINEON_TONE_MAPPING",[gu]:"ACES_FILMIC_TONE_MAPPING",[xu]:"AGX_TONE_MAPPING",[_u]:"NEUTRAL_TONE_MAPPING",[vu]:"CUSTOM_TONE_MAPPING"};function Qx(s,t,e,i,n,r){let a=new Ge(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ye;h.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let d=new El({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Xt(h,d),f=new An(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,x=null,b=[],S=!1,y=performance.now();this.setSize=function(M,v){a.setSize(M,v),o!==null&&o.setSize(M,v),l!==null&&l.setSize(M,v);for(let w=0;w<b.length;w++){let R=b[w];R.setSize&&R.setSize(M,v)}},this.setEffects=function(M){b=M,S=b.length>0&&b[0].isRenderPass===!0;let v=a.width,w=a.height;b.length>0&&o===null&&(o=new Ge(v,w,{type:Pi,depthBuffer:!1,stencilBuffer:!1}),l=new Ge(v,w,{type:Pi,depthBuffer:!1,stencilBuffer:!1}));let R=n===!0&&b.some(C=>C.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new wn(v,w),r===!0&&(c.format=kn,c.type=er)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let C=0;C<b.length;C++){let L=b[C];L.setSize&&L.setSize(v,w),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(M,v){if(g||M.toneMapping===zi&&b.length===0)return!1;if(x=v,v!==null){let w=v.width,R=v.height;(a.width!==w||a.height!==R)&&this.setSize(w,R)}return S===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=zi,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=m,g=!0;let v=performance.now(),w=(v-y)/1e3;y=v;let R=a,C=o;for(let L=0;L<b.length;L++){let N=b[L];N.enabled!==!1&&(N.render(M,C,R,w),N.needsSwap!==!1&&(R=C,C=C===o?l:o))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,d.defines={},ve.getTransfer(p)===Te&&(d.defines.SRGB_TRANSFER="");let L=Kx[_];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(x),M.render(u,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Lp=new di,Dp=new wn(1,1),Np=new La(1),Fp=new qs,Up=new xl,Op=new Ia,up=[],dp=[],fp=new Float32Array(16),pp=new Float32Array(9),mp=new Float32Array(4);function Jr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=up[n];if(r===void 0&&(r=new Float32Array(n),up[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ri(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ai(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Lc(s,t){let e=dp[t];e===void 0&&(e=new Int32Array(t),dp[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function jx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function t1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ri(e,t))return;s.uniform2fv(this.addr,t),ai(e,t)}}function e1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ri(e,t))return;s.uniform3fv(this.addr,t),ai(e,t)}}function i1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ri(e,t))return;s.uniform4fv(this.addr,t),ai(e,t)}}function n1(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ri(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ai(e,t)}else{if(ri(e,i))return;mp.set(i),s.uniformMatrix2fv(this.addr,!1,mp),ai(e,i)}}function s1(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ri(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ai(e,t)}else{if(ri(e,i))return;pp.set(i),s.uniformMatrix3fv(this.addr,!1,pp),ai(e,i)}}function r1(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ri(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ai(e,t)}else{if(ri(e,i))return;fp.set(i),s.uniformMatrix4fv(this.addr,!1,fp),ai(e,i)}}function a1(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function o1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ri(e,t))return;s.uniform2iv(this.addr,t),ai(e,t)}}function l1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ri(e,t))return;s.uniform3iv(this.addr,t),ai(e,t)}}function c1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ri(e,t))return;s.uniform4iv(this.addr,t),ai(e,t)}}function h1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function u1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ri(e,t))return;s.uniform2uiv(this.addr,t),ai(e,t)}}function d1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ri(e,t))return;s.uniform3uiv(this.addr,t),ai(e,t)}}function f1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ri(e,t))return;s.uniform4uiv(this.addr,t),ai(e,t)}}function Dc(s){return s.version===0&&(s.compareFunction=Ru,s.needsUpdate=!0),s}function p1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Dc(Dp):r=Lp,e.setTexture2D(t||r,n)}function m1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Up,n)}function g1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Dc(Np):r=Op,e.setTextureCube(t||r,n)}function v1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Fp,n)}function x1(s){switch(s){case 5126:return jx;case 35664:return t1;case 35665:return e1;case 35666:return i1;case 35674:return n1;case 35675:return s1;case 35676:return r1;case 5124:case 35670:return a1;case 35667:case 35671:return o1;case 35668:case 35672:return l1;case 35669:case 35673:return c1;case 5125:return h1;case 36294:return u1;case 36295:return d1;case 36296:return f1;case 35678:case 36198:case 36298:case 36306:case 35682:return p1;case 35679:case 36299:case 36307:return m1;case 35680:case 36300:case 36308:case 36293:return g1;case 36289:case 36303:case 36311:case 36292:return v1}}function _1(s,t){s.uniform1fv(this.addr,t)}function y1(s,t){let e=Jr(t,this.size,2);s.uniform2fv(this.addr,e)}function M1(s,t){let e=Jr(t,this.size,3);s.uniform3fv(this.addr,e)}function S1(s,t){let e=Jr(t,this.size,4);s.uniform4fv(this.addr,e)}function b1(s,t){let e=Jr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function w1(s,t){let e=Jr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function T1(s,t){let e=Jr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function A1(s,t){s.uniform1iv(this.addr,t)}function E1(s,t){s.uniform2iv(this.addr,t)}function C1(s,t){s.uniform3iv(this.addr,t)}function R1(s,t){s.uniform4iv(this.addr,t)}function P1(s,t){s.uniform1uiv(this.addr,t)}function I1(s,t){s.uniform2uiv(this.addr,t)}function L1(s,t){s.uniform3uiv(this.addr,t)}function D1(s,t){s.uniform4uiv(this.addr,t)}function N1(s,t,e){let i=this.cache,n=t.length,r=Lc(e,n);ri(i,r)||(s.uniform1iv(this.addr,r),ai(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Dc(Dp):a=Lp;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function F1(s,t,e){let i=this.cache,n=t.length,r=Lc(e,n);ri(i,r)||(s.uniform1iv(this.addr,r),ai(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Up,r[a])}function U1(s,t,e){let i=this.cache,n=t.length,r=Lc(e,n);ri(i,r)||(s.uniform1iv(this.addr,r),ai(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Dc(Np):a=Op;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function O1(s,t,e){let i=this.cache,n=t.length,r=Lc(e,n);ri(i,r)||(s.uniform1iv(this.addr,r),ai(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Fp,r[a])}function B1(s){switch(s){case 5126:return _1;case 35664:return y1;case 35665:return M1;case 35666:return S1;case 35674:return b1;case 35675:return w1;case 35676:return T1;case 5124:case 35670:return A1;case 35667:case 35671:return E1;case 35668:case 35672:return C1;case 35669:case 35673:return R1;case 5125:return P1;case 36294:return I1;case 36295:return L1;case 36296:return D1;case 35678:case 36198:case 36298:case 36306:case 35682:return N1;case 35679:case 36299:case 36307:return F1;case 35680:case 36300:case 36308:case 36293:return U1;case 36289:case 36303:case 36311:case 36292:return O1}}var ku=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=x1(e.type)}},Gu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=B1(e.type)}},Vu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Ou=/(\w+)(\])?(\[|\.)?/g;function gp(s,t){s.seq.push(t),s.map[t.id]=t}function z1(s,t,e){let i=s.name,n=i.length;for(Ou.lastIndex=0;;){let r=Ou.exec(i),a=Ou.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){gp(e,c===void 0?new ku(o,s,t):new Gu(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Vu(o),gp(e,d)),e=d}}}var Yr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);z1(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function vp(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var k1=37297,G1=0;function V1(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var xp=new ne;function H1(s){ve._getMatrix(xp,ve.workingColorSpace,s);let t=`mat3( ${xp.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(s)){case wa:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function _p(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+V1(s.getShaderSource(t),o)}else return r}function W1(s,t){let e=H1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var q1={[fu]:"Linear",[pu]:"Reinhard",[mu]:"Cineon",[gu]:"ACESFilmic",[xu]:"AgX",[_u]:"Neutral",[vu]:"Custom"};function X1(s,t){let e=q1[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Cc=new I;function Y1(){ve.getLuminanceCoefficients(Cc);let s=Cc.x.toFixed(4),t=Cc.y.toFixed(4),e=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function Z1(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function J1(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function oo(s){return s!==""}function yp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Mp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var K1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hu(s){return s.replace(K1,Q1)}function Q1(s,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hu(e)}var j1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sp(s){return s.replace(j1,t_)}function t_(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function bp(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var e_={[Qs]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};function i_(s){return e_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var n_={[bs]:"ENVMAP_MODE_REFRACTION"};function s_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":n_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var r_={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[Ff]:"ENVMAP_BLENDING_MIX",[Uf]:"ENVMAP_BLENDING_ADD"};function a_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":r_[s.combine]||"ENVMAP_BLENDING_NONE"}function o_(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=i_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=s_(e),d=a_(e),u=$1(e),f=Z1(r),p=n.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(oo).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(oo).join(`
`),g.length>0&&(g+=`
`)):(_=[bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),g=[bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?re.tonemapping_pars_fragment:"",e.toneMapping!==zi?X1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,W1("linearToOutputTexel",e.outputColorSpace),Y1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oo).join(`
`)),a=Hu(a),a=yp(a,e),a=Mp(a,e),o=Hu(o),o=yp(o,e),o=Mp(o,e),a=Sp(a),o=Sp(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+_+a,b=m+g+o,S=vp(n,n.VERTEX_SHADER,x),y=vp(n,n.FRAGMENT_SHADER,b);n.attachShader(p,S),n.attachShader(p,y),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function M(C){if(s.debug.checkShaderErrors){let L=n.getProgramInfoLog(p)||"",N=n.getShaderInfoLog(S)||"",D=n.getShaderInfoLog(y)||"",O=L.trim(),k=N.trim(),V=D.trim(),G=!0,Y=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,S,y);else{let q=_p(n,S,"vertex"),et=_p(n,y,"fragment");Jt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+q+`
`+et)}else O!==""?te("WebGLProgram: Program Info Log:",O):(k===""||V==="")&&(Y=!1);Y&&(C.diagnostics={runnable:G,programLog:O,vertexShader:{log:k,prefix:_},fragmentShader:{log:V,prefix:g}})}n.deleteShader(S),n.deleteShader(y),v=new Yr(n,p),w=J1(n,p)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(p,k1)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=G1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=y,this}var l_=0,Wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new qu(t),e.set(t,i)),i}},qu=class{constructor(t){this.id=l_++,this.code=t,this.usedTimes=0}};function c_(s){return s===As||s===io||s===no}function h_(s,t,e,i,n,r){let a=new Ca,o=new Wu,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,w,R,C,L,N){let D=C.fog,O=L.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=t.get(v.envMap||k,V),Y=u[v.type],q=i.precision;v.precision!==null&&(q=i.getMaxPrecision(v.precision),q!==v.precision&&te("WebGLProgram.getParameters:",v.precision,"not supported, using",q,"instead."));let et=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,H=et!==void 0?et.length:0,lt=0;O.morphAttributes.position!==void 0&&(lt=1),O.morphAttributes.normal!==void 0&&(lt=2),O.morphAttributes.color!==void 0&&(lt=3);let bt,$,Z,J;if(Y){let Nt=Vn[Y];bt=Nt.vertexShader,$=Nt.fragmentShader}else{bt=v.vertexShader,$=v.fragmentShader;let Nt=o.getVertexShaderStage(v),ce=o.getFragmentShaderStage(v);o.update(v,Nt,ce),Z=Nt.id,J=ce.id}let tt=s.getRenderTarget(),A=s.state.buffers.depth.getReversed(),U=L.isInstancedMesh===!0,it=L.isBatchedMesh===!0,st=!!v.map,It=!!v.matcap,Lt=!!G,Q=Lt&&G.isPMREMTexture===!0,gt=!!v.aoMap,ut=!!v.lightMap,Pt=!!v.bumpMap&&v.wireframe===!1,_t=!!v.normalMap,Zt=!!v.displacementMap,zt=!!v.emissiveMap,ae=!!v.metalnessMap,de=!!v.roughnessMap,_e=v.anisotropy>0,B=v.clearcoat>0,ke=v.diffuseRoughness>0,le=v.dispersion>0,Ee=v.retroreflectivity>0,Mt=v.iridescence>0,Ve=v.sheen>0,qt=v.transmission>0,Kt=_e&&!!v.anisotropyMap,P=B&&!!v.clearcoatMap,T=B&&!!v.clearcoatNormalMap,W=B&&!!v.clearcoatRoughnessMap,dt=ke&&!!v.diffuseRoughnessMap,ot=Mt&&!!v.iridescenceMap,St=Mt&&!!v.iridescenceThicknessMap,At=Ve&&!!v.sheenColorMap,rt=Ve&&!!v.sheenRoughnessMap,at=!!v.specularMap,wt=!!v.specularColorMap,kt=!!v.specularIntensityMap,F=qt&&!!v.transmissionMap,nt=qt&&!!v.thicknessMap,ft=!!v.gradientMap,yt=!!v.alphaMap,Rt=v.alphaTest>0,Dt=!!v.alphaHash,jt=!!v.extensions,pt=zi;v.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(pt=s.toneMapping);let oe=Q?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Wt={shaderID:Y,shaderType:v.type,shaderName:v.name,vertexShader:bt,fragmentShader:$,defines:v.defines,customVertexShaderID:Z,customFragmentShaderID:J,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:q,batching:it,batchingColor:it&&L._colorsTexture!==null,instancing:U,instancingColor:U&&L.instanceColor!==null,instancingMorph:U&&L.morphTexture!==null,outputColorSpace:tt===null?s.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:st,matcap:It,envMap:Lt,envMapMode:Lt&&G.mapping,envMapPMREM:Q,envMapMaxLod:Q?oe.length-1:null,envMapSize:Q?oe[0].width:null,aoMap:gt,lightMap:ut,bumpMap:Pt,normalMap:_t,displacementMap:Zt,emissiveMap:zt,normalMapObjectSpace:_t&&v.normalMapType===zf,normalMapTangentSpace:_t&&v.normalMapType===so,packedNormalMap:_t&&v.normalMapType===so&&c_(v.normalMap.format),metalnessMap:ae,roughnessMap:de,anisotropy:_e,anisotropyMap:Kt,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:ke,diffuseRoughnessMap:dt,dispersion:le,retroreflection:Ee,iridescence:Mt,iridescenceMap:ot,iridescenceThicknessMap:St,sheen:Ve,sheenColorMap:At,sheenRoughnessMap:rt,specularMap:at,specularColorMap:wt,specularIntensityMap:kt,transmission:qt,transmissionMap:F,thicknessMap:nt,gradientMap:ft,opaque:v.transparent===!1&&v.blending===Ss&&v.alphaToCoverage===!1,alphaMap:yt,alphaTest:Rt,alphaHash:Dt,combine:v.combine,mapUv:st&&f(v.map.channel),aoMapUv:gt&&f(v.aoMap.channel),lightMapUv:ut&&f(v.lightMap.channel),bumpMapUv:Pt&&f(v.bumpMap.channel),normalMapUv:_t&&f(v.normalMap.channel),displacementMapUv:Zt&&f(v.displacementMap.channel),emissiveMapUv:zt&&f(v.emissiveMap.channel),metalnessMapUv:ae&&f(v.metalnessMap.channel),roughnessMapUv:de&&f(v.roughnessMap.channel),anisotropyMapUv:Kt&&f(v.anisotropyMap.channel),clearcoatMapUv:P&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:St&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:At&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:rt&&f(v.sheenRoughnessMap.channel),specularMapUv:at&&f(v.specularMap.channel),specularColorMapUv:wt&&f(v.specularColorMap.channel),specularIntensityMapUv:kt&&f(v.specularIntensityMap.channel),transmissionMapUv:F&&f(v.transmissionMap.channel),thicknessMapUv:nt&&f(v.thicknessMap.channel),alphaMapUv:yt&&f(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(_t||_e),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(st||yt),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&_t===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:A,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:lt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:pt,decodeVideoTexture:st&&v.map.isVideoTexture===!0&&ve.getTransfer(v.map.colorSpace)===Te,decodeVideoTextureEmissive:zt&&v.emissiveMap.isVideoTexture===!0&&ve.getTransfer(v.emissiveMap.colorSpace)===Te,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===pe,flipSided:v.side===gi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:jt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&v.extensions.multiDraw===!0||it)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function _(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)w.push(R),w.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(g(w,v),m(w,v)),w.push(v.customProgramCacheKey),w.join()}function g(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function m(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let w=u[v.type],R;if(w){let C=Vn[w];R=sp.clone(C.uniforms)}else R=v.uniforms;return R}function b(v,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new o_(s,w,v,n),c.push(R),h.set(w,R)),R}function S(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function y(v){o.remove(v)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:b,releaseProgram:S,releaseShaderCache:y,programs:c,dispose:M}}function u_(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function d_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function wp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Tp(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,_,g,m){let x=s[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},s[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=p,x.materialVariant=a(u),x.groupOrder=_,x.renderOrder=u.renderOrder,x.z=g,x.group=m),t++,x}function l(u,f,p,_,g,m,x){x.reversedDepth===!0&&(g=-g);let b=o(u,f,p,_,g,m);p.transmission>0?i.push(b):p.transparent===!0?n.push(b):e.push(b)}function c(u,f,p,_,g,m){let x=o(u,f,p,_,g,m);p.transmission>0?i.unshift(x):p.transparent===!0?n.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||d_),i.length>1&&i.sort(f||wp),n.length>1&&n.sort(f||wp)}function d(){for(let u=t,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:d,sort:h}}function f_(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Tp,s.set(i,[a])):n>=r.length?(a=new Tp,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function p_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new $t};break;case"SpotLight":e={position:new I,direction:new I,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function m_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var g_=0;function v_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function x_(s){let t=new p_,e=m_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new I,r=new ee,a=new ee;function o(c){let h=0,d=0,u=0,f=0,p=0,_=0,g=0,m=0,x=0,b=0,S=0,y=0,M=0,v=0,w=0,R=0;c.sort(v_);for(let L=0,N=c.length;L<N;L++){let D=c[L],O=D.color,k=D.intensity,V=D.distance,G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===As?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=O.r*k,d+=O.g*k,u+=O.b*k;else if(D.isSunLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,et=e.get(D);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[p]=et,i.sunShadowMap[p]=G;let H=q.getViewportCount();for(let lt=0;lt<H;lt++)i.sunShadowMatrix[_+lt]=q.getMatrix(lt),i.sunShadowCascade[_+lt]=q._cascadeData[lt];_+=H,p++}i.sun[f]=Y,f++}else if(D.isDirectionalLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,et=e.get(D);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,i.directionalShadow[g]=et,i.directionalShadowMap[g]=G,i.directionalShadowMatrix[g]=D.shadow.matrix,y++}i.directional[g]=Y,g++}else if(D.isSpotLight){let Y=t.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(O).multiplyScalar(k),Y.distance=V,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,i.spot[x]=Y;let q=D.shadow;if(D.map&&(i.spotLightMap[w]=D.map,w++,q.updateMatrices(D),D.castShadow&&R++),i.spotLightMatrix[x]=q.matrix,D.castShadow){let et=e.get(D);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,i.spotShadow[x]=et,i.spotShadowMap[x]=G,v++}x++}else if(D.isRectAreaLight){let Y=t.get(D);Y.color.copy(O).multiplyScalar(k),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),i.rectArea[b]=Y,b++}else if(D.isPointLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let q=D.shadow,et=e.get(D);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,et.shadowCameraNear=q.camera.near,et.shadowCameraFar=q.camera.far,i.pointShadow[m]=et,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=D.shadow.matrix,M++}i.point[m]=Y,m++}else if(D.isHemisphereLight){let Y=t.get(D);Y.skyColor.copy(D.color).multiplyScalar(k),Y.groundColor.copy(D.groundColor).multiplyScalar(k),i.hemi[S]=Y,S++}}b>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ft.LTC_FLOAT_1,i.rectAreaLTC2=Ft.LTC_FLOAT_2):(i.rectAreaLTC1=Ft.LTC_HALF_1,i.rectAreaLTC2=Ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;(C.sunLength!==f||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==b||C.hemiLength!==S||C.numSunShadows!==p||C.numDirectionalShadows!==y||C.numPointShadows!==M||C.numSpotShadows!==v||C.numSpotMaps!==w)&&(i.sun.length=f,i.directional.length=g,i.spot.length=x,i.rectArea.length=b,i.point.length=m,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,C.sunLength=f,C.directionalLength=g,C.pointLength=m,C.spotLength=x,C.rectAreaLength=b,C.hemiLength=S,C.numSunShadows=p,C.numDirectionalShadows=y,C.numPointShadows=M,C.numSpotShadows=v,C.numSpotMaps=w,i.version=g_++)}function l(c,h){let d=0,u=0,f=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let x=0,b=c.length;x<b;x++){let S=c[x];if(S.isSunLight){let y=i.sun[d];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),d++}else if(S.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),u++}else if(S.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let y=i.rectArea[_];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Ap(s){let t=new x_(s),e=[],i=[],n=[];function r(d){h.camera=d,e.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function __(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Ap(s),t.set(n,[o])):r>=a.length?(o=new Ap(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M_=`uniform sampler2D shadow_pass;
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
}`,S_=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],b_=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Ep=new ee,ao=new I,Bu=new I;function w_(s,t,e){let i=new Oi,n=new ct,r=new ct,a=new xe,o=new Cl,l=new Rl,c={},h=e.maxTextureSize,d={[Ms]:gi,[gi]:Ms,[pe]:pe},u=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:y_,fragmentShader:M_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new ye;p.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Xt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qs;let m=this.type;this.render=function(M,v,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===gf&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qs);let R=s.getRenderTarget(),C=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),N=s.state;N.setBlending(js),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=m!==this.type;D&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(k=>k.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,k=M.length;O<k;O++){let V=M[O],G=V.shadow;if(G===void 0){te("WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let Y=G.getFrameExtents();n.multiply(Y),r.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/Y.x),n.x=r.x*Y.x,G.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/Y.y),n.y=r.y*Y.y,G.mapSize.y=r.y));let q=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Xr){if(V.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ge(n.x,n.y,{format:As,type:Pi,minFilter:We,magFilter:We,generateMipmaps:!1}),G.map.texture.name=V.name+".shadowMap",G.map.depthTexture=new wn(n.x,n.y,vi),G.map.depthTexture.name=V.name+".shadowMapDepth",G.map.depthTexture.format=nn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Oe,G.map.depthTexture.magFilter=Oe}else V.isPointLight?(G.map=new lo(n.x),G.map.depthTexture=new La(n.x,En)):(G.map=new Ge(n.x,n.y),G.map.depthTexture=new wn(n.x,n.y,En)),G.map.depthTexture.name=V.name+".shadowMap",G.map.depthTexture.format=nn,this.type===Qs?(G.map.depthTexture.compareFunction=q?Cu:ro,G.map.depthTexture.minFilter=We,G.map.depthTexture.magFilter=We):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Oe,G.map.depthTexture.magFilter=Oe);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);let et=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();V.isPointLight!==!0&&G.updateMatrices(V,w);let H=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let lt=0;lt<et;lt++){let bt=G.getCamera(lt);if(V.isPointLight){let $=G.camera,Z=G.matrix,J=V.distance||$.far;J!==$.far&&($.far=J,$.updateProjectionMatrix()),ao.setFromMatrixPosition(V.matrixWorld),$.position.copy(ao),Bu.copy($.position),Bu.add(S_[lt]),$.up.copy(b_[lt]),$.lookAt(Bu),$.updateMatrixWorld(),Z.makeTranslation(-ao.x,-ao.y,-ao.z),Ep.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Ep,$.coordinateSystem,$.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,lt),s.clear();else{lt===0&&(s.setRenderTarget(G.map),s.clear());let $=G.getViewport(lt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),N.viewport(a)}i=G.getFrustum(lt),S(v,w,bt,V,H,this.type)}G.isPointLightShadow!==!0&&this.type===Xr&&x(G,w),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(R,C,L)};function x(M,v){let w=t.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ge(n.x,n.y,{format:As,type:Pi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(v,null,w,u,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(v,null,w,f,_,null)}function b(M,v,w,R){let C=null,L=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)C=L;else if(C=w.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=C.uuid,D=v.uuid,O=c[N];O===void 0&&(O={},c[N]=O);let k=O[D];k===void 0&&(k=C.clone(),O[D]=k,v.addEventListener("dispose",y)),C=k}if(C.visible=v.visible,C.wireframe=v.wireframe,R===Xr?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:d[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let N=s.properties.get(C);N.light=w}return C}function S(M,v,w,R,C,L){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===Xr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let O=t.update(M),k=M.material;if(Array.isArray(k)){let V=O.groups;for(let G=0,Y=V.length;G<Y;G++){let q=V[G],et=k[q.materialIndex];if(et&&et.visible){let H=b(M,et,R,L);M.onBeforeShadow(s,M,v,w,O,H,q),s.renderBufferDirect(w,null,O,H,M,q),M.onAfterShadow(s,M,v,w,O,H,q)}}}else if(k.visible){let V=b(M,k,R,L);M.onBeforeShadow(s,M,v,w,O,V,null),s.renderBufferDirect(w,null,O,V,M,null),M.onAfterShadow(s,M,v,w,O,V,null)}}let D=M.children;for(let O=0,k=D.length;O<k;O++)S(D[O],v,w,R,C,L)}function y(M){M.target.removeEventListener("dispose",y);for(let w in c){let R=c[w],C=M.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function T_(s,t){function e(){let F=!1,nt=new xe,ft=null,yt=new xe(0,0,0,0);return{setMask:function(Rt){ft!==Rt&&!F&&(s.colorMask(Rt,Rt,Rt,Rt),ft=Rt)},setLocked:function(Rt){F=Rt},setClear:function(Rt,Dt,jt,pt,oe){oe===!0&&(Rt*=pt,Dt*=pt,jt*=pt),nt.set(Rt,Dt,jt,pt),yt.equals(nt)===!1&&(s.clearColor(Rt,Dt,jt,pt),yt.copy(nt))},reset:function(){F=!1,ft=null,yt.set(-1,0,0,0)}}}function i(){let F=!1,nt=!1,ft=null,yt=null,Rt=null;return{setReversed:function(Dt){if(nt!==Dt){let jt=t.get("EXT_clip_control");Dt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),nt=Dt;let pt=Rt;Rt=null,this.setClear(pt)}},getReversed:function(){return nt},setTest:function(Dt){Dt?A(s.DEPTH_TEST):U(s.DEPTH_TEST)},setMask:function(Dt){ft!==Dt&&!F&&(s.depthMask(Dt),ft=Dt)},setFunc:function(Dt){if(nt&&(Dt=Zf[Dt]),yt!==Dt){switch(Dt){case ol:s.depthFunc(s.NEVER);break;case ll:s.depthFunc(s.ALWAYS);break;case cl:s.depthFunc(s.LESS);break;case Ir:s.depthFunc(s.LEQUAL);break;case hl:s.depthFunc(s.EQUAL);break;case ul:s.depthFunc(s.GEQUAL);break;case dl:s.depthFunc(s.GREATER);break;case fl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}yt=Dt}},setLocked:function(Dt){F=Dt},setClear:function(Dt){Rt!==Dt&&(Rt=Dt,nt&&(Dt=1-Dt),s.clearDepth(Dt))},reset:function(){F=!1,ft=null,yt=null,Rt=null,nt=!1}}}function n(){let F=!1,nt=null,ft=null,yt=null,Rt=null,Dt=null,jt=null,pt=null,oe=null;return{setTest:function(Wt){F||(Wt?A(s.STENCIL_TEST):U(s.STENCIL_TEST))},setMask:function(Wt){nt!==Wt&&!F&&(s.stencilMask(Wt),nt=Wt)},setFunc:function(Wt,Nt,ce){(ft!==Wt||yt!==Nt||Rt!==ce)&&(s.stencilFunc(Wt,Nt,ce),ft=Wt,yt=Nt,Rt=ce)},setOp:function(Wt,Nt,ce){(Dt!==Wt||jt!==Nt||pt!==ce)&&(s.stencilOp(Wt,Nt,ce),Dt=Wt,jt=Nt,pt=ce)},setLocked:function(Wt){F=Wt},setClear:function(Wt){oe!==Wt&&(s.clearStencil(Wt),oe=Wt)},reset:function(){F=!1,nt=null,ft=null,yt=null,Rt=null,Dt=null,jt=null,pt=null,oe=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],_=null,g=!1,m=null,x=null,b=null,S=null,y=null,M=null,v=null,w=new $t(0,0,0),R=0,C=!1,L=null,N=null,D=null,O=null,k=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Y=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=Y>=1):q.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=Y>=2);let et=null,H={},lt=s.getParameter(s.SCISSOR_BOX),bt=s.getParameter(s.VIEWPORT),$=new xe().fromArray(lt),Z=new xe().fromArray(bt);function J(F,nt,ft,yt){let Rt=new Uint8Array(4),Dt=s.createTexture();s.bindTexture(F,Dt),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let jt=0;jt<ft;jt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(nt,0,s.RGBA,1,1,yt,0,s.RGBA,s.UNSIGNED_BYTE,Rt):s.texImage2D(nt+jt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Rt);return Dt}let tt={};tt[s.TEXTURE_2D]=J(s.TEXTURE_2D,s.TEXTURE_2D,1),tt[s.TEXTURE_CUBE_MAP]=J(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[s.TEXTURE_2D_ARRAY]=J(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),tt[s.TEXTURE_3D]=J(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),A(s.DEPTH_TEST),a.setFunc(Ir),_t(!1),Zt(lu),A(s.CULL_FACE),ut(js);function A(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function U(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function it(F,nt){return F===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===nt&&u[s.READ_FRAMEBUFFER]===nt?!1:(s.bindFramebuffer(s.FRAMEBUFFER,nt),u[s.DRAW_FRAMEBUFFER]=nt,u[s.READ_FRAMEBUFFER]=nt,!0):u[F]===nt?!1:(s.bindFramebuffer(F,nt),u[F]=nt,!0)}function st(F){return F===s.FRAMEBUFFER&&(F=s.DRAW_FRAMEBUFFER),u[F]||null}function It(F,nt){let ft=p,yt=!1;if(F){ft=f.get(nt),ft===void 0&&(ft=[],f.set(nt,ft));let Rt=F.textures;if(ft.length!==Rt.length||ft[0]!==s.COLOR_ATTACHMENT0){for(let Dt=0,jt=Rt.length;Dt<jt;Dt++)ft[Dt]=s.COLOR_ATTACHMENT0+Dt;ft.length=Rt.length,yt=!0}}else ft[0]!==s.BACK&&(ft[0]=s.BACK,yt=!0);yt&&s.drawBuffers(ft)}function Lt(F){return _!==F?(s.useProgram(F),_=F,!0):!1}let Q={[tr]:s.FUNC_ADD,[xf]:s.FUNC_SUBTRACT,[_f]:s.FUNC_REVERSE_SUBTRACT};Q[yf]=s.MIN,Q[Mf]=s.MAX;let gt={[Sf]:s.ZERO,[bf]:s.ONE,[wf]:s.SRC_COLOR,[uu]:s.SRC_ALPHA,[Pf]:s.SRC_ALPHA_SATURATE,[Cf]:s.DST_COLOR,[Af]:s.DST_ALPHA,[Tf]:s.ONE_MINUS_SRC_COLOR,[du]:s.ONE_MINUS_SRC_ALPHA,[Rf]:s.ONE_MINUS_DST_COLOR,[Ef]:s.ONE_MINUS_DST_ALPHA,[If]:s.CONSTANT_COLOR,[Lf]:s.ONE_MINUS_CONSTANT_COLOR,[Df]:s.CONSTANT_ALPHA,[Nf]:s.ONE_MINUS_CONSTANT_ALPHA};function ut(F,nt,ft,yt,Rt,Dt,jt,pt,oe,Wt){if(F===js){g===!0&&(U(s.BLEND),g=!1);return}if(g===!1&&(A(s.BLEND),g=!0),F!==vf){if(F!==m||Wt!==C){if((x!==tr||y!==tr)&&(s.blendEquation(s.FUNC_ADD),x=tr,y=tr),Wt)switch(F){case Ss:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case on:s.blendFunc(s.ONE,s.ONE);break;case cu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Jt("WebGLState: Invalid blending: ",F);break}else switch(F){case Ss:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case on:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case cu:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hu:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",F);break}b=null,S=null,M=null,v=null,w.set(0,0,0),R=0,m=F,C=Wt}return}Rt=Rt||nt,Dt=Dt||ft,jt=jt||yt,(nt!==x||Rt!==y)&&(s.blendEquationSeparate(Q[nt],Q[Rt]),x=nt,y=Rt),(ft!==b||yt!==S||Dt!==M||jt!==v)&&(s.blendFuncSeparate(gt[ft],gt[yt],gt[Dt],gt[jt]),b=ft,S=yt,M=Dt,v=jt),(pt.equals(w)===!1||oe!==R)&&(s.blendColor(pt.r,pt.g,pt.b,oe),w.copy(pt),R=oe),m=F,C=!1}function Pt(F,nt){F.side===pe?U(s.CULL_FACE):A(s.CULL_FACE);let ft=F.side===gi;nt&&(ft=!ft),_t(ft),F.blending===Ss&&F.transparent===!1?ut(js):ut(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let yt=F.stencilWrite;o.setTest(yt),yt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ae(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?A(s.SAMPLE_ALPHA_TO_COVERAGE):U(s.SAMPLE_ALPHA_TO_COVERAGE)}function _t(F){L!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),L=F)}function Zt(F){F!==pf?(A(s.CULL_FACE),F!==N&&(F===lu?s.cullFace(s.BACK):F===mf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):U(s.CULL_FACE),N=F}function zt(F){F!==D&&(G&&s.lineWidth(F),D=F)}function ae(F,nt,ft){F?(A(s.POLYGON_OFFSET_FILL),(O!==nt||k!==ft)&&(O=nt,k=ft,a.getReversed()&&(nt=-nt,ft=-ft),s.polygonOffset(nt,ft))):U(s.POLYGON_OFFSET_FILL)}function de(F){F?A(s.SCISSOR_TEST):U(s.SCISSOR_TEST)}function _e(F){F===void 0&&(F=s.TEXTURE0+V-1),et!==F&&(s.activeTexture(F),et=F)}function B(F,nt,ft){ft===void 0&&(et===null?ft=s.TEXTURE0+V-1:ft=et);let yt=H[ft];yt===void 0&&(yt={type:void 0,texture:void 0},H[ft]=yt),(yt.type!==F||yt.texture!==nt)&&(et!==ft&&(s.activeTexture(ft),et=ft),s.bindTexture(F,nt||tt[F]),yt.type=F,yt.texture=nt)}function ke(){let F=H[et];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function le(){try{s.compressedTexImage2D(...arguments)}catch(F){Jt("WebGLState:",F)}}function Ee(){try{s.compressedTexImage3D(...arguments)}catch(F){Jt("WebGLState:",F)}}function Mt(){try{s.texSubImage2D(...arguments)}catch(F){Jt("WebGLState:",F)}}function Ve(){try{s.texSubImage3D(...arguments)}catch(F){Jt("WebGLState:",F)}}function qt(){try{s.compressedTexSubImage2D(...arguments)}catch(F){Jt("WebGLState:",F)}}function Kt(){try{s.compressedTexSubImage3D(...arguments)}catch(F){Jt("WebGLState:",F)}}function P(){try{s.texStorage2D(...arguments)}catch(F){Jt("WebGLState:",F)}}function T(){try{s.texStorage3D(...arguments)}catch(F){Jt("WebGLState:",F)}}function W(){try{s.texImage2D(...arguments)}catch(F){Jt("WebGLState:",F)}}function dt(){try{s.texImage3D(...arguments)}catch(F){Jt("WebGLState:",F)}}function ot(F){return d[F]!==void 0?d[F]:s.getParameter(F)}function St(F,nt){d[F]!==nt&&(s.pixelStorei(F,nt),d[F]=nt)}function At(F){$.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),$.copy(F))}function rt(F){Z.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),Z.copy(F))}function at(F,nt){let ft=c.get(nt);ft===void 0&&(ft=new WeakMap,c.set(nt,ft));let yt=ft.get(F);yt===void 0&&(yt=s.getUniformBlockIndex(nt,F.name),s.uniformBlockBinding(nt,yt,yt),ft.set(F,yt))}function wt(F,nt,ft){let Rt=c.get(nt).get(F);l[Rt]!==ft&&(s.bindBufferBase(s.UNIFORM_BUFFER,Rt,ft),l[Rt]=ft)}function kt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},et=null,H={},u={},l={},f=new WeakMap,p=[],_=null,g=!1,m=null,x=null,b=null,S=null,y=null,M=null,v=null,w=new $t(0,0,0),R=0,C=!1,L=null,N=null,D=null,O=null,k=null,$.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:A,disable:U,bindFramebuffer:it,getBoundFramebuffer:st,drawBuffers:It,useProgram:Lt,setBlending:ut,setMaterial:Pt,setFlipSided:_t,setCullFace:Zt,setLineWidth:zt,setPolygonOffset:ae,setScissorTest:de,activeTexture:_e,bindTexture:B,unbindTexture:ke,compressedTexImage2D:le,compressedTexImage3D:Ee,texImage2D:W,texImage3D:dt,pixelStorei:St,getParameter:ot,updateUBOMapping:at,uniformBlockBinding:wt,texStorage2D:P,texStorage3D:T,texSubImage2D:Mt,texSubImage3D:Ve,compressedTexSubImage2D:qt,compressedTexSubImage3D:Kt,scissor:At,viewport:rt,reset:kt}}function A_(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,_=new FinalizationRegistry(P=>p.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return g?new OffscreenCanvas(P,T):Ta("canvas")}function x(P,T,W){let dt=1,ot=Kt(P);if((ot.width>W||ot.height>W)&&(dt=W/Math.max(ot.width,ot.height)),dt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let St=Math.floor(dt*ot.width),At=Math.floor(dt*ot.height);u===void 0&&(u=m(St,At));let rt=T?m(St,At):u;return rt.width=St,rt.height=At,rt.getContext("2d").drawImage(P,0,0,St,At),te("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+St+"x"+At+")."),rt}else return"data"in P&&te("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),P;return P}function b(P){return P.type===vi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function S(P){s.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(P,T,W,dt,ot,St=!1){if(P!==null){if(s[P]!==void 0)return s[P];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let At;dt&&(At=t.get("EXT_texture_norm16"),At||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=T;if(T===s.RED&&(W===s.FLOAT&&(rt=s.R32F),W===s.HALF_FLOAT&&(rt=s.R16F),W===s.UNSIGNED_BYTE&&(rt=s.R8),W===s.UNSIGNED_SHORT&&At&&(rt=At.R16_EXT),W===s.SHORT&&At&&(rt=At.R16_SNORM_EXT)),T===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(rt=s.R8UI),W===s.UNSIGNED_SHORT&&(rt=s.R16UI),W===s.UNSIGNED_INT&&(rt=s.R32UI),W===s.BYTE&&(rt=s.R8I),W===s.SHORT&&(rt=s.R16I),W===s.INT&&(rt=s.R32I)),T===s.RG&&(W===s.FLOAT&&(rt=s.RG32F),W===s.HALF_FLOAT&&(rt=s.RG16F),W===s.UNSIGNED_BYTE&&(rt=s.RG8),W===s.UNSIGNED_SHORT&&At&&(rt=At.RG16_EXT),W===s.SHORT&&At&&(rt=At.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(rt=s.RG8UI),W===s.UNSIGNED_SHORT&&(rt=s.RG16UI),W===s.UNSIGNED_INT&&(rt=s.RG32UI),W===s.BYTE&&(rt=s.RG8I),W===s.SHORT&&(rt=s.RG16I),W===s.INT&&(rt=s.RG32I)),T===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(rt=s.RGB8UI),W===s.UNSIGNED_SHORT&&(rt=s.RGB16UI),W===s.UNSIGNED_INT&&(rt=s.RGB32UI),W===s.BYTE&&(rt=s.RGB8I),W===s.SHORT&&(rt=s.RGB16I),W===s.INT&&(rt=s.RGB32I)),T===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(rt=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(rt=s.RGBA16UI),W===s.UNSIGNED_INT&&(rt=s.RGBA32UI),W===s.BYTE&&(rt=s.RGBA8I),W===s.SHORT&&(rt=s.RGBA16I),W===s.INT&&(rt=s.RGBA32I)),T===s.RGB&&(W===s.UNSIGNED_SHORT&&At&&(rt=At.RGB16_EXT),W===s.SHORT&&At&&(rt=At.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(rt=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(rt=s.R11F_G11F_B10F)),T===s.RGBA){let at=St?wa:ve.getTransfer(ot);W===s.FLOAT&&(rt=s.RGBA32F),W===s.HALF_FLOAT&&(rt=s.RGBA16F),W===s.UNSIGNED_BYTE&&(rt=at===Te?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&At&&(rt=At.RGBA16_EXT),W===s.SHORT&&At&&(rt=At.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(rt=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(rt=s.RGB5_A1)}return(rt===s.R16F||rt===s.R32F||rt===s.RG16F||rt===s.RG32F||rt===s.RGBA16F||rt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function v(P,T){let W;return P?T===null||T===En||T===er?W=s.DEPTH24_STENCIL8:T===vi?W=s.DEPTH32F_STENCIL8:T===ws&&(W=s.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===En||T===er?W=s.DEPTH_COMPONENT24:T===vi?W=s.DEPTH_COMPONENT32F:T===ws&&(W=s.DEPTH_COMPONENT16),W}function w(P,T){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==Oe&&P.minFilter!==We?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function R(P){let T=new WeakRef(P);i.get(P).__ref=T,p.add(T),_.register(P,T,T)}function C(P){let T=i.get(P).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function L(P){D(P.target)}function N(P){O(P.target)}function D(P){P.removeEventListener("dispose",L),C(P),V(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function O(P){P.removeEventListener("dispose",N),C(P),Y(P)}function k(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):D(T))}p.clear(),d.clear()}function V(P){let T=i.get(P);if(T.__webglInit===void 0)return;let W=P.source,dt=f.get(W);if(dt){let ot=dt[T.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&G(P),Object.keys(dt).length===0&&f.delete(W)}i.remove(P)}function G(P){let T=i.get(P);s.deleteTexture(T.__webglTexture);let W=P.source,dt=f.get(W);delete dt[T.__cacheKey],a.memory.textures--}function Y(P){let T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&D(W),P.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(T.__webglFramebuffer[ot]))for(let St=0;St<T.__webglFramebuffer[ot].length;St++)s.deleteFramebuffer(T.__webglFramebuffer[ot][St]);else s.deleteFramebuffer(T.__webglFramebuffer[ot]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ot])}else{if(Array.isArray(T.__webglFramebuffer))for(let ot=0;ot<T.__webglFramebuffer.length;ot++)s.deleteFramebuffer(T.__webglFramebuffer[ot]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ot=0;ot<T.__webglColorRenderbuffer.length;ot++)T.__webglColorRenderbuffer[ot]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ot]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let dt=P.textures;for(let ot=0,St=dt.length;ot<St;ot++){let At=i.get(dt[ot]);At.__webglTexture&&(s.deleteTexture(At.__webglTexture),a.memory.textures--),i.remove(dt[ot])}i.remove(P)}let q=0;function et(){q=0}function H(){return q}function lt(P){q=P}function bt(){let P=q;return P>=n.maxTextures&&te("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),q+=1,P}function $(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function Z(P,T){let W=i.get(P);if(P.isVideoTexture&&Ve(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let dt=P.image;if(dt===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(W,P,T);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+T)}function J(P,T){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){ut(W,P,T);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+T)}function tt(P,T){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){ut(W,P,T);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+T)}function A(P,T){let W=i.get(P);if(P.version>0&&W.__version!==P.version){Pt(W,P,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+T)}let U={[en]:s.REPEAT,[Un]:s.CLAMP_TO_EDGE,[pl]:s.MIRRORED_REPEAT},it={[Oe]:s.NEAREST,[Vl]:s.NEAREST_MIPMAP_NEAREST,[Mu]:s.NEAREST_MIPMAP_LINEAR,[We]:s.LINEAR,[Of]:s.LINEAR_MIPMAP_NEAREST,[Ri]:s.LINEAR_MIPMAP_LINEAR},st={[Gf]:s.NEVER,[Ru]:s.ALWAYS,[Vf]:s.LESS,[ro]:s.LEQUAL,[Hf]:s.EQUAL,[Cu]:s.GEQUAL,[Wf]:s.GREATER,[qf]:s.NOTEQUAL};function It(P,T){let W=T.magFilter,dt=T.minFilter;if(T.type===vi&&T.format!==nn&&T.format!==kn&&t.has("OES_texture_float_linear")===!1&&((W!==Oe||dt!==Oe&&dt!==Vl)&&tn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Oe,dt=dt!==Oe&&dt!==We&&T.mipmaps.length>0?Vl:Oe),s.texParameteri(P,s.TEXTURE_WRAP_S,U[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,U[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,U[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,it[W]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,it[dt]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,st[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Oe||T.minFilter!==Mu&&T.minFilter!==Ri||T.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Lt(P,T){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",L),R(T));let dt=T.source,ot=f.get(dt);ot===void 0&&(ot={},f.set(dt,ot));let St=$(T);if(St!==P.__cacheKey){ot[St]===void 0&&(ot[St]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ot[St].usedTimes++;let At=ot[P.__cacheKey];At!==void 0&&(ot[P.__cacheKey].usedTimes--,At.usedTimes===0&&G(T)),P.__cacheKey=St,P.__webglTexture=ot[St].texture}return W}function Q(P,T,W){return Math.floor(Math.floor(P/W)/T)}function gt(P,T,W,dt){let St=P.updateRanges;if(St.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,W,dt,T.data);else{St.sort((kt,F)=>kt.start-F.start);let At=0;for(let kt=1;kt<St.length;kt++){let F=St[At],nt=St[kt],ft=F.start+F.count,yt=Q(nt.start,T.width,4),Rt=Q(F.start,T.width,4);nt.start<=ft+1&&yt===Rt&&Q(nt.start+nt.count-1,T.width,4)===yt?F.count=Math.max(F.count,nt.start+nt.count-F.start):(++At,St[At]=nt)}St.length=At+1;let rt=e.getParameter(s.UNPACK_ROW_LENGTH),at=e.getParameter(s.UNPACK_SKIP_PIXELS),wt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let kt=0,F=St.length;kt<F;kt++){let nt=St[kt],ft=Math.floor(nt.start/4),yt=Math.ceil(nt.count/4),Rt=ft%T.width,Dt=Math.floor(ft/T.width),jt=yt,pt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(s.TEXTURE_2D,0,Rt,Dt,jt,pt,W,dt,T.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,rt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,at),e.pixelStorei(s.UNPACK_SKIP_ROWS,wt)}}function ut(P,T,W){let dt=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(dt=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(dt=s.TEXTURE_3D);let ot=Lt(P,T),St=T.source;e.bindTexture(dt,P.__webglTexture,s.TEXTURE0+W);let At=i.get(St);if(St.version!==At.__version||ot===!0){if(e.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let pt=ve.getPrimaries(ve.workingColorSpace),oe=T.colorSpace===Cn?null:ve.getPrimaries(T.colorSpace),Wt=T.colorSpace===Cn||pt===oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let at=x(T.image,!1,n.maxTextureSize);at=qt(T,at);let wt=r.convert(T.format,T.colorSpace),kt=r.convert(T.type),F=M(T.internalFormat,wt,kt,T.normalized,T.colorSpace,T.isVideoTexture);It(dt,T);let nt,ft=T.mipmaps,yt=T.isVideoTexture!==!0,Rt=At.__version===void 0||ot===!0,Dt=St.dataReady,jt=w(T,at);if(T.isDepthTexture)F=v(T.format===kn,T.type),Rt&&(yt?e.texStorage2D(s.TEXTURE_2D,1,F,at.width,at.height):e.texImage2D(s.TEXTURE_2D,0,F,at.width,at.height,0,wt,kt,null));else if(T.isDataTexture)if(ft.length>0){yt&&Rt&&e.texStorage2D(s.TEXTURE_2D,jt,F,ft[0].width,ft[0].height);for(let pt=0,oe=ft.length;pt<oe;pt++)nt=ft[pt],yt?Dt&&e.texSubImage2D(s.TEXTURE_2D,pt,0,0,nt.width,nt.height,wt,kt,nt.data):e.texImage2D(s.TEXTURE_2D,pt,F,nt.width,nt.height,0,wt,kt,nt.data);T.generateMipmaps=!1}else yt?(Rt&&e.texStorage2D(s.TEXTURE_2D,jt,F,at.width,at.height),Dt&&gt(T,at,wt,kt)):e.texImage2D(s.TEXTURE_2D,0,F,at.width,at.height,0,wt,kt,at.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){yt&&Rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,jt,F,ft[0].width,ft[0].height,at.depth);for(let pt=0,oe=ft.length;pt<oe;pt++)if(nt=ft[pt],T.format!==$i)if(wt!==null)if(yt){if(Dt)if(T.layerUpdates.size>0){let Wt=Uu(nt.width,nt.height,T.format,T.type);for(let Nt of T.layerUpdates){let ce=nt.data.subarray(Nt*Wt/nt.data.BYTES_PER_ELEMENT,(Nt+1)*Wt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pt,0,0,Nt,nt.width,nt.height,1,wt,ce)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pt,0,0,0,nt.width,nt.height,at.depth,wt,nt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,pt,F,nt.width,nt.height,at.depth,0,nt.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Dt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,pt,0,0,0,nt.width,nt.height,at.depth,wt,kt,nt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,pt,F,nt.width,nt.height,at.depth,0,wt,kt,nt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{yt&&Rt&&e.texStorage2D(s.TEXTURE_2D,jt,F,ft[0].width,ft[0].height);for(let pt=0,oe=ft.length;pt<oe;pt++)nt=ft[pt],T.format!==$i?wt!==null?yt?Dt&&e.compressedTexSubImage2D(s.TEXTURE_2D,pt,0,0,nt.width,nt.height,wt,nt.data):e.compressedTexImage2D(s.TEXTURE_2D,pt,F,nt.width,nt.height,0,nt.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Dt&&e.texSubImage2D(s.TEXTURE_2D,pt,0,0,nt.width,nt.height,wt,kt,nt.data):e.texImage2D(s.TEXTURE_2D,pt,F,nt.width,nt.height,0,wt,kt,nt.data)}else if(T.isDataArrayTexture)if(yt){if(Rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,jt,F,at.width,at.height,at.depth),Dt)if(T.layerUpdates.size>0){let pt=Uu(at.width,at.height,T.format,T.type);for(let oe of T.layerUpdates){let Wt=at.data.subarray(oe*pt/at.data.BYTES_PER_ELEMENT,(oe+1)*pt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,oe,at.width,at.height,1,wt,kt,Wt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,wt,kt,at.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,F,at.width,at.height,at.depth,0,wt,kt,at.data);else if(T.isData3DTexture)yt?(Rt&&e.texStorage3D(s.TEXTURE_3D,jt,F,at.width,at.height,at.depth),Dt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,wt,kt,at.data)):e.texImage3D(s.TEXTURE_3D,0,F,at.width,at.height,at.depth,0,wt,kt,at.data);else if(T.isFramebufferTexture){if(Rt)if(yt)e.texStorage2D(s.TEXTURE_2D,jt,F,at.width,at.height);else{let pt=at.width,oe=at.height;for(let Wt=0;Wt<jt;Wt++)e.texImage2D(s.TEXTURE_2D,Wt,F,pt,oe,0,wt,kt,null),pt>>=1,oe>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let pt=s.canvas;if(pt.getAttribute("content")!=="drawable"&&pt.setAttribute("content","drawable"),at.hasAttribute("drawable")||at.setAttribute("drawable",""),at.parentNode!==pt){pt.appendChild(at),d.add(T),pt.onpaint=ce=>{let Qe=ce.changedElements;for(let gn of d)Qe.includes(gn.image)&&(gn.needsUpdate=!0)},pt.requestPaint();return}let oe;try{oe=pt.getElementImageDefaultSize(at)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;pt.requestPaint();return}let Wt=Math.ceil(oe.width),Nt=Math.ceil(oe.height);if(Wt===0||Nt===0)return;(Rt||P.__width!==Wt||P.__height!==Nt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Wt,Nt,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=Wt,P.__height=Nt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,at,{width:Wt,height:Nt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ft.length>0){if(yt&&Rt){let pt=Kt(ft[0]);e.texStorage2D(s.TEXTURE_2D,jt,F,pt.width,pt.height)}for(let pt=0,oe=ft.length;pt<oe;pt++)nt=ft[pt],yt?Dt&&e.texSubImage2D(s.TEXTURE_2D,pt,0,0,wt,kt,nt):e.texImage2D(s.TEXTURE_2D,pt,F,wt,kt,nt);T.generateMipmaps=!1}else if(yt){if(Rt){let pt=Kt(at);e.texStorage2D(s.TEXTURE_2D,jt,F,pt.width,pt.height)}Dt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,wt,kt,at)}else e.texImage2D(s.TEXTURE_2D,0,F,wt,kt,at);b(T)&&T.mipmapsAutoUpdate===!0&&S(dt),At.__version=St.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Pt(P,T,W){if(T.image.length!==6)return;let dt=Lt(P,T),ot=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+W);let St=i.get(ot);if(ot.version!==St.__version||dt===!0){e.activeTexture(s.TEXTURE0+W);let At=ve.getPrimaries(ve.workingColorSpace),rt=T.colorSpace===Cn?null:ve.getPrimaries(T.colorSpace),at=T.colorSpace===Cn||At===rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let wt=T.isCompressedTexture||T.image[0].isCompressedTexture,kt=T.image[0]&&T.image[0].isDataTexture,F=[];for(let Nt=0;Nt<6;Nt++)!wt&&!kt?F[Nt]=x(T.image[Nt],!0,n.maxCubemapSize):F[Nt]=kt?T.image[Nt].image:T.image[Nt],F[Nt]=qt(T,F[Nt]);let nt=F[0],ft=r.convert(T.format,T.colorSpace),yt=r.convert(T.type),Rt=M(T.internalFormat,ft,yt,T.normalized,T.colorSpace),Dt=T.isVideoTexture!==!0,jt=St.__version===void 0||dt===!0,pt=ot.dataReady,oe=w(T,nt);It(s.TEXTURE_CUBE_MAP,T);let Wt;if(T.isDepthTexture){if(Rt=v(T.format===kn,T.type),jt)if(Dt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Rt,nt.width,nt.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Rt,nt.width,nt.height,0,ft,yt,null)}else if(wt){Dt&&jt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,oe,Rt,nt.width,nt.height);for(let Nt=0;Nt<6;Nt++){Wt=F[Nt].mipmaps;for(let ce=0;ce<Wt.length;ce++){let Qe=Wt[ce];T.format!==$i?ft!==null?Dt?pt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce,0,0,Qe.width,Qe.height,ft,Qe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce,Rt,Qe.width,Qe.height,0,Qe.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce,0,0,Qe.width,Qe.height,ft,yt,Qe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce,Rt,Qe.width,Qe.height,0,ft,yt,Qe.data)}}}else{if(Wt=T.mipmaps,Dt&&jt){Wt.length>0&&oe++;let Nt=Kt(F[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,oe,Rt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(kt){Dt?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,F[Nt].width,F[Nt].height,ft,yt,F[Nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Rt,F[Nt].width,F[Nt].height,0,ft,yt,F[Nt].data);for(let ce=0;ce<Wt.length;ce++){let gn=Wt[ce].image[Nt].image;Dt?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce+1,0,0,gn.width,gn.height,ft,yt,gn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce+1,Rt,gn.width,gn.height,0,ft,yt,gn.data)}}else{Dt?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,ft,yt,F[Nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Rt,ft,yt,F[Nt]);for(let ce=0;ce<Wt.length;ce++){let Qe=Wt[ce];Dt?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce+1,0,0,ft,yt,Qe.image[Nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce+1,Rt,ft,yt,Qe.image[Nt])}}}b(T)&&T.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),St.__version=ot.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function _t(P,T,W,dt,ot,St){let At=r.convert(W.format,W.colorSpace),rt=r.convert(W.type),at=M(W.internalFormat,At,rt,W.normalized,W.colorSpace),wt=i.get(T),kt=i.get(W);if(kt.__renderTarget=T,!wt.__hasExternalTextures){let F=Math.max(1,T.width>>St),nt=Math.max(1,T.height>>St);ot===s.TEXTURE_3D||ot===s.TEXTURE_2D_ARRAY?e.texImage3D(ot,St,at,F,nt,T.depth,0,At,rt,null):e.texImage2D(ot,St,at,F,nt,0,At,rt,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),Mt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,ot,kt.__webglTexture,0,Ee(T)):(ot===s.TEXTURE_2D||ot>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,dt,ot,kt.__webglTexture,St),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Zt(P,T,W){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){let dt=T.depthTexture,ot=dt&&dt.isDepthTexture?dt.type:null,St=v(T.stencilBuffer,ot),At=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Mt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ee(T),St,T.width,T.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee(T),St,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,St,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,At,s.RENDERBUFFER,P)}else{let dt=T.textures;for(let ot=0;ot<dt.length;ot++){let St=dt[ot],At=r.convert(St.format,St.colorSpace),rt=r.convert(St.type),at=M(St.internalFormat,At,rt,St.normalized,St.colorSpace);Mt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ee(T),at,T.width,T.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee(T),at,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,at,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function zt(P,T,W){let dt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=i.get(T.depthTexture);ot.__renderTarget=T;let St=dt?T.depthTexture.image[0]:T.depthTexture.image;(!ot.__webglTexture||St.width!==T.width||St.height!==T.height)&&(St.width=T.width,St.height=T.height,T.depthTexture.needsUpdate=!0),dt?A(T.depthTexture,0):Z(T.depthTexture,0);let At=ot.__webglTexture,rt=Ee(T),at=dt?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,wt=T.depthTexture.format===kn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===nn)Mt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,wt,at,At,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,wt,at,At,0);else if(T.depthTexture.format===kn)Mt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,wt,at,At,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,wt,at,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(P){let T=i.get(P),W=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let dt=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),dt){let ot=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,dt.removeEventListener("dispose",ot)};dt.addEventListener("dispose",ot),T.__depthDisposeCallback=ot}T.__boundDepthTexture=dt}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let dt=0;dt<6;dt++)zt(T.__webglFramebuffer[dt],P,dt);else P.texture.mipmaps.length>0?zt(T.__webglFramebuffer[0],P,0):zt(T.__webglFramebuffer,P,0);else if(W){T.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[dt]),T.__webglDepthbuffer[dt]===void 0)T.__webglDepthbuffer[dt]=s.createRenderbuffer(),Zt(T.__webglDepthbuffer[dt],P,!1);else{let ot=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer[dt];s.bindRenderbuffer(s.RENDERBUFFER,St),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,St)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Zt(T.__webglDepthbuffer,P,!1);else{let ot=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,St),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,St)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function de(P,T,W){let dt=i.get(P);T!==void 0&&_t(dt.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&ae(P)}function _e(P){let T=P.texture,W=i.get(P),dt=i.get(T);P.addEventListener("dispose",N),R(P);let ot=P.textures,St=P.isWebGLCubeRenderTarget===!0,At=ot.length>1;if(At||(dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture()),dt.__version=T.version,a.memory.textures++),St){W.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(T.mipmaps.length>0){W.__webglFramebuffer[rt]=[];for(let at=0;at<T.mipmaps.length;at++)W.__webglFramebuffer[rt][at]=s.createFramebuffer()}else W.__webglFramebuffer[rt]=s.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let rt=0;rt<T.mipmaps.length;rt++)W.__webglFramebuffer[rt]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(At)for(let rt=0,at=ot.length;rt<at;rt++){let wt=i.get(ot[rt]);wt.__webglTexture===void 0&&(wt.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&Mt(P)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let rt=0;rt<ot.length;rt++){let at=ot[rt];W.__webglColorRenderbuffer[rt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[rt]);let wt=r.convert(at.format,at.colorSpace),kt=r.convert(at.type),F=M(at.internalFormat,wt,kt,at.normalized,at.colorSpace,P.isXRRenderTarget===!0),nt=Ee(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,F,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,W.__webglColorRenderbuffer[rt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Zt(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(St){e.bindTexture(s.TEXTURE_CUBE_MAP,dt.__webglTexture),It(s.TEXTURE_CUBE_MAP,T);for(let rt=0;rt<6;rt++)if(T.mipmaps.length>0)for(let at=0;at<T.mipmaps.length;at++)_t(W.__webglFramebuffer[rt][at],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,at);else _t(W.__webglFramebuffer[rt],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);b(T)?S(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(At){for(let rt=0,at=ot.length;rt<at;rt++){let wt=ot[rt],kt=i.get(wt),F=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(F=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(F,kt.__webglTexture),It(F,wt),_t(W.__webglFramebuffer,P,wt,s.COLOR_ATTACHMENT0+rt,F,0),b(wt)&&S(F)}e.unbindTexture()}else{let rt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(rt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(rt,dt.__webglTexture),It(rt,T),T.mipmaps.length>0)for(let at=0;at<T.mipmaps.length;at++)_t(W.__webglFramebuffer[at],P,T,s.COLOR_ATTACHMENT0,rt,at);else _t(W.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,rt,0);b(T)?S(rt):T.mipmaps.length>0&&s.texParameteri(rt,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&ae(P)}function B(P){let T=P.textures;for(let W=0,dt=T.length;W<dt;W++){let ot=T[W];if(b(ot)&&ot.mipmapsAutoUpdate===!0){let St=y(P),At=i.get(ot).__webglTexture;e.bindTexture(St,At),S(St),e.unbindTexture()}}}let ke=[];function le(P){if(P.samples>0){if(Mt(P)===!1){let T=P.textures,W=P.width,dt=P.height,ot=s.COLOR_BUFFER_BIT,St=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=i.get(P),rt=T.length>1;if(rt)for(let wt=0;wt<T.length;wt++)e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let wt=0;wt<T.length;wt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ot|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ot|=s.STENCIL_BUFFER_BIT)),rt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,At.__webglColorRenderbuffer[wt]);let kt=i.get(T[wt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,kt,0)}s.blitFramebuffer(0,0,W,dt,0,0,W,dt,ot,s.NEAREST),l===!0&&(ke.length=0,ke.push(s.COLOR_ATTACHMENT0+wt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ke.push(St),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ke))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),rt)for(let wt=0;wt<T.length;wt++){e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,At.__webglColorRenderbuffer[wt]);let kt=i.get(T[wt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,kt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Ee(P){return Math.min(n.maxSamples,P.samples)}function Mt(P){let T=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ve(P){let T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function qt(P,T){let W=P.colorSpace,dt=P.format,ot=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==ba&&W!==Cn&&(ve.getTransfer(W)===Te?(dt!==$i||ot!==bi)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",W)),T}function Kt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=bt,this.resetTextureUnits=et,this.getTextureUnits=H,this.setTextureUnits=lt,this.setTexture2D=Z,this.setTexture2DArray=J,this.setTexture3D=tt,this.setTextureCube=A,this.rebindTextures=de,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Mt,this.dispose=k}function E_(s,t){function e(i,n=Cn){let r,a=ve.getTransfer(n);if(i===bi)return s.UNSIGNED_BYTE;if(i===Wl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===ql)return s.UNSIGNED_SHORT_5_5_5_1;if(i===wu)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Tu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Su)return s.BYTE;if(i===bu)return s.SHORT;if(i===ws)return s.UNSIGNED_SHORT;if(i===Hl)return s.INT;if(i===En)return s.UNSIGNED_INT;if(i===vi)return s.FLOAT;if(i===Pi)return s.HALF_FLOAT;if(i===Au)return s.ALPHA;if(i===Eu)return s.RGB;if(i===$i)return s.RGBA;if(i===nn)return s.DEPTH_COMPONENT;if(i===kn)return s.DEPTH_STENCIL;if(i===Ts)return s.RED;if(i===Xl)return s.RED_INTEGER;if(i===As)return s.RG;if(i===Yl)return s.RG_INTEGER;if(i===$l)return s.RGBA_INTEGER;if(i===Qa||i===ja||i===to||i===eo)if(a===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zl||i===Jl||i===Kl||i===Ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jl||i===tc||i===ec||i===ic||i===nc||i===io||i===sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jl||i===tc)return a===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ec)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ic)return r.COMPRESSED_R11_EAC;if(i===nc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===io)return r.COMPRESSED_RG11_EAC;if(i===sc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===rc||i===ac||i===oc||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===vc||i===xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===rc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ac)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_c||i===yc||i===Mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===_c)return a===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sc||i===bc||i===no||i===wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Sc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===no)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===er?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var C_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R_=`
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

}`,Xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Da(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new be({vertexShader:C_,fragmentShader:R_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yu=class extends Bn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,_=typeof XRWebGLBinding<"u",g=new Xu,m={},x=e.getContextAttributes(),b=null,S=null,y=[],M=[],v=new ct,w=null,R=null,C=new si;C.viewport=new xe;let L=new si;L.viewport=new xe;let N=[C,L],D=new kl,O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Z=y[$];return Z===void 0&&(Z=new Fr,y[$]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function($){let Z=y[$];return Z===void 0&&(Z=new Fr,y[$]=Z),Z.getGripSpace()},this.getHand=function($){let Z=y[$];return Z===void 0&&(Z=new Fr,y[$]=Z),Z.getHandSpace()};function V($){let Z=M.indexOf($.inputSource);if(Z===-1)return;let J=y[Z];J!==void 0&&(J.update($.inputSource,$.frame,c||a),J.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){n.removeEventListener("select",V),n.removeEventListener("selectstart",V),n.removeEventListener("selectend",V),n.removeEventListener("squeeze",V),n.removeEventListener("squeezestart",V),n.removeEventListener("squeezeend",V),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",Y);for(let $=0;$<y.length;$++){let Z=M[$];Z!==null&&(M[$]=null,y[$].disconnect(Z))}O=null,k=null,g.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(b),f=null,u=null,d=null,n=null,S=null,bt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),R!==null){let $=R.camera;$.fov=R.fov,$.zoom=R.zoom,$.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function($){if(n=$,n!==null){if(b=t.getRenderTarget(),n.addEventListener("select",V),n.addEventListener("selectstart",V),n.addEventListener("selectend",V),n.addEventListener("squeeze",V),n.addEventListener("squeezestart",V),n.addEventListener("squeezeend",V),n.addEventListener("end",G),n.addEventListener("inputsourceschange",Y),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,tt=null,A=null;x.depth&&(A=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=x.stencil?kn:nn,tt=x.stencil?er:En);let U={colorFormat:e.RGBA8,depthFormat:A,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(U),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Ge(u.textureWidth,u.textureHeight,{format:$i,type:bi,depthTexture:new wn(u.textureWidth,u.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let J={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,J),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Ge(f.framebufferWidth,f.framebufferHeight,{format:$i,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),bt.setContext(n),bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y($){for(let Z=0;Z<$.removed.length;Z++){let J=$.removed[Z],tt=M.indexOf(J);tt>=0&&(M[tt]=null,y[tt].disconnect(J))}for(let Z=0;Z<$.added.length;Z++){let J=$.added[Z],tt=M.indexOf(J);if(tt===-1){for(let U=0;U<y.length;U++)if(U>=M.length){M.push(J),tt=U;break}else if(M[U]===null){M[U]=J,tt=U;break}if(tt===-1)break}let A=y[tt];A&&A.connect(J)}}function q($,Z){Z===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Z.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(n===null)return;let Z=$.near,J=$.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(J=g.depthFar)),D.near=L.near=C.near=Z,D.far=L.far=C.far=J,(O!==D.near||k!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,k=D.far),D.layers.mask=$.layers.mask|6,C.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let tt=$.parent,A=D.cameras;q(D,tt);for(let U=0;U<A.length;U++)q(A[U],tt);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&$.isPerspectiveCamera&&(R={camera:$,fov:$.fov,zoom:$.zoom}),et($,D,tt)};function et($,Z,J){J===null?$.matrix.copy(Z.matrixWorld):($.matrix.copy(J.matrixWorld),$.matrix.invert(),$.matrix.multiply(Z.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ea*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function($){return m[$]};let H=null;function lt($,Z){if(h=Z.getViewerPose(c||a),p=Z,h!==null){let J=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let tt=!1;J.length!==D.cameras.length&&(D.cameras.length=0,tt=!0);for(let st=0;st<J.length;st++){let It=J[st],Lt=null;if(f!==null)Lt=f.getViewport(It);else{let gt=d.getViewSubImage(u,It);Lt=gt.viewport,st===0&&(t.setRenderTargetTextures(S,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(S))}let Q=N[st];Q===void 0&&(Q=new si,Q.layers.enable(st),Q.viewport=new xe,N[st]=Q),Q.matrix.fromArray(It.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(It.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),st===0&&(D.matrix.copy(Q.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),tt===!0&&D.cameras.push(Q)}let A=n.enabledFeatures;if(A&&A.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let st=d.getDepthInformation(J[0]);st&&st.isValid&&st.texture&&g.init(st,n.renderState)}if(A&&A.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let st=0;st<J.length;st++){let It=J[st].camera;if(It){let Lt=m[It];Lt||(Lt=new Da,m[It]=Lt);let Q=d.getCameraImage(It);Lt.sourceTexture=Q}}}}for(let J=0;J<y.length;J++){let tt=M[J],A=y[J];tt!==null&&A!==void 0&&A.update(tt,Z,c||a)}H&&H($,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),p=null}let bt=new Cp;bt.setAnimationLoop(lt),this.setAnimationLoop=function($){H=$},this.dispose=function(){}}},P_=new ee,Bp=new ne;Bp.set(-1,0,0,0,1,0,0,0,1);function I_(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Du(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,x,b,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,x,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===gi&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===gi&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),b=x.envMap,S=x.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(P_.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Bp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gi&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function L_(s,t,e,i){let n={},r={};function a(x,b){let S=b.program;i.uniformBlockBinding(x,S,n[x.id])}function o(x,b){let S=n[x.id];S===void 0&&(p(x),S=l(x),n[x.id]=S,x.addEventListener("dispose",g));let y=b.program;i.updateUBOMapping(x,y);let M=t.render.frame;r[x.id]!==M&&(c(x),r[x.id]=M)}function l(x){let b=s.createBuffer(),S=x.__size,y=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,S,y),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(x){let b=n[x.id],S=x.uniforms,y=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let M=0,v=S.length;M<v;M++){let w=S[M];if(Array.isArray(w))for(let R=0,C=w.length;R<C;R++)h(w[R],M,R,y);else h(w,M,0,y)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,b,S,y){if(u(x,b,S,y)===!0){let M=x.__offset,v=x.value;if(Array.isArray(v)){let w=0;for(let R=0;R<v.length;R++){let C=v[R],L=_(C,!0);d(C,x.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,x.__data)}}function d(x,b,S){typeof x=="number"||typeof x=="boolean"?b[S]=x:x.isMatrix3?(b[S]=x.elements[0],b[S+1]=x.elements[1],b[S+2]=x.elements[2],b[S+3]=0,b[S+4]=x.elements[3],b[S+5]=x.elements[4],b[S+6]=x.elements[5],b[S+7]=0,b[S+8]=x.elements[6],b[S+9]=x.elements[7],b[S+10]=x.elements[8],b[S+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-S),S):x.toArray(b,S)}function u(x,b,S,y){let M=x.value,v=b+"_"+S;if(Array.isArray(M)){y[v]===void 0&&(y[v]=[]);let w=y[v],R=!1;for(let C=0;C<M.length;C++)f(M[C],w,C)===!0&&(R=!0);return R}return f(M,y,v)}function f(x,b,S){if(b[S]===void 0)return typeof x=="number"||typeof x=="boolean"?b[S]=x:ArrayBuffer.isView(x)?b[S]=x.slice():b[S]=x.clone(),!0;{let y=b[S];if(typeof x=="number"||typeof x=="boolean"){if(y!==x)return b[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(y.equals(x)===!1)return y.copy(x),!0}}return!1}function p(x){let b=x.uniforms,S=0,y=16;for(let v=0,w=b.length;v<w;v++){let R=Array.isArray(b[v])?b[v]:[b[v]];for(let C=0,L=R.length;C<L;C++){let N=R[C],D=Array.isArray(N.value)?N.value:[N.value],O=Array.isArray(b[v])||Array.isArray(N.value),k=S;for(let G=0,Y=D.length;G<Y;G++){let q=D[G],et=_(q,O),H=S%y,lt=H%et.boundary,bt=H+lt;S+=lt,bt!==0&&y-bt<et.storage&&(S+=y-bt),G===0&&(k=S),S+=et.storage}let V=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new V((S-k)/Float32Array.BYTES_PER_ELEMENT),N.__offset=k}}let M=S%y;return M>0&&(S+=y-M),x.__size=S,x.__cache={},this}function _(x,b){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):te("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(x){let b=x.target;b.removeEventListener("dispose",g),s.deleteBuffer(n[b.id]),delete n[b.id],delete r[b.id]}function m(){for(let x in n)s.deleteBuffer(n[x]);n={},r={}}return{bind:a,update:o,dispose:m}}var D_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;function N_(){return Gn===null&&(Gn=new bn(D_,16,16,As,Pi),Gn.name="DFG_LUT",Gn.minFilter=We,Gn.magFilter=We,Gn.wrapS=Un,Gn.wrapT=Un,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}var Ic=class{constructor(t={}){let{canvas:e=Xf(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=bi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let _=f,g=new Set([$l,Yl,Xl]),m=new Set([bi,En,ws,er,Wl,ql]),x=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,M=null,v=[],w=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,N=null,D=null,O=null,k=null;this._outputColorSpace=Je;let V=0,G=0,Y=null,q=-1,et=null,H=new xe,lt=new xe,bt=null,$=new $t(0),Z=0,J=e.width,tt=e.height,A=1,U=null,it=null,st=new xe(0,0,J,tt),It=new xe(0,0,J,tt),Lt=!1,Q=new Oi,gt=new yl,ut=!1,Pt=!1,_t=new ee,Zt=new I,zt=new xe,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function _e(){return Y===null?A:1}let B=i;function ke(E,z){return e.getContext(E,z)}let le,Ee,Mt,Ve,qt,Kt,P,T,W,dt,ot,St,At,rt,at,wt,kt,F,nt,ft,yt,Rt,Dt;try{let E={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",oe,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),B===null){let z="webgl2";if(B=ke(z,E),B===null)throw ke(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(E){throw e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),Jt("WebGLRenderer: "+E.message),E}function jt(){le=new qx(B),le.init(),yt=new E_(B,le),Ee=new Nx(B,le,t,yt),Mt=new T_(B,le),Ee.reversedDepthBuffer&&u&&Mt.buffers.depth.setReversed(!0),D=B.createFramebuffer(),O=B.createFramebuffer(),k=B.createFramebuffer(),Ve=new $x(B),qt=new u_,Kt=new A_(B,le,Mt,qt,Ee,yt,Ve),P=new Wx(C),T=new Y0(B),Rt=new Lx(B,T),W=new Xx(B,T,Ve,Rt),dt=new Jx(B,W,T,Rt,Ve),F=new Zx(B,Ee,Kt),at=new Fx(qt),ot=new h_(C,P,le,Ee,Rt,at),St=new I_(C,qt),At=new f_,rt=new __(le),kt=new Ix(C,P,Mt,dt,p,l),wt=new w_(C,dt,Ee),Dt=new L_(B,Ve,Ee,Mt),nt=new Dx(B,le,Ve),ft=new Yx(B,le,Ve),Ve.programs=ot.programs,C.capabilities=Ee,C.extensions=le,C.properties=qt,C.renderLists=At,C.shadowMap=wt,C.state=Mt,C.info=Ve}_!==bi&&(R=new Qx(_,e.width,e.height,o,n,r));let pt=new Yu(C,B);this.xr=pt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=le.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=le.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(E){E===void 0||E===A||(A=E,this.setSize(J,tt,!1))},this.getSize=function(E){return E.set(J,tt)},this.setSize=function(E,z,j=!0){if(pt.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}J=E,tt=z,e.width=Math.floor(E*A),e.height=Math.floor(z*A),j===!0&&(e.style.width=E+"px",e.style.height=z+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(J*A,tt*A).floor()},this.setDrawingBufferSize=function(E,z,j){J=E,tt=z,A=j,e.width=Math.floor(E*j),e.height=Math.floor(z*j),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(_===bi){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(H)},this.getViewport=function(E){return E.copy(st)},this.setViewport=function(E,z,j,X){E.isVector4?st.set(E.x,E.y,E.z,E.w):st.set(E,z,j,X),Mt.viewport(H.copy(st).multiplyScalar(_e()).round())},this.getScissor=function(E){return E.copy(It)},this.setScissor=function(E,z,j,X){E.isVector4?It.set(E.x,E.y,E.z,E.w):It.set(E,z,j,X),Mt.scissor(lt.copy(It).multiplyScalar(_e()).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(E){Mt.setScissorTest(Lt=E)},this.setOpaqueSort=function(E){U=E},this.setTransparentSort=function(E){it=E},this.getClearColor=function(E){return E.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,j=!0){let X=0;if(E){let K=!1;if(Y!==null){let Et=Y.texture.format;K=g.has(Et)}if(K){let Et=Y.texture.type,Gt=m.has(Et),Ct=kt.getClearColor(),Ut=kt.getClearAlpha(),Yt=Ct.r,ie=Ct.g,ge=Ct.b;Gt?(x[0]=Yt,x[1]=ie,x[2]=ge,x[3]=Ut,B.clearBufferuiv(B.COLOR,0,x)):(b[0]=Yt,b[1]=ie,b[2]=ge,b[3]=Ut,B.clearBufferiv(B.COLOR,0,b))}else X|=B.COLOR_BUFFER_BIT}z&&(X|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),R!==null&&R.dispose(),kt.dispose(),At.dispose(),rt.dispose(),Kt.dispose(),qt.dispose(),P.dispose(),dt.dispose(),W.dispose(),Rt.dispose(),Dt.dispose(),ot.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",yd),pt.removeEventListener("sessionend",Md),Os.stop()};function oe(E){E.preventDefault(),Aa("WebGLRenderer: Context Lost."),L=!0}function Wt(){Aa("WebGLRenderer: Context Restored."),L=!1;let E=Ve.autoReset,z=wt.enabled,j=wt.autoUpdate,X=wt.needsUpdate,K=wt.type;jt(),Ve.autoReset=E,wt.enabled=z,wt.autoUpdate=j,wt.needsUpdate=X,wt.type=K}function Nt(E){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ce(E){let z=E.target;z.removeEventListener("dispose",ce),Qe(z)}function Qe(E){gn(E),qt.remove(E)}function gn(E){let z=qt.get(E).programs;z!==void 0&&(z.forEach(function(j){ot.releaseProgram(j)}),(E.isShaderMaterial||E.isNodeMaterial)&&ot.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,j,X,K,Et){z===null&&(z=ae);let Gt=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ct=Am(E,z,j,X,K);Mt.setMaterial(X,Gt);let Ut=j.index,Yt=1;if(X.wireframe===!0){if(Ut=W.getWireframeAttribute(j),Ut===void 0)return;Yt=2}let ie=j.drawRange,ge=j.attributes.position,Ht=ie.start*Yt,fe=(ie.start+ie.count)*Yt;Et!==null&&(Ht=Math.max(Ht,Et.start*Yt),fe=Math.min(fe,(Et.start+Et.count)*Yt)),Ut!==null?(Ht=Math.max(Ht,0),fe=Math.min(fe,Ut.count)):ge!=null&&(Ht=Math.max(Ht,0),fe=Math.min(fe,ge.count));let Xe=fe-Ht;if(Xe<0||Xe===1/0)return;Rt.setup(K,X,Ct,j,Ut);let Le,Pe=nt;if(Ut!==null&&(Le=T.get(Ut),Pe=ft,Pe.setIndex(Le)),K.isMesh)X.wireframe===!0?(Mt.setLineWidth(X.wireframeLinewidth*_e()),Pe.setMode(B.LINES)):Pe.setMode(B.TRIANGLES);else if(K.isLine){let xi=X.linewidth;xi===void 0&&(xi=1),Mt.setLineWidth(xi*_e()),K.isLineSegments?Pe.setMode(B.LINES):K.isLineLoop?Pe.setMode(B.LINE_LOOP):Pe.setMode(B.LINE_STRIP)}else K.isPoints?Pe.setMode(B.POINTS):K.isSprite&&Pe.setMode(B.TRIANGLES);if(K.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Pe.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let xi=K._multiDrawStarts,Vt=K._multiDrawCounts,Ei=K._multiDrawCount,we=Ut?T.get(Ut).bytesPerElement:1,Bs=qt.get(X).currentProgram.getUniforms();for(let _i=0;_i<Ei;_i++)Bs.setValue(B,"_gl_DrawID",_i),Pe.render(xi[_i]/we,Vt[_i])}else if(K.isInstancedMesh)Pe.renderInstances(Ht,Xe,K.count);else if(j.isInstancedBufferGeometry){let xi=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Vt=Math.min(j.instanceCount,xi);Pe.renderInstances(Ht,Xe,Vt)}else Pe.render(Ht,Xe)};function _d(E,z,j,X){N!==null&&E.isNodeMaterial&&N.setObject(X,E),ut===!0&&at.setState(E,j,!1),E.transparent===!0&&E.side===pe&&E.forceSinglePass===!1?(E.side=gi,E.needsUpdate=!0,ca(E,z,X),E.side=Ms,E.needsUpdate=!0,ca(E,z,X),E.side=pe):ca(E,z,X)}this.compile=function(E,z,j=null){j===null&&(j=E),N!==null&&N.renderStart(E,z,j),M=rt.get(j),M.init(z),w.push(M),j.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),E!==j&&E.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),Pt=this.localClippingEnabled,ut=at.init(this.clippingPlanes,Pt),ut===!0&&at.setGlobalState(this.clippingPlanes,z),N!==null&&wt.render(M.state.shadowsArray,j,z);let X=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Et=K.material;if(Et)if(Array.isArray(Et))for(let Gt=0;Gt<Et.length;Gt++){let Ct=Et[Gt];_d(Ct,j,z,K),X.add(Ct)}else _d(Et,j,z,K),X.add(Et)}),M=w.pop(),N!==null&&N.renderEnd(),X},this.compileAsync=function(E,z,j=null){let X=this.compile(E,z,j);return new Promise(K=>{function Et(){if(X.forEach(function(Gt){let Ut=qt.get(Gt).currentProgram;(Ut===void 0||Ut.isReady())&&X.delete(Gt)}),X.size===0){K(E);return}setTimeout(Et,10)}le.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let yh=null;function wm(E){yh&&yh(E)}function yd(){Os.stop()}function Md(){Os.start()}let Os=new Cp;Os.setAnimationLoop(wm),typeof self<"u"&&Os.setContext(self),this.setAnimationLoop=function(E){yh=E,pt.setAnimationLoop(E),E===null?Os.stop():Os.start()},pt.addEventListener("sessionstart",yd),pt.addEventListener("sessionend",Md),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(E,z);let j=pt.enabled===!0&&pt.isPresenting===!0,X=R!==null&&(Y===null||j)&&R.begin(C,Y);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(z),z=pt.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,z,Y),M=rt.get(E,w.length),M.init(z),M.state.textureUnits=Kt.getTextureUnits(),w.push(M),_t.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?gt.setFromArrayCamera(z):Q.setFromProjectionMatrix(_t,ji,z.reversedDepth),Pt=this.localClippingEnabled,ut=at.init(this.clippingPlanes,Pt),y=At.get(E,v.length),y.init(),v.push(y),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Gt=C.xr.getDepthSensingMesh();Gt!==null&&Mh(Gt,z,-1/0,C.sortObjects)}Mh(E,z,0,C.sortObjects),y.finish(),N!==null&&N.updateLights(M.state.lightsArray),C.sortObjects===!0&&y.sort(U,it),de=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,de&&kt.addToRenderList(y,E),this.info.autoReset===!0&&this.info.reset(),ut===!0&&at.beginShadows();let K=M.state.shadowsArray;if(wt.render(K,E,z),ut===!0&&at.endShadows(),(X&&R.hasRenderPass())===!1){let Gt=y.opaque,Ct=y.transmissive;if(M.setupLights(),z.isArrayCamera){let Ut=z.cameras;if(Ct.length>0)for(let Yt=0,ie=Ut.length;Yt<ie;Yt++){let ge=Ut[Yt];bd(Gt,Ct,E,ge)}de&&kt.render(E);for(let Yt=0,ie=Ut.length;Yt<ie;Yt++){let ge=Ut[Yt];Sd(y,E,ge,ge.viewport)}}else Ct.length>0&&bd(Gt,Ct,E,z),de&&kt.render(E),Sd(y,E,z)}Y!==null&&G===0&&(Kt.updateMultisampleRenderTarget(Y),Kt.updateRenderTargetMipmap(Y)),X&&R.end(C),E.isScene===!0&&E.onAfterRender(C,E,z),Rt.resetDefaultState(),q=-1,et=null,w.pop(),w.length>0?(M=w[w.length-1],Kt.setTextureUnits(M.state.textureUnits),ut===!0&&at.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?y=v[v.length-1]:y=null,N!==null&&N.renderEnd()};function Mh(E,z,j,X){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Gt=z.isArrayCamera?gt:Q;if(!E.frustumCulled||E.intersectsFrustum(Gt)){X&&zt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(_t);let Ct=dt.update(E),Ut=E.material;Ut.visible&&y.push(E,Ct,Ut,j,zt.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let Gt=z.isArrayCamera?gt:Q;if(!E.frustumCulled||E.intersectsFrustum(Gt)){let Ct=dt.update(E),Ut=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),zt.copy(E.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),zt.copy(Ct.boundingSphere.center)),zt.applyMatrix4(E.matrixWorld).applyMatrix4(_t)),Array.isArray(Ut)){let Yt=Ct.groups;for(let ie=0,ge=Yt.length;ie<ge;ie++){let Ht=Yt[ie],fe=Ut[Ht.materialIndex];fe&&fe.visible&&y.push(E,Ct,fe,j,zt.z,Ht,z)}}else Ut.visible&&y.push(E,Ct,Ut,j,zt.z,null,z)}}}let Et=E.children;for(let Gt=0,Ct=Et.length;Gt<Ct;Gt++)Mh(Et[Gt],z,j,X)}function Sd(E,z,j,X){let{opaque:K,transmissive:Et,transparent:Gt}=E;M.setupLightsView(j),ut===!0&&at.setGlobalState(C.clippingPlanes,j),X&&Mt.viewport(H.copy(X)),K.length>0&&Ao(K,z,j),Et.length>0&&Ao(Et,z,j),Gt.length>0&&Ao(Gt,z,j),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function bd(E,z,j,X){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[X.id]===void 0){let Ht=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[X.id]=new Ge(1,1,{generateMipmaps:!0,type:Ht?Pi:bi,minFilter:Ri,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Et=M.state.transmissionRenderTarget[X.id],Gt=X.viewport||H;Et.setSize(Gt.z*C.transmissionResolutionScale,Gt.w*C.transmissionResolutionScale);let Ct=C.getRenderTarget(),Ut=C.getActiveCubeFace(),Yt=C.getActiveMipmapLevel();C.setRenderTarget(Et),C.getClearColor($),Z=C.getClearAlpha(),Z<1&&C.setClearColor(16777215,.5),C.clear(),de&&kt.render(j);let ie=C.toneMapping;C.toneMapping=zi;let ge=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),M.setupLightsView(X),ut===!0&&at.setGlobalState(C.clippingPlanes,X),Ao(E,j,X),Kt.updateMultisampleRenderTarget(Et),Kt.updateRenderTargetMipmap(Et),le.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let fe=0,Xe=z.length;fe<Xe;fe++){let Le=z[fe],{object:Pe,geometry:xi,material:Vt,group:Ei}=Le;if(Vt.side===pe&&Pe.layers.test(X.layers)){let we=Vt.side;Vt.side=gi,Vt.needsUpdate=!0,wd(Pe,j,X,xi,Vt,Ei),Vt.side=we,Vt.needsUpdate=!0,Ht=!0}}Ht===!0&&(Kt.updateMultisampleRenderTarget(Et),Kt.updateRenderTargetMipmap(Et))}C.setRenderTarget(Ct,Ut,Yt),C.setClearColor($,Z),ge!==void 0&&(X.viewport=ge),C.toneMapping=ie}function Ao(E,z,j){let X=z.isScene===!0?z.overrideMaterial:null;for(let K=0,Et=E.length;K<Et;K++){let Gt=E[K],{object:Ct,geometry:Ut,group:Yt}=Gt,ie=Gt.material;ie.allowOverride===!0&&X!==null&&(ie=X),Ct.layers.test(j.layers)&&wd(Ct,z,j,Ut,ie,Yt)}}function wd(E,z,j,X,K,Et){N!==null&&K.isNodeMaterial&&N.setObject(E,K),E.onBeforeRender(C,z,j,X,K,Et),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(C,z,j,X,E,Et),K.transparent===!0&&K.side===pe&&K.forceSinglePass===!1?(K.side=gi,K.needsUpdate=!0,C.renderBufferDirect(j,z,X,K,E,Et),K.side=Ms,K.needsUpdate=!0,C.renderBufferDirect(j,z,X,K,E,Et),K.side=pe):C.renderBufferDirect(j,z,X,K,E,Et),E.onAfterRender(C,z,j,X,K,Et)}function Td(E){let z=0;for(let j of E)j.texture!==null&&z++;return z}function ca(E,z,j){z.isScene!==!0&&(z=ae);let X=qt.get(E),K=M.state.lights,Et=M.state.shadowsArray,Gt=K.state.version,Ct=ot.getParameters(E,K.state,Et,z,j,M.state.lightProbeGridArray),Ut=ot.getProgramCacheKey(Ct),Yt=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,X.fog=z.fog;let ie=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=P.get(E.envMap||X.environment,ie),X.envMapRotation=X.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Yt===void 0&&(E.addEventListener("dispose",ce),Yt=new Map,X.programs=Yt,X.programVariants=new Map);let ge=Yt.get(Ut);if(ge!==void 0){if(X.currentProgram===ge&&X.lightsStateVersion===Gt)return Ed(E,Ct),ge}else Ct.uniforms=ot.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,j,Ct),E.onBeforeCompile(Ct,C),ge=ot.acquireProgram(Ct,Ut),Yt.set(Ut,ge),X.uniforms=Ct.uniforms;let Ht=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ht.clippingPlanes=at.uniform),Ed(E,Ct),X.needsLights=Cm(E),X.lightsStateVersion=Gt,X.needsLights&&(Ht.ambientLightColor.value=K.state.ambient,Ht.sunLights.value=K.state.sun,Ht.sunLightShadows.value=K.state.sunShadow,Ht.directionalLights.value=K.state.directional,Ht.directionalLightShadows.value=K.state.directionalShadow,Ht.spotLights.value=K.state.spot,Ht.spotLightShadows.value=K.state.spotShadow,Ht.rectAreaLights.value=K.state.rectArea,Ht.ltc_1.value=K.state.rectAreaLTC1,Ht.ltc_2.value=K.state.rectAreaLTC2,Ht.pointLights.value=K.state.point,Ht.pointLightShadows.value=K.state.pointShadow,Ht.hemisphereLights.value=K.state.hemi,Ht.sunShadowMatrix.value=K.state.sunShadowMatrix,Ht.sunShadowCascade.value=K.state.sunShadowCascade,Ht.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ht.spotLightMatrix.value=K.state.spotLightMatrix,Ht.spotLightMap.value=K.state.spotLightMap,Ht.pointShadowMatrix.value=K.state.pointShadowMatrix),X.numLightProbeGrids=Td(M.state.lightProbeGridArray),X.currentProgram=ge,X.uniformsList=null,ge}function Tm(E,z,j,X,K){let Et=qt.get(E),Gt=Et.currentProgram.id+","+X+","+K,Ct=Et.programVariants.get(Gt);return Ct===void 0?(Ct=ca(E,z,j),Et.programVariants.set(Gt,Ct)):(Et.currentProgram=Ct,Et.uniformsList=null,Et.outputColorSpace=X,Et.toneMapping=K),Ct}function Ad(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=Yr.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Ed(E,z){let j=qt.get(E);j.outputColorSpace=z.outputColorSpace,j.batching=z.batching,j.batchingColor=z.batchingColor,j.instancing=z.instancing,j.instancingColor=z.instancingColor,j.instancingMorph=z.instancingMorph,j.skinning=z.skinning,j.morphTargets=z.morphTargets,j.morphNormals=z.morphNormals,j.morphColors=z.morphColors,j.morphTargetsCount=z.morphTargetsCount,j.numClippingPlanes=z.numClippingPlanes,j.numIntersection=z.numClipIntersection,j.vertexAlphas=z.vertexAlphas,j.vertexTangents=z.vertexTangents,j.toneMapping=z.toneMapping}function Am(E,z,j,X,K){z.isScene!==!0&&(z=ae),Kt.resetTextureUnits();let Et=z.fog,Gt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?z.environment:null,Ct=Y===null?C.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ve.workingColorSpace,Ut=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Yt=P.get(X.envMap||Gt,Ut),ie=X.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ge=!!j.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ht=!!j.morphAttributes.position,fe=!!j.morphAttributes.normal,Xe=!!j.morphAttributes.color,Le=zi;X.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Le=C.toneMapping);let Pe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,xi=Pe!==void 0?Pe.length:0,Vt=qt.get(X),Ei=M.state.lights;if(ut===!0&&(Pt===!0||E!==et)){let Fe=E===et&&X.id===q;at.setState(X,E,Fe)}let we=!1,Bs=!1;X.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==Ei.state.version||K.isBatchedMesh&&Vt.batching===!1||!K.isBatchedMesh&&Vt.batching===!0||K.isBatchedMesh&&Vt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Vt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Vt.instancing===!1||!K.isInstancedMesh&&Vt.instancing===!0||K.isSkinnedMesh&&Vt.skinning===!1||!K.isSkinnedMesh&&Vt.skinning===!0||K.isInstancedMesh&&Vt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Vt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Vt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Vt.instancingMorph===!1&&K.morphTexture!==null||Vt.envMap!==Yt||X.fog===!0&&Vt.fog!==Et||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==at.numPlanes||Vt.numIntersection!==at.numIntersection)||Vt.vertexAlphas!==ie||Vt.vertexTangents!==ge||Vt.morphTargets!==Ht||Vt.morphNormals!==fe||Vt.morphColors!==Xe||Vt.morphTargetsCount!==xi||Vt.numLightProbeGrids!==Td(M.state.lightProbeGridArray)?we=!0:(Vt.outputColorSpace!==Ct||Vt.toneMapping!==Le)&&(Bs=!0):(we=!0,Vt.__version=X.version);let _i=Vt.currentProgram;(we===!0||Bs===!0)&&(_i=Bs===!0?Tm(X,z,K,Ct,Le):ca(X,z,K),N&&X.isNodeMaterial&&N.onUpdateProgram(X,_i,Vt));let Eo=!1,us=!1,zs=!1,Se=_i.getUniforms(),li=Vt.uniforms;if(Mt.useProgram(_i.program)&&(Eo=!0,us=!0,zs=!0),X.id!==q&&(q=X.id,us=!0),Eo||et!==E){Mt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Se.setValue(B,"projectionMatrix",E.projectionMatrix),Se.setValue(B,"viewMatrix",E.matrixWorldInverse);let ni=Se.map.cameraPosition;ni!==void 0&&ni.setValue(B,Zt.setFromMatrixPosition(E.matrixWorld)),Ee.logarithmicDepthBuffer&&Se.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Se.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),et!==E&&(et=E,us=!0,zs=!0)}if(Vt.needsLights&&(Ei.state.sunShadowMap.length>0&&Se.setValue(B,"sunShadowMap",Ei.state.sunShadowMap,Kt),Ei.state.directionalShadowMap.length>0&&Se.setValue(B,"directionalShadowMap",Ei.state.directionalShadowMap,Kt),Ei.state.spotShadowMap.length>0&&Se.setValue(B,"spotShadowMap",Ei.state.spotShadowMap,Kt),Ei.state.pointShadowMap.length>0&&Se.setValue(B,"pointShadowMap",Ei.state.pointShadowMap,Kt)),K.isSkinnedMesh){Se.setOptional(B,K,"bindMatrix"),Se.setOptional(B,K,"bindMatrixInverse");let Fe=K.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),Se.setValue(B,"boneTexture",Fe.boneTexture,Kt))}K.isBatchedMesh&&(Se.setOptional(B,K,"batchingTexture"),Se.setValue(B,"batchingTexture",K._matricesTexture,Kt),Se.setOptional(B,K,"batchingIdTexture"),Se.setValue(B,"batchingIdTexture",K._indirectTexture,Kt),Se.setOptional(B,K,"batchingColorTexture"),K._colorsTexture!==null&&Se.setValue(B,"batchingColorTexture",K._colorsTexture,Kt));let vn=j.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&F.update(K,j,_i),(us||Vt.receiveShadow!==K.receiveShadow)&&(Vt.receiveShadow=K.receiveShadow,Se.setValue(B,"receiveShadow",K.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&z.environment!==null&&(li.envMapIntensity.value=z.environmentIntensity),li.dfgLUT!==void 0&&(li.dfgLUT.value=N_()),us){if(Se.setValue(B,"toneMappingExposure",C.toneMappingExposure),Vt.needsLights&&Em(li,zs),Et&&X.fog===!0&&St.refreshFogUniforms(li,Et),St.refreshMaterialUniforms(li,X,A,tt,M.state.transmissionRenderTarget[E.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Fe=S,ni=0;for(let Dn of M.state.lightProbeGridArray)Dn.texture!==null&&(Fe.textures[ni]=Dn.texture,Fe.min[ni]=Dn.boundingBox.min,Fe.max[ni]=Dn.boundingBox.max,Fe.resolution[ni]=Dn.resolution,Fe.intensity[ni]=Dn.intensity,ni++);for(let Dn in Fe)Fe[Dn].length=ni;li.probesSH.value=Fe.textures,li.probesMin.value=Fe.min,li.probesMax.value=Fe.max,li.probesResolution.value=Fe.resolution,li.probesIntensity.value=Fe.intensity}Yr.upload(B,Ad(Vt),li,Kt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Yr.upload(B,Ad(Vt),li,Kt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Se.setValue(B,"center",K.center),Se.setValue(B,"modelViewMatrix",K.modelViewMatrix),Se.setValue(B,"normalMatrix",K.normalMatrix),Se.setValue(B,"modelMatrix",K.matrixWorld),X.uniformsGroups!==void 0){let Fe=X.uniformsGroups;for(let ni=0,Dn=Fe.length;ni<Dn;ni++){let Rd=Fe[ni];Dt.update(Rd,_i),Dt.bind(Rd,_i)}}return _i}function Em(E,z){E.ambientLightColor.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Cm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(E,z,j){let X=qt.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),qt.get(E.texture).__webglTexture=z,qt.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:j,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let j=qt.get(E);j.__webglFramebuffer=z,j.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,j=0){Y=E,V=z,G=j;let X=null,K=!1,Et=!1;if(E){let Ct=qt.get(E);if(Ct.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(B.FRAMEBUFFER,Ct.__webglFramebuffer),H.copy(E.viewport),lt.copy(E.scissor),bt=E.scissorTest,Mt.viewport(H),Mt.scissor(lt),Mt.setScissorTest(bt),q=-1;return}else if(Ct.__webglFramebuffer===void 0)Kt.setupRenderTarget(E);else if(Ct.__hasExternalTextures)Kt.rebindTextures(E,qt.get(E.texture).__webglTexture,qt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ie=E.depthTexture;if(Ct.__boundDepthTexture!==ie){if(ie!==null&&qt.has(ie)&&(E.width!==ie.image.width||E.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(E)}}let Ut=E.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Et=!0);let Yt=qt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Yt[z])?X=Yt[z][j]:X=Yt[z],K=!0):E.samples>0&&Kt.useMultisampledRTT(E)===!1?X=qt.get(E).__webglMultisampledFramebuffer:Array.isArray(Yt)?X=Yt[j]:X=Yt,H.copy(E.viewport),lt.copy(E.scissor),bt=E.scissorTest}else H.copy(st).multiplyScalar(A).round(),lt.copy(It).multiplyScalar(A).round(),bt=Lt;if(j!==0&&(X=D),Mt.bindFramebuffer(B.FRAMEBUFFER,X)&&Mt.drawBuffers(E,X),Mt.viewport(H),Mt.scissor(lt),Mt.setScissorTest(bt),K){let Ct=qt.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ct.__webglTexture,j)}else if(Et){let Ct=z;for(let Ut=0;Ut<E.textures.length;Ut++){let Yt=qt.get(E.textures[Ut]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ut,Yt.__webglTexture,j,Ct)}}else if(E!==null&&j!==0){let Ct=qt.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ct.__webglTexture,j)}q=-1};function Cd(E){let z=qt.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=Ee.textureFormatReadable(E.format),z.__typeReadable=Ee.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,j,X,K,Et,Gt,Ct=0){if(!(E&&E.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=qt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ut=Ut[Gt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let Yt=Mt.getBoundFramebuffer(B.READ_FRAMEBUFFER);Mt.bindFramebuffer(B.READ_FRAMEBUFFER,Ut);try{let ie=E.textures[Ct],ge=ie.format,Ht=ie.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ct);let fe=Cd(ie);if(fe.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-X&&j>=0&&j<=E.height-K&&B.readPixels(z,j,X,K,yt.convert(ge),yt.convert(Ht),Et)}finally{Mt.bindFramebuffer(B.READ_FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(E,z,j,X,K,Et,Gt,Ct=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=qt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ut=Ut[Gt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(z>=0&&z<=E.width-X&&j>=0&&j<=E.height-K){let Yt=Mt.getBoundFramebuffer(B.READ_FRAMEBUFFER);Mt.bindFramebuffer(B.READ_FRAMEBUFFER,Ut);let ie=E.textures[Ct],ge=ie.format,Ht=ie.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ct);let fe=Cd(ie);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Xe),B.bufferData(B.PIXEL_PACK_BUFFER,Et.byteLength,B.STREAM_READ),B.readPixels(z,j,X,K,yt.convert(ge),yt.convert(Ht),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(B.READ_FRAMEBUFFER,Yt);let Le=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await $f(B,Le,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Xe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Et),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Xe),B.deleteSync(Le),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,j=0){let X=Math.pow(2,-j),K=Math.floor(E.image.width*X),Et=Math.floor(E.image.height*X),Gt=z!==null?z.x:0,Ct=z!==null?z.y:0;Kt.setTexture2D(E,0),Mt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,j,0,0,Gt,Ct,K,Et),Mt.unbindTexture()},this.copyTextureToTexture=function(E,z,j=null,X=null,K=0,Et=0){let Gt,Ct,Ut,Yt,ie,ge,Ht,fe,Xe,Le=E.isCompressedTexture?E.mipmaps[Et]:E.image;if(j!==null)Gt=j.max.x-j.min.x,Ct=j.max.y-j.min.y,Ut=j.isBox3?j.max.z-j.min.z:1,Yt=j.min.x,ie=j.min.y,ge=j.isBox3?j.min.z:0;else{let Se=Math.pow(2,-K);Gt=Math.floor(E.width*Se),Ct=Math.floor(E.height*Se),E.isDataArrayTexture?Ut=Le.depth:E.isData3DTexture?Ut=Math.floor(Le.depth*Se):Ut=1,Yt=0,ie=0,ge=0}X!==null?(Ht=X.x,fe=X.y,Xe=X.z):(Ht=0,fe=0,Xe=0);let Pe=yt.convert(z.format),xi=yt.convert(z.type),Vt;z.isData3DTexture?(Kt.setTexture3D(z,0),Vt=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Kt.setTexture2DArray(z,0),Vt=B.TEXTURE_2D_ARRAY):(Kt.setTexture2D(z,0),Vt=B.TEXTURE_2D),Mt.activeTexture(B.TEXTURE0),Mt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),Mt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Mt.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);let Ei=Mt.getParameter(B.UNPACK_ROW_LENGTH),we=Mt.getParameter(B.UNPACK_IMAGE_HEIGHT),Bs=Mt.getParameter(B.UNPACK_SKIP_PIXELS),_i=Mt.getParameter(B.UNPACK_SKIP_ROWS),Eo=Mt.getParameter(B.UNPACK_SKIP_IMAGES);Mt.pixelStorei(B.UNPACK_ROW_LENGTH,Le.width),Mt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Le.height),Mt.pixelStorei(B.UNPACK_SKIP_PIXELS,Yt),Mt.pixelStorei(B.UNPACK_SKIP_ROWS,ie),Mt.pixelStorei(B.UNPACK_SKIP_IMAGES,ge);let us=E.isDataArrayTexture||E.isData3DTexture,zs=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let Se=qt.get(E),li=qt.get(z),vn=qt.get(Se.__renderTarget),Fe=qt.get(li.__renderTarget);Mt.bindFramebuffer(B.READ_FRAMEBUFFER,vn.__webglFramebuffer),Mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let ni=0;ni<Ut;ni++)us&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qt.get(E).__webglTexture,K,ge+ni),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qt.get(z).__webglTexture,Et,Xe+ni)),B.blitFramebuffer(Yt,ie,Yt+Gt,ie+Ct,Ht,fe,Ht+Gt,fe+Ct,B.DEPTH_BUFFER_BIT,B.NEAREST);Mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||qt.has(E)){let Se=qt.get(E),li=qt.get(z);Mt.bindFramebuffer(B.READ_FRAMEBUFFER,O),Mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let vn=0;vn<Ut;vn++)us?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Se.__webglTexture,K,ge+vn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Se.__webglTexture,K),zs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,li.__webglTexture,Et,Xe+vn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,li.__webglTexture,Et),K!==0?B.blitFramebuffer(Yt,ie,Yt+Gt,ie+Ct,Ht,fe,Ht+Gt,fe+Ct,B.COLOR_BUFFER_BIT,B.NEAREST):zs?B.copyTexSubImage3D(Vt,Et,Ht,fe,Xe+vn,Yt,ie,Gt,Ct):B.copyTexSubImage2D(Vt,Et,Ht,fe,Yt,ie,Gt,Ct);Mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else zs?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Vt,Et,Ht,fe,Xe,Gt,Ct,Ut,Pe,xi,Le.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(Vt,Et,Ht,fe,Xe,Le.width,Le.height,Ut,Pe,Le.data):B.texSubImage3D(Vt,Et,Ht,fe,Xe,Gt,Ct,Ut,Pe,xi,Le):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Et,Ht,fe,Gt,Ct,Pe,xi,Le.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Et,Ht,fe,Le.width,Le.height,Pe,Le.data):B.texSubImage2D(B.TEXTURE_2D,Et,Ht,fe,Gt,Ct,Pe,xi,Le);Mt.pixelStorei(B.UNPACK_ROW_LENGTH,Ei),Mt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,we),Mt.pixelStorei(B.UNPACK_SKIP_PIXELS,Bs),Mt.pixelStorei(B.UNPACK_SKIP_ROWS,_i),Mt.pixelStorei(B.UNPACK_SKIP_IMAGES,Eo),Et===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&B.generateMipmap(Vt),Mt.unbindTexture()},this.initRenderTarget=function(E){qt.get(E).__webglFramebuffer===void 0&&Kt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Kt.setTextureCube(E,0):E.isData3DTexture?Kt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Kt.setTexture2DArray(E,0):Kt.setTexture2D(E,0),Mt.unbindTexture()},this.resetState=function(){V=0,G=0,Y=null,Mt.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var In={};Pm(In,{A:()=>Li,B:()=>hi,BRIDGE:()=>ta,CABIN:()=>uo,CELL:()=>me,FORDS:()=>Uc,H:()=>Be,HALF:()=>se,N:()=>Tt,NRM:()=>Hn,PLACES:()=>hn,ROADS:()=>Rn,SIZE:()=>Di,SPAWN:()=>U_,ZONES:()=>$u,basinAt:()=>Ju,canopyAt:()=>mo,deckAt:()=>ss,generate:()=>ju,grassAt:()=>Ku,gravelAt:()=>ea,groundAt:()=>ue,halfWidthAt:()=>Is,maskMeadow:()=>rr,maskMountain:()=>Cs,maskMud:()=>sr,mudAt:()=>Zu,river:()=>Ti,riverAt:()=>Pn,riverLevel:()=>jr,riverWidth:()=>fo,roadDist:()=>Ps,rockAt:()=>po,slopeAt:()=>Oc,zoneAt:()=>Qu});var ht=(s,t=0,e=1)=>s<t?t:s>e?e:s,mt=(s,t,e)=>s+(t-s)*e,Bt=(s,t,e)=>{let i=ht((e-s)/(t-s));return i*i*(3-2*i)},qe=(s,t,e,i)=>mt(s,t,1-Math.exp(-e*i)),is=(s,t,e)=>s<t?Math.min(t,s+e):Math.max(t,s-e),Zi=(s,t)=>(s%t+t)%t;function ns(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var nr=new Uint8Array(512),co=new Float32Array(256),ho=new Float32Array(256);{let s=ns(90210),t=Array.from({length:256},(e,i)=>i);for(let e=255;e>0;e--){let i=s()*(e+1)|0;[t[e],t[i]]=[t[i],t[e]]}for(let e=0;e<512;e++)nr[e]=t[e&255];for(let e=0;e<256;e++){let i=s()*Math.PI*2;co[e]=Math.cos(i)*1.5,ho[e]=Math.sin(i)*1.5}}function Me(s,t){let e=Math.floor(s),i=Math.floor(t),n=s-e,r=t-i,a=e&255,o=i&255,l=n*n*n*(n*(n*6-15)+10),c=r*r*r*(r*(r*6-15)+10),h=nr[a]+o,d=nr[a+1]+o,u=nr[h],f=nr[d],p=nr[h+1],_=nr[d+1],g=co[u]*n+ho[u]*r,m=co[f]*(n-1)+ho[f]*r,x=co[p]*n+ho[p]*(r-1),b=co[_]*(n-1)+ho[_]*(r-1);return mt(mt(g,m,l),mt(x,b,l),c)}function Kr(s,t,e=4){let i=0,n=.5;for(let r=0;r<e;r++)i+=n*Me(s,t),s=s*2.03+17.1,t=t*2.03-9.7,n*=.5;return i}function Nc(s,t,e=4){let i=0,n=.5;for(let r=0;r<e;r++){let a=1-Math.abs(Me(s,t))*1.4;i+=n*a*a,s=s*2.07+31.7,t=t*2.07+11.3,n*=.5}return i}function Fc(s,t,e=!1){let i=s.length,n=[],r=a=>e?s[Zi(a,i)]:s[ht(a,0,i-1)];for(let a=0;a<(e?i:i-1);a++){let o=r(a-1),l=r(a),c=r(a+1),h=r(a+2),d=Math.max(2,Math.ceil(Math.hypot(c[0]-l[0],c[1]-l[1])/t));for(let u=0;u<d;u++){let f=u/d,p=f*f,_=p*f,g=m=>.5*(2*l[m]+(c[m]-o[m])*f+(2*o[m]-5*l[m]+4*c[m]-h[m])*p+(3*l[m]-o[m]-3*c[m]+h[m])*_);n.push([g(0),g(1)])}}return e||n.push([...s[i-1]]),n}var ki=()=>new Promise(s=>setTimeout(s,0));var Di=1536,Tt=1025,me=1.5,se=768,Be=new Float32Array(Tt*Tt),Hn=new Uint8Array(Tt*Tt*4),Li=new Uint8Array(Tt*Tt*4),hi=new Uint8Array(Tt*Tt*4),F_=[[-160,-800],[-90,-640],[-105,-500],[-30,-360],[30,-200],[55,-30],[20,130],[70,290],[125,440],[230,580],[250,800]],Ti=Fc(F_,6),jr=s=>mt(17,2.5,s/(Ti.length-1)),fo=s=>7.6+2.2*Me(s*.13,4.2),$u=[{id:"forest",name:"Dense Forest"},{id:"mountain",name:"Mountain Trail"},{id:"river",name:"River Crossing"},{id:"mud",name:"Muddy Forest"},{id:"meadow",name:"Open Meadow"}],Cs=(s,t)=>Bt(560,170,Math.hypot(s+500,t+540)+60*Me(s/160,t/160)),rr=(s,t)=>Bt(400,250,Math.hypot(s-390,(t+130)*.95)+60*Me(s/120,t/120+9)),sr=(s,t)=>Bt(330,200,Math.hypot(s-420,t-480)+40*Me(s/120+5,t/120)),Rn=[{id:"loop",closed:!0,hw:3.3,pts:[[-470,330],[-500,180],[-430,60],[-510,-60],[-590,-170],[-560,-300],[-440,-330],[-360,-420],[-420,-540],[-300,-600],[-185,-530],[-60,-478],[40,-470],[190,-540],[340,-480],[420,-340],[330,-210],[400,-70],[530,40],[500,190],[560,330],[450,450],[300,400],[200,458],[55,432],[-20,400],[-110,470],[-240,400],[-350,460]]},{id:"ridge",hw:2.7,kind:"rock",pts:[[-560,-300],[-640,-390],[-590,-470],[-650,-560],[-560,-610],[-500,-670],[-545,-700]]},{id:"bog",hw:3,kind:"mud",pts:[[560,330],[610,440],[545,575],[430,612],[345,545],[385,480],[300,400]]},{id:"ford",hw:2.8,pts:[[330,-210],[205,-150],[100,-50],[10,-15],[-70,45],[-190,0],[-300,75],[-430,60]]},{id:"hay",hw:3.4,kind:"grass",pts:[[400,-70],[265,5],[225,140],[330,240],[500,190]]},{id:"deer",hw:2.2,pts:[[-190,0],[-150,130],[-235,255],[-180,330],[-240,400]]}],uo={x:-492,z:372},U_={road:"loop",i:4},ta={hw:2.6,a:null,b:null,h:0},Uc=[],hn=[{id:"cabin",name:"Ranger Cabin",x:-478,z:352,camp:!0},{id:"summit",name:"Summit Lookout",x:-543,z:-698},{id:"bridge",name:"Timber Bridge",x:-106,z:-497},{id:"ford",name:"Middle Ford",x:48,z:-28},{id:"oak",name:"Lone Oak",x:300,z:82},{id:"camp",name:"Meadow Camp",x:512,z:118,camp:!0},{id:"bog",name:"Black Bog",x:505,z:598},{id:"glade",name:"Deer Glade",x:-205,z:215}],Qr=(s,t)=>t*Tt+s,cn=s=>(s+se)/me;function ue(s,t){let e=ht(cn(s),0,Tt-1.001),i=ht(cn(t),0,Tt-1.001),n=e|0,r=i|0;e-=n,i-=r;let a=Qr(n,r),o=Be[a],l=Be[a+1],c=Be[a+Tt],h=Be[a+Tt+1];return e+i<1?o+(l-o)*e+(c-o)*i:h+(c-h)*(1-e)+(l-h)*(1-i)}var Rs=(s,t,e,i)=>{let n=ht(cn(e),0,Tt-1.001),r=ht(cn(i),0,Tt-1.001),a=n|0,o=r|0;n-=a,r-=o;let l=Qr(a,o)*4+t,c=Tt*4;return mt(mt(s[l],s[l+4],n),mt(s[l+c],s[l+c+4],n),r)/255},Ps=(s,t)=>Rs(Li,0,s,t)*12,Zu=(s,t)=>Rs(Li,1,s,t),po=(s,t)=>Rs(Li,2,s,t),Ju=(s,t)=>Rs(Li,3,s,t),mo=(s,t)=>Rs(hi,0,s,t),ea=(s,t)=>Rs(hi,1,s,t),Ku=(s,t)=>Rs(hi,2,s,t),Is=(s,t)=>Rs(hi,3,s,t)*6;function Oc(s,t){return Math.hypot(ue(s+1.5,t)-ue(s-1.5,t),ue(s,t+1.5)-ue(s,t-1.5))/(2*1.5)}function Pn(s,t,e={}){let i=1e9,n=0;for(let h=0;h<Ti.length;h+=4){let d=(Ti[h][0]-s)**2+(Ti[h][1]-t)**2;d<i&&(i=d,n=h)}i=1e9;let r=n,a=0;for(let h=Math.max(0,n-5);h<Math.min(Ti.length-1,n+5);h++){let d=Ti[h],u=Ti[h+1],f=u[0]-d[0],p=u[1]-d[1],_=ht(((s-d[0])*f+(t-d[1])*p)/(f*f+p*p)),g=(d[0]+f*_-s)**2+(d[1]+p*_-t)**2;g<i&&(i=g,r=h,a=_)}let o=Ti[r],l=Ti[Math.min(r+1,Ti.length-1)],c=Math.hypot(l[0]-o[0],l[1]-o[1])||1;return e.d=Math.sqrt(i),e.level=mt(jr(r),jr(r+1),a),e.w=fo(r+a),e.fx=(l[0]-o[0])/c,e.fz=(l[1]-o[1])/c,e.s=r+a,e}function Qu(s,t){if(Pn(s,t).d<26)return 2;let e=Cs(s,t),i=rr(s,t),n=sr(s,t);return e>.45&&e>i?1:n>.5?3:i>.5?4:0}async function ju(s){let i=new Float32Array(66049),n=new Float32Array(257*257),r=new Float32Array(257*257),a={};for(let y=0;y<257;y++){y%40===0&&(s(.02+.2*y/257),await ki());for(let M=0;M<257;M++){let v=M*me*4-se,w=y*me*4-se,R=y*257+M;Pn(v,w,a),n[R]=a.d,r[R]=a.level;let C=Cs(v,w),L=rr(v,w),N=sr(v,w),D=1-.72*L-.55*N,O=v+40*Me(v/210,w/210),k=w+40*Me(v/210+7,w/210-3),V=17+D*(30*Kr(O/330,k/330,3)+10*Kr(O/95+3,k/95,3))+2.2*Kr(v/34,w/34,2);V+=C*(34+92*Nc(O/380+1.7,k/380+.4,4)*Bt(0,1,C))-N*4;let G=Bt(610,790,Math.max(Math.abs(v),Math.abs(w))+30*Me(v/90,w/90));V+=G*(52+40*Me(v/170,w/170))*Bt(14,150,a.d);let Y=a.level+1.1;i[R]=mt(Y,Math.max(V,Y+1.5*Bt(20,60,a.d)),Bt(12,95,a.d))}}let o=(y,M)=>i[ht(M,0,256)*257+ht(y,0,256)],l=(y,M,v,w,R)=>M+.5*R*(v-y+R*(2*y-5*M+4*v-w+R*(3*(M-v)+w-y)));for(let y=0;y<Tt;y++){y%100===0&&(s(.22+.2*y/Tt),await ki());let M=y/4,v=Math.min(M|0,255),w=M-v,R=[0,0,0,0];for(let C=0;C<Tt;C++){let L=C/4,N=Math.min(L|0,255),D=L-N;for(let V=0;V<4;V++)R[V]=l(o(N-1,v-1+V),o(N,v-1+V),o(N+1,v-1+V),o(N+2,v-1+V),D);let O=C*me-se,k=y*me-se;Be[Qr(C,y)]=l(R[0],R[1],R[2],R[3],w)+.42*Me(O/11,k/11)+.13*Me(O/4.1,k/4.1)}}let c=new Float32Array(Tt*Tt).fill(99),h=new Float32Array(Tt*Tt),d=new Float32Array(Tt*Tt).fill(8),u=new Float32Array(Tt*Tt),f=[-100,-495],p=(y,M)=>Fc(Rn.find(v=>v.id===y).pts,2,y==="loop").filter(v=>Math.hypot(v[0]-f[0],v[1]-f[1])>M).reduce((v,w)=>{let R=Pn(w[0],w[1]).d;return R<v[2]?[w[0],w[1],R]:v},[0,0,1e9]),_=Uc;_.push(p("ford",0),p("loop",60)),kp(Ti.map((y,M)=>[y[0],y[1],jr(M),fo(M)]),24,(y,M,v,w)=>{M<c[y]&&(c[y]=M,h[y]=v,d[y]=w)});for(let y=0;y<Tt*Tt;y++)if(c[y]<24){let M=c[y],v=d[y],w=y%Tt*me-se,R=(y/Tt|0)*me-se,C=Math.max(..._.map(L=>Bt(24,11,Math.hypot(w-L[0],R-L[1]))));u[y]=C,Be[y]=M<v?h[y]-zp(M,v,C):mt(h[y]+(M-v)*.14,Be[y],Bt(v+.5,v+13,M))}s(.46),await ki();let g=new Float32Array(Tt*Tt).fill(99),m=new Float32Array(Tt*Tt).fill(3),x=new Float32Array(Tt*Tt),b=new Uint8Array(Tt*Tt);for(let y of Rn){let M=y.path=Fc(y.pts,2,y.closed),v=M.length,w=M.map(J=>Pn(J[0],J[1])),R=M.map(J=>ue(J[0],J[1])),C=M.map((J,tt)=>w[tt].d<w[tt].w+5&&Math.hypot(J[0]-f[0],J[1]-f[1])<45),L=y.kind==="rock"?9:14,N=R.slice();M.forEach((J,tt)=>{C[tt]?N[tt]=w[tt].level+3:w[tt].d<w[tt].w+4&&(N[tt]=w[tt].level-.3)});for(let J=0;J<3;J++)N=N.map((tt,A)=>{let U=0,it=0;for(let st=-L;st<=L;st++){let It=y.closed?Zi(A+st,v):ht(A+st,0,v-1),Lt=L+1-Math.abs(st);U+=N[It]*Lt,it+=Lt}return U/it});let D=y.kind==="rock"?.27:.17,O=J=>Math.hypot(M[Zi(J+1,v)][0]-M[J][0],M[Zi(J+1,v)][1]-M[J][1])*D,k=y.closed?2*v:v-1,V=(J,tt)=>{for(let A=0;A<k;A++){let U=A%v,it=(U+1)%v;J[it]=Math.min(J[it],J[U]+O(U)),tt[it]=Math.max(tt[it],tt[U]-O(U))}for(let A=k;A-- >0;){let U=A%v,it=(U+1)%v;J[U]=Math.min(J[U],J[it]+O(U)),tt[U]=Math.max(tt[U],tt[it]-O(U))}return[J,tt]},[G,Y]=V(N.slice(),N.slice()),q=J=>C[J]?w[J].level+3:w[J].d<w[J].w+3?w[J].level-.3:null,[et,H]=V(M.map((J,tt)=>q(tt)??1e9),M.map((J,tt)=>q(tt)??-1e9));if(N=N.map((J,tt)=>ht((G[tt]+Y[tt])/2,H[tt],et[tt])),!y.closed){let J=0,tt=0,A=Math.max(D,.2);for(let U=0;U<v;U++){let it=A*Math.max(0,J-4);N[U]=ht(N[U],R[0]-it,R[0]+it),J+=O(U%(v-1))/D}if(y.id!=="ridge")for(let U=v-1;U>=0;U--){let it=A*Math.max(0,tt-4);N[U]=ht(N[U],R[v-1]-it,R[v-1]+it),tt+=O(Math.max(U-1,0))/D}}y.h=N;let lt=M.map((J,tt)=>{let A=sr(J[0],J[1]),U=Me(tt*.043+y.hw*9,3.3),it=Cs(J[0],J[1])<.2?1:0;return y.kind==="mud"?Bt(-.25,.2,U):A>.3?Bt(.05,.4,U)*.9:it*Bt(.42,.62,U)*.75}),bt=M.map((J,tt)=>[J[0],J[1],N[tt],lt[tt],C[tt]?1:0]);y.closed&&bt.push(bt[0]);let $=new Map,Z=y.hw+(y.id==="loop"||y.kind==="rock"?34:13);kp(bt,Z,(J,tt,A,U,it)=>{let st=$.get(J);(!st||tt<st[0])&&$.set(J,[tt,A,U,it])});for(let[J,[tt,A,U,it]]of $){if(it>.5){tt<g[J]&&tt<y.hw&&(g[J]=Math.max(tt,5));continue}Be[J]=mt(A-.06*Bt(y.hw,0,tt),Be[J],Bt(y.hw+.8,y.hw+ht(Math.abs(Be[J]-A)*1.9,11,33),tt)),tt<g[J]&&(g[J]=tt,m[J]=y.hw,b[J]=y.kind==="rock"?1:y.kind==="grass"?2:0),x[J]=Math.max(x[J],U*Bt(y.hw+2.2,y.hw-.6,tt))}if(s(.46+.3*(Rn.indexOf(y)+1)/Rn.length),await ki(),y.id==="loop"){let J=C.map((U,it)=>U?it:-1).filter(U=>U>=0),tt=J[0]-2,A=J[J.length-1]+2;ta.a=[...M[tt],N[tt]],ta.b=[...M[A],N[A]]}}let S=(y,M,v)=>{let w=ue(y,M);for(let R=Math.floor(cn(M-v*1.8));R<cn(M+v*1.8);R++)for(let C=Math.floor(cn(y-v*1.8));C<cn(y+v*1.8);C++){let L=Qr(C,R),N=Math.hypot(C*me-se-y,R*me-se-M);Be[L]=mt(w,Be[L],Math.max(Bt(v,v*1.8,N),Bt(4.5,1,g[L])))}};S(uo.x,uo.z,13),S(524,126,10);for(let y=0;y<Tt*Tt;y++)c[y]<d[y]&&(Be[y]=Math.min(Be[y],h[y]-zp(c[y],d[y],u[y])));for(let y=0;y<Tt;y++){y%128===0&&(s(.77+.13*y/Tt),await ki());for(let M=0;M<Tt;M++){let v=Qr(M,y),w=v*4,R=M*me-se,C=y*me-se,L=Be[y*Tt+Math.max(M-1,0)],N=Be[y*Tt+Math.min(M+1,Tt-1)],D=Be[Math.max(y-1,0)*Tt+M],O=Be[Math.min(y+1,Tt-1)*Tt+M],k=(L-N)/(2*me),V=(D-O)/(2*me),G=1/Math.hypot(k,1,V),Y=Math.hypot(k,V);Hn[w]=(k*G*.5+.5)*255,Hn[w+1]=(V*G*.5+.5)*255,Hn[w+2]=ht(Y)*255,Hn[w+3]=255;let q=Cs(R,C),et=rr(R,C),H=sr(R,C),lt=Bt(m[v]+1,m[v]-.8,g[v]),bt=Me(R/23,C/23)+.5*Me(R/9,C/9),$=Math.max(x[v],H*Bt(.35,.75,bt+.15)*Bt(.3,.1,Y)*.9*(g[v]>m[v]+2?1:0)),Z=Bt(d[v]+9,d[v]+1.5,c[v]+3*Me(R/6,C/6)),J=ht(q*Bt(.42,.8,Y+.3*bt)+(b[v]===1?lt*.75:0)+q*lt*.3+Bt(.75,1.1,Y)*.8);$*=1-Z;let tt=ht((.5+.75*Me(R/5.2,C/5.2)+.3*Me(R/13,C/13))*(.3+.7*Math.max(lt,$))+$*.22)*Bt(.2,.07,Y)*(1-J*.7);Li[w]=ht(g[v]/12)*255,Li[w+1]=$*255,Li[w+2]=J*255,Li[w+3]=tt*255;let A=Bt(-.35,.25,Me(R/19+40,C/19)),U=ht(Math.max(et,.22+.7*A)*(1-lt*(b[v]===2?.55:.97))*(1-$)*(1-J)*(1-Z*.85)*Bt(1,.5,Y));hi[w+1]=Z*255,hi[w+2]=U*255,hi[w+3]=m[v]/6*255}}for(let y=0;y<Tt*Tt;y++)if(x[y]>.02){let M=y%Tt*me-se,v=(y/Tt|0)*me-se;Be[y]-=x[y]*(.16+.2*Me(M/3.7,v/3.7))}s(.9),await ki()}var zp=(s,t,e)=>mt(1.25,.4,e)*(1-(s/t)**2)**.7+.02;function kp(s,t,e){for(let i=0;i<s.length-1;i++){let n=s[i],r=s[i+1],a=r[0]-n[0],o=r[1]-n[1],l=a*a+o*o||1,c=Math.max(0,Math.ceil(cn(Math.min(n[0],r[0])-t))),h=Math.min(Tt-1,Math.floor(cn(Math.max(n[0],r[0])+t))),d=Math.max(0,Math.ceil(cn(Math.min(n[1],r[1])-t))),u=Math.min(Tt-1,Math.floor(cn(Math.max(n[1],r[1])+t)));for(let f=d;f<=u;f++)for(let p=c;p<=h;p++){let _=p*me-se,g=f*me-se,m=ht(((_-n[0])*a+(g-n[1])*o)/l),x=Math.hypot(n[0]+a*m-_,n[1]+o*m-g);x<t&&e(Qr(p,f),x,n[2]+(r[2]-n[2])*m,n[3]+(r[3]-n[3])*m,n[4]+(r[4]-n[4])*m)}}}function ss(s,t){let{a:e,b:i,hw:n}=ta,r=i[0]-e[0],a=i[1]-e[1],o=Math.hypot(r,a),l=((s-e[0])*r+(t-e[1])*a)/o,c=((s-e[0])*a-(t-e[1])*r)/o;return l<-.4||l>o+.4||Math.abs(c)>n?-1/0:mt(e[2],i[2],ht(l/o))+.12}var rs=(s=0,t=0,e=0)=>({value:new I(s,t,e)}),Ji=(s=0)=>({value:s}),vt={uTime:Ji(),uWind:Ji(.4),uWet:Ji(),uPud:Ji(.1),uRain:Ji(),uSunDir:rs(0,1,0),uSunCol:rs(1,1,1),uAmb:rs(.4,.5,.6),uFogCol:rs(.6,.7,.8),uFogSun:rs(1,.9,.7),uHaze:Ji(6e-4),uMist:Ji(0),uMistH:Ji(.16),uFogBase:Ji(0),uFogQ:Ji(1),uHeadPos:rs(),uHeadDir:rs(0,0,1),uHead:Ji(0),uCam:rs(),uCar:rs(),uRise:Ji(0),uRefl:{value:null},uReflM:{value:new ee},uReflOn:Ji(0)},xt={on:!1,make:null,fx:s=>s},Ls=`
uniform float uTime,uHaze,uMist,uMistH,uFogBase,uFogQ,uHead;
uniform vec3 uSunDir,uFogCol,uFogSun,uHeadPos,uHeadDir;
float fdHash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float fdNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(fdHash(i),fdHash(i+vec2(1,0)),f.x),mix(fdHash(i+vec2(0,1)),fdHash(i+vec2(1,1)),f.x),f.y);}
vec3 fdFog(vec3 c,vec3 wp){
  vec3 v=wp-cameraPosition;float d=length(v);vec3 r=v/max(d,1e-3);
  float hy=max(cameraPosition.y-uFogBase,-4.),ky=uMistH*r.y;
  float m=uMist*exp(-uMistH*hy)*(abs(ky)>1e-4?(1.-exp(-clamp(ky*d,-9.,9.)))/ky:d);
  if(uFogQ>.5){vec2 q=(cameraPosition.xz+v.xz*min(1.,60./d))*.022;float n=fdNoise(q+uTime*vec2(.05,.03))*.65+fdNoise(q*2.7-uTime*.04)*.35;m*=.45+1.1*n;}
  float f=1.-exp(-(uHaze*d+m)),s=max(dot(r,uSunDir),0.);
  vec3 fc=mix(uFogCol,uFogSun,pow(s,7.)*.75+pow(s,50.)*.25);
  if(uFogQ>1.5&&uHead>.01){ // headlight beam caught by the fog in front of this pixel
    vec3 o=cameraPosition-uHeadPos;float b=dot(r,uHeadDir),oh=dot(o,uHeadDir),t=clamp((oh*b-dot(r,o))/max(1.-b*b,.02),0.,d);
    vec3 q=o+r*t;float a=max(dot(q,uHeadDir),0.);float w=length(q-uHeadDir*a);
    fc+=vec3(1.,.9,.72)*uHead*step(.1,a)*exp(-w*w/(.25+a*a*.05))*8./(5.+a);
  }
  return mix(c,fc,clamp(f,0.,1.));
}`,O_=["uTime","uHaze","uMist","uMistH","uFogBase","uFogQ","uHead","uSunDir","uFogCol","uFogSun","uHeadPos","uHeadDir"],as=(s=[])=>Object.fromEntries([...O_,...s].map(t=>[t,vt[t]])),go=`uniform float uTime,uWind;
vec3 fdSway(vec3 wp,float k){float t=uTime*1.3+wp.x*.12+wp.z*.09;return vec3(sin(t)+.5*sin(t*2.3+wp.z),0.,cos(t*.8+wp.x*.3))*k*uWind;}`;function $e(s,t={}){return xt.on?xt.make(s,t):(s.fog=!1,t.defines&&(s.defines={...s.defines,...t.defines}),s.customProgramCacheKey=()=>(t.key??"")+s.type,s.onBeforeCompile=e=>{Object.assign(e.uniforms,as(["uWind",...t.use??[]]),t.u),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;
${go}
${t.vertHead??""}`).replace("#include <beginnormal_vertex>",t.vertNormal??"#include <beginnormal_vertex>").replace("#include <begin_vertex>",`#include <begin_vertex>
${t.vert??""}`).replace("#include <project_vertex>",`vec4 fdW=vec4(transformed,1.);
#ifdef USE_INSTANCING
fdW=instanceMatrix*fdW;
#endif
fdW=modelMatrix*fdW;${t.vertWorld??""}
vWP=fdW.xyz;vec4 mvPosition=viewMatrix*fdW;gl_Position=projectionMatrix*mvPosition;`).replace("#include <worldpos_vertex>",`#if defined(USE_ENVMAP)||defined(DISTANCE)||defined(USE_SHADOWMAP)||defined(USE_TRANSMISSION)||NUM_SPOT_LIGHT_COORDS>0
vec4 worldPosition=fdW;
#endif`);let i=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;
${Ls}
${t.fragHead??""}`).replace("#include <tonemapping_fragment>",`gl_FragColor.rgb=fdFog(gl_FragColor.rgb,vWP);
#include <tonemapping_fragment>`);for(let[n,r]of Object.entries(t.frag??{}))i=i.replace(`#include <${n}>`,r);e.fragmentShader=i,t.done?.(e)},s)}re.lights_fragment_maps=re.lights_fragment_maps.replace(/irradiance \+= getIBLIrradiance\([^;]*;/,"");var Bc={lights_fragment_end:`#include <lights_fragment_end>
  { vec3 L=normalize((viewMatrix*vec4(uSunDir,0.)).xyz);float b=pow(max(dot(-geometryViewDir,L),0.),2.5);
    reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.2,1.1,.5)*uSunCol*(b*.42+.035)*vAO; }`};function un(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ye;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let d=s[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<s.length;++u){let f=s[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=s[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Gp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][u]);let p=Gp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Gp(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?vi:h.gpuType;if(n===-1&&(n=d),n!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ae(a,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let _=h.getComponent(u,p);o.setComponent(u+d,p,_)}}else a.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}var B_=new Float64Array(1),_b=new Int32Array(B_.buffer);function Vp(s,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let i=s.index?s.toNonIndexed():s,n=i.attributes.position,r=n.count,a;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)a=n.array;else{a=new Float64Array(r*3);for(let y=0;y<r;y++)a[3*y+0]=n.getX(y),a[3*y+1]=n.getY(y),a[3*y+2]=n.getZ(y)}let o=Math.cos(t),l=(1+1e-10)/e,c=r/3,h=new Float64Array(c*3);for(let y=0;y<c;y++){let M=9*y,v=a[M+0],w=a[M+1],R=a[M+2],C=a[M+3],L=a[M+4],N=a[M+5],D=a[M+6],O=a[M+7],k=a[M+8],V=D-C,G=O-L,Y=k-N,q=v-C,et=w-L,H=R-N,lt=G*H-Y*et,bt=Y*q-V*H,$=V*et-G*q,Z=1/(Math.sqrt(lt*lt+bt*bt+$*$)||1);h[3*y+0]=lt*Z,h[3*y+1]=bt*Z,h[3*y+2]=$*Z}let d=new Int32Array(r),u=new Float64Array(r*3),f=1;for(;f<r*2;)f<<=1;let p=f-1,_=new Int32Array(f),g=0;for(let y=0;y<r;y++){let M=3*y,v=Math.trunc(a[M+0]*l),w=Math.trunc(a[M+1]*l),R=Math.trunc(a[M+2]*l),C=(Math.imul(v,73856093)^Math.imul(w,19349663)^Math.imul(R,83492791))&p;for(;;){let L=_[C];if(L===0){let D=3*g;u[D+0]=v,u[D+1]=w,u[D+2]=R,_[C]=g+1,d[y]=g++;break}let N=3*(L-1);if(u[N+0]===v&&u[N+1]===w&&u[N+2]===R){d[y]=L-1;break}C=C+1&p}}let m=new Int32Array(g+1);for(let y=0;y<r;y++)m[d[y]+1]++;for(let y=0;y<g;y++)m[y+1]+=m[y];let x=new Int32Array(r),b=m.slice(0,g);for(let y=0;y<c;y++){let M=3*y;x[b[d[M+0]]++]=y,x[b[d[M+1]]++]=y,x[b[d[M+2]]++]=y}let S=new Float32Array(r*3);for(let y=0;y<c;y++){let M=3*y,v=h[M+0],w=h[M+1],R=h[M+2];for(let C=0;C<3;C++){let L=M+C,N=d[L],D=0,O=0,k=0;for(let G=m[N],Y=m[N+1];G<Y;G++){let q=3*x[G],et=h[q+0],H=h[q+1],lt=h[q+2];v*et+w*H+R*lt>o&&(D+=et,O+=H,k+=lt)}let V=1/(Math.sqrt(D*D+O*O+k*k)||1);S[3*L+0]=D*V,S[3*L+1]=O*V,S[3*L+2]=k*V}}return i.setAttribute("normal",new Ae(S,3,!1)),i}var ia=96,ar=ia/me,zc=Di/ia,z_=[1,2,4,8],os={};function qp(){let s=(t,e,i,n)=>{let r=new bn(t,Tt,Tt,e,i);return r.magFilter=r.minFilter=n,r.needsUpdate=!0,r};os.tH={value:s(Be,Ts,vi,Oe)};for(let[t,e]of[["tNr",Hn],["tA",Li],["tB",hi]]){let i=s(e,$i,bi,We);os[t]={value:i}}}var ls=`
uniform highp sampler2D tH;
float hTx(ivec2 c){return texelFetch(tH,clamp(c,ivec2(0),ivec2(${Tt-1})),0).r;}
float groundH(vec2 p){vec2 g=clamp((p+${se}.)/${me},vec2(0.),vec2(${Tt-1}.001-.01));ivec2 i=ivec2(g);vec2 f=g-vec2(i);
 float a=hTx(i),b=hTx(i+ivec2(1,0)),c=hTx(i+ivec2(0,1)),d=hTx(i+ivec2(1));
 return f.x+f.y<1.?a+(b-a)*f.x+(c-a)*f.y:d+(c-d)*(1.-f.x)+(b-d)*(1.-f.y);}
vec2 mapUV(vec2 p){return ((p+${se}.)/${me}+.5)/${Tt}.;}`;function Hp(s,t){let e=s.length,i=new Uint8Array(t*t*4*e),n=document.createElement("canvas");n.width=n.height=t;let r=n.getContext("2d",{willReadFrequently:!0});s.forEach((o,l)=>{r.drawImage(o,0,0,t,t),i.set(r.getImageData(0,0,t,t).data,l*t*t*4)});let a=new qs(i,t,t,e);return a.wrapS=a.wrapT=en,a.minFilter=Ri,a.magFilter=We,a.generateMipmaps=!0,a.needsUpdate=!0,a}var Wp=["grass","forest","dirt","mud","rock","gravel","meadow"],kc=class{constructor(t,e){this.group=new De,t.add(this.group),this.assets=e,this.tex={},this.u={...os,tD:{value:null},tN:{value:null}},this.bounds=[];for(let i=0;i<zc;i++)for(let n=0;n<zc;n++){let r=1e9,a=-1e9;for(let o=0;o<=ar;o+=2)for(let l=0;l<=ar;l+=2){let c=Be[(i*ar+o)*Tt+n*ar+l];c<r&&(r=c),c>a&&(a=c)}this.bounds.push({i:n,j:i,box:new sn(new I(n*ia-se,r-2,i*ia-se),new I((n+1)*ia-se,a+2,(i+1)*ia-se))})}this.lods=z_.map(i=>{let n=ar/i,r=new an,a=[],o=[],l=n+3;for(let d=-1;d<=n+1;d++)for(let u=-1;u<=n+1;u++){let f=u<0||d<0||u>n||d>n;a.push(Math.min(Math.max(u,0),n)*i,f?-1:0,Math.min(Math.max(d,0),n)*i)}for(let d=0;d<l-1;d++)for(let u=0;u<l-1;u++){let f=d*l+u;o.push(f,f+l,f+1,f+1,f+l,f+l+1)}r.setAttribute("position",new Qt(a,3)),r.setAttribute("normal",new Qt(a.map((d,u)=>u%3===1?1:0),3)),r.setIndex(o);let c=new pi(new Float32Array(zc*zc*2),2);c.setUsage(ln),r.setAttribute("aOff",c),r.instanceCount=0;let h=new Xt(r);return h.frustumCulled=!1,h.receiveShadow=!0,h.userData.skirt=i,xt.on&&(h.renderOrder=1.5),this.group.add(h),h}),this.material=this.makeMaterial(),this.lods.forEach(i=>{i.material=this.material}),this.far=this.makeFar(),t.add(this.far),this.fr=new Oi,this.pm=new ee}setQuality(t){let e=xt.on?512:[512,1024,1024][t.textures];this.size!==e&&(this.u.tD.value?.dispose(),this.u.tN.value?.dispose(),this.u.tD.value=Hp(Wp.map(i=>this.assets.img[`ground_${i}_d`]),e),this.u.tD.value.colorSpace=Je,this.u.tN.value=Hp(Wp.map(i=>this.assets.img[`ground_${i}_n`]),e),this.size=e),this.u.tD.value.anisotropy=this.u.tN.value.anisotropy=(xt.on?[1,1,2]:[1,4,8])[t.textures],this.u.tD.value.needsUpdate=this.u.tN.value.needsUpdate=!0,this.material.defines.TQ=xt.on?t.textures:t.preset,this.material.needsUpdate=!0,this.range=(xt.on?[[2,45,150],[3,60,180],[4,75,220]]:[[30,120,300],[60,190,420],[110,280,600]])[t.preset]}makeMaterial(){if(xt.on)return this.makeLite();let t=new Bi({roughness:1,metalness:0});return $e(t,{key:"terrain",defines:{TQ:1},use:["uWet","uPud","uRain","uRefl","uReflM","uReflOn","uCar","uSunCol"],u:this.u,vertHead:`attribute vec2 aOff;varying float vSk;${ls}`,vertWorld:`vec2 gc=aOff+position.xz;fdW=vec4(gc.x*${me}-${se}.,hTx(ivec2(gc+.5))+position.y*2.5,gc.y*${me}-${se}.,1.);vSk=position.y;`,fragHead:`
uniform sampler2D tNr,tA,tB,uRefl;uniform mediump sampler2DArray tD,tN;uniform float uWet,uPud,uRain,uReflOn;uniform mat4 uReflM;uniform vec3 uCar;
float gWet,gPud,gDist,gCan,gRough,veg=0.;vec3 gN;
vec3 dfx,dfy;
void lay(inout vec3 c,inout vec3 n,inout float hgt,float l,float sc,float w,vec3 tint){
  if(w<.012)return;vec2 uv=vWP.xz/sc,dx=dfx.xz/sc,dy=dfy.xz/sc;
  vec3 a=textureGrad(tD,vec3(uv,l),dx,dy).rgb;
  #if TQ>0
  float far=smoothstep(14.,70.,gDist);if(far>.01){vec2 u2=uv*.23+.37;a=mix(a,textureGrad(tD,vec3(u2,l),dx*.23,dy*.23).rgb,far*.6);}
  #endif
  a*=tint;float h=dot(a,vec3(.45))*1.5+w*2.-1.;float k=clamp((h-hgt)*4.+.5,0.,1.)*smoothstep(.0,.25,w);k=max(k,smoothstep(.8,1.,w));
  c=mix(c,a,k);hgt=mix(hgt,h,k);
  #if TQ>0
  vec3 b=textureGrad(tN,vec3(uv,l),dx,dy).xyz*2.-1.;n=mix(n,b,k);
  #endif
}`,frag:{map_fragment:`
  dfx=dFdx(vWP);dfy=dFdy(vWP);gDist=length(vWP-cameraPosition);
  vec2 mu=((vWP.xz+${se}.)/${me}+.5)/${Tt}.;vec4 ma=texture2D(tA,mu),mb=texture2D(tB,mu),nr=texture2D(tNr,mu);
  float ed=fdNoise(vWP.xz*.9)*.6+fdNoise(vWP.xz*2.7)*.4,big=fdNoise(vWP.xz*.021)*.6+fdNoise(vWP.xz*.07)*.4;
  float hw=mb.a*6.,rd=ma.r*12.+(ed-.5)*1.5,road=smoothstep(hw+.7,hw-.7,rd),mud=smoothstep(.25,.6,ma.g+(ed-.5)*.35);
  float strip=(1.-smoothstep(.25,.6,ma.r*12.+(ed-.5)*.5))*smoothstep(3.1,2.7,hw);
  float rut=exp(-pow((ma.r*12.-.95)/.34,2.));
  vec3 c=vec3(.1),n=vec3(0.,0.,1.);float hg=-9.;gCan=mb.r;
  float gr=clamp(mb.b*1.25-gCan*.3+(ed-.5)*.5,0.,1.);
  lay(c,n,hg,1.,3.1,1.,mix(vec3(.72,.66,.52),vec3(.9,.78,.55),big));
  lay(c,n,hg,0.,2.4,gr*(1.-smoothstep(.4,.7,big)*.5),mix(vec3(.3,.46,.24),vec3(.5,.62,.3),big));
  lay(c,n,hg,6.,3.6,gr*smoothstep(.35,.75,big+mb.b*.25),mix(vec3(.48,.7,.42),vec3(.8,.9,.5),ed));
  lay(c,n,hg,4.,4.6,clamp(ma.b*1.5+(ed-.5)*.6,0.,1.)*(1.-road*.35),vec3(.92,.93,.95));
  lay(c,n,hg,5.,2.2,mb.g*1.2,vec3(.9,.9,.88));
  lay(c,n,hg,2.,3.4,road*(1.-strip*.75)*(1.-ma.b*.45),mix(vec3(.72,.7,.66),vec3(1.,.93,.84),big)*(1.-rut*.16));
  lay(c,n,hg,3.,2.9,mud,vec3(.62,.5,.4)*(1.-rut*.25));
  #if TQ>0
  if(gDist<16.){c*=mix(1.,.72+.56*fdNoise(vWP.xz*9.),smoothstep(16.,4.,gDist)*.5);}
  #endif
  /* past the reach of real undergrowth the ground carries its colour and mottling */
  veg=clamp(gr+gCan*.55,0.,1.)*(1.-road)*(1.-mud)*(1.-ma.b)*(1.-mb.g);float fz=smoothstep(12.,46.,gDist);float cl=fdNoise(vWP.xz*.62)*.55+fdNoise(vWP.xz*1.9)*.45;
  c=mix(c,mix(vec3(.026,.038,.01),vec3(.1,.118,.03),cl*cl*1.3+gr*.2),veg*fz*.92);c*=1.+(cl-.5)*.55*(1.-fz*.3);
  c*=.8+.4*big;
  gWet=clamp(uWet*(1.-gCan*.25)*(.75+.5*ed),0.,1.);gWet=max(gWet,smoothstep(.35,.9,mb.g)*.75*smoothstep(.9,.98,nr.z<.5?1.:0.));gWet=max(gWet,mud*.55);
  float basin=ma.a+(ed-.5)*.16-ma.g*.0;gPud=smoothstep(0.,.07,basin-(1.02-uPud*.62))*smoothstep(260.,120.,gDist);
  c*=mix(vec3(1.),vec3(.46,.43,.4),gWet*(1.-smoothstep(.6,1.,ma.b)*.3));
  c=mix(c,vec3(.035,.026,.017),gPud*.82);
  vec2 gx=nr.xy*2.-1.;gN=normalize(vec3(gx.x,sqrt(max(1.-dot(gx,gx),.05)),gx.y));
  float ns=mix(1.15,.35,smoothstep(20.,120.,gDist))*(1.-gPud);gN=normalize(gN+vec3(n.x,0.,-n.y)*ns);
  if(gPud>.01){vec3 pn=vec3(0.,1.,0.);
    #if TQ>0
    if(uRain>.02&&gDist<45.){for(int i=0;i<2;i++){vec2 q=vWP.xz*(3.+float(i)*1.7);vec2 id=floor(q);float t=fract(uTime*1.7+fdHash(id));vec2 o=fract(q)-.5-(vec2(fdHash(id+3.),fdHash(id+7.))-.5)*.5;float r=length(o);float w=sin((r-t*.5)*42.)*smoothstep(.09,0.,abs(r-t*.5))*(1.-t);pn.xz+=o/max(r,.02)*w*.35*uRain;}}
    #endif
    gN=normalize(mix(gN,pn,gPud));}
  gRough=mix(mix(.96,.5,gWet),.045,gPud);
  diffuseColor.rgb=c;`,roughnessmap_fragment:"float roughnessFactor=gRough;",normal_fragment_begin:"vec3 normal=normalize((viewMatrix*vec4(gN,0.)).xyz);vec3 nonPerturbedNormal=normal;",normal_fragment_maps:"",lights_fragment_end:`#include <lights_fragment_end>
  float cs=mix(1.,1.-gCan*.8,smoothstep(38.,62.,distance(vWP.xz,uCar.xz)));reflectedLight.directDiffuse*=cs;reflectedLight.directSpecular*=cs;
  reflectedLight.indirectDiffuse*=1.-gCan*.36;reflectedLight.indirectSpecular*=1.-gCan*.45*(1.-gPud);{float sv=1.-veg*.85*(1.-uWet*.5)*(1.-gPud);reflectedLight.indirectSpecular*=sv;reflectedLight.directSpecular*=sv;}`,opaque_fragment:`
  #if TQ>0
  if(uReflOn>.5&&gPud>.02&&gDist<90.){vec4 rp=uReflM*vec4(vWP,1.);vec2 ru=rp.xy/rp.w+gN.xz*.06;float fr=.03+.97*pow(1.-max(dot(normalize(cameraPosition-vWP),gN),0.),4.);
    vec2 rq=smoothstep(vec2(0.),vec2(.07),ru)*smoothstep(vec2(1.),vec2(.93),ru);vec3 rs=mix(uFogCol*.75,texture2D(uRefl,clamp(ru,.002,.998)).rgb,rq.x*rq.y);rs*=.92/(1.+.28*dot(rs,vec3(.333)));outgoingLight=mix(outgoingLight,rs,gPud*fr*smoothstep(90.,60.,gDist));}
  #endif
  #include <opaque_fragment>`}})}makeLite(){return new be({name:"terrain",defines:{TQ:1},uniforms:cs({...this.u,uPud:vt.uPud,uRain:vt.uRain,uRefl:vt.uRefl,uReflM:vt.uReflM,uReflOn:vt.uReflOn}),vertexShader:`uniform float uTime;${or}uniform mat4 uShC;attribute vec2 aOff;varying highp vec3 vSt,vSc;${ls}
void main(){vec2 gc=aOff+position.xz;vWP=vec3(gc.x*${me}-${se}.,hTx(ivec2(gc+.5))+position.y*2.5,gc.y*${me}-${se}.);vF=lFog(vWP);vSt=(uShT*vec4(vWP,1.)).xyz;vSc=(uShC*vec4(vWP,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vWP,1.);}`,fragmentShader:`${dn}
uniform highp sampler2D tNr;uniform sampler2D tA,tB,uRefl;uniform mediump sampler2DArray tD,tN;uniform highp float uPud,uRain,uReflOn,uShR;uniform highp mat4 uReflM;uniform highp vec3 uCar,uCarF,uHL,uHeadPos,uHeadDir;uniform highp sampler2DShadow tShC;
varying highp vec3 vSt,vSc;
float gl,gk;highp vec2 gu;
void lay(inout vec3 c,inout float hgt,float l,highp float sc,float w,vec3 tint){highp vec2 uv=vWP.xz*sc;if(w<.02)return;
 vec3 a=texture(tD,vec3(uv,l)).rgb*tint;float h=dot(a,vec3(.45))*1.5+w*2.-1.;float k=clamp((h-hgt)*4.+.5,0.,1.)*smoothstep(.0,.25,w);k=max(k,smoothstep(.8,1.,w));
 c=mix(c,a,k);hgt=mix(hgt,h,k);if(k>.5){gl=l;gu=uv;gk=k;}}
void main(){
 highp vec3 to=cameraPosition-vWP;highp float gD=length(to);highp vec2 mu=((vWP.xz+${se}.)/${me}+.5)/${Tt}.;highp vec4 ma=texture2D(tA,mu),mb=texture2D(tB,mu),nr=texture2D(tNr,mu);
 vec4 z1=texture2D(tNz,vWP.xz/32.);float ed=z1.r,cl=z1.g,big=texture2D(tNz,vWP.xz/768.).b;
 float hw=mb.a*6.,rd=ma.r*12.+(ed-.5)*1.5,road=smoothstep(hw+.7,hw-.7,rd),mud=smoothstep(.25,.6,ma.g+(ed-.5)*.35);
 float strip=(1.-smoothstep(.25,.6,ma.r*12.+(ed-.5)*.5))*smoothstep(3.1,2.7,hw),rq=(ma.r*12.-.95)*2.94,rut=exp(-rq*rq);
 vec3 c=vec3(.1);float hg=-9.,gCan=mb.r,gr=clamp(mb.b*1.25-gCan*.3+(ed-.5)*.5,0.,1.);gl=1.;gu=vWP.xz;gk=1.;
 float veg=clamp(gr+gCan*.55,0.,1.)*(1.-road)*(1.-mud)*(1.-ma.b)*(1.-mb.g),fz=smoothstep(12.,46.,gD);
 lay(c,hg,1.,.3226,1.,mix(vec3(.72,.66,.52),vec3(.9,.78,.55),big));
 lay(c,hg,0.,.4167,gr*(1.-smoothstep(.4,.7,big)*.5),mix(vec3(.3,.46,.24),vec3(.5,.62,.3),big));
 #if TQ>0
 lay(c,hg,6.,.2778,gr*smoothstep(.35,.75,big+mb.b*.25),mix(vec3(.48,.7,.42),vec3(.8,.9,.5),ed));
 #endif
 lay(c,hg,4.,.2174,clamp(ma.b*1.5+(ed-.5)*.6,0.,1.)*(1.-road*.35),vec3(.92,.93,.95));
 lay(c,hg,5.,.4545,mb.g*1.2,vec3(.9,.9,.88));
 lay(c,hg,2.,.2941,road*(1.-strip*.75)*(1.-ma.b*.45),mix(vec3(.72,.7,.66),vec3(1.,.93,.84),big)*(1.-rut*.16));
 lay(c,hg,3.,.3448,mud,vec3(.62,.5,.4)*(1.-rut*.25));
 c=mix(c,mix(vec3(.026,.038,.01),vec3(.1,.118,.03),cl*cl*1.3+gr*.2),veg*fz*.92);c*=(1.+(cl-.5)*.55*(1.-fz*.3))*(.8+.4*big);
 float wet=clamp(uWet*(1.-gCan*.25)*(.75+.5*ed),0.,1.);wet=max(wet,mud*.55);
 float basin=ma.a+(ed-.5)*.16,pud=smoothstep(0.,.07,basin-(1.02-uPud*.62))*smoothstep(260.,120.,gD);
 c*=mix(vec3(1.),vec3(.46,.43,.4),wet*(1.-smoothstep(.6,1.,ma.b)*.3));c=mix(c,vec3(.035,.026,.017),pud*.82);
 vec2 gx=nr.xy*2.-1.;vec3 n=normalize(vec3(gx.x,sqrt(max(1.-dot(gx,gx),.05)),gx.y));
 #if TQ>1
 if(gD<34.){vec2 b=texture(tN,vec3(gu,gl)).xy*2.-1.;n=normalize(n+vec3(b.x,0.,-b.y)*(1.15*smoothstep(34.,18.,gD)*(1.-pud)));}
 #endif
 n=normalize(mix(n,vec3(0.,1.,0.),pud));
 highp float dc=distance(vWP.xz,uCar.xz);float sh=lSh(vSt)*mix(1.,1.-gCan*.8,uShK>.5?smoothstep(uShR*.72,uShR*.98,dc):1.);float ao=1.;
 if(dc<7.){highp vec2 e=abs(vSc.xy-.5);if(uShK>.5&&max(e.x,e.y)<.49)sh=min(sh,texture(tShC,vec3(vSc.xy,vSc.z-.002)));
  highp vec2 q=vWP.xz-uCar.xz,fw=normalize(uCarF.xz);q=vec2(dot(q,vec2(fw.y,-fw.x)),dot(q,fw));vec2 b=max(abs(q)-vec2(.62,1.9),0.);ao=1.-.72*smoothstep(.95,0.,length(b))*smoothstep(1.6,.5,uCar.y-vWP.y);}
 vec3 l=uSunL*(max(dot(n,uSunDir),0.)*sh)+mix(uHemB,uHemT,n.y*.5+.5)*((1.-gCan*.36)*ao);
 if(uHL.x>.001){highp vec3 hv=vWP-uHeadPos;highp float d=length(hv);hv/=d;l+=uHL*(smoothstep(.79,.986,dot(hv,uHeadDir))*pow(max(d,1.5),-1.35)*max(dot(-hv,n)+.12,0.)*(1.-smoothstep(60.,95.,d)));}
 vec3 col=c*l+uFogCol*(.045*(1.-veg*.85)*(1.-gCan*.45)*ao);float gls=max(wet*.55*(1.-veg*.7),pud);
 if(gls>.02){vec3 v=to/gD;float fr=.03+.97*pow(1.-max(dot(v,n),0.),mix(6.,4.,pud));vec3 r=reflect(-v,n);r.y=abs(r.y);vec3 rs=lEnv(r);
  if(uReflOn>.5&&pud>.02&&gD<90.){highp vec4 rp=uReflM*vec4(vWP,1.);highp vec2 ru=rp.xy/rp.w+n.xz*.06;vec2 rk=smoothstep(vec2(0.),vec2(.07),ru)*smoothstep(vec2(1.),vec2(.93),ru);vec3 q=texture2D(uRefl,clamp(ru,.002,.998)).rgb;q*=q*4.;q*=.92/(1.+.28*dot(q,vec3(.333)));rs=mix(rs,q,rk.x*rk.y);}
  col=mix(col,rs,gls*fr*mix(.45,1.,pud));col+=uSunL*(pow(max(dot(r,uSunDir),0.),mix(24.,300.,pud))*sh*gls*mix(.12,2.,pud));}
 gl_FragColor=vec4(lFin(col),1.);}`})}makeFar(){let e=xt.on?72:170,i=new ti(2,2,e,e);i.rotateX(-Math.PI/2);let n=i.attributes.position,r=new Float32Array(n.count*3);for(let o=0;o<n.count;o++){let l=n.getX(o),c=n.getZ(o),h=M=>Math.sign(M)*(Math.abs(M)*.22+.78*Math.abs(M)**2.6)*5200,d=h(l),u=h(c),f=Math.max(Math.abs(d),Math.abs(u)),p=Bt(se-40,3400,f),_=Bt(400,-2600,u)*.6+Bt(200,-2600,d)*.5+.35,g=45+70*Kr(d/700,u/700,4)+p*_*620*Nc(d/1900+3,u/1900-1,3)+p*90;f<se+30&&(g=f<se-60?-40:Math.min(ue(d,u),g)-8),n.setXYZ(o,d,g,u);let m=Bt(330,470,g+60*Me(d/120,u/120)),x=Bt(210,330,g+90*Me(d/90,u/90)),b=.8+.5*Me(d/60,u/60),S=[[.032,.052,.022],[.17,.165,.155],[.75,.79,.85]],y=M=>(S[0][M]*b*(1-x)+S[1][M]*b*x)*(1-m)+S[2][M]*m;r.set([y(0),y(1),y(2)],o*3)}i.setAttribute("color",new Ae(r,3)),i.computeVertexNormals();let a=new Xt(i,$e(new Xi({vertexColors:!0}),{key:"far",lite:{albedo:"c*=.55+.9*(texture2D(tNz,vWP.xz*.0031).r*.5+texture2D(tNz,vWP.xz*.0107).r*.5);"},frag:{color_fragment:`#include <color_fragment>
float fn=fdNoise(vWP.xz*.09)*.5+fdNoise(vWP.xz*.31)*.5;diffuseColor.rgb*=.55+.9*fn;`}}));return a.frustumCulled=!1,xt.on&&(a.renderOrder=3),a}update(t){this.pm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.fr.setFromProjectionMatrix(this.pm);let e=t.position,i=[0,0,0,0];for(let n of this.bounds){if(!this.fr.intersectsBox(n.box))continue;let r=n.box.distanceToPoint(e),a=r<this.range[0]?0:r<this.range[1]?1:r<this.range[2]?2:3,o=this.lods[a].geometry.attributes.aOff;o.array[i[a]*2]=n.i*ar,o.array[i[a]*2+1]=n.j*ar,i[a]++}this.lods.forEach((n,r)=>{n.geometry.instanceCount=i[r],n.visible=i[r]>0,n.geometry.attributes.aOff.needsUpdate=!0})}};var ei={img:{},geo:{}};async function Xp(s){let t=window.FD_ASSETS,e=Object.keys(t.tex),i=0;await Promise.all(e.map(async a=>{let o=new Image;o.src=t.tex[a],await o.decode(),ei.img[a]=o,s(++i/e.length)}));let n=atob(t.bin),r=new Uint8Array(n.length);for(let a=0;a<n.length;a++)r[a]=n.charCodeAt(a);for(let[a,o]of Object.entries(t.meta)){ei.geo[a]={};for(let[l,c]of Object.entries(o)){let h=new Uint16Array(r.buffer,c.p,c.n*3),d=new Int8Array(r.buffer,c.nr,c.n*4),u=new Uint16Array(r.buffer,c.uv,c.n*2),f=new Float32Array(c.n*3),p=new Float32Array(c.n*3),_=new Float32Array(c.n*2);for(let m=0;m<c.n;m++){for(let x=0;x<3;x++)f[m*3+x]=c.mn[x]+h[m*3+x]/65535*(c.mx[x]-c.mn[x]),p[m*3+x]=d[m*4+x]/127;_[m*2]=c.ul+u[m*2]/65535*(c.uh-c.ul),_[m*2+1]=c.ul+u[m*2+1]/65535*(c.uh-c.ul)}let g=new ye;g.setAttribute("position",new Ae(f,3)),g.setAttribute("normal",new Ae(p,3)),g.setAttribute("uv",new Ae(_,2)),g.setIndex(new Ae((c.w===2?new Uint16Array(r.buffer,c.ix,c.i):new Uint32Array(r.buffer,c.ix,c.i)).slice(),1)),ei.geo[a][l]=g}}return delete t.bin,ei}var td=new Map;function Ie(s,t=!0,e=!0){if(td.has(s))return td.get(s);let i=new di(ei.img[s]);return i.flipY=!1,i.colorSpace=t?Je:Cn,e&&(i.wrapS=i.wrapT=en),i.anisotropy=xt.on?1:4,i.needsUpdate=!0,td.set(s,i),i}var fn=8,vo=s=>Bt(s.hw+.1,s.hw+1.3,s.rd),Gc=(s,t,e)=>[mt(s[0],t[0],e),mt(s[1],t[1],e),mt(s[2],t[2],e)],k_=[{geo:["tuft","near"],map:"tuft_d",cut:.4,size:[.55,1.35],n:[2.2,3,3.6],r:[20,27,35],sway:.16,top:.4,d:s=>s.grass*1.15*mt(.35,1,Bt(s.hw-.6,s.hw+.8,s.rd)),tint:(s,t)=>Gc([.25,.35,.14],[.56,.57,.27],s*s)},{geo:["mat","near"],map:"tuft_d",cut:.4,size:[.5,1.05],n:[1.2,2,2.8],r:[13,17,22],sway:.16,top:.4,d:s=>(.2+s.grass)*vo(s),tint:(s,t)=>Gc([.22,.33,.13],[.42,.47,.21],t)},{geo:["fern","near"],map:"fern_d",cut:.4,size:[.45,1.25],n:[.08,.13,.2],r:[20,26,34],sway:.06,top:.4,d:s=>Bt(.1,.6,s.can)*.75*vo(s)*(1-s.rock)*(1-s.mud*.7),tint:s=>Gc([.6,.75,.5],[1.1,1.05,.6],s)},{geo:["shrub","b"],map:"shrub_d",size:[.6,1.4],n:[.02,.03,.045],r:[22,28,34],sway:.05,top:1,d:s=>s.rd>s.hw+1.4?.4*vo(s)*(1-s.rock*.8):0,tint:s=>Gc([.55,.8,.4],[1.05,.95,.5],s)},{geo:["nettle","near"],map:"nettle_d",size:[1.6,4.4],n:[0,.06,.16],r:[0,11,15],sway:.1,top:.4,d:s=>.5*vo(s)*(1-s.rock),tint:()=>[1.9,2.4,1.6]},{geo:["dandelion","near"],map:"dandelion_d",size:[1,2],n:[0,.15,.4],r:[0,8,11],sway:.16,top:.12,d:s=>.55*s.grass*(1-s.can)*vo(s),tint:()=>[1.1,1.1,1.1]}];function xo(s,t,e){let i=Math.imul(s,374761393)+Math.imul(t,668265263)+Math.imul(e,2147483629)|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}var Ds={hw:0,rd:0,mud:0,rock:0,can:0,gravel:0,grass:0};function G_(s,t){let e=ht(Math.round((s+se)/me),0,Tt-1),i=ht(Math.round((t+se)/me),0,Tt-1),n=(i*Tt+e)*4,r=Li,a=hi;return Ds.rd=r[n]/255*12,Ds.mud=r[n+1]/255,Ds.rock=r[n+2]/255,Ds.can=a[n]/255,Ds.gravel=a[n+1]/255,Ds.grass=a[n+2]/255,Ds.hw=a[n+3]/255*6,Ds}var Vc=class{constructor(t){this.at=new I(1e9),this.dir=new I,this.v=new I,this.s=new qi(new I,7.2),this.m4=new ee,this.fr=new Oi,this.age=0,this.trim=1,this.kinds=k_.map((e,i)=>{let n=ei.geo[e.geo[0]][e.geo[1]],r=new an;r.index=n.index;for(let c of["position","normal","uv"])r.setAttribute(c,n.attributes[c]);let a={value:30},o=new be({name:"under",side:pe,defines:e.cut?{LAT:e.cut}:{},uniforms:cs({map:{value:Ie(e.map)},uR:a,uK:{value:new ct(e.sway,e.top)}}),vertexShader:`${go}${or}attribute vec4 aP,aT;attribute vec2 aR;uniform float uR;uniform vec2 uK;uniform highp vec3 uCar;varying vec2 vU;varying vec3 vC;
void main(){float dc=distance(aP.xz,cameraPosition.xz)/uR,s=aP.w*smoothstep(1.,.82,dc)*smoothstep(1.6,3.6,distance(aP.xyz,cameraPosition));
 vec3 ca=uCar-cameraPosition,cp=aP.xyz-cameraPosition;float ct=clamp(dot(cp,ca)/max(dot(ca,ca),.01),0.,.8);s*=smoothstep(.5+.9*ct,.9+1.2*ct,length(cp-ca*ct)); // nothing stands between the camera and the car
 vec3 q=position*s;q.xz=mat2(aR.x,aR.y,-aR.y,aR.x)*q.xz;float hn=q.y;vec3 b=aP.xyz,w=b+q+fdSway(b,hn*uK.x);
 vec2 aw=w.xz-uCar.xz;float cd=length(aw),pr=smoothstep(1.9,.7,cd)*step(abs(b.y-uCar.y),2.5);w.y-=hn*.78*pr;w.xz+=aw/max(cd,.1)*hn*.6*pr;vWP=w;vF=lFog(w);vU=uv;
 vec3 n=normalize(vec3(normal.x*.35,1.,normal.z*.35));float ao=mix(.45,1.,smoothstep(0.,uK.y,hn))*aT.a,sh=lShV((uShT*vec4(b+vec3(0.,.3,0.),1.)).xyz),bk=pow(max(dot(normalize(w-cameraPosition),uSunDir),0.),2.5);
 vC=aT.rgb*2.5*(ao*(uSunL*(max(dot(n,uSunDir),0.)*sh)+mix(uHemB,uHemT,n.y*.5+.5)+vec3(1.2,1.1,.5)*uSunCol*((bk*.42+.035)*mix(.3,1.,sh)))+lHead(w,normalize(uHeadPos-w))*.6);
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`${dn}uniform sampler2D map;varying vec2 vU;varying vec3 vC;void main(){
vec4 t=texture2D(map,vU);
#ifdef LAT
if(t.a<LAT)discard;
#endif
gl_FragColor=vec4(lFin(t.rgb*vC*mix(1.,.72,uWet)),1.);}`}),l=new Xt(r,o);return l.frustumCulled=!1,l.renderOrder=1,l.userData.under=!0,t.add(l),{o:e,id:i,g:r,mesh:l,u:a,cells:new Map,max:0,shown:0}}),this.meshes=this.kinds.map(e=>e.mesh)}setQuality(t){for(let e of this.kinds)if(e.n=Math.round(e.o.n[t]*fn*fn),e.r=e.o.r[t],e.u.value=e.r,e.cells.clear(),e.max=Math.ceil(e.o.n[t]*e.r*e.r*1.9)+e.n*4,e.mesh.visible=!1,!!e.n){for(let[i,n,r,a]of[["aP",4,Float32Array,!1],["aR",2,Float32Array,!1],["aT",4,Uint8Array,!0]]){let o=new pi(new r(e.max*n),n,a);o.setUsage(ln),e.g.setAttribute(i,o)}e.g.dispose()}this.at.set(1e9,0,0)}grow(t,e,i){let n=t.o,r=t.n,a=new Float32Array(r*4),o=new Uint8Array(r*4),l=new Float32Array(r*2),c=0,h=0;for(let d=0;d<r;d++){let u=d+t.id*4096,f=xo(e*7+u,i*13,1),p=xo(e*7+u,i*13,2),_=xo(e*7+u,i*13,3),g=(e+f)*fn,m=(i+p)*fn,x=G_(g,m);if(Math.abs(g)>se-4||Math.abs(m)>se-4||_>n.d(x)*(1-Bt(.08,.5,x.gravel)))continue;let b=xo(e*7+u,i*13,4),S=xo(e*7+u,i*13,5),y=n.size[0]+(n.size[1]-n.size[0])*b*S*1.8,M=b*6.283,v=n.tint(b,S);h=ue(g,m),a.set([g,h-.02*y,m,y],c*4),l[c*2]=Math.cos(M),l[c*2+1]=Math.sin(M),o.set([v[0]*102,v[1]*102,v[2]*102,(1-x.can*.42)*255],c*4),c++}return{n:c,y:h,p:a.subarray(0,c*4),r:l.subarray(0,c*2),t:o.subarray(0,c*4),used:0}}update(t,e){let i=t.position,n=t.getWorldDirection(this.v),r=this.at.distanceTo(i)>30;if(this.age+=e,!(!this.owed&&this.at.distanceTo(i)<1.6&&this.dir.dot(n)>.9945)){this.at.copy(i),this.dir.copy(n),this.owed=!1,this.fr.setFromProjectionMatrix(this.m4.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),this.tick=(this.tick??0)+1;for(let a of this.kinds){if(!a.n)continue;let o=a.r,l=[],c=r?1e9:3;for(let p=Math.floor((i.z-o)/fn);p<=Math.floor((i.z+o)/fn);p++)for(let _=Math.floor((i.x-o)/fn);_<=Math.floor((i.x+o)/fn);_++){let g=(_+.5)*fn-i.x,m=(p+.5)*fn-i.z,x=Math.hypot(g,m);x<o+4&&l.push([x,_,p])}l.sort((p,_)=>p[0]-_[0]);let{aP:h,aR:d,aT:u}=a.g.attributes,f=0;for(let[p,_,g]of l){let m=(g+512)*1024+_+512,x=a.cells.get(m);if(!x){if(c--<=0){this.owed=!0;continue}a.cells.set(m,x=this.grow(a,_,g))}if(x.used=this.tick,!x.n||(this.s.center.set((_+.5)*fn,x.y,(g+.5)*fn),p>8&&!this.fr.intersectsSphere(this.s)))continue;let b=Math.min(Math.ceil(x.n*this.trim*mt(1,.55,ht((p/o-.4)/.5))),a.max-f);if(b<=0)break;h.array.set(b===x.n?x.p:x.p.subarray(0,b*4),f*4),d.array.set(b===x.n?x.r:x.r.subarray(0,b*2),f*2),u.array.set(b===x.n?x.t:x.t.subarray(0,b*4),f*4),f+=b}if(a.cells.size>260)for(let[p,_]of a.cells)_.used<this.tick-40&&a.cells.delete(p);if(a.g.instanceCount=f,a.mesh.visible=f>0,f)for(let p of[h,d,u])p.clearUpdateRanges(),p.addUpdateRange(0,f*p.itemSize),p.needsUpdate=!0}}}};var{HALF:ui}=In,Ln=32,oi=Di/Ln,lr=[{id:"fir_b",h:14.6,w:8.2,r:.2,c:9.4,s:[1.15,1.95]},{id:"fir_c",h:15.2,w:8.4,r:.19,c:10,s:[1.1,1.85]},{id:"leaf_a",h:15.4,w:17.5,r:.3,c:9,s:[.75,1.3]},{id:"leaf_b",h:13.8,w:15.4,r:.27,c:8,s:[.75,1.35]},{id:"spruce",h:7.2,w:5.2,r:.12,c:2.6,s:[.55,1.9]}],V_=[[0,.15,.615,.47,.969,.252],[0,.13,.599,.47,.964,.275],[0,.03,.599,.5,.909,.424],[0,.03,.583,.5,.878,.411],[0,.5,.49,.5,.995,.028]],sd=`const vec2 SHP[15]=vec2[15](${V_.flatMap(s=>[0,2,4].map(t=>`vec2(${s[t].toFixed(3)},${s[t+1].toFixed(3)})`)).join()});vec3 card(vec3 p,int k){vec2 s=SHP[k*3+int(p.y+.5)];return vec3(sign(p.x)*s.y,s.x,0.);}`,id=[],rd=Array.from({length:oi*oi},()=>[]),ad=Array.from({length:oi*oi},()=>[]),Yp=(s,t)=>ht((t+ui)/Ln|0,0,oi-1)*oi+ht((s+ui)/Ln|0,0,oi-1),na={density:1};function qc(s,t,e,i){let n=ht((s-e+ui)/Ln|0,0,oi-1),r=ht((s+e+ui)/Ln|0,0,oi-1),a=ht((t-e+ui)/Ln|0,0,oi-1),o=ht((t+e+ui)/Ln|0,0,oi-1);for(let l=a;l<=o;l++)for(let c=n;c<=r;c++){for(let h of rd[l*oi+c])h.pr<na.density&&h.rad>0&&Math.abs(h.x-s)<e+1&&Math.abs(h.z-t)<e+1&&i(h.x,h.z,h.rad,h.y+12);for(let h of ad[l*oi+c])h.rad>0&&Math.abs(h.x-s)<e+h.rad&&Math.abs(h.z-t)<e+h.rad&&i(h.x,h.z,h.rad,h.top)}for(let l of qn)Math.abs(l.x-s)<e+l.rad&&Math.abs(l.z-t)<e+l.rad&&i(l.x,l.z,l.rad,l.top)}var qn=[];async function Kp(s){let t=ns(4711),e=4.3,i=Math.floor(Di/e),n={},r=hn.map(l=>[l.x,l.z,{cabin:17,camp:17,oak:20,glade:24,summit:15}[l.id]??0]);for(let l=1;l<i;l++){l%50===0&&(s(l/i),await new Promise(c=>setTimeout(c)));for(let c=1;c<i;c++){let h=(c+(t()-.5)*.95)*e-ui,d=(l+(t()-.5)*.95)*e-ui,u=t(),f=t(),p=t(),_=t(),g=Ps(h,d),m=Is(h,d);if(g<m+1.7+u*1.2||ea(h,d)>.3)continue;let x=Oc(h,d);if(x>1)continue;let b=rr(h,d),S=Cs(h,d),y=sr(h,d),M=ue(h,d),v=Me(h/38,d/38)+.4*Me(h/13,d/13);if(r.some(N=>N[2]&&Math.hypot(h-N[0],d-N[1])<N[2]))continue;let w=.74+.5*v;if(w=mt(w,.028+.5*Bt(.62,.85,v),b),w=mt(w,(.42+.5*v)*Bt(128,78,M),S),w=mt(w,.5+.45*v,y),w*=Bt(1,.6,x),f>w){f<w+.16&&u>.5&&b<.5&&S<.7&&a(4,h,d,M,.25+p*.3,_);continue}let R=mt(mt(.66,.96,S),.18,b)-y*.3+.3*Me(h/70+9,d/70),C=p<R?u<.38?0:u<.68?1:4:u<.55?2:3,L=lr[C];a(C,h,d,M,mt(L.s[0],L.s[1],t())*(1-S*.25)*(y>.5?.92:1),_)}}a(2,300,82,ue(300,82),1.75,0);function a(l,c,h,d,u,f){let p={k:l,x:c,z:h,y:d-.12*u-Oc(c,h)*.25,s:u,rot:t()*6.283,tint:t(),pr:f,rad:l===4&&u<.8?0:lr[l].r*u};id.push(p),rd[Yp(c,h)].push(p)}let o=new Float32Array(Tt*Tt);for(let l of id){let c=[2.6,2.7,5,4.6,1.9][l.k]*l.s,h=(l.x+ui)/me,d=(l.z+ui)/me,u=c/me;for(let f=Math.max(0,Math.ceil(d-u));f<=Math.min(Tt-1,d+u);f++)for(let p=Math.max(0,Math.ceil(h-u));p<=Math.min(Tt-1,h+u);p++){let _=Math.hypot(p-h,f-d)/u;_<1&&(o[f*Tt+p]+=(1-_*_)*.85)}}for(let l=0;l<o.length;l++)hi[l*4]=Math.min(1,o[l])*255;for(let l=0;l<15500;l++){let c=(t()-.5)*(Di-8),h=(t()-.5)*(Di-8),d=Ps(c,h),u=Is(c,h),f=po(c,h),p=ea(c,h),_=mo(c,h),g=t(),m=ue(c,h);Pn(c,h,n);let x=null,b=1,S=0;if(p>.35){if(g<.5||n.d>n.w+6)continue;x="boulder",b=.22+t()**3*1.5,(Math.min(...Uc.map(M=>Math.hypot(c-M[0],h-M[1])),Math.hypot(c+103,h+494))<12||d<u+2)&&(b=Math.min(b,.16))}else if(f>.3||Cs(c,h)>.4&&g<.5){if(x="boulder",b=.35+t()**3.2*3.6,d<u+.6+b*1.1){if(d<u-.6||g>.4)continue;b=.22}}else{if(d<u+1.6||rr(c,h)>.6&&g>.08)continue;if(g<.1){if(x="boulder",b=.25+t()**3*1.8,d<u+1+b)continue}else if(_>.15){if(x=g<.3?"log":g<.5?"stump":"branch",b=x==="log"?1.2+t()*1.5:x==="stump"?.7+t()*.7:.8+t()*1.4,x!=="branch"&&d<u+3.2)continue}else continue}x==="boulder"&&b>.42?S=b*.72:x==="stump"&&(S=.42*b),ad[Yp(c,h)].push({k:x,x:c,z:h,y:m+{boulder:-.16,log:.03,stump:-.02,branch:.1}[x]*b,s:b,sy:x==="boulder"?.65+t()*.5:1,rot:t()*6.283,tilt:x==="boulder"?(t()-.5)*.7:0,rad:S,top:m+(x==="boulder"?.62*b:.45*b),tint:.8+t()*.35})}}function H_(s,t,e,i){return $e(new Xi({map:s,side:pe,alphaTest:e?.36:0}),{key:"leaf"+i+(e?"a":""),lite:{off:"1.6",vs:W_,head:"varying float vFd;uniform highp vec2 uFade;uniform highp vec3 uCar;",fs:`if(vFd>uFade.x+fdHash(gl_FragCoord.xy)*uFade.y)discard;${nd}vec4 tx=texture2D(map,vU);
#ifdef LAT
if(tx.a<LAT)discard;
#endif
gl_FragColor=vec4(lFin(tx.rgb*vCo*vHl*${e?"vec3(.8,.66,.62)":$p}),1.);`},use:["uSunCol","uCar"],vertHead:"varying float vAO;varying float vFd;",vertNormal:`vec3 objectNormal=normalize(mix(normal,normalize(position-vec3(0.,${(t.c*.82).toFixed(1)},0.)),.72));`,vert:`vAO=mix(.42,1.,smoothstep(.0,${(t.w*.36).toFixed(2)},length(transformed.xz)+max(transformed.y-${t.c.toFixed(1)},0.)*.35));`,vertWorld:"float hh=max(transformed.y,0.)*.05;fdW.xyz+=fdSway(fdW.xyz,hh*hh*.55)+fdSway(fdW.xyz*7.,.018);vFd=length(instanceMatrix[3].xyz-cameraPosition);",fragHead:"varying float vAO;varying float vFd;uniform vec3 uSunCol,uCar;uniform vec2 uFade;",u:{uFade:Wn},frag:{...Bc,map_fragment:`${nd}
#include <map_fragment>
diffuseColor.rgb*=${e?"vec3(.8,.66,.62)":$p};`,alphatest_fragment:`if(vFd>uFade.x+fdHash(gl_FragCoord.xy)*uFade.y)discard;
#include <alphatest_fragment>`,normal_fragment_begin:"vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;",aomap_fragment:"reflectedLight.indirectDiffuse*=vAO;reflectedLight.directDiffuse*=mix(.55,1.,vAO);"}})}var W_="float ls=mix(.3,1.,lShV(vSt)),lb=pow(max(dot(normalize(vWP-cameraPosition),uSunDir),0.),2.5);vHl+=vAO*(uSunL*(max(dot(vN,uSunDir),0.)*mix(.55,1.,vAO)*ls)+mix(uHemB,uHemT,vN.y*.5+.5)+vec3(1.2,1.1,.5)*uSunCol*((lb*.42+.035)*ls));",$p="vec3(2.2,2.2,2.1)",nd="vec3 ca=uCar+vec3(0.,.6,0.)-cameraPosition;float ct=clamp(dot(vWP-cameraPosition,ca)/max(dot(ca,ca),.01),0.,.86);if(length(vWP-cameraPosition-ca*ct)<(.45+1.5*ct)*(.55+.9*fdHash(gl_FragCoord.xy+.5)))discard;",Wn={value:new ct(110,14)};function Hc(s,t,e,i=1){return $e(new Xi({map:s,normalMap:t??null}),{key:"wood"+e+i,lite:{off:".5",head:"varying float vFd,vHy;uniform highp vec2 uFade;",pre:"if(vFd>uFade.x+fdHash(gl_FragCoord.xy)*uFade.y)discard;",albedo:`c*=${i.toFixed(1)}*mix(1.,.6,uWet*.8)*mix(.6,1.,smoothstep(0.,1.2,vHy));`},use:["uWet"],vertHead:"varying float vFd;varying float vHy;",vert:"vHy=transformed.y;",vertWorld:"float hh=max(transformed.y,0.)*.05;fdW.xyz+=fdSway(fdW.xyz,hh*hh*.55);vFd=length(instanceMatrix[3].xyz-cameraPosition);",u:{uFade:Wn},fragHead:"varying float vFd;varying float vHy;uniform vec2 uFade;uniform float uWet;",frag:{alphatest_fragment:"if(vFd>uFade.x+fdHash(gl_FragCoord.xy)*uFade.y)discard;",map_fragment:`#include <map_fragment>
diffuseColor.rgb*=`+i.toFixed(1)+"*mix(1.,.6,uWet*.8)*mix(.6,1.,smoothstep(0.,1.2,vHy));"}})}function q_(s){return $e(new Bi({map:Ie(s+"_d"),normalMap:Ie(s+"_n",!1),roughness:.92}),{key:"stone"+(s==="boulder"?1:0),lite:{off:".7",albedo:`c*=mix(1.,.55,uWet);${s==="boulder"?"vec4 mz=texture2D(tNz,vWP.xz*.09);c=mix(c,vec3(.055,.075,.022)*(.6+mz.g),smoothstep(.35,.85,vN.y+mz.r*.6-.35)*.7);":""}`},use:["uWet"],fragHead:"uniform float uWet;varying float vUpN;",vertHead:"varying float vUpN;",vertWorld:"vUpN=normalize(mat3(instanceMatrix)*objectNormal).y;",frag:{map_fragment:`#include <map_fragment>
diffuseColor.rgb*=mix(1.,.55,uWet);${s==="boulder"?"float ms=smoothstep(.35,.85,vUpN+fdNoise(vWP.xz*2.3)*.6-.35);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.075,.022)*(.6+fdNoise(vWP.xz*19.)),ms*.7);":""}`,roughnessmap_fragment:"float roughnessFactor=mix(roughness,.42,uWet);"}})}function X_(){let s=ei.geo.fir_b,t={};for(let[e,i,n]of[["twig","twig",1],["twig_m","twig_m",1],["twig_l","twig_l",1],["trunk_m","trunk",0],["trunk_m","trunk_m",0],["trunk_l","trunk_l",0]]){let r=s[e].clone(),a=r.attributes.position;for(let o=0;o<a.count;o++){let l=a.getX(o),c=a.getY(o),h=a.getZ(o);if(n){let d=ht((c-3.7)/10.4),u=1.05*(1-d)**.8+.1;a.setXYZ(o,l*u,.25+d*6.9,h*u)}else a.setXYZ(o,l*.32,c*.8,h*.32)}t[i]=r}ei.geo.spruce=t}var Wc=class{constructor(t,e){this.scene=t,this.r=e,X_();let i={fir:Hc(Ie("fir_trunk_d"),Ie("fir_trunk_n",!1),"n",2.1),root:Hc(Ie("fir_root_d"),null,"",1.5),dead:Hc(Ie("fir_dead_d"),null,"",1.5),leaf:Hc(Ie("leaf_trunk_d"),Ie("leaf_trunk_n",!1),"n")};this.sets=lr.map((a,o)=>{let l=ei.geo[a.id],c=o<2||o===4,h=H_(Ie(c?"fir_twig_d":"leaf_twig_d"),a,!c,o),d=c?i.fir:i.leaf,u=[[l.trunk,d],[l.twig,h]],f=[[l.trunk_m,d],[l.twig_m,h]],p=[[l.trunk_l,d],[l.twig_l,h]];return l.root&&u.push([l.root,i.root]),l.dead&&u.push([l.dead,i.dead]),{near:u.map(_=>this.inst(..._,90,!1)),mid:f.map(_=>this.inst(..._,320,!1)),low:p.map(_=>{let g=this.inst(..._,760,!0);return g.onBeforeShadow=()=>{g.count=g.userData.all},g.onAfterShadow=()=>{g.count=g.userData.n},g})}});let n=a=>q_(a),r=ei.geo;this.props=Object.fromEntries(["boulder","log","stump","branch"].map(a=>{let o=a==="branch"?$e(new Xi({map:Ie("branch_d")}),{key:"br"}):n(a);return[a,{near:this.inst(r[a].near,o,260,!0),far:r[a].far?this.inst(r[a].far,o,900,!1):null,m:o}]})),this.tmp=new ee,this.q=new Ye,this.e=new Fi,this.v=new I,this.sv=new I,this.col=new $t,this.fr=new Oi,this.last=new I(1e9),this.tick=0,this.bake(),this.makeFar(),this.makeFields()}inst(t,e,i,n){let r=new jn(t,e,i);return r.count=0,r.castShadow=n,r.receiveShadow=!0,r.frustumCulled=!1,r.instanceMatrix.setUsage(ln),r.setColorAt(0,new $t(1,1,1)),r.instanceColor.setUsage(ln),this.scene.add(r),r}setQuality(t){if(xt.on){let i=this.lv=t.vegetation;na.density=[.7,.85,1][i],this.R0=[0,0,8][i],this.RM=[9,12,15][i],this.R1=[28,36,46][i],this.propR=[45,60,80][i],this.span=0,this.shadowTrees=!1,Wn.value.set(this.R1,this.R1*.14),this.last.set(1e9,0,0),this.under.setQuality(i),this.cells.forEach(n=>{n.userData.n=n.userData.order.filter(r=>r<na.density).length,n.geometry.instanceCount=n.userData.n});return}na.density=[.62,.85,1][t.preset],this.R0=[0,13,26][t.preset],this.RM=[17,38,60][t.preset],this.R1=[42,74,108][t.preset],this.span=[0,34,52,68][t.shadows],Wn.value.set(this.R1,this.R1*.14),this.last.set(1e9,0,0),this.propR=[70,120,170][t.preset];let e=t.vegetation;for(let i of this.fields){let[n,r]=i.lod[e];i.mesh.geometry.instanceCount=n,i.mesh.visible=n>0;let a=Math.ceil(Math.sqrt(n));i.u.uW.value=r,i.u.uSide.value=a}this.cells.forEach(i=>{i.geometry.instanceCount=i.userData.order.filter(n=>n<na.density).length}),this.shadowTrees=t.shadows>0}setTrim(t){let e=[1,.85,.7,.55][t],i=this.lv;this.under.trim=[1,.65,.4,.22][t],this.under.at.set(1e9,0,0),this.R1=[28,36,46][i]*e,this.RM=[9,12,15][i]*e,Wn.value.set(this.R1,this.R1*.14),this.last.set(1e9,0,0)}bake(){let n=()=>{let f=new Ge(2048,384*lr.length,{generateMipmaps:!0,minFilter:Ri,magFilter:We,samples:0});return f.texture.anisotropy=4,f};this.atlas=n(),this.atlasN=n();let r=this.r,a=new Ui,o=new An(-1,1,1,-1,.1,100),l=r.getRenderTarget(),c=r.autoClear,h=r.getClearColor(new $t),d=r.getClearAlpha(),u=(f,p,_)=>new be({side:pe,uniforms:{map:{value:f},uN:{value:0},uL:{value:p},uK:{value:new I(..._.w<9?p?[2.2,2.2,2.1]:[2,2,2]:p?[.8,.66,.62]:[1,1,1])}},vertexShader:`varying vec2 vU;varying vec3 vN;varying float vA;uniform float uL;void main(){vU=uv;vec3 n=mix(normal,normalize(position-vec3(0.,${(_.c*.82).toFixed(2)},0.)),uL*.72);vN=(modelViewMatrix*vec4(n,0.)).xyz;vA=uL>.5?mix(.42,1.,smoothstep(0.,${(_.w*.36).toFixed(2)},length(position.xz)+max(position.y-${_.c.toFixed(2)},0.)*.35)):.8;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:"uniform sampler2D map;uniform vec3 uK;uniform float uN;varying vec2 vU;varying vec3 vN;varying float vA;void main(){vec4 c=texture2D(map,vU);if(c.a<.42)discard;gl_FragColor=uN>.5?vec4(normalize(vN)*.5+.5,1.):vec4(sqrt(c.rgb*uK*vA),1.);}"});r.autoClear=!1;for(let[f,p]of[[this.atlas,0],[this.atlasN,1]])r.setRenderTarget(f),r.setScissorTest(!1),r.setClearColor(p?new $t().setRGB(.5,.75,.85):new $t().setRGB(.24,.27,.13),0),r.clear(),lr.forEach((_,g)=>{let m=ei.geo[_.id],x=g<2||g===4,b=new De;a.clear(),a.add(b);for(let[S,y,M]of[["trunk",x?"fir_trunk_d":"leaf_trunk_d",0],["root","fir_root_d",0],["dead","fir_dead_d",0],["twig",x?"fir_twig_d":"leaf_twig_d",1]])if(m[S]){let v=new Xt(m[S],u(Ie(y),M,_));v.material.uniforms.uN.value=p,b.add(v)}o.left=-_.w/2,o.right=_.w/2,o.top=_.h,o.bottom=0,o.position.set(0,0,50),o.lookAt(0,0,0),o.updateProjectionMatrix();for(let S=0;S<8;S++)b.rotation.y=-S/8*Math.PI*2,f.viewport.set(S*256,g*384,256,384),f.scissor.set(S*256,g*384,256,384),f.scissorTest=!0,r.setRenderTarget(f),r.render(a,o);b.children.forEach(S=>S.material.dispose())}),f.scissorTest=!1,f.viewport.set(0,0,f.width,f.height);r.setRenderTarget(l),r.autoClear=c,r.setClearColor(h,d)}makeFar(){let t=xt.on?256:192,e=Di/t;this.dims=lr.map(r=>`vec2(${r.w.toFixed(1)},${r.h.toFixed(1)})`).join();let i=Array.from({length:e*e},()=>[]);id.forEach(r=>i[ht((r.z+ui)/t|0,0,e-1)*e+ht((r.x+ui)/t|0,0,e-1)].push(r));let n=new ti(1,xt.on?2:1,1,xt.on?2:1);n.translate(0,xt.on?1:.5,0),this.farMat=$e(new Xi({side:pe}),{key:"farTree",lite:{vhead:`uniform vec2 uFade;${sd}`,head:"uniform sampler2D tC,tNn;uniform highp vec2 uFade;varying vec2 vAt;varying float vT,vFd,vHt;varying vec3 vR,vFw;",fs:`vec4 tc=texture2D(tC,vAt);if(tc.a*(1.+min(vFd,500.)*.0018)<.45||vFd<uFade.x+fdHash(gl_FragCoord.xy)*uFade.y)discard;
vec3 c=tc.rgb*tc.rgb*mix(vec3(.72,.8,.7),vec3(1.2,1.12,.85),vT)*mix(.62,1.,smoothstep(.1,.6,vHt)),nt=texture2D(tNn,vAt).xyz*2.-1.,n=normalize(vR*nt.x+vec3(0.,nt.y,0.)+vFw*nt.z);float b=pow(max(dot(-vFw,uSunDir),0.),2.5);
gl_FragColor=vec4(lFin(c*(uSunL*max(dot(n,uSunDir),0.)+mix(uHemB,uHemT,n.y*.5+.5)+vHl+vec3(1.2,1.1,.5)*uSunCol*((b*.42+.035)*.6*smoothstep(.15,.5,vHt)))),1.);`},use:["uSunCol"],u:{tC:{value:this.atlas.texture},tNn:{value:this.atlasN.texture},uFade:Wn},vertHead:`attribute vec4 aP;attribute vec3 aD;varying vec2 vAt;varying float vT,vK;varying float vFd;varying vec3 vR,vFw;varying float vHt;
const vec2 DIM[5]=vec2[5](${lr.map(r=>`vec2(${r.w.toFixed(1)},${r.h.toFixed(1)})`).join()});`,vertWorld:`${xt.on?"vec3 pp=card(position,int(aD.y+.5));":"vec3 pp=position;"}vec3 to=cameraPosition-aP.xyz;vFd=length(to);vec3 f=normalize(vec3(to.x,0.,to.z));vec3 rt=vec3(f.z,0.,-f.x);int k=int(aD.y+.5);vec2 dm=DIM[k]*aP.w;
 vec3 hh=vec3(0.);fdW=vec4(aP.xyz+rt*pp.x*dm.x*(1.+${xt.on?".8*smoothstep(150.,700.,vFd)":"0."})+vec3(0.,pp.y*dm.y,0.)+fdSway(aP.xyz,pp.y*pp.y*.16),1.);if(vFd<uFade.x-1.)fdW.xyz=vec3(0.,-999.,0.);
 float an=atan(f.x,f.z)-aD.x;float v=mod(floor(an/6.28318*8.+.5),8.);vAt=vec2((v+clamp(pp.x+.5,.004,.996))/8.,(aD.y+clamp(pp.y,.002,.998))/5.);vT=aD.z;vR=rt;vFw=f;vHt=pp.y;vK=aD.y;`.replace("uniform",""),fragHead:"uniform sampler2D tC,tNn;uniform vec2 uFade;uniform vec3 uSunCol;varying vec2 vAt;varying float vT,vK;varying float vFd;varying vec3 vR,vFw;varying float vHt;",frag:{map_fragment:"vec4 tc=texture2D(tC,vAt);float al=tc.a*(1.+min(vFd,500.)*.0018);if(al<.45||vFd<uFade.x+fdHash(gl_FragCoord.xy)*uFade.y)discard;diffuseColor.rgb=tc.rgb*tc.rgb*mix(vec3(.72,.8,.7),vec3(1.2,1.12,.85),vT)*mix(.62,1.,smoothstep(.1,.6,vHt));",normal_fragment_begin:"vec3 nt=texture2D(tNn,vAt).xyz*2.-1.;vec3 nw=normalize(vR*nt.x+vec3(0.,1.,0.)*nt.y+vFw*nt.z);vec3 normal=normalize((viewMatrix*vec4(nw,0.)).xyz);vec3 nonPerturbedNormal=normal;",lights_fragment_end:Bc.lights_fragment_end.replace("*vAO","*.6*smoothstep(.15,.5,vHt)")},done:r=>{r.vertexShader=r.vertexShader.replace("attribute vec4 aP;","uniform vec2 uFade;attribute vec4 aP;")}}),this.cells=i.map((r,a)=>{r.sort((_,g)=>_.pr-g.pr);let o=new an;o.index=n.index,o.setAttribute("position",n.attributes.position),o.setAttribute("normal",n.attributes.normal),o.setAttribute("uv",n.attributes.uv);let l=new Float32Array(r.length*4),c=new Float32Array(r.length*3),h=1e9,d=-1e9;r.forEach((_,g)=>{l.set([_.x,_.y,_.z,_.s],g*4),c.set([_.rot,_.k,_.tint],g*3),h=Math.min(h,_.y),d=Math.max(d,_.y+30)}),o.setAttribute("aP",new pi(l,4)),o.setAttribute("aD",new pi(c,3)),o.instanceCount=r.length;let u=new Xt(o,this.farMat),f=(a%e+.5)*t-ui,p=((a/e|0)+.5)*t-ui;return o.boundingSphere=new qi(new I(f,(h+d)/2,p),Math.hypot(t*.72,(d-h)/2)),u.userData.order=r.map(_=>_.pr),xt.on&&(u.position.set(f,0,p),o.boundingSphere.center.set(0,(h+d)/2,0),u.renderOrder=2),u.receiveShadow=!1,r.length&&this.scene.add(u),u})}makeFields(){if(xt.on){this.under=new Vc(this.scene),this.fields=this.under.meshes.map(r=>({mesh:r}));return}let t=ei.geo;this.fields=[];let e=(r,a,o)=>{let l=o.lod[2][0],c=new an;c.index=r.index;for(let p of["position","normal","uv"])c.setAttribute(p,r.attributes[p]);let h=new Float32Array(l);for(let p=0;p<l;p++)h[p]=p;c.setAttribute("aI",new pi(h,1));let d={...os,uW:{value:50},uSide:{value:100}},u=$e(new Xi({map:a,side:pe,alphaTest:o.alpha??.4}),{key:"field"+o.id,u:d,use:["uCar","uSunCol","uWet"],vertHead:`attribute float aI;uniform float uW,uSide;uniform vec3 uCar;uniform sampler2D tA,tB;varying float vAO;varying vec3 vTn;${ls}
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`,vertNormal:"vec3 objectNormal=normalize(vec3(normal.x*.35,1.,normal.z*.35));",vertWorld:`float st=uW/uSide;vec2 g=vec2(mod(aI,uSide),floor(aI/uSide));vec2 c0=floor(cameraPosition.xz/st-uSide*.5);vec2 cell=c0+mod(g-c0,uSide);
 float r1=hs(cell*.731+${o.seed}.1),r2=hs(cell*.517+${o.seed}.7),r3=hs(cell*.319+${o.seed}.9);vec2 p=(cell+vec2(r1,r2))*st;vec2 mu=mapUV(p);vec4 a=texture2D(tA,mu),b=texture2D(tB,mu);
 float dn=${o.density};float dc=distance(p,cameraPosition.xz)/(uW*.5);float s=step(r3,dn*(1.-smoothstep(.08,.5,b.g)))*smoothstep(1.,.82,dc)*(${o.size[0].toFixed(2)}+${(o.size[1]-o.size[0]).toFixed(2)}*r2*r1*1.8);
 float an=r1*6.283,cs=cos(an),sn=sin(an);vec3 q=transformed*s;q.xz=mat2(cs,sn,-sn,cs)*q.xz;float hn=position.y*s;
 vec3 bs=vec3(p.x,groundH(p)-.02*s,p.y);vec3 w=bs+q;w+=fdSway(bs,hn*${o.sway??".16"});
 vec2 aw=w.xz-uCar.xz;float cd=length(aw);float pr=smoothstep(1.9,.7,cd)*step(abs(bs.y-uCar.y),2.5);w.y-=hn*.78*pr;w.xz+=aw/max(cd,.1)*hn*.6*pr;
 fdW=s>.001?vec4(w,1.):vec4(0.,-999.,0.,1.);vAO=mix(.45,1.,smoothstep(0.,${o.top??".4"},hn))*(1.-b.r*.42);vTn=${o.tint};`,fragHead:"varying float vAO;varying vec3 vTn;uniform vec3 uSunCol,uCar;uniform float uWet;",frag:{map_fragment:(o.big?nd:"")+`
#include <map_fragment>
diffuseColor.rgb*=vTn*mix(1.,.72,uWet);`,normal_fragment_begin:"vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;",...Bc,aomap_fragment:"reflectedLight.indirectDiffuse*=vAO;reflectedLight.directDiffuse*=vAO;"}}),f=new Xt(c,u);f.frustumCulled=!1,f.receiveShadow=!0,f.userData.under=!0,this.scene.add(f),this.fields.push({mesh:f,u:d,lod:o.lod})},i="smoothstep(b.a*6.+.1,b.a*6.+1.3,a.r*12.)",n=Ie("tuft_d");e(t.tuft.near,n,{id:"g",big:1,seed:3,density:"b.b*1.15*mix(.35,1.,smoothstep(b.a*6.-.6,b.a*6.+.8,a.r*12.))",size:[.55,1.35],tint:"mix(vec3(.25,.35,.14),vec3(.56,.57,.27),r1*r1)",lod:[[3600,34],[16900,60],[4e4,88]]}),e(t.mat.near,n,{id:"m",seed:8,density:`(.2+b.b)*${i}`,size:[.5,1.05],tint:"mix(vec3(.22,.33,.13),vec3(.42,.47,.21),r2)",lod:[[1600,30],[9025,50],[25600,72]]}),e(t.fern.near,Ie("fern_d"),{id:"f",seed:5,density:`smoothstep(.1,.6,b.r)*.75*${i}*(1.-a.b)*(1.-b.g)*(1.-a.g*.7)`,size:[.45,1.25],tint:"mix(vec3(.6,.75,.5),vec3(1.1,1.05,.6),r1)",sway:".06",lod:[[220,46],[1100,80],[2500,104]]}),e(t.shrub.near,Ie("shrub_d"),{id:"s",big:1,seed:7,alpha:0,density:`.42*${i}*(1.-a.b*.8)*(1.-b.g)*step(b.a*6.+1.6,a.r*12.)`,size:[.7,1.5],tint:"mix(vec3(.6,.85,.45),vec3(1.1,1.05,.6),r2)",sway:".05",top:"1.",lod:[[0,50],[196,70],[484,100]]}),e(t.shrub.b,Ie("shrub_d"),{id:"t",big:1,seed:11,alpha:0,density:`.36*${i}*(1.-a.b*.8)*(1.-b.g)*step(b.a*6.+1.4,a.r*12.)`,size:[.6,1.4],tint:"mix(vec3(.55,.8,.4),vec3(1.05,.95,.5),r1)",sway:".05",top:"1.",lod:[[64,44],[196,70],[484,100]]}),e(t.nettle.near,Ie("nettle_d"),{id:"n",seed:13,alpha:0,density:`.5*${i}*(1.-a.b)*(1.-b.g)`,size:[1.6,4.4],tint:"vec3(1.9,2.4,1.6)",sway:".1",lod:[[0,30],[500,36],[1600,52]]}),e(t.dandelion.near,Ie("dandelion_d"),{id:"d",seed:17,alpha:0,density:`.55*b.b*(1.-b.r)*${i}`,size:[1,2],tint:"vec3(1.1)",top:".12",lod:[[0,20],[380,26],[1200,38]]})}update(t,e,i){if(xt.on&&this.under.update(t,i),++this.tick%(xt.on?3:6)&&this.last.distanceTo(t.position)<5)return;if(xt.on)for(let g of this.cells){let m=Math.max(Math.abs(g.position.x-t.position.x),Math.abs(g.position.z-t.position.z))-128;g.geometry.instanceCount=Math.ceil(g.userData.n*(m>480?.22:m>230?.36:m>90?.62:1))}this.last.copy(t.position),this.tmp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.fr.setFromProjectionMatrix(this.tmp);let n=t.position,r=this.sph??=new qi,a=this.sets.map(()=>[0,0,0]),o=this.sets.map(()=>[]),l=this.R1*1.16,c={boulder:[0,0],log:[0,0],stump:[0,0],branch:[0,0]},h=this.propR,d=Math.max(l,h),u=ht((n.x-d+ui)/Ln|0,0,oi-1),f=ht((n.x+d+ui)/Ln|0,0,oi-1),p=ht((n.z-d+ui)/Ln|0,0,oi-1),_=ht((n.z+d+ui)/Ln|0,0,oi-1);for(let g=p;g<=_;g++)for(let m=u;m<=f;m++){for(let x of rd[g*oi+m]){if(x.pr>=na.density)continue;let b=Math.hypot(x.x-n.x,x.z-n.z);if(b>l)continue;let S=this.shadowTrees&&Math.hypot(x.x-e.x,x.z-e.z)<this.span;if(r.center.set(x.x,x.y+8*x.s,x.z),r.radius=9*x.s,!S&&!this.fr.intersectsSphere(r))continue;let y=b<this.R0&&(!xt.on||x.k>1&&x.k<4)?0:b<this.RM?1:2,M=this.sets[x.k][Zp[y]],v=a[x.k][y];if(!(v>=M[0].instanceMatrix.count)){a[x.k][y]++,y<2&&S&&o[x.k].push(x),this.tmp.compose(this.v.set(x.x,x.y,x.z),this.q.setFromAxisAngle(Jp,x.rot),this.sv.set(x.s,x.s*(.92+x.tint*.16),x.s)),this.col.setRGB(mt(.72,1.2,x.tint),mt(.8,1.12,x.tint),mt(.7,.85,x.tint));for(let w of M)w.setMatrixAt(v,this.tmp),w.setColorAt(v,this.col)}}for(let x of ad[g*oi+m]){let b=Math.hypot(x.x-n.x,x.z-n.z),S=x.s>1.4?h:h*(.3+x.s*.35);if(b>S||(r.center.set(x.x,x.y,x.z),r.radius=2*x.s,b>30&&!this.fr.intersectsSphere(r)))continue;let y=this.props[x.k],M=b<(xt.on?5+x.s*5:14+x.s*12)||!y.far?0:1,v=M?y.far:y.near,w=c[x.k][M];w>=v.instanceMatrix.count||(c[x.k][M]++,this.tmp.compose(this.v.set(x.x,x.y,x.z),this.q.setFromEuler(this.e.set(x.tilt,x.rot,x.tilt*.7)),this.sv.set(x.s,x.s*x.sy,x.s)),v.setMatrixAt(w,this.tmp),v.setColorAt(w,this.col.setScalar(x.tint)))}}this.sets.forEach((g,m)=>{let x=a[m][2],b=x;for(let S of o[m]){if(x>=760)break;this.tmp.compose(this.v.set(S.x,S.y,S.z),this.q.setFromAxisAngle(Jp,S.rot),this.sv.set(S.s,S.s*(.92+S.tint*.16),S.s));for(let y of g.low)y.setMatrixAt(x,this.tmp);x++}Zp.forEach((S,y)=>g[S].forEach(M=>{ed(M,y<2?a[m][y]:x),y===2&&(M.userData.all=x,M.userData.n=M.count=b)}))});for(let g in c)ed(this.props[g].near,c[g][0]),this.props[g].far&&ed(this.props[g].far,c[g][1])}},Zp=["near","mid","low"],Jp=new I(0,1,0);function ed(s,t){s.count=t,s.visible=t>0,t&&(s.instanceMatrix.clearUpdateRanges(),s.instanceMatrix.addUpdateRange(0,t*16),s.instanceMatrix.needsUpdate=!0,s.instanceColor.clearUpdateRanges(),s.instanceColor.addUpdateRange(0,t*3),s.instanceColor.needsUpdate=!0)}var cr=(s=0,t=0,e=0)=>({value:new I(s,t,e)}),Qp=(...s)=>({value:new xe(...s)}),jp=()=>({value:new ee});Object.assign(vt,{uG0:cr(1,1,1),uG1:Qp(1,1,0,.2),uG2:Qp(.001,.001,0,1),uHemT:cr(),uHemB:cr(),uSunL:cr(),uHL:cr(),uZen:cr(),uCarF:cr(0,0,1),tNz:{value:null},tShT:{value:null},uShT:jp(),tShC:{value:null},uShC:jp(),uShK:{value:0},uShR:{value:44},uDet:{value:1}});var Y_=["uWind","uG0","uG1","uG2","uHemT","uHemB","uSunL","uSunCol","uHL","uZen","uCar","uCarF","uWet","uAmb","tNz","tShT","uShT","tShC","uShC","uShK","uShR","uDet"],cs=(s={})=>({...as(Y_),...s}),em="highp float fdHash(highp vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}",or=`uniform float uHaze,uMist,uMistH,uFogBase,uFogQ;uniform vec3 uSunDir,uFogCol,uFogSun,uHeadPos,uHeadDir,uHemT,uHemB,uSunL,uSunCol,uHL;uniform mat4 uShT;uniform float uShK;uniform highp sampler2DShadow tShT;
varying highp vec3 vWP;varying vec4 vF;
${em}
float vNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(fdHash(i),fdHash(i+vec2(1,0)),f.x),mix(fdHash(i+vec2(0,1)),fdHash(i+vec2(1,1)),f.x),f.y);}
vec4 lFog(vec3 wp){vec3 v=wp-cameraPosition;float d=length(v);vec3 r=v/max(d,1e-3);float hy=max(cameraPosition.y-uFogBase,-4.),ky=uMistH*r.y;
 float m=uMist*exp(-uMistH*hy)*(abs(ky)>1e-4?(1.-exp(-clamp(ky*d,-9.,9.)))/ky:d);
 if(uFogQ>.5){vec2 q=(cameraPosition.xz+v.xz*min(1.,60./max(d,.01)))*.022;m*=.45+1.1*(vNoise(q+uTime*vec2(.05,.03))*.65+vNoise(q*2.7-uTime*.04)*.35);}
 float s=max(dot(r,uSunDir),0.);return vec4(mix(uFogCol,uFogSun,pow(s,7.)*.75+pow(s,50.)*.25),1.-exp(-(uHaze*d+m)));}
vec3 lHead(vec3 wp,vec3 n){if(uHL.x<.001)return vec3(0.);vec3 l=wp-uHeadPos;float d=length(l);l/=max(d,.01);return uHL*smoothstep(.79,.986,dot(l,uHeadDir))*pow(max(d,1.5),-1.35)*max(dot(-l,n),0.)*(1.-smoothstep(60.,95.,d));}
float lShV(vec3 s){vec2 e=abs(s.xy-.5);float f=smoothstep(.5,.42,max(e.x,e.y))*uShK;return f<=0.?1.:mix(1.,texture(tShT,vec3(s.xy,s.z-.0015)),f);}
`,dn=`precision mediump float;
uniform highp vec3 uG0;uniform highp vec4 uG1,uG2;uniform highp vec3 uSunDir,uSunL,uHemT,uHemB,uSunCol,uZen,uFogCol,uAmb;uniform highp float uShK,uWet,uTime;uniform highp sampler2DShadow tShT;uniform sampler2D tNz;
varying highp vec3 vWP;varying vec4 vF;
${em}
vec3 lOut(vec3 c0){if(uG2.z>.5)return sqrt(min(c0*.25,vec3(1.)));highp vec3 c=c0*uG0;
 c=vec3(dot(c,vec3(.59719,.35458,.04823)),dot(c,vec3(.076,.90834,.01566)),dot(c,vec3(.0284,.13383,.83777)));c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.432951)+.238081);
 c=clamp(vec3(dot(c,vec3(1.60475,-.53108,-.07367)),dot(c,vec3(-.10208,1.10813,-.00605)),dot(c,vec3(-.00327,-.07276,1.07602))),0.,1.);
 float l=dot(c,vec3(.2126,.7152,.0722));c=(mix(vec3(l),c,uG1.y)-.42)*uG1.x+.42;c+=vec3(0.,.35,1.)*uG1.z*(1.-l)*(1.-l);highp vec2 q=gl_FragCoord.xy*uG2.xy-.5;c*=1.-uG1.w*smoothstep(.12,.62,dot(q,q)*1.4);
 return (1.055*pow(max(c,vec3(.0022)),vec3(.4167))-.055)*uG2.w;}
vec3 lFin(vec3 c){return lOut(mix(c,vF.rgb,vF.a)+uFogCol*.013);}
float lSh(highp vec3 s){highp vec2 e=abs(s.xy-.5);float f=smoothstep(.5,.42,max(e.x,e.y))*uShK;return f<=0.?1.:mix(1.,texture(tShT,vec3(s.xy,s.z-.0015)),f);}
vec3 lEnv(vec3 r){vec3 s=mix(uFogCol,uZen,clamp(r.y*1.3,0.,1.));return mix(uHemB*.09,s*mix(vec3(.2,.25,.17),vec3(1.),smoothstep(.1,.42,r.y)),smoothstep(-.12,.1,r.y));}
`;xt.make=(s,t)=>{let e=t.lite??{},i={...s.defines,...t.defines};s.map&&(i.LMAP=""),s.side===pe&&(i.LTWO=""),s.alphaTest&&(i.LAT=s.alphaTest.toFixed(3)),s.emissive&&(i.LEM="");let n=new be({name:t.key??"lite",defines:i,side:s.side,transparent:s.transparent,depthWrite:s.depthWrite,vertexColors:s.vertexColors,uniforms:{...cs(),...Object.fromEntries((t.use??[]).map(r=>[r,vt[r]])),...t.u,map:{value:s.map},uCol:{value:s.color},uEm:{value:s.emissive??new $t(0)},uEmI:{get value(){return n.emissiveIntensity}}},vertexShader:`${go}${or}varying vec3 vN,vCo,vHl;varying vec2 vU;varying highp vec3 vSt;${e.vhead??""}${t.vertHead??""}
void main(){vec3 transformed=position;${t.vertNormal??"vec3 objectNormal=normal;"}
${t.vert??""}
vec4 fdW=vec4(transformed,1.);mat3 nm=mat3(modelMatrix);vCo=vec3(1.);
#ifdef USE_INSTANCING
fdW=instanceMatrix*fdW;nm=nm*mat3(instanceMatrix);
#endif
#ifdef USE_INSTANCING_COLOR
vCo*=instanceColor;
#endif
#if defined(USE_COLOR)
vCo*=color.rgb;
#endif
fdW=modelMatrix*fdW;${t.vertWorld??""}
vWP=fdW.xyz;vN=normalize(nm*objectNormal);vF=lFog(vWP);vHl=lHead(vWP,vN);vU=uv;vSt=(uShT*vec4(vWP+uSunDir*${e.off??".15"},1.)).xyz;
${e.vs??""}
gl_Position=projectionMatrix*viewMatrix*fdW;}`,fragmentShader:`${dn}uniform sampler2D map;uniform highp vec3 uCol,uEm;uniform highp float uEmI;varying vec3 vN,vCo,vHl;varying vec2 vU;varying highp vec3 vSt;${e.head??""}
void main(){${e.fs??`vec3 c=uCol*vCo;${e.pre??""}
#ifdef LMAP
vec4 tx=texture2D(map,vU);
#ifdef LAT
if(tx.a<LAT)discard;
#endif
c*=tx.rgb;
#endif
${e.albedo??""}
vec3 n=normalize(vN);
#ifdef LTWO
if(!gl_FrontFacing)n=-n;
#endif
vec3 col=c*(uSunL*(max(dot(n,uSunDir),0.)*lSh(vSt))+mix(uHemB,uHemT,n.y*.5+.5)+vHl);
#ifdef LEM
col+=uEm*uEmI;
#endif
${e.post??""}
gl_FragColor=vec4(lFin(col),1.);`}}`});return n.color=s.color,n.emissive=s.emissive,n.emissiveIntensity=s.emissiveIntensity??0,n.userData={src:s},n};xt.fx=s=>{if(!xt.on)return s;Object.assign(s.uniforms,{uG0:vt.uG0,uG1:vt.uG1,uG2:vt.uG2});let t=s.fragmentShader.lastIndexOf("}"),e=dn.slice(dn.indexOf("vec3 lOut"),dn.indexOf("vec3 lFin"));return s.fragmentShader=`uniform highp vec3 uG0;uniform highp vec4 uG1,uG2;${e}
${s.fragmentShader.slice(0,t)}
gl_FragColor.rgb=lOut(gl_FragColor.rgb);}`,s};function im(){let t=ns(5),e=new Uint8Array(256*256*4),i=a=>{let o=new Float32Array(a*a);for(let l=0;l<o.length;l++)o[l]=t();return(l,c)=>{l*=a/256,c*=a/256;let h=l|0,d=c|0,u=l-h,f=c-d,p=u*u*(3-2*u),_=f*f*(3-2*f),g=(h+1)%a,m=(d+1)%a,x=o[d*a+h],b=o[d*a+g],S=o[m*a+h],y=o[m*a+g];return x+(b-x)*p+(S+(y-S)*p-(x+(b-x)*p))*_}},n=[[[29,.6],[87,.4]],[[20,.55],[61,.45]],[[16,.6],[54,.4]],[[8,.5],[16,.25],[32,.125],[64,.0625],[128,.0625]]].map(a=>a.map(([o,l])=>[i(o),l]));for(let a=0,o=0;a<256;a++)for(let l=0;l<256;l++)for(let c of n){let h=0;for(let[d,u]of c)h+=d(l,a)*u;e[o++]=h*255}let r=new bn(e,256,256);return r.wrapS=r.wrapT=en,r.magFilter=We,r.minFilter=Ri,r.generateMipmaps=!0,r.needsUpdate=!0,r}var Xc=class{constructor(t,e,i,n){this.r=t;let r=()=>{let c=new An(-1,1,1,-1,1,260);return c.matrixAutoUpdate=!1,c};this.ct=r(),this.cc=r(),this.st=new Ui,this.sc=new Ui,this.at=new I(1e9),this.dir=new I,this.right=new I,this.up=new I,this.v=new I,this.b=new ee().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.age=0;let a=new be({side:pe,colorWrite:!1,vertexShader:`void main(){vec4 p=vec4(position,1.);
#ifdef USE_INSTANCING
p=instanceMatrix*p;
#endif
gl_Position=projectionMatrix*viewMatrix*modelMatrix*p;}`,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),o=new be({side:pe,colorWrite:!1,uniforms:{tC:{value:e.atlas.texture},uSunDir:vt.uSunDir},vertexShader:`attribute vec4 aP;attribute vec3 aD;uniform vec3 uSunDir;varying vec2 vU;const vec2 DIM[5]=vec2[5](${e.dims});${sd}
void main(){vec3 pp=card(position,int(aD.y+.5));vec3 f=normalize(vec3(uSunDir.x,0.,uSunDir.z+1e-4));vec3 rt=vec3(f.z,0.,-f.x);int k=int(aD.y+.5);vec2 dm=DIM[k]*aP.w;float v=mod(floor((atan(f.x,f.z)-aD.x)/6.28318*8.+.5),8.);vU=vec2((v+clamp(pp.x+.5,.004,.996))/8.,(aD.y+clamp(pp.y,.002,.998))/5.);gl_Position=projectionMatrix*viewMatrix*vec4(aP.xyz+rt*pp.x*dm.x+vec3(0.,pp.y*dm.y,0.),1.);}`,fragmentShader:"uniform sampler2D tC;varying vec2 vU;void main(){if(texture2D(tC,vU).a<.42)discard;gl_FragColor=vec4(1.);}"}),l=(c,h)=>{let d=new Xt(c.geometry,h);return d.position.copy(c.position),d.updateMatrixWorld(),this.st.add(d),d};e.cells.forEach(c=>{c.parent&&l(c,o)}),i.solids.forEach(c=>l(c,a)),this.rocks=[e.props.boulder.near,e.props.boulder.far].map(c=>{let h=new jn(new Ha(.8,0),a,1);return h.instanceMatrix=c.instanceMatrix,h.frustumCulled=!1,h.userData.of=c,this.st.add(h),h}),this.car=new Xt(n.shadow,a),this.car.matrixAutoUpdate=!1,this.car.frustumCulled=!1,this.sc.add(this.car)}setQuality(t){this.q=t;let e=[0,512,1024,1536][t];this.t?.dispose(),this.c?.dispose(),this.t=this.c=null,vt.uShK.value=e?1:0,this.t=this.target(e||4),this.c=this.target([4,256,384,512][t]),vt.tShT.value=this.t.depthTexture,vt.tShC.value=this.c.depthTexture,this.half=vt.uShR.value=[44,34,42,48][t],this.at.set(1e9,0,0);for(let i of[this.t,this.c])this.r.setRenderTarget(i),this.r.clear();this.r.setRenderTarget(null)}target(t){let e=new wn(t,t,ws);return e.format=nn,e.compareFunction=ro,e.minFilter=e.magFilter=We,new Ge(t,t,{depthTexture:e,generateMipmaps:!1,format:Ts})}aim(t,e,i,n,r){let a=vt.uSunDir.value,o=this.right.set(a.z,0,-a.x).normalize(),l=this.up.crossVectors(a,o),c=i*2/n,h=Math.round(e.dot(o)/c)*c,d=Math.round(e.dot(l)/c)*c,u=e.dot(a)+130,f=t.matrixWorld;f.makeBasis(o,l,a),f.setPosition(o.x*h+l.x*d+a.x*u,o.y*h+l.y*d+a.y*u,o.z*h+l.z*d+a.z*u),t.matrix.copy(f),t.matrixWorldInverse.copy(f).invert(),t.left=t.bottom=-i,t.right=t.top=i,t.updateProjectionMatrix(),r.value.multiplyMatrices(this.b,t.projectionMatrix).multiply(t.matrixWorldInverse)}draw(t,e,i){let n=this.r;n.setRenderTarget(i),n.clear(!0,!0,!1),n.render(t,e),n.setRenderTarget(null)}update(t,e,i,n){if(!this.q)return;let r=i.getWorldDirection(this.v);r.y=0,r.normalize().multiplyScalar(this.half*.3).add(e);let a=vt.uSunDir.value;if(this.age+=t,this.at.distanceTo(r)>4||this.dir.dot(a)<.99997&&this.age>.25||this.age>3){this.at.copy(r),this.dir.copy(a),this.age=0;for(let o of this.rocks)o.count=o.userData.of.count,o.visible=o.count>0;this.aim(this.ct,r,this.half,this.t.width,vt.uShT),this.draw(this.st,this.ct,this.t)}this.car.matrixWorld.copy(n.matrixWorld),this.aim(this.cc,this.v.copy(e),3.4,this.c.width,vt.uShC),this.draw(this.sc,this.cc,this.c)}},$_={head:1,tail:2,bar:3,rev:4},od={liner:1.1,seat:.5,dash:.45,trim:.35},tm="float sh=lSh(vSt);vec3 v=normalize(cameraPosition-vWP),r=reflect(-v,n);";function sa(s,t,e){let i=[];for(let n of s){let r=n.material.userData.src??n.material,a=t.get(n.material)??"",o=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone(),l=o.attributes.position.count;for(let _ of Object.keys(o.attributes))_!=="position"&&_!=="normal"&&o.deleteAttribute(_);n.updateWorldMatrix(!0,!1),o.applyMatrix4(new ee().multiplyMatrices(e,n.matrixWorld));let c=r.color,h=r.clearcoat??0,d=Math.max(1-r.roughness,h*.85),u=new Float32Array(l*3),f=new Float32Array(l*4),p=/under|line|orange|head|tail|bar|rev|liner|seat|dash|trim/.test(a)?.35:1;for(let _=0;_<l;_++)u.set([c.r,c.g,c.b],_*3),f.set([d,h?.02:r.metalness,od[a]?0:p,$_[a]??(od[a]?10+od[a]:0)],_*4);o.setAttribute("color",new Ae(u,3)),o.setAttribute("aM",new Ae(f,4)),i.push(o)}return Z_(un(i))}function Z_(s){let t=Object.values(s.attributes),e=t[0].count,i=new Map,n=[],r=new Uint32Array(e),a=s.attributes.position.array,o=s.attributes.normal.array,l=s.attributes.color.array,c=s.attributes.aM.array;for(let d=0;d<e;d++){let u=d*3,f=Math.round(a[u]*2e3)*73856093^Math.round(a[u+1]*2e3)*19349663^Math.round(a[u+2]*2e3)*83492791^Math.round(o[u]*40)*2654435^Math.round(o[u+1]*40)*9576890^Math.round(o[u+2]*40)*40503|0,p=i.get(f),_=-1;if(p)for(let g of p){let m=g*3;if(Math.abs(a[u]-a[m])+Math.abs(a[u+1]-a[m+1])+Math.abs(a[u+2]-a[m+2])<.001&&o[u]*o[m]+o[u+1]*o[m+1]+o[u+2]*o[m+2]>.995&&l[u]===l[m]&&l[u+1]===l[m+1]&&c[d*4+3]===c[g*4+3]){_=g;break}}else i.set(f,p=[]);_<0?(p.push(d),r[d]=n.length,n.push(d)):r[d]=r[_]}let h=new ye;for(let[d,u]of Object.entries(s.attributes)){let f=u.itemSize,p=new Float32Array(n.length*f);n.forEach((_,g)=>{for(let m=0;m<f;m++)p[g*f+m]=u.array[_*f+m]}),h.setAttribute(d,new Ae(p,f))}return h.setIndex(new Ae(n.length<65536?new Uint16Array(r):r,1)),h}function nm(s,t,e,i){let{root:n,body:r,M:a,wheels:o,lamp:l}=s,c=new Map(Object.entries(a).map(([Z,J])=>[J,Z])),h={value:new xe},d={value:.4},f={vertHead:"attribute vec4 aM;varying vec4 vM;varying highp vec3 vLP;",vert:"vM=aM;vLP=position;",u:{uMud:e.uMud,uGlow:h}},p=xt.make(new Sn({vertexColors:!0}),{...f,key:"car",lite:{off:".6",head:"varying vec4 vM;varying highp vec3 vLP;uniform highp float uMud;uniform highp vec4 uGlow;",fs:`vec3 c=vCo;float dq=texture2D(tNz,vLP.zy*.11+vLP.x*.07).r*.6+texture2D(tNz,vLP.zy*.45+vLP.x*.3).g*.4,k=vM.w,cab=k>9.?k-10.:0.;
 float dh=smoothstep(1.45,.45,vLP.y+(dq-.5)*.5);vec2 a1=(vLP.zy-vec2(${i.f},.55))/.72,a2=(vLP.zy-vec2(${(i.r-.12).toFixed(2)},.6))/.8;float q1=dot(a1,a1),q2=dot(a2,a2),arch=max(exp(-q1*q1),exp(-q2*q2));
 float di=clamp((dh*.55+arch*.75+smoothstep(-1.6,-2.2,vLP.z)*.35)*uMud*1.7-(1.-dq)*.62+uMud*.22,0.,1.);di=smoothstep(.08,.42,di)*vM.z;
 c=mix(c,mix(vec3(.16,.115,.07),vec3(.075,.05,.03),uWet)*(.7+.6*dq),di*.94);float g=mix(max(vM.x,uWet*.6*vM.z),.1,di),me=vM.y*(1.-di);
 vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;${tm}
 float nv=max(dot(n,v),0.),fr=(.085+.915*pow(1.-nv,5.))*max(g,.55-di*.3);vec3 env=max(lEnv(r),uFogCol*.8);env=mix(env,vec3(dot(env,vec3(.3,.6,.1))),me*.7);vec3 am=mix(uHemB,uHemT,n.y*.5+.5);am=mix(am,vec3(dot(am,vec3(.3,.6,.1))),.6);float sp=pow(max(dot(r,uSunDir),0.),4.+g*g*160.)*g*g*2.6*sh;float in1=cab>0.?.12:1.;
 vec3 col=c*(1.-me*.8)*(uSunL*(max(dot(n,uSunDir),0.)*sh*in1)+am*mix(1.25,.75,step(.01,cab))+vHl*in1+uAmb*cab)+(env*mix(vec3(fr),c*(.9+g*2.6),me)+uSunL*sp*mix(vec3(.3),c,me))*in1;
 if(k>.5&&k<5.)col+=k<1.5?vec3(1.,.88,.67)*uGlow.x:k<2.5?vec3(1.,.004,.002)*uGlow.y*.6:k<3.5?vec3(.82,.88,1.)*uGlow.z:vec3(1.)*uGlow.w;
 gl_FragColor=vec4(lFin(col),1.);`}});p.side=pe;let _=xt.make(new Sn({vertexColors:!0,transparent:!0,depthWrite:!1,side:pe}),{...f,key:"glass",u:{uOp:d},lite:{off:".6",head:"varying vec4 vM;varying highp vec3 vLP;uniform highp float uOp;",fs:`vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;${tm}float fr=.05+.95*pow(1.-max(dot(n,v),0.),4.);float a=mix(uOp*vM.x,1.,fr*.7);vec3 e=lEnv(r)*fr+uSunL*pow(max(dot(r,uSunDir),0.),220.)*1.6*sh;gl_FragColor=vec4(lFin((vCo*(uHemT*.8)*uOp+e)/a),a);`}});n.updateMatrixWorld(!0);let g=n.matrixWorld.clone().invert(),m=[],x=[],b=[],S=o.map(Z=>Z.spin);r.traverse(Z=>{!Z.isMesh||!c.has(Z.material)||Z.parent!==r&&!J_(Z,"spare")||(c.get(Z.material)==="glass"||c.get(Z.material)==="lens"?x:m).push(Z)});let y=(Z,J,tt)=>{let A=new Xt(Z,J);return tt.add(A),A},M=y(sa(m,c,g),p,n),v=sa(x.sort((Z,J)=>c.get(Z.material)<c.get(J.material)?1:-1),c,g);M.renderOrder=-3;{let Z=v.attributes.aM,J=v.attributes.color;for(let tt=0;tt<Z.count;tt++)Z.setX(tt,J.getX(tt)>.5?.5:1)}let w=y(v,_,n);w.renderOrder=3,[...m,...x].forEach(Z=>{Z.parent.remove(Z)}),r.children.filter(Z=>Z.userData.spare).forEach(Z=>r.remove(Z));let R=[];S[0].traverse(Z=>{Z.isMesh&&R.push(Z)}),S[0].updateWorldMatrix(!0,!1);let C=sa(R,c,S[0].matrixWorld.clone().invert()),L=new jn(C,p,4);S.forEach(Z=>{[...Z.children].forEach(J=>Z.remove(J))});let N=s.springs.map(Z=>Z[0]),D=N[0].geometry,k=new vs(new class extends mi{getPoint(Z,J=new I){let tt=Z*Math.PI*11;return J.set(Math.cos(tt)*.062,Z,Math.sin(tt)*.062)}},44,.011,3).toNonIndexed(),V=new Xt(k,a.paint),G=new jn(sa([Object.assign(V,{material:{userData:{src:{color:new $t("#c9a21a"),roughness:.5,metalness:.2}}}})],c,new ee),p,4);s.springs.forEach(Z=>{Z[1].visible=!1,Z[0].removeFromParent(),Z[1].removeFromParent()}),D.dispose();for(let Z of[L,G])Z.frustumCulled=!1,Z.renderOrder=-3,t.add(Z);s.axles.forEach(Z=>{let J=[...Z.children];Z.updateWorldMatrix(!0,!1);let tt=sa(J,c,Z.matrixWorld.clone().invert());J.forEach(A=>Z.remove(A)),y(tt,p,Z).renderOrder=-3});let Y=s.wheel,q=[...Y.children];Y.updateWorldMatrix(!0,!1);let et=sa(q,c,Y.matrixWorld.clone().invert());q.forEach(Z=>Y.remove(Z)),y(et,p,Y),l.visible=!1;let H=s.pose,lt=s.lights,bt=s.inside,$=new ee;return s.pose=(Z,J)=>{H(Z,J),n.updateMatrixWorld(!0),S.forEach((tt,A)=>L.setMatrixAt(A,tt.matrixWorld)),N.forEach((tt,A)=>{tt.updateMatrix(),G.setMatrixAt(A,$.multiplyMatrices(n.matrixWorld,tt.matrix))}),L.instanceMatrix.needsUpdate=G.instanceMatrix.needsUpdate=!0,vt.uCarF.value.set(0,0,1).applyQuaternion(n.quaternion)},s.lights=(...Z)=>{lt(...Z),h.value.set(a.head.emissiveIntensity*.35,a.tail.emissiveIntensity*.5,a.bar.emissiveIntensity*.4,a.rev.emissiveIntensity*.5),vt.uHL.value.setFromColor(l.color).multiplyScalar(l.intensity/Math.PI)},s.inside=Z=>{bt(Z),d.value=Z?.08:.4},s.parts={glass:{material:{opacity:0}}},s.shadow=K_(i),s}var J_=(s,t)=>{for(let e=s.parent;e;e=e.parent)if(e.userData[t])return!0;return!1};function K_(s){let t=[],e=(i,n,r,a,o,l)=>{let c=new ci(i,n,r).toNonIndexed();c.translate(a,o,l),t.push(c)};e(1.76,.62,4.1,0,.95,0),e(1.9,.2,.3,0,.64,2.1),e(1.9,.2,.3,0,.62,-2.1),e(1.5,.06,2.4,0,1.99,-.75);for(let i of[-1,1])e(.06,.74,.1,i*.74,1.65,.5),e(.06,.74,.1,i*.76,1.65,-.3),e(.06,.74,.4,i*.74,1.65,-1.75),e(.03,.06,2.3,i*.68,2.2,-.8),e(.12,.22,.14,i*1.03,1.42,.66);e(.62,.22,.54,-.3,2.23,-1.42),e(1,.14,.14,0,2.2,-.86),e(.17,.34,.46,.5,2.29,-1.45),e(.05,.8,.05,-.83,1.7,.6);for(let[i,n]of[[s.x,s.f],[-s.x,s.f],[s.x,s.r],[-s.x,s.r],[0,0]]){let r=new Si(s.R,s.R,s.w,14).toNonIndexed();r.rotateZ(Math.PI/2),i?r.translate(i,s.R,n):(r.rotateY(Math.PI/2),r.translate(.3,1.13,-2.27)),t.push(r)}return t.forEach(i=>i.deleteAttribute("uv")),un(t)}function sm(s,t){s.updateMatrixWorld(!0);let e=new Map,i=[],n=[];s.traverse(r=>{if(!r.isMesh||!r.material.userData?.src||r.material.name==="flag")return;let a=new I().setFromMatrixPosition(r.matrixWorld),o=`${r.material.uuid},${Math.floor(a.x/256)},${Math.floor(a.z/256)}`,l=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();l.applyMatrix4(r.matrixWorld);for(let c of Object.keys(l.attributes))/^(position|normal|uv)$/.test(c)||l.deleteAttribute(c);(e.get(o)??e.set(o,{m:r.material,l:[]}).get(o)).l.push(l),i.push(r)}),i.forEach(r=>r.parent.remove(r));for(let{m:r,l:a}of e.values()){let o=new Xt(un(a),r);o.geometry.computeBoundingSphere(),t.add(o),n.push(o)}return n}var Ce=ns(77);function hr(s,t,e,i){let n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);let r=new ts(n);return r.colorSpace=Je,r.anisotropy=4,i&&(r.wrapS=r.wrapT=en),r}var ld=(s,t,e,i,n)=>{s.fillStyle=i,s.fillRect(0,0,t,e);for(let r=0;r<260;r++){let a=Ce()*e,o=Ce()*.16;s.strokeStyle=Ce()<.6?`rgba(${n},${o})`:`rgba(255,240,215,${o*.5})`,s.lineWidth=.5+Ce()*1.8,s.beginPath(),s.moveTo(0,a);for(let l=0;l<=t;l+=32)s.lineTo(l,a+Math.sin(l*.02+r)*2.5);s.stroke()}for(let r=0;r<5;r++){let a=Ce()*t,o=Ce()*e;s.fillStyle=`rgba(${n},.5)`,s.beginPath(),s.ellipse(a,o,7,3.5,0,0,7),s.fill()}},pn=(s,t)=>$e(new Bi({roughness:.9,...s}),{key:"st"+t,lite:{albedo:"c*=mix(1.,.6,uWet)*(.86+.28*texture2D(tNz,vWP.xz*.055+vWP.y*.06).r);"},use:["uWet"],fragHead:"uniform float uWet;",frag:{map_fragment:`#include <map_fragment>
diffuseColor.rgb*=mix(1.,.6,uWet)*(.86+.28*fdNoise(vWP.xz*1.7+vWP.y*2.));`,roughnessmap_fragment:"float roughnessFactor=mix(roughness,.4,uWet);"}}),Yc=class{constructor(t){this.scene=t,this.group=new De,t.add(this.group);let e=hr(512,128,(n,r,a)=>ld(n,r,a,"#8a7458","40,26,14"),!0),i=hr(512,128,(n,r,a)=>ld(n,r,a,"#8c857a","38,34,30"),!0);this.mat={wood:pn({map:e},"w"),grey:pn({map:i},"w"),bark:pn({map:Ie("fir_trunk_d"),normalMap:Ie("fir_trunk_n",!1)},"b"),dark:pn({color:"#2a2724"},"p"),roof:pn({map:hr(256,256,(n,r,a)=>{n.fillStyle="#3b3a33",n.fillRect(0,0,r,a);for(let o=0;o<8;o++)for(let l=-1;l<9;l++){let c=44+Ce()*34;n.fillStyle=`rgb(${c+6},${c+4},${c-4})`,n.fillRect(l*32+o%2*16+1,o*32,30,30-Ce()*3),n.fillStyle="rgba(0,0,0,.4)",n.fillRect(l*32+o%2*16,o*32+28,32,4)}for(let o=0;o<40;o++)n.fillStyle=`rgba(74,96,40,${Ce()*.4})`,n.beginPath(),n.arc(Ce()*r,Ce()*a,4+Ce()*16,0,7),n.fill()},!0),side:pe},"r"),canvas:pn({map:hr(128,128,(n,r,a)=>{n.fillStyle="#b7ab8c",n.fillRect(0,0,r,a);for(let o=0;o<900;o++)n.fillStyle=`rgba(${Ce()<.5?"80,70,50":"230,220,195"},${Ce()*.12})`,n.fillRect(Ce()*r,Ce()*a,Ce()<.5?1:14,Ce()<.5?14:1)},!0),side:pe},"c"),stone:pn({map:Ie("boulder_d"),normalMap:Ie("boulder_n",!1)},"s"),hay:pn({map:hr(128,128,(n,r,a)=>{n.fillStyle="#a98c4c",n.fillRect(0,0,r,a);for(let o=0;o<1400;o++){n.strokeStyle=`rgba(${Ce()<.5?"90,66,26":"226,200,128"},.5)`,n.beginPath();let l=Ce()*r,c=Ce()*a;n.moveTo(l,c),n.lineTo(l+(Ce()-.5)*20,c+(Ce()-.5)*5),n.stroke()}},!0)},"h")},this.win=$e(new Bi({color:"#1a1712",emissive:"#ffb45e",emissiveIntensity:0,roughness:.15}),{key:"window"}),this.red=pn({color:"#a83a22",side:pe},"p"),this.white=pn({color:"#d9d4c6",side:pe},"p"),this.bridge(),this.cabin(),this.camp(),this.summit(),this.signs(),this.bench(300,88,Math.PI),this.fireT=0}put(t,e,i,n,r=0,a=!0){let o=new De,l=new Map;for(let[c,h]of t)(l.get(c)??l.set(c,[]).get(c)).push(h.index?h.toNonIndexed():h);for(let[c,h]of l){let d=new Xt(un(h),c);d.castShadow=d.receiveShadow=a,o.add(d)}return o.position.set(e,i,n),o.rotation.y=r,this.group.add(o),o}bridge(){let{a:t,b:e,hw:i}=ta,n=e[0]-t[0],r=e[1]-t[1],a=Math.hypot(n,r),o=Math.atan2(n,r),l=[],c=this.mat.grey,h=Math.atan2(e[2]-t[2],a),d=[(t[0]+e[0])/2,(t[2]+e[2])/2,(t[1]+e[1])/2];for(let g=0,m=Math.floor(a/.27);g<m;g++)l.push([c,Q_(i*2+.1+Ce()*.12,.085,.245,(Ce()-.5)*.05,.078+(Ce()-.5)*.012,-a/2+g*.27+.13,0,(Ce()-.5)*.012)]);for(let g of[-1.9,-.7,.7,1.9])l.push([c,ze(.26,.4,a+.6,g,-.17,0)]);for(let g of[-1,1]){l.push([c,ze(.1,.14,a,g*i,1.12,0)],[c,ze(.07,.16,a,g*(i-.02),.62,0)],[c,ze(.2,.16,a,g*(i-.06),.2,0)]);for(let m=0;m<=Math.round(a/2.4);m++){let x=-a/2+m*a/Math.round(a/2.4);l.push([c,ze(.15,1.42,.15,g*(i+.07),.5,x)]);let b=new ci(.07,.95,.07);b.rotateZ(g*.55),b.translate(g*(i+.36),.24,x),l.push([c,b])}}let u=this.mat.bark;for(let g of[-.3,0,.3])for(let m of[-1.9,0,1.9])l.push([u,Gi(.2,6,m*1.12,-3.3,g*a,"y",m*.035)]);for(let g of[-.3,0,.3])l.push([u,Gi(.17,5.6,0,-.55,g*a,"x")]);let f=this.put(l,...d,o);f.rotation.order="YXZ",f.rotation.x=-h;let p=n/a,_=r/a;for(let g=-.2;g<=a+.2;g+=.55)for(let m of[-1,1])qn.push({x:t[0]+p*g+_*m*(i+.16),z:t[1]+_*g-p*m*(i+.16),rad:.17,top:40})}cabin(){let{x:t,z:e}=uo,i=ue(t,e),n=this.mat.bark,r=this.mat.wood,a=[],o=7,l=5.4,c=10,h=.135;for(let m=0;m<c;m++){let x=.22+m*h*1.86;for(let b of[-1,1])m<7&&b>0?a.push([n,Gi(h,2.35,-2.35,x,l/2,"x")],[n,Gi(h,2.6,2.2,x,l/2,"x")]):a.push([n,Gi(h,o+.7,0,x,b*l/2,"x")]),a.push([n,Gi(h,l+.7,b*o/2,x+h*.93,0,"z")])}let d=.22+c*h*1.86;for(let m of[-1,1]){let x=new ti(o+1.5,3.95);x.attributes.uv.array.forEach((y,M,v)=>{v[M]=y*(M%2?1.6:3.2)}),x.rotateX(-Math.PI/2+m*.62),x.translate(0,d+.78,m*1.52),a.push([this.mat.roof,x],[r,ze(o+1.5,.14,.05,0,d-.34,m*3.13)]);let b=new rn([new ct(-l/2-.1,0),new ct(l/2+.1,0),new ct(0,1.86)]),S=new Zs(b);S.rotateY(Math.PI/2),S.translate(m*o/2,d-.08,0),S.attributes.uv.array.forEach((y,M,v)=>{v[M]=y*.8}),a.push([this.mat.grey,S])}a.push([r,ze(.98,1.95,.09,-.62,1.06,l/2+.02)],[this.mat.dark,ze(.05,.16,.08,-.28,1.05,l/2+.08)],[this.mat.grey,ze(1.25,.12,.2,-.62,2.08,l/2)],[this.mat.grey,ze(o+.8,.16,1.9,0,.1,l/2+1.05)],[this.mat.grey,ze(1.5,.1,.4,-.6,.02,l/2+2.15)]);for(let m of[-3.4,-1.3,1.2,3.4])a.push([n,Gi(.085,2.3,m,1.25,l/2+1.8,"y")]);a.push([n,Gi(.09,o+1.2,0,2.38,l/2+1.8,"x")]);let u=new ti(o+1.5,2.3);u.attributes.uv.array.forEach((m,x,b)=>{b[x]=m*(x%2?.9:3.2)}),u.rotateX(-Math.PI/2+.2),u.translate(0,2.62,l/2+1.05),a.push([this.mat.roof,u]);for(let m=0;m<26;m++){let x=ei.geo.boulder.far.clone();x.scale(.46,.42,.46),x.rotateY(m*2.1),x.translate(o/2+.5+m%2*.3-.12,.2+(m>>1)*.36,-.35+(m%4>1?.3:-.1)),a.push([this.mat.stone,x])}for(let m=0;m<40;m++)a.push([n,Gi(.085,.55,-o/2-.5,.12+(m/8|0)*.165,-1.6+m%8*.175+(m/8&1)*.08,"x")]);let f=[[this.win,ze(.86,.72,.05,1.65,1.42,l/2+.1)],[this.win,ze(.05,.72,.95,-o/2-.12,1.4,.3)],[this.win,ze(.05,.72,.95,o/2+.12,1.4,-1.5)]];a.push(...f);for(let[m,x,b]of[[1.65,l/2+.14,0],[-o/2-.16,.3,1],[o/2+.16,-1.5,1]])for(let S of[-1,0,1])a.push([this.mat.grey,b?ze(.05,.84,.07,m,1.41,x+S*.5):ze(.07,.84,.05,m+S*.46,1.41,x)],[this.mat.grey,b?ze(.05,.07,1.1,m,1.41+S*.4,x):ze(1,.07,.05,m,1.41+S*.4,x)]);let p=Math.atan2(-478-t,345-e);this.put(a,t,i-.02,e,p);let _=Math.cos(p),g=Math.sin(p);for(let m=-o/2-.8;m<=o/2+.9;m+=.8)for(let x=-l/2;x<=l/2+1.9;x+=.8)(Math.abs(m)>o/2-.3||x<-l/2+.5||x>l/2+1.1)&&qn.push({x:t+m*_+x*g,z:e-m*g+x*_,rad:.45,top:i+4});this.lamp=new $a("#ffb45e",0,16,1.6),this.lamp.position.set(t+g*4,i+2.1,e+_*4),this.scene.add(this.lamp),this.sign(t+g*9+_*4,e+_*9-g*4,p,[["RANGER CABIN",0],["repairs",0]])}camp(){let[t,e]=[524,126],i=[],n=ue(t,e),r=(o,l)=>ue(t+o,e+l)-n;for(let[o,l,c]of[[5,4,2.4],[-1.5,7.5,3.3]]){let h=new ye,d=1.35,u=1.75,f=1.9,p=[],_=7,g=m=>{let x=Math.abs(m);return[m*d*(1-.18*Math.sin(x*Math.PI)),u*(1-x)*(1-.1*Math.sin(x*Math.PI))]};for(let m=0;m<_;m++){let x=g(m/_*2-1),b=g((m+1)/_*2-1),S=1.04;p.push(x[0]*S,x[1],f,b[0]*S,b[1],f,b[0]*S,b[1],-f,x[0]*S,x[1],f,b[0]*S,b[1],-f,x[0]*S,x[1],-f);for(let y of[-1,1])(y<0||Math.abs(x[0])>.3)&&p.push(x[0],x[1],y*f*.98,b[0],b[1],y*f*.98,(x[0]+b[0])/2,0,y*f*.98,x[0],x[1],y*f*.98,(x[0]+b[0])/2,0,y*f*.98,x[0],0,y*f*.98)}h.setAttribute("position",new Qt(p,3)),h.setAttribute("uv",new Qt(p.filter((m,x)=>x%3!==1).map(m=>m*.5),2)),h.computeVertexNormals(),h.rotateY(c),h.translate(o,r(o,l),l),i.push([this.mat.canvas,h]),qn.push({x:t+o,z:e+l,rad:1.5,top:n+2});for(let m of[-1,1])i.push([this.mat.wood,Gi(.03,1.95,o+Math.sin(c)*1.95*m,r(o,l)+.95,l+Math.cos(c)*1.95*m,"y")])}for(let o=0;o<9;o++){let l=o/9*6.283,c=ei.geo.boulder.far.clone();c.scale(.2,.17,.2),c.rotateY(l*3),c.translate(Math.cos(l)*.62,.02,Math.sin(l)*.62),i.push([this.mat.stone,c])}for(let o=0;o<5;o++){let l=new Si(.05,.06,.85,7);l.rotateZ(.95),l.translate(.2,.2,0),l.rotateY(o*1.26),i.push([this.mat.bark,l])}for(let[o,l,c]of[[0,-2.1,0],[2.1,-.3,1.4],[-2.2,.2,1.7]]){let h=Gi(.22,1.7,0,.16,0,"x");h.rotateY(c),h.translate(o,r(o,l),l),i.push([this.mat.bark,h])}for(let[o,l,c]of[[-7,-3,.3],[-8.6,-2.2,.5],[-7.6,-2.7,.4],[-10,5,1.2]]){let h=o===-7.6,d=new ci(1.5,.75,.85);d.rotateY(c),d.translate(o,r(o,l)+(h?1.1:.36),l),i.push([this.mat.hay,d]),qn.push({x:t+o,z:e+l,rad:.8,top:n+1.5})}this.put(i,t,n,e);let a=new be({transparent:!0,depthWrite:!1,blending:on,uniforms:{uTime:vt.uTime,uA:{value:1}},vertexShader:"varying vec2 vU;void main(){vU=uv;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=vec2(position.x*1.,(position.y+.5)*1.5);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 vU;uniform float uTime,uA;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){vec2 p=vU-vec2(.5,0.);p.x+=(n(vec2(p.x*3.,vU.y*4.-uTime*2.4))-.5)*.35*vU.y;float w=.3*(1.-vU.y)*smoothstep(-.05,.18,vU.y);float f=smoothstep(w,w*.2,abs(p.x))*smoothstep(.95,.3,vU.y+n(vec2(p.x*7.,vU.y*6.-uTime*4.))*.5);gl_FragColor=vec4(mix(vec3(1.,.22,.03),vec3(1.,.75,.3),f)*f*2.4*uA,1.);}"});this.fire=new Xt(new ti(1,1),a),this.fire.position.set(t,n+.1,e),this.fire.frustumCulled=!1,this.scene.add(this.fire),this.campY=n,qn.push({x:t,z:e,rad:.7,top:n+1}),this.sign(t-14,e+1,-1.2,[["MEADOW CAMP",0],["repairs",0]])}summit(){let t=hn.find(a=>a.id==="summit"),e=t.x-7,i=t.z-9,n=ue(e,i),r=[];for(let a=0;a<16;a++){let o=a/16,l=ei.geo.boulder.far.clone(),c=mt(.85,.28,o);l.scale(c,c*.7,c),l.rotateY(a*2.4),l.translate(Math.cos(a*2.4)*(1-o)*.55,o*1.75,Math.sin(a*2.4)*(1-o)*.55),r.push([this.mat.stone,l])}r.push([this.mat.grey,Gi(.035,3.6,0,2.6,0,"y")]),this.put(r,e,n,i),qn.push({x:e,z:i,rad:1,top:n+2}),this.flag(e,n+3.9,i,.9),this.bench(e+6,i-1,.3)}flag(t,e,i,n){let r=new ti(1.1,.62,10,3);r.translate(.55,0,0);let a=$e(new Xi({color:"#c14a20",side:pe}),{key:"flag",vertWorld:"float fk=uv.x;fdW.xyz+=vec3(0.,sin(uTime*7.-fk*8.)*.05-fk*fk*.12*(1.-uWind),sin(uTime*6.-fk*7.)*.13)*fk;"});a.defines={USE_UV:""};let o=new Xt(r,a);return o.position.set(t,e,i),o.scale.setScalar(n),o.castShadow=!0,this.group.add(o),o}bench(t,e,i){let n=ue(t,e),r=this.mat.grey;this.put([[r,ze(1.7,.07,.4,0,.46,0)],[r,ze(1.7,.26,.06,0,.82,-.22)],[r,ze(.1,.9,.1,-.7,.45,-.2)],[r,ze(.1,.9,.1,.7,.45,-.2)],[r,ze(.1,.45,.1,-.7,.22,.14)],[r,ze(.1,.45,.1,.7,.22,.14)]],t,n,e,i)}sign(t,e,i,n){let r=ue(t,e),a=[[this.mat.grey,ze(.13,2.3,.13,0,1.1,0)]],o=this.put(a,t,r,e,i);qn.push({x:t,z:e,rad:.12,top:r+2}),n.forEach(([l,c],h)=>{let f=hr(512,104,(y,M,v)=>{ld(y,M,v,"#74603f","40,26,14"),y.fillStyle="#efe5cb",y.font=`700 ${l.length>13?50:62}px "Saira Condensed",sans-serif`,y.textAlign="center",y.textBaseline="middle",y.fillText(l.toUpperCase(),M/2,v/2+4)}),p=pn({map:f},"w"),_=new rn([[-1.35/2,-.27/2],[1.35/2,-.27/2],[1.35/2+(c?.16:0),0],[1.35/2,.27/2],[-1.35/2,.27/2]].map(y=>new ct(...y))),g=new Zs(_),m=(y,M)=>{let v=y.attributes.position,w=y.attributes.uv;for(let R=0;R<v.count;R++)w.setXY(R,M?.5-v.getX(R)/1.35:v.getX(R)/1.35+.5,v.getY(R)/.27+.5);return y};m(g),g.translate(0,0,.035);let x=m(new Zs(_),!0);x.scale(1,1,-1),x.index.array.reverse(),x.translate(0,0,-.035),g.computeVertexNormals(),x.computeVertexNormals();let b=new De;for(let y of[g,x]){let M=new Xt(y,p);M.castShadow=!0,b.add(M)}let S=new Xt(new ci(1.35,.27,.066),this.mat.grey);b.add(S),b.position.set(0,2.02-h*.32,.1),c&&(b.position.z=0,b.rotation.y=c-Math.PI/2-i,b.children.forEach(y=>y.position.x=.55)),o.add(b)})}signs(){let t=[[-430,60,[["Mountain Trail",[-560,-300]],["River Ford",[10,-15]],["Ranger Cabin",[-492,330]]]],[-560,-300,[["Summit",[-640,-390]],["Timber Bridge",[-360,-420]],["Dense Forest",[-510,-60]]]],[330,-210,[["River Ford",[100,-50]],["Meadow Camp",[530,40]],["Timber Bridge",[190,-540]]]],[400,-70,[["Lone Oak",[225,140]],["Meadow Camp",[530,60]]]],[560,330,[["Black Bog",[545,575]],["Muddy Forest",[300,400]],["Open Meadow",[500,190]]]],[-240,400,[["Deer Glade",[-180,300]],["Ranger Cabin",[-440,340]],["Muddy Forest",[55,432]]]]];for(let[e,i,n]of t){let r=null,a=-1;for(let o=0;o<24;o++)for(let l of[7,8.5,10]){let c=e+Math.cos(o/24*6.283)*l,h=i+Math.sin(o/24*6.283)*l,d=Ps(c,h)-Is(c,h);d>.9&&(a<0||d<a)&&(a=d,r=[c,h])}r&&this.sign(...r,0,n.map(([o,l])=>[o,Math.atan2(l[0]-r[0],l[1]-r[1])||.01]))}}gate(t,e,i,n,r){let a=ue(t,e),o=[],l=r+1.1;for(let u of[-1,1]){let f=ue(t+Math.cos(i)*l*u,e-Math.sin(i)*l*u)-a;o.push([this.mat.bark,Gi(.1,5,u*l,2.1+f,0,"y")]),qn.push({x:t+Math.cos(i)*l*u,z:e-Math.sin(i)*l*u,rad:.13,top:a+5})}o.push([this.mat.bark,Gi(.075,l*2+.7,0,4.25,0,"x")]);let c=this.put(o,t,a,e,i),h=hr(1024,128,(u,f,p)=>{u.fillStyle="#20261f",u.fillRect(0,0,f,p),u.strokeStyle="#e59a3c",u.lineWidth=5,u.strokeRect(9,9,f-18,p-18),u.fillStyle="#f2e8d0",u.font='700 78px "Saira Condensed",sans-serif',u.textAlign="center",u.textBaseline="middle",u.fillText(n.toUpperCase(),f/2,p/2+5)}),d=pn({map:h},"w");for(let u of[0,Math.PI]){let f=new Xt(new ti(4.6,.575),d);f.position.set(0,3.82,u?-.02:.02),f.rotation.y=u,f.castShadow=!0,c.add(f)}return c}settle(){this.solids=xt.on?sm(this.group,this.scene):[],xt.on&&(this.lamp.visible=!1,xt.fx(this.fire.material))}update(t,e){this.win.emissiveIntensity=t*3,this.lamp.intensity=t*26,this.fire.material.uniforms.uA.value=.5+t*.5}},rm=(s,t,e,i)=>{let n=s.attributes.uv,r=s.attributes.normal,a=s.attributes.position,o=Math.max(t,e,i);for(let l=0;l<n.count;l++){let c=[a.getX(l),a.getY(l),a.getZ(l)],h=o===t?0:o===e?1:2,d=Math.abs(r.getX(l))>.5?0:Math.abs(r.getY(l))>.5?1:2,u=[0,1,2].find(f=>f!==h&&f!==d)??0;n.setXY(l,c[h]*.5,c[u]*1.7+.3)}return s};function ze(s,t,e,i,n,r){let a=rm(new ci(s,t,e),s,t,e);return a.translate(i,n,r),a}function Q_(s,t,e,i,n,r,a,o){let l=rm(new ci(s,t,e),s,t,e),c=Ce();return l.attributes.uv.array.forEach((h,d,u)=>{u[d]=h+(d%2?c:c*3)}),l.rotateY(o),l.translate(i,n,r),l}function Gi(s,t,e,i,n,r,a=0){let o=new Si(s*.96,s,t,10),l=Ce();return o.attributes.uv.array.forEach((c,h,d)=>{d[h]=h%2?c*t*.5+l:c}),r==="x"&&o.rotateZ(Math.PI/2),r==="z"&&o.rotateX(Math.PI/2),a&&o.rotateZ(a),o.translate(e,i,n),o}var cd=[[0,[.006,.012,.034],[.018,.03,.062],[.55,.7,1],1.15,[.3,.42,.72],.4,1,1.95],[4.6,[.01,.02,.052],[.045,.055,.09],[.55,.7,1],.85,[.32,.42,.72],.32,.8,1.8],[5.7,[.07,.12,.26],[.45,.32,.32],[1,.62,.42],.06,[.5,.54,.74],.5,.2,1.35],[6.5,[.13,.24,.5],[.95,.63,.45],[1,.64,.38],2.4,[.6,.64,.84],.72,0,1.12],[7.6,[.15,.31,.66],[.92,.75,.58],[1,.8,.57],3.7,[.6,.69,.88],1,0,1.06],[10,[.12,.3,.74],[.6,.74,.9],[1,.93,.82],4.7,[.55,.7,.95],1.25,0,1.06],[13,[.11,.29,.76],[.56,.72,.92],[1,.96,.89],5,[.55,.7,.95],1.3,0,1.05],[16.5,[.13,.3,.68],[.74,.74,.74],[1,.88,.7],4.5,[.57,.68,.9],1.2,0,1.05],[18.3,[.15,.26,.54],[1.05,.68,.42],[1,.68,.38],3.6,[.58,.62,.82],.86,0,1.06],[19.2,[.13,.18,.4],[.82,.47,.31],[1,.56,.3],1.9,[.54,.54,.78],.66,0,1.2],[19.9,[.055,.085,.22],[.3,.22,.27],[1,.5,.36],.1,[.42,.46,.74],.44,.25,1.45],[21,[.01,.02,.055],[.045,.06,.11],[.55,.7,1],.95,[.32,.43,.74],.42,.85,1.85],[24,[.006,.012,.034],[.018,.03,.062],[.55,.7,1],1.15,[.3,.42,.72],.4,1,1.95]],Xn=(s,t,e)=>s.map((i,n)=>mt(i,t[n],e)),Zc={sunrise:6.55,day:11.5,sunset:18.75,night:22.6};function j_(s){let t=0;for(;cd[t+1][0]<s;)t++;let e=cd[t],i=cd[t+1],n=Bt(0,1,(s-e[0])/(i[0]-e[0]));return{zen:Xn(e[1],i[1],n),hor:Xn(e[2],i[2],n),sun:Xn(e[3],i[3],n),sunI:mt(e[4],i[4],n),amb:Xn(e[5],i[5],n),ambI:mt(e[6],i[6],n),stars:mt(e[7],i[7],n),exp:mt(e[8],i[8],n)}}var ty=`
varying vec3 vD;uniform vec3 uZen,uHor,uSunDir,uSunC,uMoonDir,uCloudL,uCloudD;uniform float uTime,uCov,uStars,uOver,uGround,uDisc,uFogW;uniform vec3 uFogCol;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
void main(){
  vec3 d=normalize(vD);float y=max(d.y,0.),sd=max(dot(d,uSunDir),0.);
  vec3 c=mix(uHor,uZen,1.-pow(1.-y,3.2));
  float low=exp(-y*7.);
  c+=uSunC*(pow(sd,8.)*.16+pow(sd,60.)*.35)*(1.-uOver)*(.4+low);
  c=mix(c,vec3(dot(c,vec3(.3,.5,.2)))*vec3(.95,1.,1.06),uOver*.85);
  if(d.y>.015){
    vec2 q=d.xz/(d.y+.13);
    if(uStars>.02){vec2 s=q*70.;vec2 id=floor(s);float r=h2(id);vec2 o=fract(s)-.5-(vec2(h2(id+7.),h2(id+13.))-.5)*.7;float tw=.6+.4*sin(uTime*(2.+r*5.)+r*50.);
      c+=uStars*step(.93,r)*smoothstep(.11,.0,length(o))*tw*mix(vec3(.7,.8,1.),vec3(1.,.85,.7),h2(id+3.))*(.1+.8*pow(h2(id+5.),4.))*smoothstep(.02,.3,d.y)*.7;
      float mw=fb(q*1.3+4.)*smoothstep(.9,.1,abs(q.x*.6+q.y*.4));c+=uStars*mw*vec3(.012,.014,.022);}
    float md=dot(d,uMoonDir);if(md>.99965){float k=smoothstep(.99965,.9997,md);c=mix(c,vec3(1.5,1.55,1.6)*(.75+.35*n2(d.xy*160.)),k*uStars*uDisc);}c+=uStars*vec3(.05,.07,.11)*pow(max(md,0.),260.);
    vec2 cp=q*.55+uTime*vec2(.0035,.0012);float f=fb(cp*1.7)+.28*(fb(cp*5.3)-.5);
    float cov=smoothstep(.72-uCov*.55,1.02-uCov*.5,f),th=smoothstep(.1,1.,cov);
    float lit=clamp(fb(cp*1.7+uSunDir.xz*.09)-f+.55,0.,1.);
    vec3 cc=mix(uCloudD,uCloudL,lit*(1.-th*.35))+uSunC*pow(sd,14.)*.5*(1.-th)*(1.-uOver);
    c=mix(c,cc,cov*smoothstep(.015,.16,d.y)*(.94));
  }
  if(uDisc>.5)c+=uSunC*smoothstep(.99985,.99993,dot(d,uSunDir))*14.*(1.-uOver);
  c=mix(c,uFogCol,uFogW*exp(-y*4.5));
  if(d.y<0.)c=mix(uFogCol,vec3(.05,.06,.035)*uGround,smoothstep(0.,-.12,d.y));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,ey=`${dn}
varying highp vec3 vD;uniform highp vec3 uHor,uSunC,uMoonDir,uCloudL,uCloudD;uniform highp float uCov,uStars,uOver,uGround,uFogW,uHalo;
float fb(highp vec2 p){return texture2D(tNz,p*.125).a;}
void main(){
  highp vec3 d=normalize(vD);float y=max(d.y,0.);highp float sd=clamp(dot(d,uSunDir),0.,1.);
  vec3 c=mix(uHor,uZen,1.-pow(1.-y,3.2));c+=uSunC*(pow(sd,8.)*.16+pow(sd,60.)*.35)*(1.-uOver)*(.4+exp(-y*7.));
  c=mix(c,vec3(dot(c,vec3(.3,.5,.2)))*vec3(.95,1.,1.06),uOver*.85);
  if(d.y>.015){
    highp vec2 q=d.xz/(d.y+.13);
    if(uStars>.02){highp vec2 s=q*70.,id=floor(s);float r=fdHash(id);vec2 o=fract(s)-.5-(vec2(fdHash(id+7.),fdHash(id+13.))-.5)*.7;
      if(r>.93)c+=uStars*smoothstep(.11,.0,length(o))*(.6+.4*sin(uTime*(2.+r*5.)+r*50.))*mix(vec3(.7,.8,1.),vec3(1.,.85,.7),fdHash(id+3.))*(.1+.8*pow(fdHash(id+5.),4.))*smoothstep(.02,.3,d.y)*.7;
      c+=uStars*fb(q*1.3+4.)*smoothstep(.9,.1,abs(q.x*.6+q.y*.4))*vec3(.012,.014,.022);
      highp float md=dot(d,uMoonDir);if(md>.99965)c=mix(c,vec3(1.5,1.55,1.6)*(.72+.5*fb(d.xy*90.)),smoothstep(.99965,.9997,md)*uStars);c+=uStars*vec3(.05,.07,.11)*pow(max(md,0.),260.);}
    highp vec2 cp=q*.55+uTime*vec2(.0035,.0012);float f=fb(cp*1.7)+.28*(fb(cp*5.3)-.5);
    float cov=smoothstep(.72-uCov*.55,1.02-uCov*.5,f),th=smoothstep(.1,1.,cov),lit=clamp(fb(cp*1.7+uSunDir.xz*.09)-f+.55,0.,1.);
    c=mix(c,mix(uCloudD,uCloudL,lit*(1.-th*.35))+uSunC*pow(sd,14.)*.5*(1.-th)*(1.-uOver),cov*smoothstep(.015,.16,d.y)*.94);
  }
  c+=uSunC*(uHalo*(pow(sd,900.)*1.4+pow(sd,140.)*.2)+smoothstep(.99985,.99993,sd)*14.)*(1.-uOver);
  c=mix(c,uFogCol,uFogW*exp(-y*4.5));if(d.y<0.)c=mix(uFogCol,vec3(.05,.06,.035)*uGround,smoothstep(0.,-.12,d.y));
  gl_FragColor=vec4(lOut(c)+(fdHash(gl_FragCoord.xy)-.5)*.006,1.);}`,$c=class{constructor(t,e){this.scene=t,this.r=e,this.hour=7.1,this.mode="auto",this.speed=24/1080,this.target=null;let i=()=>({value:new I});this.u={uZen:i(),uHor:i(),uSunC:i(),uMoonDir:i(),uCloudL:i(),uCloudD:i(),uCov:{value:.3},uStars:{value:0},uOver:{value:0},uGround:{value:1},uDisc:{value:1},uFogW:{value:0},uTime:vt.uTime,uSunDir:{value:new I(0,1,0)},uFogCol:vt.uFogCol};let n=new be({uniforms:this.u,side:gi,depthWrite:!1,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:xt.on?ey:ty});xt.on&&(n.uniforms={...cs(),...this.u,uHalo:{value:1}},n.vertexShader=n.vertexShader.replace("varying vec3 vD;","varying vec3 vD,vWP;varying vec4 vF;").replace("vD=position;","vD=vWP=position;vF=vec4(0.);"),this.u=n.uniforms),this.dome=new Xt(new gs(1,32,20),n),this.dome.frustumCulled=!1,this.dome.renderOrder=5,t.add(this.dome),this.envScene=new Ui,this.envScene.add(new Xt(this.dome.geometry,n)),this.pm=new $r(e),this.light=new Za(16777215,1),this.light.castShadow=!0,t.add(this.light,this.light.target),this.hemi=new qa(16777215,4478259,1),t.add(this.hemi),this.sinceEnv=99,this.envKey="",this.right=new I,this.up=new I,this.q=new I}setMode(t){this.mode=t,this.target=Zc[t]??null}setQuality(t){if(xt.on){this.light.castShadow=!1,this.light.visible=this.hemi.visible=!1;return}let e=[0,1024,2048,3072][t.shadows];this.span=[0,30,48,64][t.shadows];let i=this.light.shadow;this.light.castShadow=e>0,e&&(i.mapSize.x!==e&&(i.mapSize.set(e,e),i.map?.dispose(),i.map=null),Object.assign(i.camera,{left:-this.span,right:this.span,top:this.span,bottom:-this.span,near:1,far:260}),i.camera.updateProjectionMatrix(),i.bias=-6e-4,i.radius=t.shadows>1?2.2:1,this.texel=this.span*2/e,i.normalBias=this.texel*2.4)}update(t,e,i,n){if(this.target!==null){let V=Zi(this.target-this.hour,24);this.hour=V<.02||V>23.98?this.target:Zi(this.hour+Math.min(V,Math.max(V*1.6,.7)*t),24)}else this.mode==="auto"&&(this.hour=Zi(this.hour+t*this.speed,24));let r=this.hour,a=this.s=j_(r),o=e.overcast,l=(r-6)/13*Math.PI,c=Math.sin(ht(l,-.35,Math.PI+.35)),h=mt(-1.25,1.35,ht((r-6)/13,-.05,1.05)),d=r>5.7&&r<19.75,u=this.u.uSunDir.value;u.set(-Math.sin(h)*Math.cos(c*1.02),Math.max(c,-.3)*.86,-Math.cos(h)*-.55*Math.cos(c*.9)).normalize();let f=Zi(r-19.75,24)/9.95,p=this.u.uMoonDir.value;p.set(Math.cos(f*Math.PI)*.8,.25+Math.sin(ht(f)*Math.PI)*.55,.5).normalize();let _=d?u:p;_.y<.05&&(_.y=.05),vt.uSunDir.value.copy(_).normalize();let g=e.flash,m=a.sunI*(1-.93*o),x=mt(1,.55,o*Bt(0,1,a.sunI));this.light.color.setRGB(...a.sun),this.light.intensity=m*.92,vt.uSunCol.value.set(...a.sun).multiplyScalar(m);let b=.3*a.amb[0]+.55*a.amb[1]+.15*a.amb[2];a.amb=Xn(a.amb,[b*1.03,b,b*.98],.5*Bt(.3,.7,a.ambI));let S=Xn(a.amb,[.78,.84,.92].map(V=>V*(.35+.65*a.amb[2])),o*.8),y=a.ambI*(1+.22*o*(a.ambI>.3?1:0))+g*2.5;this.hemi.color.setRGB(...S),this.hemi.intensity=y*3.6,this.hemi.groundColor.setRGB(S[0]*.5,S[1]*.47,S[2]*.3),vt.uAmb.value.set(...S).multiplyScalar(y);let M=this.u,v=.3*a.hor[0]+.5*a.hor[1]+.2*a.hor[2],w=Xn(a.zen,[v*.72,v*.78,v*.86],o*.8),R=Xn(a.hor,[v*.92,v*.97,v*1.03],o*.75);M.uZen.value.set(...w).addScalar(g*.5),M.uHor.value.set(...R).addScalar(g*.6),M.uSunC.value.set(...a.sun).multiplyScalar(Math.min(a.sunI*.5,1.8)*(d?1:0));let C=Xn(a.hor.map((V,G)=>V*.45+a.sun[G]*Math.min(a.sunI,4)*.2*(d?1:.3)),[v*.95,v,v*1.05],o),L=[v*.52,v*.57,v*.66];M.uCloudL.value.set(...C).addScalar(g*.7),M.uCloudD.value.set(...L).multiplyScalar(mt(1,.8,o)).addScalar(g*.3),M.uCov.value=e.clouds,M.uStars.value=a.stars*(1-o),M.uOver.value=o,M.uGround.value=a.ambI,M.uFogW.value=e.fogSky;let N=Bt(4.8,6.2,r)*Bt(9.4,7,r),D=ht(a.stars),O=Xn(R,w,.22).map(V=>V*x+g*.25);if(vt.uFogCol.value.set(...O).multiplyScalar(mt(.82,1,o)),vt.uFogSun.value.set(...O).add(this.q.set(...a.sun).multiplyScalar(m*.13)),vt.uHaze.value=55e-5+e.haze+D*9e-4,vt.uMist.value=e.mist+N*.011*(1-o*.5)+D*.0045+Bt(17.8,19.4,r)*Bt(21,19.6,r)*.004,vt.uMistH.value=mt(.16,.035,ht(e.mist*26)),this.night=1-Bt(.36,.74,a.ambI*(1-.28*o)),this.exposure=a.exp*mt(1,1.12,o),this.morning=N,this.light.castShadow){let V=vt.uSunDir.value,G=this.texel;this.right.set(V.z,0,-V.x).normalize(),this.up.crossVectors(V,this.right);let Y=Math.round(i.dot(this.right)/G)*G,q=Math.round(i.dot(this.up)/G)*G,et=i.dot(V);this.light.target.position.set(0,0,0).addScaledVector(this.right,Y).addScaledVector(this.up,q).addScaledVector(V,et),this.light.position.copy(this.light.target.position).addScaledVector(V,130)}this.sinceEnv+=t;let k=[r*6,o*14,e.clouds*8,vt.uMist.value*90].map(Math.round).join();if(xt.on){vt.uHemT.value.setFromColor(this.hemi.color).multiplyScalar(this.hemi.intensity/Math.PI),vt.uHemB.value.setFromColor(this.hemi.groundColor).multiplyScalar(this.hemi.intensity/Math.PI),vt.uSunL.value.copy(vt.uSunCol.value).multiplyScalar(.92/Math.PI),vt.uZen.value.copy(M.uZen.value);return}if(this.sinceEnv>n&&k!==this.envKey){this.envKey=k,this.sinceEnv=0,M.uDisc.value=0;let V=this.r.toneMapping;this.r.toneMapping=zi;let G=this.env;this.env=this.pm.fromScene(this.envScene,0,.1,10),this.scene.environment=this.env.texture,G?.dispose(),M.uDisc.value=1,this.r.toneMapping=V}}};var Jc={sunny:{overcast:0,clouds:.32,mist:0,haze:0,fogSky:.12,rain:0,wind:.35},cloudy:{overcast:.82,clouds:.95,mist:8e-4,haze:6e-4,fogSky:.3,rain:0,wind:.6},rainy:{overcast:1,clouds:1.1,mist:.003,haze:.0017,fogSky:.6,rain:1,wind:.95},foggy:{overcast:.7,clouds:.8,mist:.032,haze:.0035,fogSky:1,rain:0,wind:.12}},am={light:.35,moderate:.68,heavy:1},iy={sunny:["cloudy","cloudy","foggy"],cloudy:["rainy","rainy","sunny"],rainy:["cloudy","foggy","sunny"],foggy:["sunny","cloudy"]},Kc=class{constructor(){this.mode="auto",this.kind="sunny",this.intensity="moderate",this.timer=100,this.wet=.12,this.water=.12,this.flash=0,this.bolt=14,this.thunder=null,Object.assign(this,Jc.sunny),this.rain=0}set(t){this.mode=t,t!=="auto"?this.kind=t:this.timer=70}settle(t,e){this.kind=t,Object.assign(this,Jc[t]),this.rain=Jc[t].rain*am[this.intensity],e!==void 0&&(this.wet=this.water=e)}update(t,e){if(this.mode==="auto"&&(this.timer-=t)<0){let o=iy[this.kind];this.kind=o[Math.random()*o.length|0],this.timer=75+Math.random()*95,this.kind==="rainy"&&(this.intensity=["light","moderate","moderate","heavy"][Math.random()*4|0])}let i=Jc[this.kind],n=this.kind==="rainy"?am[this.intensity]:0;for(let o of["overcast","clouds","mist","haze","fogSky","wind"])this[o]=qe(this[o],i[o]*(o==="haze"&&n?.5+n*.9:1),.28,t);this.rain=is(this.rain,n*ht((this.overcast-.45)*2.4),t*.12);let r=e>7&&e<19?1:.3,a=(.004+.011*(1-this.overcast)*r)*(this.rain>.02?0:1);this.wet=ht(this.wet+t*(this.rain*.034-a),.06,1),this.water=ht(this.water+t*(this.rain*.0125-a*.42),.06,1),this.flash=Math.max(0,this.flash-t*5),this.thunder=null,this.rain>.8&&(this.bolt-=t)<0&&(this.bolt=9+Math.random()*22,this.flash=.5+Math.random()*.5,this.thunder=.6+Math.random()*2.4),vt.uWet.value=this.wet,vt.uPud.value=this.water,vt.uRain.value=this.rain,vt.uWind.value=mt(this.wind,this.wind*1.2,Math.sin(vt.uTime.value*.3)*.5+.5),vt.uRise.value=this.rise}get rise(){return this.water*.42}};var Qc=class{constructor(t){let e=Ti,i=e.length,n=[],r=[],a=[],o=[],l=6,c=0;for(let u=0;u<i;u++){let f=e[Math.max(0,u-1)],p=e[Math.min(i-1,u+1)],_=Math.hypot(p[0]-f[0],p[1]-f[1]),g=(p[0]-f[0])/_,m=(p[1]-f[1])/_;u&&(c+=Math.hypot(e[u][0]-e[u-1][0],e[u][1]-e[u-1][1]));let x=fo(u)+7;for(let b=0;b<=l;b++){let S=(b/l*2-1)*x;n.push(e[u][0]-m*S,jr(u),e[u][1]+g*S),r.push(S,c),a.push(g,m)}if(u)for(let b=0;b<l;b++){let S=u*(l+1)+b,y=S-l-1;o.push(y,y+1,S,S,y+1,S+1)}}let h=new ye;h.setAttribute("position",new Qt(n,3)),h.setAttribute("uv",new Qt(r,2)),h.setAttribute("aF",new Qt(a,2)),h.setIndex(o),this.u={...os,...as(["uSunCol","uAmb","uRefl","uReflM","uReflOn","uRise","uRain","uCar"]),tW:{value:Ie("water_n",!1)},uZenith:{value:new I},uCarV:{value:0}};let d=new be({uniforms:this.u,transparent:!0,depthWrite:!1,side:pe,vertexShader:"attribute vec2 aF;uniform float uRise;varying vec3 vWP;varying vec2 vU,vF;void main(){vU=uv;vF=aF;vec4 w=modelMatrix*vec4(position+vec3(0.,uRise,0.),1.);vWP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vWP;varying vec2 vU,vF;uniform sampler2D tW,uRefl;uniform mat4 uReflM;uniform vec3 uSunCol,uAmb,uZenith,uCar;uniform float uReflOn,uRain,uRise,uCarV;${Ls}${ls}
vec2 rip(vec2 p,float k){vec2 o=vec2(0.);for(int i=0;i<2;i++){vec2 q=p*(2.3+float(i));vec2 id=floor(q);float t=fract(uTime*1.6+fdHash(id));vec2 d=fract(q)-.5-(vec2(fdHash(id+3.),fdHash(id+7.))-.5)*.5;float r=length(d);o+=d/max(r,.02)*sin((r-t*.5)*42.)*smoothstep(.09,0.,abs(r-t*.5))*(1.-t);}return o*k;}
void main(){
  float dep=vWP.y-groundH(vWP.xz);if(dep<-.02)discard;
  vec3 v=cameraPosition-vWP;float dist=length(v);v/=dist;
  float sp=(1.1+uRise*1.8)*(1.15-.6*smoothstep(3.,9.,abs(vU.x)));float t=uTime*sp;
  vec2 q=vU*.21;vec3 a=texture2D(tW,q-vec2(0.,t*.21)).xyz*2.-1.,b=texture2D(tW,q*2.3+vec2(.3,-t*.37)).xyz*2.-1.,c=texture2D(tW,q*.43+vec2(.1,-t*.07)).xyz*2.-1.;
  vec2 nn=(a.xy*.45+b.xy*.35+c.xy*.5)*mix(.55,.2,smoothstep(20.,140.,dist))*(.7+uRise);
  vec2 cd=vWP.xz-uCar.xz;float cr=length(cd);float wk=exp(-cr*.32)*uCarV;nn+=cd/max(cr,.3)*sin(cr*3.4-uTime*9.)*wk*.35;
  if(uRain>.02&&dist<50.)nn+=rip(vWP.xz,uRain*.35);
  vec3 n=normalize(vec3(nn.x,1.,nn.y));
  float fr=.025+.975*pow(1.-max(dot(n,v),0.),5.);
  vec3 r=reflect(-v,n);vec3 sky=mix(uFogCol,uZenith,clamp(r.y*1.4,0.,1.));vec3 rf=mix(sky*vec3(.24,.3,.2),sky,smoothstep(.12,.5,r.y));
  if(uReflOn>.5){vec4 pr=uReflM*vec4(vWP,1.);vec2 ru=pr.xy/pr.w+nn*vec2(.09,.05);rf=texture2D(uRefl,clamp(ru,.002,.998)).rgb;}
  vec3 lit=uAmb*.8+uSunCol*.16*max(uSunDir.y,.15);
  float ab=1.-exp(-max(dep,0.)*mix(1.9,3.4,uRise*2.));vec3 body=mix(vec3(.10,.115,.07),mix(vec3(.018,.04,.032),vec3(.085,.065,.035),uRise*1.7),ab)*lit;
  float fn=texture2D(tW,q*3.1-vec2(0.,t*.6)).x*.6+texture2D(tW,q*7.-vec2(.2,t*1.3)).y*.55;
  float edge=smoothstep(.13,.0,dep)*.8,rapid=smoothstep(.5,.2,dep)*smoothstep(.55,.95,fn+uRise*.2);float foam=clamp(edge*smoothstep(.45,.75,fn)+rapid*.75+wk*smoothstep(.5,.8,fn)*1.2,0.,1.);
  vec3 col=mix(body,rf,fr);float al=clamp(max(ab*.96,fr),0.,1.);
  vec3 h=normalize(v+uSunDir);col+=uSunCol*pow(max(dot(n,h),0.),420.)*3.;
  col=mix(col,lit*vec3(.95,1.,1.)*.95,foam*.8);al=max(al,foam*.85)*smoothstep(-.02,.04,dep);
  gl_FragColor=vec4(fdFog(col,vWP),al);
}`});xt.on&&this.lite(d),this.mesh=new Xt(h,d),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,t.add(this.mesh)}lite(t){this.u=t.uniforms={...cs(),...this.u,uZenith:vt.uZen},t.vertexShader=`uniform float uTime,uRise;${or}varying highp vec2 vU;void main(){vU=uv;vec4 w=modelMatrix*vec4(position+vec3(0.,uRise,0.),1.);vWP=w.xyz;vF=lFog(vWP);gl_Position=projectionMatrix*viewMatrix*w;}`,t.fragmentShader=`${dn}varying highp vec2 vU;uniform sampler2D tW,uRefl;uniform highp mat4 uReflM;uniform highp vec3 uCar;uniform highp float uReflOn,uRain,uRise,uCarV;uniform highp sampler2D tH;
highp float hT(ivec2 c){return texelFetch(tH,clamp(c,ivec2(0),ivec2(${Tt-1})),0).r;}
highp float groundH(highp vec2 p){highp vec2 g=clamp((p+${se}.)/${me},vec2(0.),vec2(${Tt-1}.));ivec2 i=ivec2(g);highp vec2 f=g-vec2(i);return mix(mix(hT(i),hT(i+ivec2(1,0)),f.x),mix(hT(i+ivec2(0,1)),hT(i+ivec2(1)),f.x),f.y);}
void main(){highp float dep=vWP.y-groundH(vWP.xz);if(dep<-.02)discard;highp vec3 v=cameraPosition-vWP;highp float dist=length(v);v/=dist;
 highp float t=uTime*(1.1+uRise*1.8);highp vec2 q=vU*.21;vec4 a=texture2D(tW,q-vec2(0.,t*.21)),b=texture2D(tW,q*2.3+vec2(.3,-t*.37));vec2 nn=((a.xy*2.-1.)*.75+(b.xy*2.-1.)*.45)*mix(.6,.2,smoothstep(20.,140.,dist))*(.7+uRise);
 highp vec2 cd=vWP.xz-uCar.xz;highp float cr=length(cd);float wk=exp(-cr*.32)*uCarV;nn+=cd/max(cr,.3)*sin(cr*3.4-uTime*9.)*wk*.35;if(uRain>.02)nn+=(texture2D(tNz,vWP.xz*.21+uTime*vec2(1.3,-.9)).rg-.5)*uRain*.5*smoothstep(50.,10.,dist);
 vec3 n=normalize(vec3(nn.x,1.,nn.y));float fr=.025+.975*pow(1.-max(dot(n,v),0.),5.);highp vec3 r=reflect(-v,n);r.y=abs(r.y);vec3 rf=lEnv(r);
 if(uReflOn>.5){highp vec4 pr=uReflM*vec4(vWP,1.);highp vec2 ru=pr.xy/pr.w+nn*vec2(.09,.05);vec3 s=texture2D(uRefl,clamp(ru,.002,.998)).rgb;rf=s*s*4.;}
 vec3 lit=uAmb*.8+uSunCol*.16*max(uSunDir.y,.15);float ab=1.-exp(-max(dep,0.)*mix(1.9,3.4,uRise*2.));vec3 body=mix(vec3(.10,.115,.07),mix(vec3(.018,.04,.032),vec3(.085,.065,.035),uRise*1.7),ab)*lit;
 float fn=a.x*.55+b.y*.6,foam=clamp(smoothstep(.13,.0,dep)*.8*smoothstep(.45,.75,fn)+smoothstep(.5,.2,dep)*smoothstep(.6,.95,fn+uRise*.2)*.75+wk*smoothstep(.5,.8,fn)*1.2,0.,1.);
 vec3 col=mix(body,rf,fr);float al=clamp(max(ab*.96,fr),0.,1.);highp float h=max(dot(r,uSunDir),0.);col+=uSunCol*pow(h,180.)*1.2;
 col=mix(col,lit*vec3(.95,1.,1.)*.95,foam*.8);al=max(al,foam*.85)*smoothstep(-.02,.04,dep);gl_FragColor=vec4(lFin(col),al);}`}},jc=class{constructor(t){this.r=t,this.cam=new si,this.level=0,this.tick=0,this.none=new bn(new Uint8Array([90,110,120,255]),1,1),this.none.needsUpdate=!0,vt.uRefl.value=this.none,this.v=0,this.plane=new Wi,this.q=new xe,this.c=new xe,this.up=new I(0,1,0)}setQuality(t){if(this.v=t,this.rt?.dispose(),this.rt=null,vt.uReflOn.value=0,vt.uRefl.value=this.none,!!t){if(xt.on){this.rt=new Ge(t===1?256:384,t===1?120:176,{generateMipmaps:!1});return}this.rt=new Ge(t===1?384:768,t===1?216:432,{type:Pi,generateMipmaps:!1})}}pick(t,e,i,n,r){let a=i.d<i.w+55;this.near=a,this.want=a||r>.3;let o=a?i.level+n:t.y-.72;this.level=Math.abs(this.level-o)>4?o:mt(this.level,o,.2)}render(t,e,i,n){let r=this.from??=new I(1e9);if(!this.v||!this.want||e.position.y<this.level+.15){vt.uReflOn.value=0;return}let a=(this.v===1?3:2)+(xt.on?1:0),o=r.distanceToSquared(e.position)>25;if(this.tick++%a&&vt.uReflOn.value&&!o)return;r.copy(e.position);let l=this.cam,c=this.level,h=this.r;l.fov=e.fov,l.aspect=n,l.near=e.near,l.far=this.v===1?700:1600,l.updateProjectionMatrix();let d=e.position,u=e.getWorldDirection(new I);l.position.set(d.x,2*c-d.y,d.z),l.up.set(0,-1,0),l.lookAt(d.x+u.x,2*c-d.y-u.y,d.z+u.z),l.updateMatrixWorld(),l.matrixWorldInverse.copy(l.matrixWorld).invert(),vt.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(l.projectionMatrix).multiply(l.matrixWorldInverse),this.plane.setFromNormalAndCoplanarPoint(this.up,new I(0,c-.05,0)).applyMatrix4(l.matrixWorldInverse);let f=l.projectionMatrix.elements,p=this.c.set(this.plane.normal.x,this.plane.normal.y,this.plane.normal.z,this.plane.constant),_=this.q;_.set((Math.sign(p.x)+f[8])/f[0],(Math.sign(p.y)+f[9])/f[5],-1,(1+f[10])/f[14]),p.multiplyScalar(2/p.dot(_)),f[2]=p.x,f[6]=p.y,f[10]=p.z+1,f[14]=p.w,l.projectionMatrixInverse.copy(l.projectionMatrix).invert();let g=i.map(y=>y.visible);i.forEach(y=>{y.visible=!1}),vt.uReflOn.value=0,vt.uRefl.value=this.none;let m=h.shadowMap.autoUpdate,x=h.getRenderTarget(),b=vt.uFogQ.value;h.shadowMap.autoUpdate=!1,vt.uFogQ.value=0;let S=Wn.value.x;xt.on&&(Wn.value.x=-99,vt.uG2.value.z=1),h.setRenderTarget(this.rt),h.clear(),h.render(t,l),h.setRenderTarget(x),xt.on&&(Wn.value.x=S,vt.uG2.value.z=0),h.shadowMap.autoUpdate=m,vt.uFogQ.value=b,i.forEach((y,M)=>{y.visible=g[M]}),vt.uRefl.value=this.rt.texture,vt.uReflOn.value=1}};var _o=new I;function mn(s,t,e,i,n,r){let a=2*Math.PI*n/4,o=Math.max(r-2*n,0),l=Math.PI/4;_o.copy(t),_o[i]=0,_o.normalize();let c=.5*a/(a+o),h=1-_o.angleTo(s)/l;return Math.sign(_o[e])===1?h*c:o/(a+o)+c+c*(1-h)}var th=class s extends ci{constructor(t=1,e=1,i=1,n=2,r=.1){let a=n*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:n,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new I,c=new I,h=new I(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,_=new I,g=.5/a;for(let m=0,x=0;m<d.length;m+=3,x+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*r,d[m+1]=h.y*Math.sign(l.y)+c.y*r,d[m+2]=h.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:_.set(1,0,0),f[x+0]=mn(_,c,"z","y",r,i),f[x+1]=1-mn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[x+0]=1-mn(_,c,"z","y",r,i),f[x+1]=1-mn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[x+0]=1-mn(_,c,"x","z",r,t),f[x+1]=mn(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),f[x+0]=1-mn(_,c,"x","z",r,t),f[x+1]=1-mn(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),f[x+0]=1-mn(_,c,"x","y",r,t),f[x+1]=1-mn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[x+0]=mn(_,c,"x","y",r,t),f[x+1]=1-mn(_,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var Re={f:1.38,r:-1.34,x:.8,R:.43,w:.285};ye.prototype.ni=function(){return this.index?this.toNonIndexed():this};var Fs=(s,t,e)=>new I(s,t,e),oa=class{constructor(){this.p={}}add(t,e,i){e=e.ni(),i&&e.applyMatrix4(i);for(let n of Object.keys(e.attributes))n!=="position"&&n!=="normal"&&e.deleteAttribute(n);return(this.p[t]??=[]).push(e),e}both(t,e){for(let i of[-1,1])this.add(t,e(i))}build(t,e){let i={};for(let n in this.p){let r=new Xt(un(this.p[n]),t[n]);r.castShadow=n!=="glass",r.receiveShadow=!0,e.add(r),i[n]=r}return i}},fd=s=>xt.on?Math.max(5,Math.round(s*.5)):s,Ot=(s,t,e,i,n,r,a=.012,o=0,l=0,c=0)=>{xt.on&&a<.02&&(a=0);let h=a?new th(s,t,e,Math.min(s,t,e)>.07&&a>.015&&!xt.on?2:1,Math.min(a,s/2.01,t/2.01,e/2.01)):new ci(s,t,e);return h.rotateX(o),h.rotateY(l),h.rotateZ(c),h.translate(i,n,r),h},ii=(s,t,e,i,n,r,a,o=20,l=!1)=>{let c=new Si(s,t,e,o>6?Math.max(6,fd(o)):o,1,l);return i==="x"&&c.rotateZ(-Math.PI/2),i==="z"&&c.rotateX(Math.PI/2),c.translate(n,r,a),c},Ni=(s,t,e=24,i=8)=>new vs(new Vr(s.map(n=>Fs(...n)),!1,"catmullrom",.15),e>3?Math.max(3,fd(e)):e,t,xt.on?Math.min(5,i):i),ra=s=>{let t=new rn;return s.forEach((e,i)=>i?t.lineTo(...e):t.moveTo(...e)),t},Mo=(s,t,e=.012,i=2,n=14)=>Vp(new Va(s,{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:xt.on?1:i,curveSegments:fd(n)}),.62),eh=(s,t,e,i,n)=>{let r=Mo(s,t-2*i,i,3,n);return r.translate(0,0,-(t-2*i)/2),r.applyMatrix4(new ee().makeBasis(Fs(0,0,1),Fs(0,1,0),Fs(-1,0,0))),r.translate(e,0,0),r},yo=(s,t)=>{let e=s.attributes.position,i=Fs();for(let n=0;n<e.count;n++)i.fromBufferAttribute(e,n),t(i),e.setXYZ(n,i.x,i.y,i.z);return s},hd=(s,t,e,i)=>{let n=new ye;return n.setAttribute("position",new Qt([...s,...t,...e,...s,...e,...i],3)),n.computeVertexNormals(),n},aa=s=>Math.max(0,s-1.28)*.15,ih={uMud:{value:0},uGlow:{value:0}};function Ns(s,t,e=1){return $e(s,{key:"car"+t,use:["uWet","uRain"],u:{uMud:ih.uMud},vertHead:"varying vec3 vLP,vLN;",vert:"vLP=position;vLN=normal;",fragHead:`uniform float uMud,uWet,uRain;varying vec3 vLP,vLN;float gDirt,gRainy;
float dn(vec3 p){return fdNoise(p.zy*vec2(3.1,3.7)+p.x*2.)*.55+fdNoise(p.zy*11.+p.x*5.)*.3+fdNoise(p.zx*31.+p.y*17.)*.15;}`,frag:{map_fragment:`float dq=dn(vLP),dh=smoothstep(1.45,.45,vLP.y+(dq-.5)*.5),arch=max(exp(-pow(length(vLP.zy-vec2(${Re.f},.55))/.72,4.)),exp(-pow(length(vLP.zy-vec2(${Re.r-.12},.6))/.8,4.)));
 gDirt=clamp((dh*.55+arch*.75+smoothstep(-1.6,-2.2,vLP.z)*.35)*uMud*1.7-(1.-dq)*.62+uMud*.22,0.,1.)*${e.toFixed(2)};gDirt=smoothstep(.08,.42,gDirt);
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.16,.115,.07),vec3(.075,.05,.03),uWet)*(.7+.6*dq),gDirt*.94);gRainy=uWet*uRain;`,roughnessmap_fragment:"float roughnessFactor=mix(mix(roughness,min(roughness,.22),uWet*.6),mix(.9,.5,uWet),gDirt);",metalnessmap_fragment:"float metalnessFactor=metalness*(1.-gDirt);",normal_fragment_maps:"if(gRainy>.05){vec3 w=vec3(0.);for(int i=0;i<2;i++){vec2 q=(abs(vLN.y)>.6?vLP.xz:vec2(vLP.z+vLP.x,vLP.y+uTime*.02*float(i)))*(38.+float(i)*29.);vec2 id=floor(q),o=fract(q)-.5-(vec2(fdHash(id),fdHash(id+9.))-.5)*.5;float r=length(o),R=.1+.25*fdHash(id+4.);if(r<R)w.xy+=o/R*.55;}normal=normalize(normal+w*min(gRainy*1.6,1.)*(1.-gDirt));}",clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
vec3 clearcoatNormal=normal;
#endif`,lights_physical_fragment:`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat*=1.-gDirt;
#endif`}})}function ud(s,t,e){let i=document.createElement("canvas");i.width=s,i.height=t;let n=i.getContext("2d");e(n,s,t);let r=new ts(i);return r.colorSpace=Je,r.anisotropy=4,Object.assign(r,{g:n})}var dd={liner:"1.1",seat:".5",dash:".45",trim:".35"};function om(){let s=new De,t=new De;s.add(t);let e=(A,U,it=0,st={})=>new Bi({color:A,roughness:U,metalness:it,...st}),i={paint:Ns(new Js({color:"#a84a06",roughness:.5,metalness:.1,envMapIntensity:.4,clearcoat:.7,clearcoatRoughness:.1}),"paint"),black:Ns(e("#101112",.55),"std"),plastic:Ns(e("#1a1b1c",.82),"std"),steel:Ns(e("#2b2d2f",.5,.7),"std"),chrome:Ns(e("#9fa3a8",.22,1),"std",.7),roof:Ns(e("#d9d6cc",.5),"std"),rubber:Ns(e("#242322",.93),"std",.9),under:e("#0d0d0d",.95),rim:Ns(e("#3a3c3f",.38,.85),"std",.8),glass:$e(new Js({color:"#0a1210",roughness:.04,metalness:0,transparent:!0,opacity:.55,side:pe,depthWrite:!1}),{key:"glass"}),lens:$e(new Js({color:"#dfe8ee",roughness:.05,transparent:!0,opacity:.28,depthWrite:!1}),{key:"glass"}),liner:e("#4a463f",1,0,{envMapIntensity:.15}),seat:e("#3a3229",.9,0,{envMapIntensity:.25}),dash:e("#232322",.85,0,{envMapIntensity:.22}),trim:e("#6b4a2c",.6),line:e("#060606",.9),orange:e("#ff8a1c",.3),head:e("#a4a9ad",.2,0,{emissive:"#fff1d6",emissiveIntensity:0}),tail:e("#5a0808",.25,0,{emissive:"#ff1408",emissiveIntensity:0}),bar:e("#e8eef2",.25,0,{emissive:"#eaf2ff",emissiveIntensity:0}),rev:e("#cfcfcf",.3,0,{emissive:"#ffffff",emissiveIntensity:0})};for(let A of["under","liner","seat","dash","trim","line","orange","head","tail","bar","rev"])$e(i[A],{key:"pl"+(dd[A]||""),use:["uAmb"],fragHead:"uniform vec3 uAmb;",frag:dd[A]?{emissivemap_fragment:`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*uAmb*${dd[A]};`}:{}});let n=new oa,r=new rn,a=(A,U=.52)=>{let it=Math.asin(.13/U);r.absarc(A,.5,U,Math.PI-it,it,!0)};r.moveTo(-2.1,1.24),r.lineTo(-2.12,.72),r.lineTo(-2.02,.63),a(Re.r),r.lineTo(.8,.58),a(Re.f),r.lineTo(2,.68),r.lineTo(2.04,.8),r.lineTo(2.03,1.13),r.quadraticCurveTo(2.02,1.2,1.94,1.215),r.lineTo(.86,1.29),r.lineTo(-2.04,1.3),r.quadraticCurveTo(-2.1,1.3,-2.1,1.24),n.both("paint",A=>yo(eh(r,.13,A*.835,.035,18),U=>{U.x-=A*Math.max(0,.95-U.y)*.1,U.z>1.6&&(U.x-=A*(U.z-1.6)**2*.16)})),n.both("paint",A=>Ot(.03,.035,2.62,A*.905,1.175,-.78,.014)),n.both("plastic",A=>Ot(.03,.11,1.5,A*.9,.665,.02,.012));let o=ra([[-.79,0],[-.79,.035],[-.7,.06],[-.46,.062],[-.38,.095],[.38,.095],[.46,.062],[.7,.06],[.79,.035],[.79,0]]);n.add("paint",yo(Mo(o,1.16,.014,2),A=>{A.y+=1.225-(A.z>.9?(A.z-.9)**2*.75:0)-A.z*.055,A.x*=1-Math.max(0,A.z-.74)**2*.3,A.z+=.84})),n.add("black",Ot(1.52,.05,.14,0,1.285,.82));for(let A of[-.42,.42])n.add("black",Ot(.3,.012,.16,A,1.318,1.12,.004,.05));n.add("paint",Ot(1.62,.16,.1,0,1.12,2,.035)),n.add("paint",Ot(1.62,.12,.12,0,.8,1.99,.03)),n.both("paint",A=>Ot(.15,.36,.1,A*.75,.96,2,.035)),n.add("under",Ot(1.36,.36,.06,0,.96,1.93,0));for(let A=0;A<5;A++)n.add("black",Ot(.72,.028,.05,0,.87+A*.048,2,.01));n.add("black",Ot(.05,.3,.055,0,.96,2,.012)),n.add("steel",Ot(.2,.06,.02,0,.965,2.035,.008)),n.both("chrome",A=>{let U=new Tn(.126,.017,10,36);return U.translate(A*.54,.965,2.035),U}),n.both("chrome",A=>{let U=new $s([[.03,-.07],[.07,-.05],[.105,0],[.12,.04]].map(it=>new ct(...it)),28);return U.rotateX(Math.PI/2),U.translate(A*.54,.965,1.985),U}),n.both("head",A=>ii(.052,.052,.03,"z",A*.54,.965,1.99,20)),n.both("head",A=>{let U=new Tn(.098,.008,6,32);return U.translate(A*.54,.965,2.022),U}),n.both("lens",A=>{let U=new gs(.12,24,10,0,6.29,0,1.2);return U.rotateX(Math.PI/2),U.scale(1,1,.35),U.translate(A*.54,.965,2),U}),n.both("orange",A=>ii(.036,.036,.03,"z",A*.755,.97,2.045,18)),n.both("orange",A=>Ot(.012,.035,.07,A*.9,1.09,1.72,.005));let l=ra([[.84,1.27],[.47,1.93],[-1.97,1.95],[-2.07,1.27]]);for(let A of[[[.69,1.33],[.41,1.85],[-.2,1.86],[-.2,1.33]],[[-.31,1.33],[-.31,1.86],[-1.1,1.87],[-1.1,1.33]],[[-1.22,1.35],[-1.22,1.87],[-1.87,1.87],[-1.93,1.35]]]){let U=new Xs;A.forEach((it,st)=>{let It=A[(st+1)%4],Lt=A[(st+3)%4],Q=.06,gt=(_t,Zt)=>{let zt=Math.hypot(Zt[0]-_t[0],Zt[1]-_t[1]);return[_t[0]+(Zt[0]-_t[0])/zt*Q,_t[1]+(Zt[1]-_t[1])/zt*Q]},ut=gt(it,Lt),Pt=gt(it,It);st?U.lineTo(...ut):U.moveTo(...ut),U.quadraticCurveTo(...it,...Pt)}),U.closePath(),l.holes.push(U)}n.both("paint",A=>yo(eh(l,.055,A*.835,.014,6),U=>{U.x-=A*aa(U.y)})),n.both("glass",A=>hd([A*(.83-aa(1.3)),1.3,.72],[A*(.83-aa(1.9)),1.9,.4],[A*(.83-aa(1.9)),1.9,-1.95],[A*(.83-aa(1.3)),1.3,-2])),n.add("glass",hd([-.77,1.3,.835],[.77,1.3,.835],[.7,1.92,.49],[-.7,1.92,.49])),n.add("glass",hd([.72,1.4,-2.07],[-.72,1.4,-2.07],[-.67,1.86,-2],[.67,1.86,-2])),n.both("black",A=>Ni([[A*.79,1.29,.85],[A*.75,1.6,.68],[A*.715,1.92,.5]],.022,6,6)),n.add("black",Ot(1.44,.05,.05,0,1.925,.485,.02));for(let[A,U]of[[-.34,.5],[.3,.5]])n.add("line",Ot(.6,.014,.018,A,1.355,.81,.005,0,0,U*.1)),n.add("line",Ot(.03,.03,.04,A+.28,1.325,.84,.01));let c=ra([[-.755,0],[-.74,.045],[-.66,.075],[.66,.075],[.74,.045],[.755,0]]);n.add("roof",yo(Mo(c,2.46,.016,2),A=>{A.y+=1.925+.018*Math.cos(A.x*2)-Math.max(0,A.z-2.1)**2*.35-Math.max(0,.25-A.z)**2*.4,A.z-=1.99}));for(let A=-2;A<=2;A++)n.add("roof",Ot(.05,.02,1.9,A*.23,2.015,-.8,.009));n.add("liner",Ot(1.4,.03,2.36,0,1.893,-.74,.01)),n.add("paint",Ot(1.6,.62,.09,0,.99,-2.06,.035)),n.add("paint",Ot(1.62,.1,.1,0,1.345,-2.055,.025)),n.add("paint",Ot(1.42,.08,.09,0,1.9,-1.995,.025)),n.both("paint",A=>Ot(.1,.56,.09,A*(.765-aa(1.62)),1.62,-2.03,.03,-.13,0,A*.14)),n.add("black",Ot(.64,.05,.03,-.35,1.18,-2.115,.012)),n.add("line",Ot(.012,.6,.01,.74,1,-2.106,0)),n.both("black",A=>Ot(.13,.34,.04,A*.83,1.02,-2.115,.015)),n.both("tail",A=>Ot(.1,.13,.03,A*.83,1.1,-2.13,.012)),n.both("orange",A=>Ot(.1,.07,.03,A*.83,.985,-2.13,.012)),n.both("rev",A=>Ot(.1,.06,.03,A*.83,.905,-2.13,.012)),n.both("line",A=>un([[.8,.95,.64],[-.255,.95,.64],[-1.15,1.1,.36]].map(([U,it,st])=>Ot(.006,st,.012,A*(.901-Math.max(0,.95-it)*.1),it,U,0).ni()).concat(Ot(.006,.012,1.94,A*.898,.64,-.17,0).ni()))),n.both("black",A=>un([-.12,-1.02].map(U=>Ot(.03,.035,.17,A*.92,1.1,U,.012).ni()))),n.both("black",A=>un([[.76,1.12],[.76,.78],[-.29,1.12],[-.29,.78]].map(([U,it])=>ii(.014,.014,.07,"y",A*.912,it,U,8).ni()))),n.both("black",A=>Ot(.1,.24,.17,A*1.03,1.42,.66,.035,0,A*-.12)),n.both("black",A=>Ni([[A*.86,1.31,.66],[A*.94,1.33,.67],[A*1,1.36,.67]],.016,6,6)),n.both("chrome",A=>Ot(.075,.2,.006,A*1.03,1.42,.572,.002,0,A*-.12));let h=(A,U)=>{let it=new rn,st=.16,It=.505;return it.absarc(A,.5,.58,Math.PI+st,-st,!0),it.absarc(A,.5,It,-st,Math.PI+st,!1),yo(eh(it,.13,U*.925,.014,22),Q=>{Q.x-=U*(Math.hypot(Q.z-A,Q.y-.5)-It)*.55*(U*Q.x>.93?1:0)})};for(let A of[Re.f,Re.r]){n.both("plastic",U=>h(A,U)),n.both("under",U=>{let it=new Si(.51,.51,.72,24,1,!0,Math.PI/2-.1,Math.PI+.2);return it.rotateZ(Math.PI/2),it.translate(U*.52,.5,A),it});for(let U of[-1,1])for(let it of[.35,1.05,2.09,2.79])n.add("steel",ii(.011,.011,.012,"x",U*.975,.5+Math.sin(it)*.542,A+Math.cos(it)*.542,6))}let d=ra([[-.93,-.14],[-.93,.02],[-.62,.2],[.62,.2],[.93,.02],[.93,-.14]]),u=(A,U,it)=>{let st=Mo(d,.17,.016,2);return st.rotateX(U>0?Math.PI/2:-Math.PI/2),st.translate(0,it+(U>0?.085:-.085),A),st};n.add("steel",u(2.12,1,.66)),n.add("steel",u(-2.16,-1,.62)),n.add("steel",Ot(1.2,.2,.03,0,.5,2.12,.01,.5));for(let A=-4;A<=4;A++)n.add("line",Ot(.03,.1,.012,A*.11,.5,2.137,.004,.5));n.add("black",Ot(.46,.13,.03,0,.67,2.325,.012)),n.add("line",Ot(.26,.035,.036,0,.67,2.326,.012)),n.add("orange",Ot(.05,.09,.03,0,.62,2.36,.01)),n.add("chrome",Ni([[-.02,.58,2.36],[0,.54,2.375],[.02,.58,2.36]],.009,8,6)),n.both("orange",A=>{let U=new Tn(.038,.012,8,16);return U.rotateY(Math.PI/2),U.translate(A*.42,.6,2.36),U}),n.both("chrome",A=>ii(.05,.05,.03,"z",A*.7,.665,2.235,18)),n.both("lens",A=>ii(.046,.046,.034,"z",A*.7,.665,2.238,18)),n.add("steel",Ni([[-.5,.74,2.27],[-.48,1,2.25],[-.36,1.14,2.23],[.36,1.14,2.23],[.48,1,2.25],[.5,.74,2.27]],.026,40,10)),n.both("orange",A=>{let U=new Tn(.036,.011,8,16);return U.rotateY(Math.PI/2),U.translate(A*.5,.58,-2.4),U}),n.both("rubber",A=>Ot(.3,.3,.012,A*.82,.4,Re.r-.62,.004,-.06)),n.both("rubber",A=>Ot(.26,.2,.012,A*.82,.47,Re.f-.6,.004,-.1)),n.both("steel",A=>Ni([[A*.82,.56,.8],[A*.97,.5,.7],[A*.98,.5,-.68],[A*.82,.56,-.78]],.034,30,10)),n.both("steel",A=>un([.45,-.05,-.5].map(U=>Ni([[A*.55,.52,U],[A*.96,.5,U]],.022,2,6).ni()))),n.add("plastic",Ni([[-.89,1.1,1.3],[-.93,1.16,1.16],[-.92,1.28,.92],[-.85,1.62,.72],[-.8,1.95,.55],[-.8,2.08,.5]],.036,30,10)),n.add("plastic",Ot(.1,.13,.12,-.8,2.12,.53,.03)),n.add("plastic",Ot(.05,.14,.3,-.9,1.1,1.36,.02));for(let A of[-1,1]){n.add("black",Ni([[A*.68,2.11,.3],[A*.69,2.115,-.8],[A*.68,2.11,-1.9]],.018,10,8)),n.add("black",Ni([[A*.66,2.21,.3],[A*.68,2.215,-.8],[A*.66,2.21,-1.9]],.014,10,8));for(let U of[.28,-.42,-1.14,-1.86])n.add("black",Ni([[A*.7,1.98,U],[A*.69,2.11,U],[A*.67,2.21,U]],.013,4,6))}for(let A of[.3,-1.9])n.add("black",Ni([[-.66,2.21,A],[.66,2.21,A]],.014,4,8));for(let A=0;A<9;A++)n.add("black",Ot(1.36,.018,.055,0,2.112,.22-A*.262,.006));n.add("black",Ot(1.16,.075,.08,0,2.17,.37,.02));for(let A=0;A<10;A++)n.add("bar",Ot(.088,.045,.012,-.495+A*.11,2.17,.411,.006));n.add("lens",Ot(1.12,.055,.008,0,2.17,.422,.003)),n.add("plastic",Ot(.62,.2,.52,-.3,2.23,-1.42,.04)),n.add("black",Ot(.64,.03,.54,-.3,2.31,-1.42,.012));for(let A of[-1.28,-1.56])n.add("orange",Ot(.63,.205,.03,-.3,2.232,A,.01));n.add("steel",Ot(.17,.34,.46,.5,2.29,-1.45,.03)),n.add("black",ii(.03,.03,.05,"y",.5,2.48,-1.32,12)),n.add("trim",ii(.075,.075,1,"x",.02,2.2,-.86,16)),n.add("line",Ni([[.72,1.3,1.14],[.76,1.8,1.1],[.74,2.5,1.02]],.004,12,5)),n.add("line",ii(.014,.018,.05,"y",.72,1.3,1.14,8)),n.both("under",A=>Ot(.1,.13,3.9,A*.42,.6,0,.01)),n.add("under",Ot(1.5,.05,2,0,.64,-.35,0)),n.add("under",Ot(.7,.3,.8,0,.6,1.2,.05)),n.add("steel",ii(.07,.07,.5,"z",-.32,.5,-.9,14)),n.add("steel",Ni([[-.32,.5,-1.1],[-.4,.56,-1.6],[-.6,.5,-2.25]],.03,14,8)),n.add("under",Ot(1.56,.5,.05,0,.98,-1.98,0)),n.add("under",Ot(1.56,.64,.06,0,.95,.86,0));let f=ra([[.86,.72],[.86,1.3],[.7,1.325],[.5,1.3],[.43,1.22],[.45,1.05],[.55,.95],[.6,.72]]);n.add("dash",eh(f,1.52,0,.02)),n.add("dash",Ot(.46,.1,.2,.38,1.325,.48,.04,-.12)),n.add("trim",Ot(1.5,.05,.02,0,1.17,.437,.008)),n.add("dash",Ot(.26,.24,.05,0,1.17,.44,.02,-.1)),n.add("dash",Ot(.24,.28,1,0,.82,-.02,.03)),n.add("chrome",ii(.01,.012,.2,"y",0,1.03,.2,8)),n.add("dash",Ot(.05,.08,.05,0,1.14,.2,.022)),n.both("black",A=>Ni([[A*.7,1.36,.56],[A*.69,1.46,.57],[A*.67,1.56,.55]],.014,6,6));for(let[A,U,it]of[[.38,-.28,.48],[-.38,-.28,.48],[0,-1.12,1.3]])n.add("seat",Ot(it,.14,.5,A,.93,U,.05)),n.add("seat",Ot(it,.6,.13,A,1.22,U-.29,.05,-.16)),it<1&&(n.add("seat",Ot(.27,.16,.09,A,1.6,U-.36,.035,-.1)),n.both("seat",st=>Ot(.07,.4,.15,A+st*.2,1.18,U-.25,.03,-.16)),n.add("trim",Ot(.24,.38,.02,A,1.24,U-.215,.008,-.16)));n.both("dash",A=>Ot(.03,.56,2.4,A*.755,.98,-.5,.01)),n.both("trim",A=>Ot(.05,.05,.3,A*.725,1.05,.1,.02)),n.add("dash",Ot(.24,.06,.03,0,1.82,.42,.012)),n.add("chrome",Ot(.22,.045,.006,0,1.82,.403,.002));let p=n.build(i,t);p.glass.renderOrder=3,p.lens.renderOrder=2;let _=ud(256,64,(A,U,it)=>{A.fillStyle="#e9e6da",A.fillRect(0,0,U,it),A.strokeStyle="#222",A.lineWidth=4,A.strokeRect(5,5,U-10,it-10),A.fillStyle="#1c1c1c",A.font="700 44px sans-serif",A.textAlign="center",A.fillText("FD 4X4",U/2,48)});for(let[A,U,it,st]of[[0,.775,2.33,0],[-.35,.88,-2.112,Math.PI]]){let It=new Xt(new ti(.42,.105),$e(new Bi({map:_,roughness:.5}),{key:"pl"}));It.position.set(A,U,it),It.rotation.y=st,t.add(It)}let g=ud(512,224,()=>{}),m=new Xt(new ti(.34,.149),new Sn({map:g,toneMapped:!1}));m.position.set(.38,1.332,.372),m.rotation.set(0,Math.PI,0),m.rotateX(-.2),t.add(m);let x=new De,b=new oa;b.add("trim",new Tn(.185,.016,10,40));for(let A of[Math.PI/2+Math.PI,.15,Math.PI-.15])b.add("steel",Ot(.17,.03,.012,Math.cos(A)*.1,Math.sin(A)*.1,0,.004,0,0,A));b.add("dash",ii(.055,.06,.05,"z",0,0,.005,20)),b.build(i,x);let S=new De;S.position.set(.38,1.2,.3),S.rotation.x=.42,S.add(x),t.add(S);let y=new oa,M=Re.R,v=Re.w/2,w=[[.245,-v*.8],[.26,-v*.97],[.3,-v*1.04],[.37,-v*1.02],[.398,-v*.93],[.406,-v*.7],[.408,0],[.406,v*.7],[.398,v*.93],[.37,v*1.02],[.3,v*1.04],[.26,v*.97],[.245,v*.8]].map(A=>new ct(...A)),R=new $s(w,xt.on?26:48);R.rotateZ(-Math.PI/2),y.add("rubber",R);for(let A=0,U=xt.on?16:24;A<U;A++){let it=A/U*Math.PI*2,st=(It,Lt,Q,gt,ut,Pt=M-.013)=>{let _t=Ot(Lt,.034,Q,0,0,0,0,0,ut);_t.translate(It,Pt,0),_t.rotateX(it+gt),y.add("rubber",_t)};st(-.046,.068,.052,0,.32),st(.046,.068,.052,.131,.32),st(-v+.03,.066,.06,.131,-.1,M-.018),st(v-.03,.066,.06,0,-.1,M-.018);for(let It of[-1,1]){let Lt=Ot(.014,.05,.03,0,0,0,0);Lt.translate(It*(v+.003),.373,0),Lt.rotateX(it+(It>0?0:.131)),y.add("rubber",Lt)}}let C=new $s([[.21,-v*.8],[.243,-v*.84],[.243,-v*.7],[.2,-v*.5],[.2,v*.55],[.24,v*.7],[.246,v*.86],[.225,v*.84],[.21,v*.62]].map(A=>new ct(...A)),xt.on?20:40);C.rotateZ(-Math.PI/2),y.add("rim",C);for(let A=0;A<6;A++){let U=A/6*Math.PI*2,it=ra([[-.045,.04],[-.03,.2],[-.052,.222],[.052,.222],[.03,.2],[.045,.04]]),st=Mo(it,.03,.008,1);st.rotateZ(U),st.rotateY(Math.PI/2),st.translate(v*.36,0,0),y.add("rim",st),y.add("chrome",ii(.011,.011,.03,"x",v*.36+.05,Math.sin(U+.52)*.058,Math.cos(U+.52)*.058,6))}y.add("rim",ii(.085,.09,.05,"x",v*.36+.012,0,0,24)),y.add("black",ii(.036,.042,.05,"x",v*.36+.05,0,0,16)),y.add("steel",ii(.165,.165,.018,"x",-.02,0,0,28));for(let A=0;A<20;A++)y.add("orange",new ye().copy(ii(.007,.007,.02,"x",v*.82,Math.cos(A/20*6.283)*.232,Math.sin(A/20*6.283)*.232,5)));i.orange2=e("#6d6f72",.4,.9),$e(i.orange2,{key:"pl"});let L={...i,orange:i.orange2},N=new De;y.build(L,N);let D=[[Re.x,Re.f],[-Re.x,Re.f],[Re.x,Re.r],[-Re.x,Re.r]].map(([A,U])=>{let it=new De,st=N.clone();if(A<0){let It=new De;It.rotation.y=Math.PI,It.add(st),it.add(It)}else it.add(st);return it.position.set(A,M,U),s.add(it),{hub:it,spin:st,side:Math.sign(A)}}),O=N.clone();O.userData.spare=!0,O.rotation.y=Math.PI/2,O.position.set(.3,1.13,-2.27),O.scale.setScalar(.97),t.add(O);let k=[Re.f,Re.r].map((A,U)=>{let it=new De,st=new oa;return st.add("steel",ii(.045,.045,1.36,"x",0,0,0,14)),st.add("steel",new gs(.14,18,12).scale(1,.95,.85).translate(U?0:-.22,0,0)),st.add("steel",ii(.085,.085,.02,"z",U?0:-.22,0,.115*(U?-1:1),16)),st.both("steel",It=>Ot(.05,.05,.75,It*.5,-.02,U?.36:-.36,.015)),st.add("steel",Ni([[-.62,.06,.1],[.5,.07,.1]],.018,4,8)),st.build(i,it),it.position.set(0,M,A),s.add(it),it});class V extends mi{getPoint(U,it=Fs()){let st=U*Math.PI*2*6.5;return it.set(Math.cos(st)*.062,U,Math.sin(st)*.062)}}let G=new vs(new V,90,.009,5),Y=$e(e("#c9a21a",.4,.2),{key:"pl"}),q=[0,1,2,3].map(()=>{let A=new Xt(G,Y),U=new Xt(ii(.028,.028,1,"y",0,.5,0,10),i.steel);return A.castShadow=!0,s.add(A,U),[A,U]}),et=ud(64,64,(A,U)=>{let it=A.createRadialGradient(U/2,U/2,0,U/2,U/2,U/2);it.addColorStop(0,"rgba(255,255,255,1)"),it.addColorStop(.18,"rgba(255,255,255,.5)"),it.addColorStop(.5,"rgba(255,255,255,.1)"),it.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=it,A.fillRect(0,0,U,U)}),H=(A,U,it,st,It)=>{let Lt=new Pa(new kr({map:et,color:st,blending:on,transparent:!0,depthWrite:!1,opacity:0}));return Lt.position.set(A,U,it),Lt.scale.setScalar(It),t.add(Lt),Lt},lt={head:[H(.54,.965,2.08,"#ffe9c4",.9),H(-.54,.965,2.08,"#ffe9c4",.9)],tail:[H(.83,1.1,-2.17,"#ff1a08",.55),H(-.83,1.1,-2.17,"#ff1a08",.55)],bar:[H(0,2.17,.48,"#dfeaff",1.5)]},bt=new Ya("#ffe6c0",0,95,.66,.75,1.35);bt.position.set(0,1,2),bt.target.position.set(0,.15,14),t.add(bt,bt.target);let $=new Ye,Z=Fs(),J=new Ye,tt=0;return{root:s,body:t,wheels:D,M:i,lamp:bt,parts:p,springs:q,axles:k,wheel:x,eye:Fs(.38,1.585,-.1),pose(A,U){s.position.copy(A.pos).addScaledVector(Z.set(0,-A.comY,0).applyQuaternion(A.q),1),s.quaternion.copy(A.q);let it=A.wheels.map((st,It)=>{let Lt=D[It];return Lt.hub.position.y=st.vy,Lt.hub.rotation.set(0,It<2?A.steer*(1+.05*Lt.side*Math.sign(A.steer)):0,0,"YXZ"),Lt.spin.rotation.x=st.ang*Lt.side,st.vy});k.forEach((st,It)=>{let Lt=it[It*2],Q=it[It*2+1];st.position.y=(Lt+Q)/2,st.rotation.z=Math.atan2(Lt-Q,Re.x*2)}),q.forEach(([st,It],Lt)=>{let Q=Lt%2?-1:1,gt=Lt<2?Re.f:Re.r,ut=it[Lt]+.05,Pt=1.02;st.position.set(Q*.5,ut,gt),st.scale.set(1,Pt-ut,1),It.position.set(Q*.6,ut-.03,gt-.1*(Lt<2?1:-1)),It.scale.set(1,Pt-ut,1)}),x.rotation.z=-A.steer*7.5,(tt-=U)<0&&m.visible&&(tt=.1,ny(g.g,A,bt.intensity>0),g.needsUpdate=!0)},lights(A,U,it,st,It){let Lt=A?1:0,Q=this._l=qe(this._l??0,Lt,14,It),gt=U?1:0;i.head.emissiveIntensity=Q*16+.05,i.bar.emissiveIntensity=Q*st*9,i.tail.emissiveIntensity=Q*2.2+gt*9,i.rev.emissiveIntensity=it?4:0,bt.intensity=Q*mt(60,420,st),lt.head.forEach(ut=>{ut.material.opacity=Q*mt(.1,.75,st)}),lt.tail.forEach(ut=>{ut.material.opacity=Math.min(1,(Q*.35+gt*.65)*mt(.35,.9,st)*(xt.on?2.6:1))}),lt.bar[0].material.opacity=Q*st*.35;for(let ut in lt)for(let Pt of lt[ut])Pt.material.visible=Pt.material.opacity>.01;bt.getWorldPosition(vt.uHeadPos.value),bt.target.getWorldPosition(vt.uHeadDir.value).sub(vt.uHeadPos.value).normalize(),vt.uHead.value=Q*st*.55,i.dash.emissive.setRGB(.004,.0035,.002).multiplyScalar(st*(A?1:.3))},glow(A){for(let U of[...lt.head,...lt.tail,...lt.bar])U.userData.k??=U.scale.x,U.scale.setScalar(U.userData.k*A)},paint(A){i.paint.color.set(A)},inside(A){m.visible=A,p.glass.material.opacity=A?.08:.55,lt.head.concat(lt.bar).forEach(U=>{U.visible=!A})}}}function ny(s,t,e){s.fillStyle="#07090a",s.fillRect(0,0,512,224);let r=(a,o,l,c,h,d)=>{let f=Math.PI*.78,p=Math.PI*2.22;s.lineWidth=3,s.strokeStyle="#39423f",s.beginPath(),s.arc(a,116,92,f,p),s.stroke(),s.textAlign="center",s.textBaseline="middle",s.font='600 17px "Saira Condensed",sans-serif';for(let g=0;g<=l;g+=c){let m=f+(p-f)*g/l;s.strokeStyle="#e8e2d0",s.beginPath(),s.moveTo(a+Math.cos(m)*92,116+Math.sin(m)*92),s.lineTo(a+Math.cos(m)*81,116+Math.sin(m)*81),s.stroke(),s.fillStyle=e?"#ffc27a":"#e8e2d0",s.fillText(h?g/1e3:g,a+Math.cos(m)*65,116+Math.sin(m)*65)}let _=f+(p-f)*ht(o/l);s.strokeStyle="#ff6a1a",s.lineWidth=5,s.beginPath(),s.moveTo(a-Math.cos(_)*14,116-Math.sin(_)*14),s.lineTo(a+Math.cos(_)*78,116+Math.sin(_)*78),s.stroke(),s.fillStyle="#1c2221",s.beginPath(),s.arc(a,116,13,0,7),s.fill(),s.fillStyle="#9aa39d",s.fillText(d,a,172)};r(118,Math.abs(t.speed)*3.6,160,20,0,"km/h"),r(394,t.rpm,5e3,1e3,1,"x1000"),s.fillStyle="#ffb35c",s.font='700 46px "Saira Condensed",sans-serif',s.fillText(t.gearName,256,104)}var pd=["Dirt","Grass","Mud","Rock","Gravel","Timber","Water"];function md(s,t,e,i,n={}){if(ss(s,t)>-1e9)return Object.assign(n,{kind:5,mu:mt(.8,.55,e),slide:.8,roll:.014,sink:0,rough:.004,mud:0,puddle:0,wet:e,mudWet:0});let r=Zu(s,t),a=po(s,t),o=Ku(s,t),l=ea(s,t),c=Bt(1,-.8,Ps(s,t)-Is(s,t)),h=ht(.12+i*1.05),d=mt(.82,.6,e),u=mt(.018,.034,e),f=.8,p=.012*e,_=.012;d=mt(d,mt(.7,.48,e),o),u=mt(u,.045,o),c<.5&&(u+=.02,_+=.012),d=mt(d,mt(.92,.74,e),a),u=mt(u,.024,a),_+=.05*a,d=mt(d,.62,l),_+=.035*l,u=mt(u,.05,l),d=mt(d,mt(.54,.33,h),r),f=mt(f,.96,r),u=mt(u,mt(.07,.17,h),r),p=mt(p,mt(.05,.17,h),r),_*=1-r*.7;let g=Bt(0,.07,Ju(s,t)-(1.02-i*.62));return u+=g*.025,d*=1-g*.08,n.kind=r>.4?2:l>.45?4:a>.42?3:o>.45?1:0,n.mu=d,n.slide=f,n.roll=u,n.sink=p,n.rough=_,n.mud=r,n.puddle=g,n.wet=e,n.mudWet=h,n}var lm=(s,t,e)=>e*(Me(s*1.35,t*1.35)+.5*Me(s*3.1+7,t*3.1)),nh=class{constructor(){this.v=.12}update(t,e,i){let n=0;for(let r of e.wheels)if(r.on){let a=r.surf,o=Math.min(12,Math.abs(e.speed)*.5+Math.abs(r.slip));n+=a.mud*o*.0018+a.puddle*o*4e-4+(a.kind===0?o*4e-5*(1-a.wet):0)}return this.v=ht(this.v+t*(n-i*.0035-ht(e.depth-.35)*.06),.04,.95),this.v}};var Ke=(s=0,t=0,e=0)=>new I(s,t,e),hs=2100,cm=9.81,Ki=Ke(2900,3300,950),To=.74,Ai=.43,Us=.8,So=1.38,bo=-1.34,sy=33e3,ry=3300,ay=4700,oy=9500,hm=Ai-.156,gd=.31,wo=2.4,sh=[4.3,2.5,1.6,1.16,.87,.7],um=3.9,ly=4.1,vd=760,dm=4300,cy=s=>400*(s<1700?mt(.5,1,(s-600)/1100):s<3e3?1:mt(1,.55,(s-3e3)/1500))*(s>dm?0:1),hy=[[.75,.56,2.25],[-.75,.56,2.25],[.75,.52,-2.25],[-.75,.52,-2.25],[.85,.5,0],[-.85,.5,0],[0,.42,.1],[0,.4,1.38],[0,.4,-1.34],[.72,1.95,.5],[-.72,1.95,.5],[.7,2.2,-1.9],[-.7,2.2,-1.9],[.92,1.2,1.6],[-.92,1.2,1.6],[.9,1.2,-1.9],[-.9,1.2,-1.9]].map(s=>Ke(s[0],s[1]-To,s[2])),rh=1/240,ah=class{constructor(t){this.solids=t,this.comY=To,this.pos=Ke(),this.q=new Ye,this.v=Ke(),this.w=Ke(),this.steer=0,this.gear=1,this.shift=0,this.rpm=vd,this.throttle=0,this.brake=0,this.condition=100,this.wheels=[[Us,So],[-Us,So],[Us,bo],[-Us,bo]].map(([e,i],n)=>({i:n,m:Ke(e,hm-To,i),front:n<2,c:.156,vy:Ai,om:0,ang:0,load:0,slip:0,lat:0,on:!1,dig:0,p:Ke(),n:Ke(0,1,0),surf:md(0,0,0,0),roughT:0})),this.env={wet:.1,water:.1,rise:0},this.speed=0,this.depth=0,this.impact=0,this.thump=0,this.hold=null,this.acc=0,this.near=[],this.riv={},this.airT=0,this.gearName="N",this.f=Ke(),this.t=Ke(),this.a=Ke(),this.b=Ke(),this.c=Ke(),this.d=Ke(),this.e=Ke(),this.qi=new Ye,this.R=new ee,this.X=Ke(),this.Y=Ke(),this.Z=Ke()}place(t,e,i){this.pos.set(t,0,e);let n=Math.sin(i),r=Math.cos(i),a=(p,_)=>this.ground(t+n*_+r*p,e+r*_-n*p),o=a(0,So),l=a(0,bo),c=(a(Us,So)+a(Us,bo))/2,h=(a(-Us,So)+a(-Us,bo))/2,d=Ke(n*2.72,o-l,r*2.72).normalize(),u=Ke(r*1.6,c-h,-n*1.6).normalize(),f=Ke().crossVectors(d,u).normalize();u.crossVectors(f,d).normalize(),this.q.setFromRotationMatrix(this.R.makeBasis(u,f,d)),this.pos.y=Math.max((o+l)/2,(c+h)/2)+To+.04,this.v.set(0,0,0),this.w.set(0,0,0),this.steer=0,this.gear=1,this.hold=null,this.reverse=!1,this.acc=0,this.speed=0,this.rpm=vd;for(let p of this.wheels)p.om=0,p.dig=0,p.c=.156,p.slip=0;this.settle()}settle(){this.lastPos=this.pos.clone(),this.lastQ=this.q.clone()}ground(t,e){return Math.max(ue(t,e),this.pos.y>ss(t,e)-.3?ss(t,e):-1e9)}update(t,e){Pn(this.pos.x,this.pos.z,this.riv),this.level=this.riv.level+this.env.rise,this.inRiver=this.riv.d<this.riv.w+9,this.near.length=0,this.solids(this.pos.x,this.pos.z,4.5,(i,n,r,a)=>this.near.push([i,n,r,a]));for(let i of this.wheels)md(i.p.x,i.p.z,this.env.wet,this.env.water,i.surf);for(this.impact=0,this.thump=0,this.acc=Math.min(this.acc+t,.1);this.acc>=rh;)this.acc-=rh,this.lastPos.copy(this.pos),this.lastQ.copy(this.q),this.step(rh,e)}shown(t,e){let i=this.acc/rh;t.lerpVectors(this.lastPos,this.pos,i),e.slerpQuaternions(this.lastQ,this.q,i)}step(t,e){let{f:i,t:n,a:r,b:a,c:o,d:l,e:c,X:h,Y:d,Z:u,wheels:f}=this;this.R.makeRotationFromQuaternion(this.q).extractBasis(h,d,u),i.set(0,-hs*cm,0),n.set(0,0,0);let p=this.v.dot(u),_=Math.abs(p);this.speed=p;let g=ht(e.throttle),m=ht(e.brake);this.reverse?g>.05&&p>-.6?this.reverse=!1:[g,m]=[m,g]:m>.1&&g<.05&&p<.5&&(this.reverse=!0,[g,m]=[m,0]),this.throttle=is(this.throttle,g,t*(g>this.throttle?4.5:9)),this.brake=is(this.brake,m,t*9);let x=mt(.63,.15,Bt(2,27,_));this.steer=is(this.steer,ht(e.steer,-1,1)*x,t*mt(1.5,.62,Bt(0,25,_))*(Math.abs(e.steer)<.05||e.steer*this.steer<0?1.7:1));let b=(f[0].om+f[1].om+f[2].om+f[3].om)/4,S=(this.reverse?-ly:sh[this.gear-1])*um,y=Math.abs(b*S)*9.549,M=vd+this.throttle*1250,v=Math.max(y,M);if(this.rpm+=(Math.min(v,dm+150)-this.rpm)*Math.min(1,t*(this.shift>0?6:14)),this.shift>0)this.shift-=t;else if(!this.reverse){let H=Math.max(_,Math.abs(b)*Ai*.45)/Ai*sh[this.gear-1]*um*9.549,lt=mt(1900,3650,this.throttle),bt=mt(1050,1750,this.throttle);H>lt&&this.gear<6?(this.gear++,this.shift=.22):H<bt&&this.gear>1&&H*sh[this.gear-2]/sh[this.gear-1]<lt*.93&&(this.gear--,this.shift=.16)}this.gearName=this.reverse?"R":_<.3&&this.throttle<.02?"N":String(this.gear);let w=mt(.62,1,Bt(0,60,this.condition)),R=0;(this.shift<=0||this.reverse)&&(R=cy(Math.max(y,M))*this.throttle*w*S*.9*Bt(36.5,33.5,_)*(this.reverse?Bt(9,7,_):1)),this.throttle<.06&&_>.8&&(R-=Math.sign(b)*Math.min(1,Math.abs(b)/3)*(28+y*.017)*Math.abs(S));let C=Math.cos(this.steer),L=Math.sin(this.steer),N=d.y>.25,D=0,O=0;for(let H of f){r.copy(H.m).applyQuaternion(this.q).add(this.pos),H.pc=H.c;let lt=-9,bt=H.front?u.x*C+h.x*L:u.x,$=H.front?u.z*C+h.z*L:u.z;for(let J=-2;J<=2;J++){let tt=J*.13,A=r.x+bt*tt,U=r.z+$*tt,it=this.ground(A,U)+lm(A,U,H.surf.rough)+Math.sqrt(Ai*Ai-tt*tt);it>lt&&(lt=it)}lt-=H.surf.sink*(1+H.dig*.7);let Z=N?(lt-r.y)/d.y:-1;H.on=Z>0,H.c=ht(Z,0,gd+.03),H.on||(H.c=Math.max(0,H.pc-t*3)),H.over=Z-H.c}for(let H of f){H.vy=hm+Math.min(H.c,gd),r.copy(H.m),r.y+=H.c,r.applyQuaternion(this.q),H.p.copy(r).add(this.pos);let lt=H.p.x,bt=H.p.z,$=H.surf,Z=this.brake*(H.front?3300:2100)*(_>2.5&&Math.abs(H.om*Ai)<_*.78?.25:1)+(H.front?0:ht(e.hand)*4200),J=ht((b-H.om)*95,-1100,1100),tt=R/4+J;if(!H.on){H.load=0,H.slip=0,H.lat=0;let ot=H.om+tt*t/wo;ot=is(ot,0,(Z+6)*t/wo),H.om=ht(ot,-110,110),H.ang+=H.om*t;continue}D++,O+=$.mu;let A=.45,U=H.n;U.set(this.ground(lt-A,bt)-this.ground(lt+A,bt),2*A,this.ground(lt,bt-A)-this.ground(lt,bt+A)).normalize();let it=(H.c-H.pc)/t,st=f[H.i^1],It=Math.max(0,H.c-(gd-.05))+Math.max(0,H.over),Lt=sy*H.c+ht(it,-4,4)*(it>0?ry:ay)+oy*(H.c-st.c)+It*21e4;It>.02&&it>.8&&(this.thump=Math.max(this.thump,it*.25)),Lt=ht(Lt,0,62e3),H.load=Lt,a.copy(U).multiplyScalar(Lt),i.add(a),o.copy(r).addScaledVector(U,-Ai),n.add(c.crossVectors(o,a)),l.copy(u),H.front&&l.multiplyScalar(C).addScaledVector(h,L),l.addScaledVector(U,-l.dot(U)).normalize(),a.crossVectors(U,l),c.crossVectors(this.w,o).add(this.v);let Q=c.dot(l),gt=c.dot(a),ut=Math.max(Math.abs(Q),Math.abs(H.om*Ai)*.6,1.6),Pt=H.om*Ai-Q,_t=Pt/ut/.11,Zt=gt/ut/.15,zt=Math.hypot(_t,Zt),ae=$.mu*mt(1,.88,ht((Lt-6e3)/16e3)),de=zt<1?zt*(1.5-.5*zt*zt):mt(1,$.slide,Bt(1,5,zt)),_e=ae*Lt*de,B=zt>1e-5?_e/zt:ae*Lt*1.5,ke=B/(ut*.11),le=B/(ut*.15),Ee=$.roll*(1+H.dig*1.2)*Lt*Ai*ht(Math.abs(H.om)*2),Mt=t*ke*Ai*Ai/wo,qt=(H.om+t/wo*(tt+ke*Ai*Q))/(1+Mt),Kt=t/wo*(Z+Ee)/(1+Mt);qt=Math.abs(qt)<=Kt?0:qt-Math.sign(qt)*Kt,H.om=ht(qt,-110,110),H.ang=(H.ang+H.om*t)%(Math.PI*200);let P=ke*(H.om*Ai-Q),T=-le*gt,W=Math.hypot(P,T),dt=ae*Lt;W>dt&&(P*=dt/W,T*=dt/W),H.slip=H.om*Ai-Q,H.lat=gt,i.addScaledVector(l,P).addScaledVector(a,T),c.copy(l).multiplyScalar(P).addScaledVector(a,T),l.copy(o),l.addScaledVector(d,.12),n.add(a.crossVectors(l,c)),H.dig=ht(H.dig+t*($.mud*ht(Math.abs(H.slip)/6)*.5-(.12+_*.12)),0,1)}this.grounded=D,this.airT=D?0:this.airT+t,this.depth=this.inRiver?Math.max(0,this.level-(this.pos.y-To)):0;let k=Math.min(this.depth,1.8);if(i.addScaledVector(this.v,-.72*this.v.length()),k>.02){let H=(.8+this.env.rise*1.6)*ht(1.15-this.riv.d/this.riv.w),lt=this.v.x-this.riv.fx*H,bt=this.v.z-this.riv.fz*H,$=Math.hypot(lt,bt),Z=520*k*2.1;i.x-=lt*$*Z+lt*k*500,i.z-=bt*$*Z+bt*k*500,i.y+=Math.max(0,k-.42)*16500-this.v.y*k*2500,n.addScaledVector(this.w,-2400*k),k>1.05&&(this.condition=Math.max(0,this.condition-t*(k-1.05)*9))}for(let H of hy){r.copy(H).applyQuaternion(this.q);let lt=r.x+this.pos.x,bt=r.y+this.pos.y,$=r.z+this.pos.z,Z=this.ground(lt,$),J=Z-bt;if(J<=0)continue;c.crossVectors(this.w,r).add(this.v);let tt=.5;o.set(ue(lt-tt,$)-ue(lt+tt,$),2*tt,ue(lt,$-tt)-ue(lt,$+tt)).normalize();let A=c.dot(o),U=ht(Math.min(J,.35)*95e3-A*5200,0,7e4);A<-2.2&&(this.impact=Math.max(this.impact,-A*.55)),a.copy(c).addScaledVector(o,-A);let it=a.length();l.copy(o).multiplyScalar(U),it>.01&&l.addScaledVector(a,-Math.min(.5*U,it*3500)/it),i.add(l),n.add(a.crossVectors(r,l))}if((g<.03&&!this.reverse&&e.throttle<.03&&e.brake<.5||e.hand>.5&&g<.03)&&D>2&&this.v.length()<.28&&k<.5){this.hold??=this.pos.clone(),r.subVectors(this.pos,this.hold),r.y=0;let H=O/D*hs*cm*.8;a.set(-r.x*9e4-this.v.x*14e3,0,-r.z*9e4-this.v.z*14e3),a.length()>H&&(a.setLength(H),r.length()>.15&&(this.hold=null)),i.add(a)}else this.hold=null;this.v.addScaledVector(i,t/hs),this.qi.copy(this.q).invert(),r.copy(n).applyQuaternion(this.qi),a.copy(this.w).applyQuaternion(this.qi),r.x-=(Ki.z-Ki.y)*a.y*a.z,r.y-=(Ki.x-Ki.z)*a.z*a.x,r.z-=(Ki.y-Ki.x)*a.x*a.y,a.x+=r.x/Ki.x*t,a.y+=r.y/Ki.y*t,a.z+=r.z/Ki.z*t,a.multiplyScalar(1-t*.25),a.length()>7&&a.setLength(7),this.w.copy(a).applyQuaternion(this.q),this.collide(h,u),this.pos.addScaledVector(this.v,t);let G=this.w,Y=this.q,q=t*.5;Y.set(Y.x+q*(G.x*Y.w+G.y*Y.z-G.z*Y.y),Y.y+q*(G.y*Y.w+G.z*Y.x-G.x*Y.z),Y.z+q*(G.z*Y.w+G.x*Y.y-G.y*Y.x),Y.w-q*(G.x*Y.x+G.y*Y.y+G.z*Y.z)).normalize();for(let H of["x","z"])Math.abs(this.pos[H])>752&&(this.pos[H]=Math.sign(this.pos[H])*752,this.v[H]=0);let et=this.ground(this.pos.x,this.pos.z)+.2;this.pos.y<et&&(this.pos.y=et,this.v.y=Math.max(0,this.v.y))}collide(t,e){let i=Math.hypot(t.x,t.z)||1,n=Math.hypot(e.x,e.z)||1,r=t.x/i,a=t.z/i,o=e.x/n,l=e.z/n,c=.94,h=2.2;for(let[d,u,f,p]of this.near){if(this.pos.y-.45>p)continue;let _=d-this.pos.x,g=u-this.pos.z,m=_*r+g*a,x=_*o+g*l,b=ht(m,-c,c),S=ht(x,-h,h),y=b-m,M=S-x,v=Math.hypot(y,M);if(v>=f)continue;v<1e-4?(c-Math.abs(m)<h-Math.abs(x)?(y=-Math.sign(m)||1,M=0):(M=-Math.sign(x)||1,y=0),v=0):(y/=v,M/=v);let w=y*r+M*o,R=y*a+M*l,C=b*r+S*o,L=b*a+S*l,N=this.v.x+this.w.y*L,D=this.v.z-this.w.y*C,O=N*w+D*R,k=L*w-C*R;if(this.pos.x+=w*(f-v)*.35,this.pos.z+=R*(f-v)*.35,O>=0)continue;let V=-O*(O<-2?1.12:1)/(1/hs+k*k/Ki.y);this.v.x+=w*V/hs,this.v.z+=R*V/hs,this.w.y+=k*V/Ki.y;let G=-R,Y=w,q=N*G+D*Y,et=L*G-C*Y,H=ht(-q/(1/hs+et*et/Ki.y),-.3*V,.3*V);this.v.x+=G*H/hs,this.v.z+=Y*H/hs,this.w.y+=et*H/Ki.y,this.impact=Math.max(this.impact,-O)}}wear(){return this.impact>2.5&&(this.condition=Math.max(0,this.condition-(this.impact-2.5)*1.9)),this.impact}get upside(){return this.Y.y<.2}};var fm=["uSunCol","uAmb","uCam","uRain","uWind","uCar"],pm=()=>{let s=new an;return s.setAttribute("position",new Qt([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),s.setIndex([0,1,2,0,2,3]),s};function uy(){let t=document.createElement("canvas");t.width=512,t.height=128;let e=t.getContext("2d");for(let r=0;r<70;r++){let a=r*2.4,o=36*Math.sqrt(r/70),l=64+Math.cos(a)*o,c=64+Math.sin(a)*o,h=12+r*37%17,d=e.createRadialGradient(l,c,0,l,c,h);d.addColorStop(0,`rgba(255,255,255,${.1+r*13%9/90})`),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.fillRect(0,0,128,128)}e.fillStyle="#fff",e.beginPath();for(let r=0;r<=14;r++){let a=r/14*6.283,o=38+13*Math.sin(r*5.3)+6*Math.cos(r*9.1);e[r?"lineTo":"moveTo"](128*1.5+Math.cos(a)*o,64+Math.sin(a)*o)}e.fill();let i=e.createRadialGradient(128*2.5,64,4,128*2.5,64,52);i.addColorStop(0,"rgba(255,255,255,.95)"),i.addColorStop(.6,"rgba(255,255,255,.5)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(256,0,128,128),e.fillStyle="#fff",e.beginPath(),e.ellipse(128*3.5,64,50,20,.5,0,7),e.fill();let n=new ts(t);return n.generateMipmaps=!0,n.minFilter=Ri,n}var oh=class{constructor(t){let e=this.max=1200,i=pm();this.arr={};for(let[r,a]of[["aP",4],["aV",4],["aS",4],["aC",4]]){let o=new pi(new Float32Array(e*a),a);o.setUsage(ln),i.setAttribute(r,o),this.arr[r]=o}this.arr.aP.array.fill(-999),this.n=600,this.i=0,this.lo=1e9,this.hi=-1,i.instanceCount=600;let n=new be({uniforms:{...as(fm),tS:{value:uy()}},transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aP,aV,aS,aC;uniform float uTime,uWind;varying vec2 vU;varying vec4 vC;varying vec3 vWP;varying float vK;
void main(){float t=uTime-aP.w,k=t/aV.w;vK=aS.w;if(k<0.||k>1.){gl_Position=vec4(2.,2.,2.,1.);return;}
 float dr=aS.z<1.?2.2:.35;vec3 p=aP.xyz+aV.xyz*(1.-exp(-dr*t))/dr;p.y-=.5*aS.z*9.8*t*t;p.xz+=uWind*vec2(.8,.3)*t*t*(aS.z<1.?.4:0.);
 float s=mix(aS.x,aS.y,sqrt(k));vec3 vel=aV.xyz*exp(-dr*t);vel.y-=aS.z*9.8*t;vec4 mv=viewMatrix*vec4(p,1.);vec2 q=position.xy;
 if(aS.w==2.){vec2 d=(viewMatrix*vec4(vel,0.)).xy;float l=length(d);d=l>.01?d/l:vec2(0.,1.);q=vec2(-d.y,d.x)*q.x+d*q.y*(1.+min(l*.35,3.));}
 else{float a=aP.w*37.+t*(aS.w>0.?9.:.6)*(fract(aP.w*91.)-.5);q=mat2(cos(a),sin(a),-sin(a),cos(a))*q;}
 mv.xy+=q*s;vWP=p;vU=position.xy+.5;vC=aC;vC.a*=aS.w<1.?min(k*8.,1.)*(1.-k)*(1.-k):1.-smoothstep(.75,1.,k);gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform sampler2D tS;uniform vec3 uSunCol,uAmb;varying vec2 vU;varying vec4 vC;varying vec3 vWP;varying float vK;${Ls}
void main(){vec4 t=texture2D(tS,vec2((vU.x*.96+.02+vK)*.25,vU.y));float a=clamp(t.a*vC.a,0.,1.);if(a<.01)discard;vec3 v=normalize(vWP-cameraPosition);float back=pow(max(dot(v,uSunDir),0.),4.);
 vec3 l=uAmb*.95+uSunCol*(.17+back*(vK==0.||vK==2.?.4:.05));vec3 hl=vWP-uHeadPos;float hd=length(hl);l+=uHead*vec3(1.,.9,.72)*smoothstep(.72,.96,dot(hl/hd,uHeadDir))*9./(1.+hd*hd*.12);gl_FragColor=vec4(fdFog(vC.rgb*l,vWP),a);}`});xt.fx(n),this.mesh=new Xt(i,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,t.add(this.mesh)}add(t,e,i,n,r,a,o,l,c,h,d,u,f,p,_){let g=this.i,m=this.arr,x=g*4;this.i=(g+1)%this.n,m.aP.array.set([t,e,i,vt.uTime.value],x),m.aV.array.set([n,r,a,o],x),m.aS.array.set([l,c,h,d],x),m.aC.array.set([u,f,p,_],x),this.lo=Math.min(this.lo,g),this.hi=Math.max(this.hi,g)}flush(){if(!(this.hi<0)){for(let t in this.arr){let e=this.arr[t];e.addUpdateRange(this.lo*4,(this.hi-this.lo+1)*4),e.needsUpdate=!0}this.lo=1e9,this.hi=-1}}setQuality(t){this.n=t,this.i%=t,this.mesh.geometry.instanceCount=t}wheels(t,e,i,n){let r=e.Z,a=e.X,o=Math.random;for(this.debt??=[0,0,0,0],e.wheels.forEach((l,c)=>{if(!l.on)return;let h=l.surf,d=Math.abs(e.speed),u=Math.abs(l.slip),f=Math.abs(l.om*Re.R),p=-Math.sign(l.om||1),_=e.inRiver?e.level-(l.p.y-Re.R):0,g=_>.04?1:h.puddle*(.5+.5*h.mudWet),m=0,x;g>.3&&f>1?(x="w",m=Math.min(70,f*5+u*5)):h.mud>.3&&f>.6?(x="m",m=Math.min(90,f*4.5+u*14)*h.mud):h.kind===1?(x="g",m=Math.min(26,f*.5+u*5)):h.wet<.42&&h.kind!==5?(x="d",m=Math.min(34,f*1.25+u*4)*(1-h.wet*1.7)*(h.kind===3?.4:1)):(x="s",m=d>6?Math.min(20,f*.8)*h.wet:u*2),this.debt[c]=Math.min(this.debt[c]+m*i*t,6);let b=l.p.x,S=l.p.y-Re.R,y=l.p.z;for(;this.debt[c]>1;){this.debt[c]--;let M=o()*o(),v=(f*.35+u*.4)*(.5+o()*.7),w=(o()-.5)*1.6,R=r.x*p*v+a.x*w+e.v.x*.35,C=r.z*p*v+a.z*w+e.v.z*.35,L=b+a.x*(o()-.5)*.26+r.x*p*.22,N=y+a.z*(o()-.5)*.26+r.z*p*.22;if(x==="w"){let D=(c%2?-1:1)*(1+o()*2.2),O=_>.04?e.level:S+.04,k=_>.04?0:h.mud;this.add(L,O,N,R*.5+a.x*D,1.2+o()*Math.min(4.4,1+f*.33),C*.5+a.z*D,.7+o()*.5,.035+M*.1,.05+M*.12,.8,2,mt(.75,.2,k),mt(.8,.15,k),mt(.82,.09,k),.75),o()<.4&&this.add(L,O+.1,N,R*.3+a.x*D*.7,.9+f*.07,C*.3+a.z*D*.7,.8,.3,1.5+f*.06,.25,0,mt(.8,.3,k),mt(.85,.23,k),mt(.88,.15,k),.4)}else if(x==="m"){let D=.75+o()*.5,O=h.mudWet;this.add(L,S+.1,N,R*1.15,1+o()*(1.6+Math.min(5,u*.5+f*.16)),C*1.15,.9+o()*.5,.035+M*.15,.035+M*.13,1,1,.1*D,.066*D,.038*D,1),O>.5&&o()<.45&&this.add(L,S+.1,N,R,1.5+o()*2,C,.7,.03,.09,.9,2,.19,.13,.08,.8)}else x==="g"?this.add(L,S+.05,N,R,.8+o()*1.8,C,.8,.025+M*.05,.03+M*.05,.8,o()<.6?3:1,.1+o()*.08,.15+o()*.06,.035,1):x==="d"?(this.add(L,S+.08,N,R*.55,.35+o()*.8,C*.55,1.3+o()*1.5,.3,1.5+o()*1.8+d*.05,-.01,0,.56,.45,.32,.3*(1-h.wet*1.8)),o()<.3&&this.add(L,S+.03,N,R,.6+o()*2,C,.8,.015+M*.03,.015+M*.03,1,1,.3,.25,.19,1)):this.add(L,S+.08,N,R*.5,.7+o()*.8,C*.5,.7,.22,.9+d*.03,.1,0,.62,.64,.66,.2*h.wet)}}),this.ex=(this.ex??0)+t*(2+e.throttle*16)*i;this.ex>1;){this.ex--;let l=this.tmp??=new I;l.set(-.62,.5-e.comY,-2.3).applyQuaternion(e.q).add(e.pos),this.add(l.x,l.y,l.z,e.v.x*.5-r.x*.8,.25,e.v.z*.5-r.z*.8,.8,.06,.5,-.02,0,.3,.3,.31,.05+e.throttle*.12)}}splash(t,e,i,n){for(let r=0;r<n;r++){let a=Math.random()*6.283,o=1+Math.random()*3;this.add(t.x+Math.cos(a)*1.4,i,t.z+Math.sin(a)*1.8,e.x*.5+Math.cos(a)*o,1.5+Math.random()*3.4,e.z*.5+Math.sin(a)*o,1,.05,.2,.85,r%3?2:0,.8,.85,.88,r%3?.8:.4)}}},lh=class{constructor(t){let e=this.n=520,i=new ye,n=[];this.p=new Float32Array(4*e*6),this.d=new Float32Array(4*e*8);for(let r=0;r<4;r++)for(let a=0;a<e-1;a++){let o=(r*e+a)*2;n.push(o,o+2,o+1,o+1,o+2,o+3)}this.gp=new Ae(this.p,3).setUsage(ln),this.gd=new Ae(this.d,4).setUsage(ln),i.setAttribute("position",this.gp),i.setAttribute("aD",this.gd),i.setIndex(n),this.m=new be({uniforms:{...as(["uSunCol","uAmb","uWet"])},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,side:pe,vertexShader:"attribute vec4 aD;varying vec4 vD;varying vec3 vWP;varying float vS;void main(){vD=aD;vS=float(gl_VertexID%2);vWP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec4 vD;varying vec3 vWP;varying float vS;uniform vec3 uSunCol,uAmb;uniform float uWet;${Ls}
void main(){float d=distance(vWP,cameraPosition),e=abs(vS-.5)*2.;float tr=smoothstep(.35,.65,fract(vD.x*4.6+(vS>.5?.5:0.)+e*.35))*smoothstep(.97,.8,e);float ed=smoothstep(1.,.86,e);
 float a=vD.y*ed*(.5+.5*tr)*smoothstep(75.,50.,d);if(a<.01)discard;vec3 c=mix(vec3(.12,.095,.062),vec3(.032,.022,.013),vD.z);vec3 l=uAmb*.55+uSunCol*.1*max(uSunDir.y,.2);c*=l*(.8+.5*tr);
 float rim=smoothstep(.72,.9,e)*vD.z;c+=vec3(.05,.036,.02)*l*rim*1.5;vec3 v=normalize(cameraPosition-vWP);c+=uFogCol*pow(1.-max(v.y,0.),4.)*vD.w*.5*(1.-tr*.6);gl_FragColor=vec4(fdFog(c,vWP),a);}`}),xt.fx(this.m),this.mesh=new Xt(i,this.m),this.mesh.frustumCulled=!1,this.mesh.renderOrder=0,t.add(this.mesh),this.w=[0,1,2,3].map(()=>({i:0,s:0,x:1e9,z:0,cut:!0})),this.on=!0}clear(){this.d.fill(0),this.gd.needsUpdate=!0,this.w.forEach(t=>{t.cut=!0,t.x=1e9})}update(t){t.wheels.forEach((e,i)=>{let n=this.w[i];if(!e.on||t.depth>.5||e.surf.kind===5){n.cut=!0;return}let r=e.p.x-n.x,a=e.p.z-n.z,o=Math.hypot(r,a);if(o<.22)return;o>3&&(n.cut=!0);let l=t.X.x,c=t.X.z;!n.cut&&o>.05&&(l=a/o,c=-r/o,l*t.X.x+c*t.X.z<0&&(l=-l,c=-c)),n.x=e.p.x,n.z=e.p.z,n.s+=Math.min(o,1);let h=e.surf,d=n.i,u=(i*this.n+d)*2,f=.135+h.mud*.03;for(let[b,S]of[[0,1],[1,-1]]){let y=n.x+l*f*S,M=n.z+c*f*S;this.p.set([y,ue(y,M)+.022,M],(u+b)*3)}let p=n.cut?0:ht([.3+Math.min(.35,Math.abs(e.slip)*.12+Math.abs(e.lat)*.15),.34,.92,.1,.16,0,0][h.kind]+h.wet*.2*(h.kind===0?1:0))*(1-.92*ht(h.puddle*1.6)),_=ht(h.mud*1.4+h.wet*.35);for(let b of[0,1])this.d.set([n.s,p,_,h.mud*h.mudWet+h.wet*.2],(u+b)*4);n.i=(d+1)%this.n;let g=(i*this.n+n.i)*2;this.d[g*4+1]=this.d[g*4+5]=0;for(let b=0;b<6;b++)this.p[g*3+b]=this.p[u*3+b];let m=(d+this.n-1)%this.n,x=(i*this.n+m)*2;n.cut&&(this.d[x*4+1]=this.d[x*4+5]=0),n.cut=n.i===0;for(let[b,S]of[[this.gp,6],[this.gd,8]])b.addUpdateRange((i*this.n+d)*S,S),b.addUpdateRange((i*this.n+n.i)*S,S),b.addUpdateRange((i*this.n+m)*S,S),b.needsUpdate=!0})}},ch=class{constructor(t){let e=(r,a,o,l,c)=>{let h=pm(),d=new Float32Array(r);for(let f=0;f<r;f++)d[f]=f;h.setAttribute("aI",new pi(d,1));let u=new Xt(h,xt.fx(new be({uniforms:{...os,...as(fm),...l},vertexShader:a,fragmentShader:o,transparent:!0,depthWrite:!1,side:pe,blending:c?on:Ss})));return u.frustumCulled=!1,u.renderOrder=6,t.add(u),u},i="attribute float aI;uniform float uTime,uRain,uWind;varying vec2 vU;varying float vA;varying vec3 vWP;float h(float n){return fract(sin(n*12.9898)*43758.5453);}";this.uV={value:new I};let n=this.uIn={value:0};this.rain=e(6500,`${i}uniform vec3 uVel;void main(){float nr=step(h(aI+.5),.07);vec3 B=mix(vec3(34.,17.,34.),vec3(7.,6.,7.),nr);vec3 v=vec3(uWind*2.2,-10.5-2.5*h(aI+3.),uWind*.8);
 vec3 p=vec3(h(aI),h(aI+1.),h(aI+2.))*B+v*uTime;p=mod(p-cameraPosition+B*.5,B)-B*.5+cameraPosition+vec3(0.,B.y*.12,0.);vec3 rel=normalize(v-uVel*.8);vec3 to=normalize(cameraPosition-p);vec3 sd=normalize(cross(rel,to));float L=mix(.85,.3,nr)*(.7+.6*h(aI+4.));
 float pd=distance(p,cameraPosition),w0=mix(.0085,.0042,nr)*(1.+pd*.05),w=max(w0,pd*.0021);vec3 q=p+rel*position.y*L+sd*position.x*w;vWP=q;vU=position.xy+.5;vA=smoothstep(.35,1.2,pd)*w0/w;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,`uniform vec3 uAmb,uSunCol;uniform float uRain,uIn;varying vec2 vU;varying float vA;varying vec3 vWP;${Ls}void main(){float a=clamp(1.-abs(vU.x-.5)*2.,0.,1.)*smoothstep(0.,.3,vU.y)*(1.-smoothstep(.6,1.,vU.y));vec3 hl=vWP-uHeadPos;float hd=length(hl);vec3 l=uAmb*1.25+uFogCol*.35+uSunCol*.1+uHead*vec3(1.,.9,.75)*smoothstep(.7,.95,dot(hl/hd,uHeadDir))*22./(2.+hd*hd*.1);gl_FragColor=vec4(l,a*clamp(vA,0.,1.)*(.24+.2*uRain));}`,{uVel:this.uV,uIn:n}),this.drops=e(1500,`${i}${ls}void main(){float T=uTime*2.6+h(aI)*7.,c=floor(T),k=fract(T);vec2 p=(vec2(h(aI+c*1.31),h(aI+c*2.17+5.))-.5)*2.;p*=length(p)*13.+1.5;p+=cameraPosition.xz;float up=step(.5,h(aI+9.));vec3 b=vec3(p.x,groundH(p)+.03,p.y);
 vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);vec3 q=b+(up>.5?rt*position.x*.07*(1.+k)+vec3(0.,(position.y+.5)*.13*sin(k*3.14),0.):vec3(position.x,0.,position.y)*(.04+k*.22));vWP=q;vU=position.xy+.5;vA=(1.-k)*(up>.5?1.:-1.);gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,`uniform vec3 uAmb;varying vec2 vU;varying float vA;varying vec3 vWP;${Ls}void main(){vec2 o=vU-.5;float r=length(o)*2.;float a=vA>0.?smoothstep(1.,.2,r)*.5:smoothstep(.25,.0,abs(r-.75))*.45;gl_FragColor=vec4(uAmb*1.5+uFogCol*.35,clamp(a*abs(vA),0.,1.));}`,{}),this.uCarM={value:new ee},this.hits=e(90,`${i}uniform mat4 uCM;void main(){float T=uTime*4.5+h(aI)*7.,c=floor(T),k=fract(T);float hd=step(h(aI+.7),.4);vec2 r=vec2(h(aI+c*1.7),h(aI+c*2.9+3.));vec3 b=hd>.5?vec3((r.x-.5)*1.4,1.32,.9+r.y*1.05):vec3((r.x-.5)*1.4,2.03,.4-r.y*2.3);
 b=(uCM*vec4(b,1.)).xyz;vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);vec3 q=b+rt*position.x*(.05+k*.07)+vec3(0.,(position.y+.5)*.1*sin(k*3.14),0.);vWP=q;vU=position.xy+.5;vA=1.-k;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,"uniform vec3 uAmb,uFogCol;varying vec2 vU;varying float vA;varying vec3 vWP;void main(){float r=length(vU-.5)*2.;gl_FragColor=vec4(uAmb*1.6+uFogCol*.4,smoothstep(1.,.1,r)*.6*vA);}",{uCM:this.uCarM}),this.uNight={value:0},this.uDay={value:0},this.motes=e(170,`${i}${ls}uniform float uNight,uDay;varying float vN;void main(){vec3 B=vec3(44.,5.,44.);vec3 o=vec3(h(aI),h(aI+1.),h(aI+2.))*B+vec3(sin(uTime*.31+aI)*1.6+uTime*.25*uWind,sin(uTime*.5+aI*2.)*.5,cos(uTime*.27+aI*1.7)*1.6);o.xz=mod(o.xz-cameraPosition.xz+22.,44.)-22.+cameraPosition.xz;vec3 p=vec3(o.x,groundH(o.xz)+.3+mod(o.y,5.)*mix(1.,.45,uNight),o.z);
 float bl=pow(max(0.,sin(uTime*(.7+h(aI+5.))+aI*9.)),6.);vN=uNight;vA=uNight>.5?bl*uNight:uDay*.6;float s=uNight>.5?.13:.028;vec4 mv=viewMatrix*vec4(p,1.);float ds=-mv.z;vA*=smoothstep(.8,3.,ds)*smoothstep(24.,12.,ds);mv.xy+=position.xy*s;vWP=p;vU=position.xy+.5;gl_Position=projectionMatrix*mv;}`,"uniform vec3 uSunCol,uSunDir;varying vec2 vU;varying float vA,vN;varying vec3 vWP;void main(){float r=length(vU-.5)*2.;float a=smoothstep(1.,0.,r);vec3 v=normalize(vWP-cameraPosition);vec3 c=vN>.5?vec3(.85,1.,.22)*(a*a*3.):uSunCol*(.05+.5*pow(max(dot(v,uSunDir),0.),3.));gl_FragColor=vec4(c,a*vA);}",{uNight:this.uNight,uDay:this.uDay},!0),this.d=1}setQuality(t){this.d=t}update(t,e,i,n,r,a){let o=t>.015&&this.d>0;this.rain.visible=this.drops.visible=this.hits.visible=o,o&&(this.rain.geometry.instanceCount=6500*this.d*Math.pow(t,1.1)|0,this.drops.geometry.instanceCount=1500*this.d*t|0,this.hits.geometry.instanceCount=90*Math.min(1,this.d*1.5)*t|0,this.uCarM.value.copy(n),this.uV.value.copy(r)),this.uNight.value=ht(e*(1-t*3)),this.uDay.value=ht(i*(1-e)*(1-t*3)),this.motes.visible=this.uNight.value+this.uDay.value>.05}};function mm(s){let t=new Si(.09,2.7,15,28,1,!0);t.translate(0,-7.5,0),t.rotateX(-Math.PI/2);let e={uA:{value:0}},i=new be({uniforms:e,transparent:!0,depthWrite:!1,side:pe,blending:on,vertexShader:"varying float vZ;varying vec3 vN,vP;void main(){vZ=position.z/15.;vN=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform float uA;varying float vZ;varying vec3 vN,vP;void main(){float f=pow(abs(dot(normalize(vN),normalize(vP))),2.5);gl_FragColor=vec4(vec3(1.,.9,.72)*uA*f*pow(1.-clamp(vZ,0.,1.),2.2),1.);}"});xt.fx(i);for(let n of[-.54,.54]){let r=new Xt(t,i);r.position.set(n,.965,2.08),r.rotation.x=.045,r.frustumCulled=!1,r.renderOrder=5,s.add(r)}return{u:e,set visible(n){s.children.forEach(r=>{r.material===i&&(r.visible=n)})}}}var dy="varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}",hh={sunny:[1,1.05,1.09,.035,0,0,.24],cloudy:[1.02,.99,.93,-.02,0,.006,.24],rainy:[.98,1.07,.86,-.04,.004,.01,.32],foggy:[1.03,.93,.82,-.012,0,.006,.2],sunset:[1.04,1.03,1.06,.02,-.004,.008,.28],night:[1,1.03,.9,-.035,0,.012,.3]},uh=class{constructor(t){this.r=t,this.quad=new Xt(new ti(2,2)),this.quad.frustumCulled=!1,this.s=new Ui,this.s.add(this.quad),this.c=new An(-1,1,1,-1,0,1),this.q={},this.look=[...hh.sunny],this.mips=[];let e=(i,n)=>new be({uniforms:i,vertexShader:dy,fragmentShader:`varying vec2 vU;${n}`,depthTest:!1,depthWrite:!1});this.down=e({t:{value:null},px:{value:new ct},th:{value:0}},"uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=texture2D(t,vU).rgb*4.;c+=texture2D(t,vU+px).rgb+texture2D(t,vU-px).rgb+texture2D(t,vU+vec2(px.x,-px.y)).rgb+texture2D(t,vU+vec2(-px.x,px.y)).rgb;c*=.125;if(th>0.){c=min(c,vec3(40.));float l=max(c.r,max(c.g,c.b));c*=smoothstep(th,th*2.4,l)*min(1.,9./max(l,.01));}gl_FragColor=vec4(c,1.);}"),this.up=e({t:{value:null},px:{value:new ct},k:{value:1}},"uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 c=texture2D(t,vU+vec2(px.x,0.)).rgb+texture2D(t,vU-vec2(px.x,0.)).rgb+texture2D(t,vU+vec2(0.,px.y)).rgb+texture2D(t,vU-vec2(0.,px.y)).rgb+texture2D(t,vU+px*.7).rgb*2.+texture2D(t,vU-px*.7).rgb*2.+texture2D(t,vU+vec2(px.x,-px.y)*.7).rgb*2.+texture2D(t,vU+vec2(-px.x,px.y)*.7).rgb*2.;gl_FragColor=vec4(c/12.*k,1.);}"),this.up.blending=on,this.up.transparent=!0,this.ray=e({t:{value:null},s:{value:new ct},k:{value:0}},"uniform sampler2D t;uniform vec2 s;uniform float k;float h(vec2 p){return fract(52.98*fract(dot(p,vec2(.0671,.00584))));}void main(){vec2 d=(s-vU)/26.;vec2 p=vU+d*h(gl_FragCoord.xy);vec3 c=vec3(0.);float w=1.;for(int i=0;i<26;i++){vec3 a=min(texture2D(t,p).rgb,vec3(3.));float l=dot(a,vec3(.33));c+=a*smoothstep(.75,1.9,l)*w;w*=.955;p+=d;}gl_FragColor=vec4(c/26.*k*smoothstep(1.3,.1,distance(s,vU)),1.);}"),this.fin=e({t:{value:null},tB:{value:null},tR:{value:null},bl:{value:0},rk:{value:0},L0:{value:new xe},L1:{value:new xe},gr:{value:1},grain:{value:0},tm:vt.uTime,lens:{value:0},asp:{value:1.7},fade:{value:0}},`uniform sampler2D t,tB,tR;uniform vec4 L0,L1;uniform float bl,rk,gr,grain,tm,lens,asp,fade;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 aces(vec3 x){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081);return clamp(b*x,0.,1.);}
void main(){vec2 u=vU;
 if(lens>.01){for(int i=0;i<2;i++){float s=float(i)*4.+5.;vec2 g=vec2(u.x*asp,u.y)*s;g.y+=tm*.05*float(i);vec2 id=floor(g);float n=h(id+float(i)*17.);vec2 o=fract(g)-.5-(vec2(h(id+2.),h(id+5.))-.5)*.6;float life=fract(tm*.13+n*7.),r=.16*h(id+8.)*(1.-life*.6)+.03;float d=length(o*vec2(1.,.8));if(n<lens*.45&&d<r)u-=o/s*(1.-d/r)*1.9*vec2(1./asp,1.);}}
 vec3 c=texture2D(t,u).rgb;if(bl>0.)c+=texture2D(tB,u).rgb*bl;if(rk>0.)c+=texture2D(tR,u).rgb;
 c*=L0.x;if(gr>.5){c*=vec3(1.+L0.w*1.6,1.+L1.x-L0.w*.1,1.-L0.w*1.9);}
 c=aces(c*1.35);
 if(gr>.5){float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,L0.z);c=(c-.42)*L0.y+.42;c+=vec3(.0,.35,1.)*L1.y*(1.-l)*(1.-l);vec2 q=(vU-.5)*vec2(1.05,1.);c*=1.-L1.z*smoothstep(.12,.62,dot(q,q)*1.35);}
 c=max(c,0.);c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(L1.w))-.055,step(.0031308,c));c+=(h(gl_FragCoord.xy+fract(tm)*61.)-.5)*(grain*.045+.004);gl_FragColor=vec4(c*(1.-fade),1.);}`)}setQuality(t){this.q=t,this.w=0,xt.on&&(this.sky.u.uHalo.value=t.bloom?t.bloomAmount:0)}resize(t,e){if(xt.on){this.w=t,this.h=e,vt.uG2.value.set(1/t,1/e,0,1);return}if(this.w===t&&this.h===e)return;this.w=t,this.h=e,this.dispose();let i={type:Pi,generateMipmaps:!1};if(this.main=new Ge(t,e,{...i,samples:this.q.aa}),this.q.bloom||this.q.rays)for(let n=0,r=t,a=e;n<5;n++)r=Math.max(2,r>>1),a=Math.max(2,a>>1),this.mips.push(new Ge(r,a,{...i,depthBuffer:!1}));this.q.rays&&(this.rays=new Ge(t>>2,e>>2,{...i,depthBuffer:!1}))}dispose(){this.main?.dispose(),this.rays?.dispose(),this.mips.forEach(t=>t.dispose()),this.mips=[],this.rays=this.main=null}blit(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.s,this.c)}grade(t,e,i){let n=i.hour,r=ht(1-Math.abs(n-18.7)/1.5)+ht(1-Math.abs(n-6.5)/1.2)*.6,a=hh[e].map((o,l)=>mt(mt(o,hh.sunset[l],ht(r)*(e==="sunny"?1:.45)),hh.night[l],i.night*.85));this.look=this.look.map((o,l)=>qe(o,a[l],1.1,t))}direct(t,e,i){let n=this.look,r=this.q.grade,a=i.exposure*1.35*(r?n[0]:1);r?(vt.uG0.value.set(a*(1+n[3]*1.6),a*(1+n[4]-n[3]*.1),a*(1-n[3]*1.9)),vt.uG1.value.set(n[1],n[2],n[5],n[6])):(vt.uG0.value.setScalar(a),vt.uG1.value.set(1,1,0,0)),vt.uG2.value.w=1-i.fade,this.r.setRenderTarget(null),this.r.render(t,e)}render(t,e,i){if(xt.on)return this.direct(t,e,i);let n=this.r,r=this.q;n.setRenderTarget(this.main),n.clear(),n.render(t,e);let a=n.autoClear,o=n.shadowMap.autoUpdate;n.autoClear=!1,n.shadowMap.autoUpdate=!1;let l=this.fin.uniforms,c=r.rays&&i.sun&&i.rayK>.01;if(this.mips.length){let d=this.main;if(this.mips.forEach((u,f)=>{let p=this.down.uniforms;p.t.value=d.texture,p.px.value.set(1/d.width,1/d.height),p.th.value=f===0&&!c?1.15:0,f===1&&c&&(p.th.value=1.15),this.blit(this.down,u),d=u}),c){let u=this.ray.uniforms;u.t.value=this.mips[0].texture,u.s.value.copy(i.sun),u.k.value=i.rayK,this.blit(this.ray,this.rays)}if(r.bloom)for(let u=this.mips.length-1;u>1;u--){let f=this.up.uniforms,p=this.mips[u];f.t.value=p.texture,f.px.value.set(1/p.width,1/p.height),f.k.value=.85,this.blit(this.up,this.mips[u-1])}l.tB.value=this.mips[1].texture}let h=this.look;l.t.value=this.main.texture,l.bl.value=r.bloom?r.bloomAmount*.17:0,l.tR.value=this.rays?.texture??null,l.rk.value=c?1:0,l.L0.value.set(i.exposure*(r.grade?h[0]:1),h[1],h[2],h[3]),l.L1.value.set(h[4],h[5],h[6],.4167),l.gr.value=r.grade?1:0,l.grain.value=r.grain?1:0,l.lens.value=i.lens,l.asp.value=this.w/this.h,l.fade.value=i.fade,this.blit(this.fin,null),n.autoClear=a,n.shadowMap.autoUpdate=o}};var fy=["Chase","Close","Dashboard"],dh=class{constructor(t){this.cam=new si(58,t,.12,9e3),this.view=0,this.sens=1,this.yaw=0,this.dist=7,this.y=0,this.shake=0,this.lookX=this.lookY=0,this.t=0,this.p=new I,this.at=new I,this.v=new I,this.f=new I,this.q=new Ye,this.fov=58,this.menuA=2.4,this.blend=1,this.head=new I}next(){return this.view=(this.view+1)%3,this.snap=!0,fy[this.view]}jump(){this.snap=!0}drag(t,e){this.lookX-=t*.005*this.sens,this.lookY=ht(this.lookY+e*.0035*this.sens,-.35,.9),this.held=1.4}kick(t){this.shake=Math.min(1,this.shake+t)}menu(t,e){this.menuA+=t*.035;let i=this.menuA,n=6.4+Math.sin(i*1.3)*.6,r=e.x+Math.sin(i)*n,a=e.z+Math.cos(i)*n,o=Math.max(ue(r,a)+.75,e.y+.35+.4*Math.sin(i*.7));this.cam.position.set(r,o,a),this.f.set(Math.cos(i),0,-Math.sin(i));let l=this.cam.aspect>1.25;this.at.copy(e).addScaledVector(this.f,l?-1.7:0),this.at.y+=l?.35:-.9,this.cam.lookAt(this.at),this.setFov(l?46:62),this.snap=!0}setFov(t){let e=this.cam.aspect;e<1.1&&(t=114.592*Math.atan(Math.tan(t/114.592)*Math.min(1.5,1.1/e))),Math.abs(this.cam.fov-t)>.02&&(this.cam.fov=t,this.cam.updateProjectionMatrix())}update(t,e,i,n,r){this.t+=t,this.shake=qe(this.shake,0,5,t),this.held=Math.max(0,(this.held??0)-t),this.held||(this.lookX=qe(this.lookX,0,2.6,t),this.lookY=qe(this.lookY,0,2.6,t));let a=Math.abs(e.speed),o=e.grounded?e.wheels.reduce((M,v)=>M+v.surf.rough,0)*5*Bt(1,11,a):0,l=o*.02+this.shake*.13,c=(M,v)=>Me(this.t*v,M)*l;if(this.view===2){let M=this.v.set(-e.w.z*.012,0,0);this.head.lerp(M,1-Math.exp(-6*t)),this.cam.position.copy(r).add(this.v.set(this.head.x+c(1,9)*.5,c(2,11)-e.comY,0)).applyQuaternion(n).add(i),this.q.setFromEuler(new Fi(.07+this.lookY*.6+c(5,8)*.3,Math.PI+ht(this.lookX,-2.2,2.2)+e.steer*.28,c(3,7)*.3,"YXZ")),this.cam.quaternion.copy(n).multiply(this.q),this.fov=qe(this.fov,68+a*.18,3,t),this.setFov(this.fov),this.snap=!1;return}let h=this.view===1;this.f.set(0,0,1).applyQuaternion(n);let d=Math.atan2(this.f.x,this.f.z);if(a>3&&e.speed>0){let M=Math.atan2(e.v.x,e.v.z);d+=ht(Math.atan2(Math.sin(M-d),Math.cos(M-d)),-.6,.6)*.45}let u=Math.atan2(Math.sin(d-this.yaw),Math.cos(d-this.yaw));this.yaw=this.snap?d:this.yaw+u*(1-Math.exp(-(2.1+a*.09)*mt(.6,1.4,ht(this.sens/2))*t));let f=this.yaw+this.lookX,p=(h?4.7:6.5)+a*(h?.03:.06),_=(h?1.15:1.75)+a*.012+this.lookY*4.5;this.at.copy(i),this.at.y+=h?.55:.7,this.y=this.snap?this.at.y:qe(this.y,this.at.y,9,t),this.at.y=this.y;let g=-Math.sin(f),m=-Math.cos(f),x=p;for(let M=3;M<=10;M++){let v=p*M/10,w=this.at.x+g*v,R=this.at.z+m*v;if(Math.max(ue(w,R),ss(w,R))>this.at.y+_*M/10+.5){x=Math.max(2.9,v-.8);break}}qc(this.at.x+g*p*.6,this.at.z+m*p*.6,p*.5,(M,v,w,R)=>{if(w<.16||R<this.at.y+.6)return;let C=(M-this.at.x)*g+(v-this.at.z)*m,L=Math.abs((M-this.at.x)*m-(v-this.at.z)*g);C>2.6&&C<x+.3&&L<w+.16&&(x=Math.max(2.9,C-w-.35))}),this.dist=this.snap?x:qe(this.dist,x,x<this.dist?9:1.6,t);let b=this.at.x+g*this.dist,S=this.at.z+m*this.dist,y=Math.max(this.at.y+_*mt(1,this.dist/p,.4),Math.max(ue(b,S),ss(b,S))+.55);e.inRiver&&(y=Math.max(y,e.level+.35)),this.lift=this.snap?y:qe(this.lift??y,y,8,t),this.cam.position.set(b+c(1,9),Math.max(this.lift,y-.4)+c(2,11),S+c(3,10)),this.p.copy(this.at).addScaledVector(this.v.set(-g,0,-m),2.6+a*.05),this.p.y+=.1-this.lookY*1.4,this.cam.up.set(0,1,0),this.cam.lookAt(this.p),this.cam.rotateZ(c(4,8)*.25),this.fov=this.snap?57:qe(this.fov,57+a*.42,2.5,t),this.setFov(this.fov),this.snap=!1}};var gm={KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"hand"},fh=class{constructor(t){this.keys={},this.touch={},this.on=t,this.out={throttle:0,brake:0,steer:0,hand:0},this.active=!1,this.pad={},addEventListener("keydown",e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;let i=e.target.matches?.("input,select,button"),n=gm[e.code];if(e.code==="Escape"){e.preventDefault(),e.repeat||t.pause();return}if(this.active){if(n){this.keys[n]=!0,e.preventDefault(),i&&e.target.blur();return}e.repeat||(e.code==="KeyC"?t.camera():e.code==="KeyR"?t.reset():e.code==="KeyH"?t.lights():e.code==="KeyM"?t.map():e.code==="KeyP"&&t.pause())}}),addEventListener("keyup",e=>{let i=gm[e.code];i&&(this.keys[i]=!1)}),addEventListener("blur",()=>this.clear())}clear(){this.keys={},this.touch={},this.onclear?.()}gamepad(){let t=navigator.getGamepads?.().find?.(r=>r?.connected);if(!t)return null;let e=r=>t.buttons[r]?.value??0,i=(r,a)=>{let o=e(r)>.5;o&&!this.pad[r]&&a(),this.pad[r]=o};this.active&&(i(3,this.on.camera),i(1,this.on.reset),i(2,this.on.lights)),i(9,this.on.pause);let n=t.axes[0]??0;return{t:e(7),b:e(6),s:Math.abs(n)>.12?-Math.sign(n)*((Math.abs(n)-.12)/.88)**1.4:0,h:e(0)}}read(t){let e=this.keys,i=this.touch,n=this.out,r=null;try{r=this.gamepad()}catch{}if(!this.active)return n.throttle=n.brake=n.steer=0,n.hand=1,n;n.throttle=Math.max(e.up||i.up?1:0,r?.t??0),n.brake=Math.max(e.down||i.down?1:0,r?.b??0),n.hand=Math.max(e.hand||i.hand?1:0,r?.h??0);let a=(e.left||i.left?1:0)-(e.right||i.right?1:0);return this.s=is(this.s??0,a,t*(a?5:8)),n.steer=ht(this.s+(r?.s??0),-1,1),n}};function vm(s,t,e){let i=new Map,n=[...s.querySelectorAll("[data-hold]")],r=()=>{let o=new Set(i.values());n.forEach(l=>{let c=o.has(l);l.classList.toggle("down",c),t.touch[l.dataset.hold]=c})},a=o=>{let l=null,c=34;for(let h of n){let d=h.getBoundingClientRect(),u=Math.hypot(Math.max(d.left-o.clientX,0,o.clientX-d.right),Math.max(d.top-o.clientY,0,o.clientY-d.bottom));u<c&&(c=u,l=h)}return l};s.addEventListener("pointerdown",o=>{let l=o.target.closest("[data-hold]");if(l){o.preventDefault();try{l.setPointerCapture(o.pointerId)}catch{}i.set(o.pointerId,l),navigator.vibrate?.(8),r()}}),s.addEventListener("pointermove",o=>{let l=i.get(o.pointerId);if(!l)return;let c=a(o);c&&c!==l&&c.dataset.group&&c.dataset.group===l.dataset.group&&(i.set(o.pointerId,c),r())});for(let o of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(o,l=>{i.delete(l.pointerId)&&r()});s.querySelectorAll("[data-tap]").forEach(o=>o.addEventListener("pointerdown",l=>{l.preventDefault(),o.classList.add("down"),setTimeout(()=>o.classList.remove("down"),140),e[o.dataset.tap]()})),s.addEventListener("contextmenu",o=>o.preventDefault()),t.onclear=()=>{i.clear(),r()}}function xm(s,t,e){let i=null,n=0,r=0;s.addEventListener("pointerdown",a=>{!e()||i!==null||(i=a.pointerId,n=a.clientX,r=a.clientY)}),addEventListener("pointermove",a=>{a.pointerId===i&&(t.drag(a.clientX-n,a.clientY-r),n=a.clientX,r=a.clientY)});for(let a of["pointerup","pointercancel"])addEventListener(a,o=>{o.pointerId===i&&(i=null)})}var ph=class{constructor(){this.vol={master:.8,engine:.8,environment:.8,music:.5},this.ready=!1,this.birdT=1,this.musT=2,this.thud=0}async start(){if(this.ready){this.c.resume?.();return}let t=window.AudioContext??window.webkitAudioContext;if(!t)return;let e=this.c=new t,i=h=>{let d=e.createGain();return d.gain.value=h,d};this.lim=e.createDynamicsCompressor(),this.lim.threshold.value=-12,this.lim.ratio.value=5,this.lim.connect(e.destination),this.master=i(0),this.master.connect(this.lim),this.bus={};for(let h of["engine","environment","music"])this.bus[h]=i(this.vol[h]),this.bus[h].connect(this.master);this.cabin=e.createBiquadFilter(),this.cabin.type="lowpass",this.cabin.frequency.value=18e3,this.cabin.connect(this.bus.environment),this.ground=i(1),this.ground.connect(this.cabin),this.verb=e.createConvolver();let n=e.sampleRate*2.2|0,r=e.createBuffer(2,n,e.sampleRate);for(let h=0;h<2;h++){let d=r.getChannelData(h);for(let u=0;u<n;u++)d[u]=(Math.random()*2-1)*Math.exp(-u/n*6)*(u<400?u/400:1)}this.verb.buffer=r;let a=i(.35);this.verb.connect(a),a.connect(this.bus.environment),this.mverb=e.createConvolver(),this.mverb.buffer=r;let o=i(.5);this.mverb.connect(o),o.connect(this.bus.music),this.noise=this.buf(3,(h,d)=>{for(let u=0;u<h.length;u++)h[u]=d()*2-1}),this.brown=this.buf(4,(h,d)=>{let u=0;for(let f=0;f<h.length;f++)u=u*.985+(d()*2-1)*.1,h[f]=u;py(h)}),this.grit=this.buf(3,(h,d,u)=>{for(let f=0;f<2600;f++){let p=d()*(h.length-700)|0,_=d()**3*.9,g=900+d()*4200,m=60+d()*260;for(let x=0;x<600;x++)h[p+x]+=_*Math.exp(-x/m)*Math.sin(x/u*g*6.283)*(d()*.8+.2)}}),this.squelch=this.buf(3,(h,d,u)=>{for(let f=0;f<90;f++){let p=d()*(h.length-9e3)|0,_=.25+d()*.5,g=130+d()*260,m=2500+d()*6e3,x=0;for(let b=0;b<m;b++){let S=b/m;x+=g*(1+S*1.8)/u*6.283,h[p+b]+=_*Math.sin(x)*Math.sin(S*3.14)*(.55+.45*d())}}}),this.cricket=this.buf(4,(h,d,u)=>{for(let[f,p,_,g]of[[4300,2.25,.5,0],[4750,1.75,.35,.3],[3900,2.5,.25,.6]])for(let m=0;m<h.length;m++){let x=m/u,b=(x*p+g)%1,S=b<.42?Math.max(0,Math.sin(b/.42*3*Math.PI*2))*Math.sin(b/.42*Math.PI):0;h[m]+=Math.sin(x*f*6.283)*S*_*.4}});let l=(h,d)=>this.buf(480/h,(u,f,p)=>{let _=30/h*p,g=[1,.9,1.06,.86];for(let x=0;x<16;x++){let b=Math.round(x*_+(f()-.5)*_*.012),S=g[x%4],y=0,M=p*.09|0;for(let v=0;v<M;v++){let w=v/p,R=Math.exp(-w*(d?46:38));y+=(f()*2-1-y)*(d?.4:.12),u[(b+v)%u.length]+=S*R*(Math.sin(w*6.283*62)*.9+Math.sin(w*6.283*118+.6)*.5+(d?Math.sin(w*6.283*240)*.32+y*.75:y*.5)+Math.exp(-w*420)*(f()-.5)*(d?1.4:.9))}}let m=0;for(let x of u)m=Math.max(m,Math.abs(x));for(let x=0;x<u.length;x++)u[x]=Math.tanh(u[x]/m*1.7)*.8});this.L={};let c=(h,d,u,f,p,_)=>{let g=e.createBufferSource(),m=e.createBiquadFilter(),x=i(0);g.buffer=d,g.loop=!0,m.type=u,m.frequency.value=f,m.Q.value=p,g.connect(m),m.connect(x),x.connect(_),g.start(0,Math.random()*d.duration),this.L[h]={s:g,f:m,g:x}};this.engOut=e.createBiquadFilter(),this.engOut.type="lowpass",this.engOut.frequency.value=6e3,this.engOut.connect(this.bus.engine),c("idle",l(1100,0),"lowpass",900,.5,this.engOut),c("load",l(2100,1),"lowpass",1500,.6,this.engOut),c("intake",this.noise,"bandpass",500,1.2,this.engOut),c("turbo",this.noise,"bandpass",5200,24,this.engOut),c("grit",this.grit,"lowpass",5e3,.4,this.ground),c("rumble",this.brown,"lowpass",160,.6,this.ground),c("grass",this.noise,"bandpass",2600,.5,this.ground),c("mud",this.squelch,"lowpass",1300,.5,this.ground),c("wade",this.noise,"bandpass",900,.5,this.ground),c("skid",this.noise,"bandpass",1100,2.2,this.ground),c("wind",this.brown,"bandpass",420,.4,this.bus.environment),c("leaves",this.noise,"bandpass",3800,.5,this.cabin),c("air",this.noise,"lowpass",500,.3,this.bus.environment),c("rain",this.noise,"highpass",1500,.4,this.cabin),c("rain2",this.grit,"highpass",1800,.4,this.cabin),c("roof",this.grit,"bandpass",620,1.1,this.bus.environment),c("river",this.noise,"bandpass",640,.45,this.cabin),c("river2",this.squelch,"bandpass",1500,.8,this.cabin),c("cricket",this.cricket,"highpass",2e3,.3,this.cabin),c("squeak",this.brown,"bandpass",300,6,this.ground),this.ready=!0,this.setVol()}buf(t,e){let i=this.c.sampleRate,n=this.c.createBuffer(1,Math.max(1,Math.round(t*i)),i);return e(n.getChannelData(0),ns(t*1e3|7),i),n}setVol(t){if(Object.assign(this.vol,t),!this.ready)return;let e=this.c.currentTime;for(let i in this.bus)this.bus[i].gain.setTargetAtTime(this.vol[i]**1.6,e,.05);this.master.gain.setTargetAtTime(this.vol.master**1.6*(this.mute?0:1),e,.1)}silence(t){this.mute=t,this.setVol()}to(t,e,i,n){let r=this.L[t],a=this.c.currentTime;r.g.gain.setTargetAtTime(e,a,.06),i&&r.f.frequency.setTargetAtTime(i,a,.08),n&&r.s.playbackRate.setTargetAtTime(n,a,.04)}update(t,e){if(!this.ready)return;let{ph:i}=e,n=Math.abs(i.speed),r=i.throttle,a=e.driving?1:0,o=i.rpm,l=a*(e.inside?.75:1),c=a&&r<.05&&o>1500?1:0;this.to("idle",l*(.5-.22*Bt(1200,3200,o))*(.75+r*.3),650+o*.22,o/1100),this.to("load",l*(r*.55+c*.16)*Bt(600,1800,o),800+r*2200+o*.35,o/2100),this.to("intake",l*r*.08*Bt(1e3,3600,o),300+o*.18),this.to("turbo",l*r*.1*Bt(1700,3400,o),3200+o*1.1),this.engOut.frequency.setTargetAtTime(e.inside?1500:7e3,this.c.currentTime,.1);let h=0,d=0,u=0,f=0,p=0,_=0;for(let S of i.wheels)if(S.on){let y=S.surf,M=Math.min(1,Math.abs(S.om)*.43/16),v=ht(Math.hypot(S.slip,S.lat)/5-.12);y.kind===1?d+=M:y.kind===2?u+=M+v*.7:(h+=M*(y.kind===5?.3:1)+v*.5,y.kind>2&&(_+=M)),f+=M*(y.puddle*.5),p+=v*(y.kind===2?.2:1)}i.depth>.12&&(f+=Math.min(4,n*.5)*ht(i.depth*2.4));let g=a/4,m=i.env.wet;this.to("grit",g*h*.75*(1-m*.4),2600+n*160,.7+n*.022),this.to("rumble",g*(h+_*1.4+d*.6+u*.5)*1.4,90+n*7,.8+n*.02),this.to("grass",g*d*.16,1900+n*60),this.to("mud",g*u*1.05,900+n*50,.75+n*.04),this.to("wade",g*f*.34,620+n*55),this.to("skid",g*p*.16,800+n*14);let x=i.wheels.reduce((S,y)=>S+Math.abs(y.c-y.pc),0)*240;this.sq=qe(this.sq??0,x,12,t),this.to("squeak",a*ht(this.sq*.05)*.5,240+this.sq*30);let b=e.inside?2600:17e3;if(this.cabin.frequency.setTargetAtTime(b,this.c.currentTime,.15),this.to("air",a*Bt(6,34,n)*.3,260+n*26),this.gust=qe(this.gust??.5,.5+.5*Math.sin(this.c.currentTime*.23)*Math.sin(this.c.currentTime*.11+2),1,t),this.to("wind",e.wind*(.25+this.gust*.5)*(1+e.high*.8),260+this.gust*320),this.to("leaves",e.wind*(.02+this.gust*.045)*e.forest),this.to("rain",e.rain**1.2*.17,mt(2600,1100,e.rain)),this.to("rain2",e.rain*.34,0,.8+e.rain*.5),this.to("roof",e.inside?e.rain*.9:e.rain*.08),this.to("river",e.river**1.6*.34*(1+i.env.rise),520+i.env.rise*260),this.to("river2",e.river**2*.4),this.to("cricket",e.night*(1-e.rain)*.1),(this.birdT-=t)<0){let S=(1-e.night)*(1-e.rain)*(1-e.overcast*.5);this.birdT=mt(4.5,.7,S*(e.morning>.2?1:.6))*(.4+Math.random()*1.4),Math.random()<S*e.forest+.1*S?this.bird():e.night>.7&&e.rain<.1&&Math.random()<.12&&this.owl()}this.music(t,e.night)}tone(t,e,i,n,r,a,o,l=0){let c=this.c,h=c.createOscillator(),d=c.createGain(),u=c.createStereoPanner?.();h.type=a,h.frequency.setValueAtTime(t,i),h.frequency.exponentialRampToValueAtTime(Math.max(20,e),i+n),d.gain.setValueAtTime(0,i),d.gain.linearRampToValueAtTime(r,i+Math.min(.012,n*.3)),d.gain.exponentialRampToValueAtTime(1e-4,i+n),h.connect(d),u?(u.pan.value=l,d.connect(u),u.connect(o),o!==this.master&&u.connect(this.verb)):d.connect(o),h.start(i),h.stop(i+n+.02)}bird(){let t=this.c.currentTime+.02,e=Math.random()*5|0,i=Math.random()*1.8-.9,n=.012+Math.random()*.035,r=2300+Math.random()*2400,a=(o,l,c,h,d=1)=>this.tone(o,l,t+c,h,n*d,"sine",this.cabin,i);if(e===0)for(let o=0;o<4+Math.random()*4;o++)a(r*1.25,r*.82,o*.13,.075);else if(e===1)a(r,r*1.08,0,.28),a(r*.8,r*.79,.33,.42);else if(e===2)for(let o=0;o<13;o++)a(r*(1+o*.012),r*1.35,o*.052,.034,.7);else if(e===3)a(r*.7,r*1.2,0,.12),a(r*1.2,r*.9,.14,.1),a(r,r*1.4,.28,.08),a(r*1.4,r*1.1,.38,.18);else for(let o=0;o<3;o++)a(620,540,o*.42+(o===2?.12:0),.3,1.2)}owl(){let t=this.c.currentTime,e=Math.random()*1.6-.8;for(let[i,n]of[[0,.22],[.4,.16],[.62,.55]])this.tone(392,345,t+i,n,.035,"sine",this.cabin,e)}burst(t,e,i,n,r,a){if(!this.ready)return;let o=this.c,l=o.currentTime,c=o.createBufferSource(),h=o.createBiquadFilter(),d=o.createGain();return c.buffer=this.noise,h.type=r,h.frequency.setValueAtTime(e,l),h.frequency.exponentialRampToValueAtTime(Math.max(40,e*.3),l+t),h.Q.value=i,d.gain.setValueAtTime(n,l),d.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(h),h.connect(d),d.connect(a),c.start(l,Math.random()*2,t+.05),d}impact(t){if(!this.ready||this.c.currentTime<this.thud)return;this.thud=this.c.currentTime+.12;let e=ht(t/9);if(this.tone(95+40*e,38,this.c.currentTime,.16+e*.2,.5*e+.1,"sine",this.ground),this.burst(.12+e*.3,900+2400*e,.7,.12+.5*e,"lowpass",this.ground),e>.35)for(let i of[310,487,760])this.tone(i,i*.97,this.c.currentTime,.22*e+.05,.06*e,"triangle",this.ground)}splash(t){this.burst(.5+t*.7,2600,.4,.15+.35*t,"lowpass",this.ground)}thunder(t=1){if(!this.ready)return;this.burst(4.5,260,.3,.9*t,"lowpass",this.bus.environment)?.connect(this.verb)}ui(t=0){if(!this.ready)return;let e=this.c.currentTime;this.tone([520,660,380][t],[500,880,300][t],e,.07,.06,"triangle",this.master)}chime(t=1){if(!this.ready)return;let e=this.c.currentTime;[523.3,659.3,784,1046.5].slice(0,t+1).forEach((i,n)=>this.tone(i,i,e+n*.09,.5,.09,"triangle",this.master))}switch(){this.burst(.03,2400,2,.12,"bandpass",this.bus.engine)}music(t,e){if((this.musT-=t)>0||this.vol.music<.01)return;this.musT=9;let i=this.c,n=i.currentTime+.1,r=[[0,7,14,16],[-4,3,10,15],[5,12,16,19],[-2,5,9,14],[0,7,12,19],[-7,5,9,12]];this.ch=((this.ch??-1)+1)%r.length;let a=e>.5?110:130.8,o=r[this.ch];o.forEach((l,c)=>{for(let h of[-3,3]){let d=i.createOscillator(),u=i.createBiquadFilter(),f=i.createGain();d.type="sawtooth",d.frequency.value=a*2**(l/12),d.detune.value=h+c,u.type="lowpass",u.frequency.setValueAtTime(240,n),u.frequency.linearRampToValueAtTime(620,n+4),u.frequency.linearRampToValueAtTime(260,n+10.5),f.gain.setValueAtTime(0,n),f.gain.linearRampToValueAtTime(.028,n+3.2),f.gain.linearRampToValueAtTime(0,n+11),d.connect(u),u.connect(f),f.connect(this.bus.music),f.connect(this.mverb),d.start(n),d.stop(n+11.2)}});for(let l=0;l<5;l++)if(Math.random()<.7){let c=o[Math.random()*4|0]+12+(Math.random()<.3?12:0),h=n+l*1.6+Math.random()*.3,d=i.createOscillator(),u=i.createGain();d.type="triangle",d.frequency.value=a*2**(c/12),u.gain.setValueAtTime(0,h),u.gain.linearRampToValueAtTime(.05,h+.01),u.gain.exponentialRampToValueAtTime(2e-4,h+2.6),d.connect(u),u.connect(this.bus.music),u.connect(this.mverb),d.start(h),d.stop(h+2.7)}}};function py(s){for(let e=0;e<4e3;e++){let i=e/4e3;s[s.length-4e3+e]=s[s.length-4e3+e]*(1-i)+s[e]*i}}var Ze=s=>document.querySelector(s),Ne=(s,t,e)=>{let i=document.createElement(s);return t&&(i.className=t),e!==void 0&&(i.innerHTML=e),i},ur=s=>`${Math.floor(s/60)}:${(s%60).toFixed(1).padStart(4,"0")}`,mh=s=>s<1e3?`${Math.round(s)} m`:`${(s/1e3).toFixed(1)} km`,_m={graphics:"Graphics",audio:"Audio",weather:"Weather",time:"Time",controls:"Controls",map:"Map"},gh=class{constructor(t){this.g=t,this.d={dial:Ze("#dial canvas").getContext("2d"),map:Ze("#map").getContext("2d"),comp:Ze("#compass canvas").getContext("2d"),kmh:Ze("#kmh"),gear:Ze("#gear"),zone:Ze("#zone"),odo:Ze("#odo"),surf:Ze("#surf"),lamp:Ze("#lamp"),cond:Ze("#cond"),condI:Ze("#cond i"),trial:Ze("#trial"),tt:Ze("#trialTime"),ti:Ze("#trialInfo"),toast:Ze("#toast"),hint:Ze("#hint")},this.last={},this.v=0,this.t=0,this.tq=[],document.addEventListener("click",e=>{let i=e.target.closest("[data-act]");if(!i)return;let[n,r]=i.dataset.act.split(":");t.audio.ui(n==="start"||n==="resume"?1:n==="close"?2:0),n==="tab"?this.open(r):n==="close"?this.close():n==="dismissRotate"?document.body.classList.add("upright"):t[n](),i.blur()})}mode(t){let e=document.body.classList;for(let n of["menu","paused","playing"])e.toggle(n,n===t);t==="playing"&&this.close();let i=this.g.save;t==="menu"&&(Ze("#menuBest").textContent=i.best>50?`Longest drive ${mh(i.best)}. Places found ${i.places.length} of ${hn.length}.`:""),t==="paused"&&(Ze("#pauseInfo").textContent=`This drive ${mh(this.g.dist)}. Longest ${mh(Math.max(i.best,this.g.dist))}.`)}loading(t,e){Ze("#loadBar").style.width=`${t*100}%`,e&&(Ze("#loadText").textContent=e)}text(t,e){this.last[t]!==e&&(this.last[t]=e,this.d[t].textContent=e)}toast(t,e="",i=2600){this.tq.push([t,e,i]),this.tq.length>3&&this.tq.shift(),this.tt||this.pump()}pump(){let t=this.tq.shift();if(!t){this.tt=0;return}let e=this.d.toast;e.replaceChildren(Ne("b","",""),Ne("span")),e.firstChild.textContent=t[0],e.lastChild.textContent=t[1],e.classList.add("on"),this.tt=setTimeout(()=>{e.classList.remove("on"),this.tt=setTimeout(()=>this.pump(),380)},t[2])}hint(t){this.h!==t&&(this.h=t,t&&(this.d.hint.textContent=t),this.d.hint.classList.toggle("on",!!t))}open(t){let e=document.body.classList.contains("paused");this.tab=t,document.body.classList.add("panel");let i=Ze(".tabs");i.replaceChildren();for(let r of Object.keys(_m)){if(r==="map"&&!e)continue;let a=Ne("button","",_m[r]);a.setAttribute("role","tab"),a.setAttribute("aria-selected",r===t),a.onclick=()=>{this.g.audio.ui(),this.open(r)},i.append(a)}let n=Ze("#panel .body");n.replaceChildren(),this[`_${t}`](n),n.scrollTop=0,document.querySelectorAll("nav [data-act^=tab]").forEach(r=>r.classList.toggle("on",r.dataset.act===`tab:${t}`))}close(){document.body.classList.remove("panel"),document.querySelectorAll("nav .on").forEach(t=>t.classList.remove("on"))}seg(t,e,i,n,r,a){let o=Ne("div","row"),l=Ne("div","seg");o.append(Ne("span","",e+(a?`<small>${a}</small>`:"")),l);for(let[c,h]of i){let d=Ne("button",c===n?"on":"",h);d.setAttribute("aria-pressed",c===n),d.onclick=()=>{l.querySelectorAll("button").forEach(u=>{u.classList.toggle("on",u===d),u.setAttribute("aria-pressed",u===d)}),this.g.audio.ui(),r(c)},l.append(d)}return t.append(o),o}slide(t,e,i,n,r=1){let a=Ne("label","row"),o=Ne("input");o.type="range",o.min=0,o.max=100,o.value=i/r*100,o.setAttribute("aria-label",e);let l=()=>o.style.setProperty("--v",`${o.value}%`);l(),o.oninput=()=>{l(),n(o.value/100*r)},a.append(Ne("span","",e),o),t.append(a)}_graphics(t){let e=this.g,i=e.save.gfx,n=[[!1,"Off"],[!0,"On"]],r=o=>l=>{i[o]=l,e.save.preset="custom",e.applyGraphics(),a.querySelectorAll("button").forEach(c=>c.classList.remove("on"))},a=this.seg(t,"Preset",[["low","Low"],["medium","Medium"],["high","High"]],e.save.preset,o=>{e.save.preset=o,e.save.gfx={...e.presets[o]},e.applyGraphics(),this.open("graphics")});this.seg(t,"Renderer",[["light","Phone"],["full","Desktop"]],xt.on?"light":"full",o=>{o==="light"!==xt.on&&e.setEngine(o)},xt.on?"Desktop needs a strong graphics chip. Changing it reloads the game":"Phone is far lighter. Changing it reloads the game"),xt.on&&this.seg(t,"Frame rate",[[30,"30"],[60,"60"]],i.fps??30,r("fps"),"30 stays even and runs cooler"),this.seg(t,"Show frame rate",n,e.save.showFps??!1,o=>{e.save.showFps=o,e.store()}),this.seg(t,"Render resolution",[[.5,"50%"],[.7,"70%"],[.9,"90%"],[1,"100%"]],i.scale,r("scale")),this.seg(t,"Adaptive resolution",n,e.save.adaptive,o=>{e.save.adaptive=o,e.applyGraphics()},xt.on?"Trades sharpness, then distant plants, for a steady frame rate":"Drops resolution when frames run late"),this.seg(t,"Shadows",[[0,"Off"],[1,"Low"],[2,"Medium"],[3,"High"]],i.shadows,r("shadows")),this.seg(t,"Textures",[[0,"Low"],[1,"Medium"],[2,"High"]],i.textures,r("textures")),this.seg(t,"Vegetation",[[0,"Low"],[1,"Medium"],[2,"High"]],i.vegetation,r("vegetation")),this.seg(t,"Planar reflections",[[0,"Off"],[1,"Limited"],[2,"Enhanced"]],i.reflections,r("reflections")),this.seg(t,"Fog",[[0,"Basic"],[1,"Layered"],[2,"Volumetric"]],i.fog,r("fog")),this.seg(t,"Rain density",[[.3,"Low"],[.6,"Medium"],[1,"High"]],i.rain,r("rain")),this.seg(t,"Bloom",n,i.bloom,r("bloom")),this.slide(t,"Bloom intensity",i.bloomAmount,r("bloomAmount"),2),this.seg(t,"Color grading",n,i.grade,r("grade")),xt.on?this.seg(t,"Anti-aliasing",[[0,"Off"],[4,"On"]],i.aa,r("aa"),"Costly on phones. Applies the next time you open the game"):(this.seg(t,"Film grain",n,i.grain,r("grain")),this.seg(t,"Anti-aliasing",[[0,"Off"],[2,"2x"],[4,"4x"]],i.aa,r("aa")))}_audio(t){let e=this.g;for(let[i,n]of[["master","Master"],["engine","Engine"],["environment","Environment"],["music","Music"]])this.slide(t,n,e.save.vol[i],r=>{e.save.vol[i]=r,e.audio.start().then(()=>e.audio.setVol(e.save.vol)),e.store()})}_weather(t){let e=this.g,i=e.weather;t.append(Ne("p","note","Rain soaks the trails, deepens the mud and raises the river. Sun dries them out again.")),this.seg(t,"Weather",[["auto","Automatic"],["sunny","Sunny"],["cloudy","Cloudy"],["rainy","Rainy"],["foggy","Foggy"]],i.mode,r=>{i.set(r),e.save.weather=r,e.store()}),this.seg(t,"Rain intensity",[["light","Light"],["moderate","Moderate"],["heavy","Heavy"]],e.save.intensity,r=>{i.intensity=r,e.save.intensity=r,e.store()});let n=Ne("div","list");n.append(Ne("b","","Ground now"),Ne("i","",i.water<.25?"Dry":i.water<.55?"Damp":i.water<.8?"Wet":"Soaked"),Ne("b","","River"),Ne("i","",`${i.rise<.02?"Normal":"+"+Math.round(i.rise*100)+" cm"}`)),t.append(n)}_time(t){let e=this.g,i=e.sky;this.seg(t,"Time of day",[["auto","Automatic cycle"],["pause","Pause time"],["sunrise","Sunrise"],["day","Daytime"],["sunset","Sunset"],["night","Nighttime"]],i.mode,n=>{i.setMode(n),e.save.time=n,e.store()}),t.append(Ne("p","note",`It is ${String(i.hour|0).padStart(2,"0")}:${String(i.hour%1*60|0).padStart(2,"0")} in the forest. The automatic cycle runs a full day in 18 minutes.`))}_controls(t){let e=this.g;this.slide(t,"Camera sensitivity",e.save.sens,r=>{e.save.sens=r,e.rig.sens=r,e.store()},2),this.seg(t,"Headlights",[["auto","Automatic"],["manual","Manual"]],e.save.lamps,r=>{e.save.lamps=r,e.store()},"Automatic switches them on in the dark"),this.seg(t,"Touch buttons",[[!0,"Show"],[!1,"Hide"]],document.body.classList.contains("touch"),r=>document.body.classList.toggle("touch",r));let i=[["W \u2191","Accelerate"],["S \u2193","Brake, then reverse"],["A \u2190","Steer left"],["D \u2192","Steer right"],["Space","Handbrake"],["C","Change camera"],["H","Headlights"],["R","Reset to the trail"],["M","Map"],["Esc","Pause"]],n=Ne("div","keys");for(let[r,a]of i)n.append(Ne("span","",r.split(" ").map(o=>`<kbd>${o}</kbd>`).join("")),Ne("span","",a));t.append(n,Ne("p","note","Drag the view to look around. Gamepads work too: triggers for pedals, left stick to steer."))}_map(t){let e=Ne("canvas","bigmap");e.width=e.height=900,t.append(e);let i=e.getContext("2d"),n=900/Di,r=(d,u)=>[(d+se)*n,(u+se)*n],a=this.g;i.drawImage(this.base,0,0,900,900),i.font='700 24px "Saira Condensed",sans-serif',i.textAlign="center",i.lineWidth=5,i.strokeStyle="rgba(8,11,9,.85)",i.lineJoin="round";for(let d of hn){let[u,f]=r(d.x,d.z),p=a.save.places.includes(d.id);i.fillStyle=p?"#f1ead8":"rgba(241,234,216,.4)",i.beginPath(),i.arc(u,f,7,0,7),i.stroke(),i.fill();let _=p?d.name:"?";i.strokeText(_,u,f-14),i.fillText(_,u,f-14)}for(let d of a.trials){let[u,f]=r(...d.start);i.fillStyle="#f0a03c",i.fillRect(u-7,f-7,14,14),i.strokeText(d.name,u,f+32),i.fillText(d.name,u,f+32)}let[o,l]=r(a.ph.pos.x,a.ph.pos.z),c=a.ph.Z;i.save(),i.translate(o,l),i.rotate(Math.atan2(c.x,-c.z)),i.fillStyle="#ff6a35",i.beginPath(),i.moveTo(0,-17),i.lineTo(11,12),i.lineTo(0,6),i.lineTo(-11,12),i.fill(),i.restore();let h=Ne("div","list");for(let d of a.trials){let u=a.save.trials[d.id];h.append(Ne("b","",d.name),Ne("i","",u?`Best ${ur(u)}, ${a.medal(d,u)}`:`Gold ${ur(d.gold)}`))}t.append(h,Ne("p","note","Drive under a trail gate to start its optional time challenge. Stop at the Ranger Cabin or Meadow Camp to repair."))}makeMap(){let e=this.base=document.createElement("canvas");e.width=e.height=512;let i=e.getContext("2d"),n=i.createImageData(512,512),r=Tt/512;for(let l=0;l<512;l++)for(let c=0;c<512;c++){let h=(l*r|0)*Tt+(c*r|0),d=h*4,u=1+(Hn[d]-127)*.011+(Hn[d+1]-127)*.008,f=Be[h]/130,p=[30+f*70,46+f*56,32+f*52],_=hi[d+2]/255*(1-hi[d]/255);p[0]+=_*34,p[1]+=_*38,Li[d+1]>110&&(p=[66,46,28]),hi[d+1]>190&&(p=[58,92,104]);let g=(l*512+c)*4;n.data.set([p[0]*u,p[1]*u,p[2]*u,255],g)}i.putImageData(n,0,0);let a=512/Di,o=(l,c,h,d)=>{i.strokeStyle=h,i.lineWidth=c,i.lineJoin=i.lineCap="round",i.beginPath(),l.forEach((u,f)=>i[f?"lineTo":"moveTo"]((u[0]+se)*a,(u[1]+se)*a)),d&&i.closePath(),i.stroke()};o(Ti,6,"#4f8794");for(let l of[...Rn].reverse())o(l.path,l.id==="loop"?3.4:2.4,l.id==="loop"?"#e8d5ab":"#c4ae82",l.closed)}update(t,e){let{ph:i}=this.g,n=Math.abs(i.speed)*3.6;if(this.v=qe(this.v,n,9,t),(this.t-=t)>0)return;this.t=xt.on?1/12:1/30,this.text("kmh",String(Math.round(this.v))),this.text("gear",i.gearName),this.text("zone",e.zone),this.text("odo",`${mh(this.g.dist)}  ${e.clock}${this.g.save.showFps?` \xB7 ${Math.round(this.g.gov.fps)} fps, ${this.g.hh}p`:""}`),this.text("surf",e.surf),this.d.lamp.classList.toggle("on",e.lamps);let r=Math.round(i.condition);this.last.c!==r&&(this.last.c=r,this.d.condI.style.width=`${r}%`,this.d.cond.classList.toggle("low",r<35));let a=e.trial;this.d.trial.classList.toggle("on",!!a),a&&(this.text("tt",ur(a.t)),this.text("ti",`Checkpoint ${a.i} of ${a.n}`));let o=this.d.dial,l=Math.PI*.75,c=Math.PI*2.25,h=y=>l+(c-l)*ht(y/140);o.clearRect(0,0,520,520),o.fillStyle="rgba(11,15,13,.5)",o.beginPath(),o.arc(260,260,236,0,7),o.fill(),o.lineCap="butt";for(let y=0;y<=140;y+=5){let M=h(y),v=y%20===0;o.strokeStyle=y<=this.v?"#f0a03c":"rgba(241,234,216,.55)",o.lineWidth=v?7:3,o.beginPath(),o.moveTo(260+Math.cos(M)*224,260+Math.sin(M)*224),o.lineTo(260+Math.cos(M)*(v?192:206),260+Math.sin(M)*(v?192:206)),o.stroke()}o.strokeStyle="rgba(241,234,216,.16)",o.lineWidth=7,o.beginPath(),o.arc(260,260,174,l,c),o.stroke();let d=ht((i.rpm-600)/3900);o.strokeStyle=d>.92?"#e2563a":"#f1ead8",o.beginPath(),o.arc(260,260,174,l,l+(c-l)*d),o.stroke();let u=h(this.v);o.strokeStyle="#ff6a35",o.lineWidth=9,o.beginPath(),o.moveTo(260+Math.cos(u)*168,260+Math.sin(u)*168),o.lineTo(260+Math.cos(u)*228,260+Math.sin(u)*228),o.stroke();let f=e.heading,p=this.d.map,_=160,g=1.05;p.clearRect(0,0,320,320),p.save(),p.beginPath(),p.arc(_,_,_-5,0,7),p.clip(),p.fillStyle="#1d2a1e",p.fillRect(0,0,320,320),p.translate(_,_+34),p.rotate(-f),p.scale(g*Di/512*.62,g*Di/512*.62);let m=512/Di;p.drawImage(this.base,-(i.pos.x+se)*m,-(i.pos.z+se)*m);let x=(y,M,v,w,R)=>{let C=(y-i.pos.x)*m,L=(M-i.pos.z)*m;Math.hypot(C,L)>90||(p.fillStyle=v,p.strokeStyle="#0b0f0d",p.lineWidth=1.2,p.beginPath(),R?p.rect(C-w,L-w,w*2,w*2):p.arc(C,L,w,0,7),p.fill(),p.stroke())};for(let y of hn)x(y.x,y.z,this.g.save.places.includes(y.id)?"#f1ead8":"rgba(241,234,216,.45)",3.4);if(a)x(...a.next,"#ff6a35",4.4);else for(let y of this.g.trials)x(...y.start,"#f0a03c",3.2,!0);p.restore(),p.fillStyle="#ff6a35",p.strokeStyle="#0b0f0d",p.lineWidth=3,p.beginPath(),p.moveTo(_,_+14),p.lineTo(_+13,_+48),p.lineTo(_,_+40),p.lineTo(_-13,_+48),p.closePath(),p.stroke(),p.fill(),p.strokeStyle="rgba(241,234,216,.7)",p.lineWidth=4,p.beginPath(),p.arc(_,_,_-4,0,7),p.stroke();let b=this.d.comp,S=Zi(f*57.2958,360);b.clearRect(0,0,560,60),b.textAlign="center";for(let y=Math.ceil((S-62)/15)*15;y<=S+62;y+=15){let M=280+(y-S)*4.4,v=Zi(y,360),w={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"}[v];b.globalAlpha=ht(1.25-Math.abs(y-S)/62),b.fillStyle=v===0?"#ff6a35":"#f1ead8",w?(b.font=`700 ${w.length>1?24:34}px "Saira Condensed",sans-serif`,b.fillText(w,M,40)):b.fillRect(M-1.5,20,3,14)}b.globalAlpha=1,b.fillStyle="#f0a03c",b.beginPath(),b.moveTo(270,60),b.lineTo(290,60),b.lineTo(280,49),b.fill()}};var ym={low:{preset:0,scale:.7,shadows:1,textures:0,reflections:0,bloom:!1,bloomAmount:.8,fog:0,rain:.3,grade:!0,aa:0,vegetation:0,grain:!1,particles:250},medium:{preset:1,scale:.9,shadows:2,textures:1,reflections:1,bloom:!0,bloomAmount:.8,fog:1,rain:.6,grade:!0,aa:2,vegetation:1,grain:!1,particles:600},high:{preset:2,scale:1,shadows:3,textures:2,reflections:2,bloom:!0,bloomAmount:1,fog:2,rain:1,grade:!0,aa:4,vegetation:2,grain:!1,particles:1200}},Mm={low:{preset:0,scale:.7,shadows:1,textures:0,reflections:0,bloom:!1,bloomAmount:.8,fog:0,rain:.25,grade:!0,aa:0,vegetation:0,grain:!1,particles:200,fps:30},medium:{preset:1,scale:.85,shadows:2,textures:1,reflections:0,bloom:!0,bloomAmount:.8,fog:1,rain:.4,grade:!0,aa:0,vegetation:1,grain:!1,particles:350,fps:30},high:{preset:2,scale:1,shadows:3,textures:2,reflections:1,bloom:!0,bloomAmount:1,fog:2,rain:.6,grade:!0,aa:0,vegetation:2,grain:!1,particles:500,fps:30}};function Sm(){let s=matchMedia("(pointer: coarse)").matches,t="";try{let i=document.createElement("canvas").getContext("webgl2"),n=i.getExtension("WEBGL_debug_renderer_info");t=String(i.getParameter(n?n.UNMASKED_RENDERER_WEBGL:i.RENDERER)).toLowerCase(),i.getExtension("WEBGL_lose_context")?.loseContext()}catch{}let e=s||/mali|adreno|powervr|videocore|swiftshader|llvmpipe|software|basic render|intel.*(hd graphics|gma)/.test(t)||(navigator.deviceMemory??8)<4||(navigator.hardwareConcurrency??8)<4;return{lite:e,gpu:t,preset:e||/rtx|radeon rx|apple m[2-9]|geforce gtx 1[06]|arc\(tm\) a/.test(t)?"high":"medium"}}var vh=class{constructor(){this.k=1,this.ms=16,this.t=0,this.on=!0,this.fps=60,this.trim=0,this.reset()}reset(){this.n=this.sum=0,this.skip=8,this.good=0,this.wait=8e3,this.before=0,this.flat=0}update(t,e){if(t>250)return this.k;if(this.ms+=(t-this.ms)*.05,this.fps=1e3/this.ms,!this.on)return this.k=1;let i=e?30:24;return(this.t+=t)>1400&&(this.t=0,this.ms>i*1.12&&this.k>.55?this.k=ht(this.k-.1,.55,1):this.ms<i*.72&&this.k<1&&(this.k=ht(this.k+.05,.55,1))),this.k}phone(t,e){if(this.ms+=(Math.min(t,500)-this.ms)*.08,this.fps=1e3/this.ms,!this.on||t>700||this.skip-- >0||(this.sum+=t,++this.n<20))return!1;let i=this.sum/this.n,n=1e3/e;if(this.sum=this.n=0,i>n*1.1)return this.raised&&(this.wait=Math.min(this.wait*2,12e4),this.raised=!1),this.good=0,this.skip=4,this.before&&i>this.before*.96?this.flat++:this.flat=0,this.before=i,this.k>.6&&this.flat<2?(this.k=Math.max(.6,this.k*ht(Math.sqrt(n/i),.75,.94)),!0):this.trim<3?(this.trim++,this.flat=0,!0):this.k>.5?(this.k=Math.max(.5,this.k-.05),!0):!1;if(this.before=0,this.flat=0,(this.good+=i*20)>this.wait){if(this.good=0,this.trim>0)this.trim--;else if(this.k<1)this.k=Math.min(1,this.k+.06);else return!1;return this.raised=!0,this.skip=4,!0}return!1}};var xh="forest-drive-1",my=()=>{try{return JSON.parse(localStorage.getItem(xh))??{}}catch{return{}}},_h=class{constructor(t){let e=my(),i=Sm(),n=/#.*\b(light|full)\b/.exec(location.hash)?.[1]??e.engine??"auto",r=this.presets=(xt.on=n==="auto"?i.lite:n==="light")?Mm:ym;this.canvas=t,this.renderer=new Ic({canvas:t,antialias:xt.on&&e.gfx?.aa>0,alpha:!1,powerPreference:"high-performance",stencil:!1});let a=this.renderer;a.shadowMap.enabled=!xt.on,a.shadowMap.type=Qs,a.shadowMap.autoUpdate=!1,a.toneMapping=zi,a.info.autoReset=!1,a.setClearColor(0,1);let o=i.lite&&!xt.on?"low":i.preset;e.v!==2&&(xt.on&&(delete e.preset,delete e.gfx),e.v=2),this.save={v:2,engine:n,preset:o,gfx:{...r[o]},adaptive:!0,vol:{master:.8,engine:.8,environment:.8,music:.45},weather:"auto",intensity:"moderate",time:"auto",sens:1,lamps:"auto",best:0,places:[],trials:{},...e},this.save.engine=n,r[this.save.preset]?this.save.gfx={...r[this.save.preset]}:this.save.gfx={...r[o],...this.save.gfx},document.body.classList.toggle("lite",xt.on),this.audio=new ph,this.ui=new gh(this),this.gov=new vh,this.state="loading",this.dist=0,this.lamps=!1,this.trials=[],this.frame=0,this.fade=1,this.touch=matchMedia("(pointer: coarse)").matches,document.body.classList.toggle("touch",this.touch),addEventListener("touchstart",()=>{this.touch||(this.touch=!0,document.body.classList.add("touch"))},{passive:!0,once:!0})}store(){try{localStorage.setItem(xh,JSON.stringify(this.save))}catch{}}async init(){let t=(n,r)=>this.ui.loading(n,r),e=this.scene=new Ui;await document.fonts?.load('700 40px "Saira Condensed"').catch(()=>{}),t(.02,"Unpacking the forest"),await Xp(n=>t(.02+n*.23)),t(.25,"Raising the hills"),await ju(n=>t(.25+n*.3)),t(.56,"Planting trees"),await ki(),await Kp(n=>t(.56+n*.2)),qp(),t(.78,"Laying trails"),await ki(),xt.on&&(vt.tNz.value=im()),this.sky=new $c(e,this.renderer),this.weather=new Kc,this.terrain=new kc(e,ei),this.water=new Qc(e),this.reflect=new jc(this.renderer),await ki(),this.built=new Yc(e),t(.84,"Growing undergrowth"),await ki(),this.forest=new Wc(e,this.renderer),t(.9,"Checking tyre pressures"),await ki(),this.car=om(),e.add(this.car.root),xt.on&&nm(this.car,e,ih,Re),this.beams=mm(this.car.body),this.ph=new ah(qc),this.dirt=new nh,this.parts=new oh(e),this.tracks=new lh(e),this.air=new ch(e),this.post=new uh(this.renderer),this.rig=new dh(innerWidth/innerHeight),this.rig.sens=this.save.sens,this.makeTrials(),this.built.settle(),this.post.sky=this.sky,xt.on&&(this.shadow=new Xc(this.renderer,this.forest,this.built,this.car)),this.ui.makeMap();let i={pause:()=>this.togglePause(),camera:()=>{let n=this.rig.next();this.ui.toast(n,"",700),this.audio.ui()},reset:()=>this.reset(),lights:()=>this.toggleLights(),map:()=>{this.state==="playing"&&(this.pause(),this.ui.open("map"))}};this.controls=new fh(i),vm(document.getElementById("touch"),this.controls,i),xm(this.canvas,this.rig,()=>this.state==="playing"),this.pos=new I,this.quat=new Ye,this.sun2=new ct,this.tmp=new I,this.audio.vol={...this.save.vol},this.weather.intensity=this.save.intensity,this.weather.set(this.save.weather),this.save.weather!=="auto"&&this.weather.settle(this.save.weather,this.save.weather==="rainy"?.8:.12),this.sky.setMode(this.save.time),Zc[this.save.time]&&(this.sky.hour=Zc[this.save.time]),this.applyGraphics(),this.spawn(),addEventListener("resize",()=>this.size()),document.addEventListener("visibilitychange",()=>{document.hidden?(this.state==="playing"&&this.pause(),this.audio.silence(!0)):this.audio.silence(this.state==="paused")}),t(.95,"Letting the light in"),await ki(),this.state="menu",this.tick(1/60),this.renderer.compile(e,this.rig.cam),this.tick(1/60),xt.on&&this.probe(),t(1),document.body.classList.remove("loading"),this.ui.mode("menu"),this.renderer.info.reset()}probe(){if(this.gov.reset(),!this.save.adaptive)return;let t=this.renderer.getContext(),e=new Uint8Array(4),i=1e9;for(let r=0;r<5;r++){let a=performance.now();this.tick(1/60),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,e),r>1&&(i=Math.min(i,performance.now()-a))}this.probed=i;let n=800/(this.save.gfx.fps??30);i>n&&(this.gov.k=ht(Math.sqrt(n/i),.6,1),this.size())}setEngine(t){this.save.engine=t,this.save.preset="x",delete this.save.gfx;let e=JSON.stringify({...this.save,preset:void 0}),i=!1;try{localStorage.setItem(xh,e),i=localStorage.getItem(xh)===e}catch{}i||history.replaceState(null,"","#"+t),location.reload()}applyGraphics(){let t=this.save.gfx;xt.on&&(this.shadow.setQuality(t.shadows),this.car.glow(t.bloom?.85+t.bloomAmount*.4:.7),this.gov.k=1,this.gov.trim=0,this.gov.reset()),this.terrain.setQuality(t),this.forest.setQuality(t),this.sky.setQuality(t),this.reflect.setQuality(t.reflections),this.parts.setQuality(t.particles),this.air.setQuality(t.rain),vt.uFogQ.value=xt.on?Math.min(1,t.fog):t.fog,this.gov.on=this.save.adaptive,this.post.setQuality({bloom:t.bloom,bloomAmount:t.bloomAmount,rays:t.fog===2,aa:t.aa,grade:t.grade,grain:t.grain}),this.beamsOn=xt.on?t.fog>0:t.fog===1,this.shadowEvery=[1,2,2,1][t.shadows],this.w=0,this.size(),this.store(),this.forest.last.set(1e9,0,0),this.shadowDirty=!0}size(){let t=innerWidth,e=innerHeight,i=xt.on?Math.min(devicePixelRatio||1,Math.sqrt(42e4/(t*e))):Math.min(devicePixelRatio||1,this.touch?1.5:2),n=this.save.gfx.scale*this.gov.k*i,r=Math.max(320,Math.round(t*n/8)*8),a=Math.max(180,Math.round(e*n/8)*8);r===this.w&&a===this.hh||(this.w=r,this.hh=a,this.renderer.setPixelRatio(1),this.renderer.setSize(r,a,!1),this.post.resize(r,a),this.rig.cam.aspect=t/e,this.rig.cam.updateProjectionMatrix())}spawn(){let t=Rn[0].path,e=14,i=t[e],n=t[e+1];this.ph.place(i[0],i[1],Math.atan2(n[0]-i[0],n[1]-i[1])),this.ph.condition=100,this.dist=0,this.dirt.v=.12,this.tracks.clear(),this.trial=null,this.rig.jump(),this.car.lights(!1,!1,!1,0,1),this.lastSafe=null}start(){this.audio.start().then(()=>{this.audio.setVol(this.save.vol),this.audio.silence(!1)}),this.touch&&document.documentElement.requestFullscreen?.().then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{}),this.fade=1,this.spawn(),this.state="playing",this.controls.active=!0,this.controls.clear(),this.ui.mode("playing"),this.ui.toast("Free drive",this.touch?"Go anywhere. Trail gates start optional challenges.":"WASD or arrows to drive. Go anywhere.",3400)}pause(){this.state==="playing"&&(this.state="paused",this.controls.active=!1,this.controls.clear(),this.audio.silence(!0),this.bank(),this.ui.mode("paused"))}resume(){this.state==="paused"&&(this.state="playing",this.controls.active=!0,this.controls.clear(),this.audio.silence(!1),this.audio.start(),this.ui.mode("playing"))}togglePause(){this.state==="playing"?this.pause():this.state==="paused"?document.body.classList.contains("panel")?this.ui.close():this.resume():this.state==="menu"&&this.ui.close()}restart(){this.bank(),this.fade=1,this.spawn(),this.state="paused",this.resume(),this.ui.toast("New drive","",1500)}quit(){this.bank(),this.ui.close(),this.fade=1,this.spawn(),this.state="menu",this.controls.active=!1,this.audio.silence(!1),this.ui.mode("menu")}bank(){this.dist>this.save.best&&(this.save.best=Math.round(this.dist)),this.store()}toggleLights(){this.lamps=!this.lampsNow,this.manual=1,this.audio.switch(),this.lampHour=this.sky.night>.5}reset(){if(this.state!=="playing")return;let t=this.ph.pos,e=1e9,i=null,n=this.trial;if(n){let r=n.def.pts[Math.max(0,n.i-1)];i=[r.x,r.z,r.yaw]}else for(let r of Rn)for(let a=0;a<r.path.length-1;a+=2){let o=r.path[a],l=(o[0]-t.x)**2+(o[1]-t.z)**2;if(l<e&&Pn(o[0],o[1],this.rv??={}).d>this.rv.w+7){e=l;let c=r.path[a+1],h=Math.atan2(c[0]-o[0],c[1]-o[1]),d=this.ph.Z;i=[o[0],o[1],d.x*Math.sin(h)+d.z*Math.cos(h)<0?h+Math.PI:h]}}this.ph.place(...i),this.fade=.9,this.rig.jump(),this.flip=0,this.audio.ui(2)}makeTrials(){let t=[["ridge","Ridge Climb",14,-8,58],["bog","Mud Run",14,-12,66],["ford","River Loop",14,-14,74]];this.trials=t.map(([r,a,o,l,c])=>{let h=Rn.find(g=>g.id===r),d=h.path.length,u=o,f=d-1+l,p=Math.round((f-u)/45),_=[];for(let g=0;g<=p;g++){let m=Math.round(u+(f-u)*g/p),x=h.path[m],b=h.path[m+1];_.push({x:x[0],z:x[1],yaw:Math.atan2(b[0]-x[0],b[1]-x[1])})}return this.built.gate(_[0].x,_[0].z,_[0].yaw,a,h.hw),this.built.gate(_[p].x,_[p].z,_[p].yaw,"Finish",h.hw),{id:r,name:a,gold:c,silver:c*1.35,bronze:c*1.9,pts:_,start:[_[0].x,_[0].z],hw:h.hw}});let e=new De,i=new Xt(new Tn(.62,.07,10,40),new Sn({color:new $t(2.6,1.15,.22)})),n=r=>{let a=new Xt(new Si(.05,.05,2.6,8),this.built.white);a.position.set(r,1.2,0),a.castShadow=!0;let o=new Xt(new Si(.054,.054,.5,8),this.built.red);return o.position.set(r,2,0),e.add(a,o),[a,o]};i.position.y=3.1,i.name="ring",e.add(i),this.poles=[n(3),n(-3)],e.visible=!1,this.marker=e,this.scene.add(e)}medal(t,e){return e<=t.gold?"gold":e<=t.silver?"silver":e<=t.bronze?"bronze":"finished"}challenge(t){let e=this.ph.pos,i=this.trial;if(!i){this.marker.visible=!1;for(let c of this.trials){let h=c.pts[0],d=e.x-h.x,u=e.z-h.z,f=d*Math.sin(h.yaw)+u*Math.cos(h.yaw),p=Math.abs(d*Math.cos(h.yaw)-u*Math.sin(h.yaw)),_=c.f??0;c.f=f,p<c.hw+1&&_<0&&f>=0&&f<3&&this.ph.speed>1&&(this.trial={def:c,i:1,t:0},this.ui.toast(c.name,`Gold ${ur(c.gold)}. Follow the rings.`),this.audio.chime(1))}return}i.t+=t;let n=i.def.pts[i.i],r=e.x-n.x,a=e.z-n.z,o=Math.hypot(r,a),l=this.marker;if(l.visible=i.i<i.def.pts.length-1,i.i!==i.shown){i.shown=i.i,l.position.set(n.x,ue(n.x,n.z),n.z),l.rotation.y=n.yaw;let c=i.def.hw+.5;this.poles.forEach((h,d)=>{let u=(d?-1:1)*c,f=ue(n.x+Math.cos(n.yaw)*u,n.z-Math.sin(n.yaw)*u)-l.position.y;h[0].position.set(u,1.2+f,0),h[1].position.set(u,2+f,0)})}if(l.children[0].rotation.y+=t*1.6,l.children[0].position.y=3.1+Math.sin(vt.uTime.value*2.2)*.12,o<i.def.hw+2.6){if(i.i++,i.i>=i.def.pts.length){let c=Math.round(i.t*10)/10,h=this.save.trials[i.def.id],d=!h||c<h;d&&(this.save.trials[i.def.id]=c),this.store();let u=this.medal(i.def,c);this.ui.toast(`${ur(c)}${u==="finished"?"":`, ${u}`}`,d?`New best on ${i.def.name}`:`Best ${ur(h)}`,4200),this.audio.chime(3),this.trial=null}else this.audio.chime(0);return}(o>110||i.t>600)&&(this.ui.toast("Challenge left","Back to free driving.",1800),this.trial=null)}explore(t){let e=this.ph.pos,i=hn.find(n=>Math.hypot(n.x-e.x,n.z-e.z)<(n.camp?21:17));i&&!this.save.places.includes(i.id)&&(this.save.places.push(i.id),this.store(),this.ui.toast(i.name,`Found ${this.save.places.length} of ${hn.length} places`),this.audio.chime(2)),i?.camp&&Math.abs(this.ph.speed)<1&&this.ph.condition<100?(this.ph.condition=Math.min(100,this.ph.condition+t*16),this.repairing=!0,this.ph.condition===100&&this.ui.toast("Repaired","",1400)):this.repairing=!1,i?.camp&&Math.abs(this.ph.speed)<1&&(this.dirt.v=Math.max(.05,this.dirt.v-t*.06))}tick(t){let{ph:e,sky:i,weather:n,rig:r,car:a,save:o}=this,l=this.state==="playing",c=this.state!=="paused";this.frame++,c&&(vt.uTime.value+=t);let h=c?t:0;n.update(h,i.hour),e.env.wet=n.wet,e.env.water=n.water,e.env.rise=n.rise;let d=this.controls.read(t);if(c){e.update(t,d);let _=e.wear();_>1.6?(this.audio.impact(_),r.kick(ht(_/14))):e.thump>.3&&(this.audio.impact(e.thump*2.2),r.kick(e.thump*.12))}e.shown(this.pos,this.quat),a.pose({...e,pos:this.pos,q:this.quat,comY:e.comY,wheels:e.wheels,steer:e.steer,speed:e.speed,rpm:e.rpm,gearName:e.gearName},t),vt.uCar.value.copy(this.pos),l&&(this.dist+=Math.abs(e.speed)*t*(e.grounded?1:0)),this.state==="menu"?r.menu(t,this.pos):c&&r.update(t,e,this.pos,this.quat,a.eye);let u=r.cam;u.updateMatrixWorld(),vt.uCam.value.copy(u.position);let f=r.view===2&&this.state!=="menu";f!==this.wasIn&&(this.wasIn=f,a.inside(f)),i.update(h,n,this.pos,o.gfx.preset===0?6:2.5),this.water.u.uZenith.value.copy(i.u.uZen.value),this.water.u.uCarV.value=e.depth>.1?ht(Math.abs(e.speed)/6):0,vt.uFogBase.value=qe(vt.uFogBase.value||this.pos.y,this.pos.y-1.5,.5,t);let p=Math.max(i.night,n.kind==="foggy"&&n.mist>.015?.4:0,n.rain*.3);if(this.manual&&i.night>.5!==this.lampHour&&(this.manual=0),this.lampsNow=this.state==="menu"||o.lamps==="auto"&&!this.manual?p>.28:this.lamps,a.lights(this.lampsNow,e.brake>.05&&!(e.reverse&&e.brake<.05)||d.hand>.5&&l,e.reverse,Math.max(i.night,p*.6),t),this.beams.u.uA.value=this.beamsOn&&this.lampsNow&&!f?Math.min(.2,.018+vt.uMist.value*3.4)*i.night:0,this.beams.visible=this.beams.u.uA.value>.002,ih.uMud.value=this.dirt.update(h,e,n.rain),this.built.update(i.night),this.terrain.update(u),this.forest.update(u,this.pos,t),c&&(this.parts.wheels(t,e,[.45,.8,1.25][o.gfx.preset],n.rain),this.tracks.update(e),e.depth>.22&&Math.abs(e.speed)>2.5&&!this.wasWet&&(this.parts.splash(this.pos,e.v,e.level,26*[.5,1,1.6][o.gfx.preset]|0),this.audio.splash(ht(Math.abs(e.speed)/14))),this.wasWet=e.depth>.16),this.parts.flush(),this.air.update(n.rain,i.night,1-n.overcast,a.root.matrixWorld,e.v),l){this.challenge(t),this.explore(t),this.flip=e.upside&&e.v.length()<2?(this.flip??0)+t:0;let _=this.touch?"Tap reset":"Press R";this.ui.hint(this.flip>1.2?`${_} to put the car back on its wheels`:this.repairing?"Repairing":this.stuck(t)?`Stuck? ${_} to return to the trail`:e.depth>1.05?"Too deep. The engine is taking on water":e.condition<20&&!this.trial?"Damaged. Repair at a camp shown on the map":""),this.dist>o.best&&this.dist-(this.banked??0)>250&&(this.banked=this.dist,this.bank())}if(this.audio.ready&&this.state!=="paused"){let _=e.riv,g=f;this.audio.update(t,{ph:e,driving:l,inside:g,rain:n.rain,wind:n.wind,night:i.night,morning:i.morning,river:ht(1-(_.d-_.w)/70),overcast:n.overcast,forest:.35+.65*mo(this.pos.x,this.pos.z),high:ht((this.pos.y-50)/60)}),n.thunder&&setTimeout(()=>this.audio.thunder(.5+Math.random()*.5),n.thunder*1e3)}if(l){let _=e.Z,g=Qu(this.pos.x,this.pos.z),m=i.hour,x=e.wheels.find(b=>b.on);this.ui.update(t,{zone:$u[g].name,clock:`${String(m|0).padStart(2,"0")}:${String(m%1*60|0).padStart(2,"0")}`,surf:e.depth>.15?"Water":x?x.surf.wet>.6&&x.surf.kind<3?`Wet ${pd[x.surf.kind].toLowerCase()}`:pd[x.surf.kind]:"Airborne",lamps:this.lampsNow,heading:Math.atan2(_.x,-_.z),trial:this.trial&&{t:this.trial.t,i:this.trial.i,n:this.trial.def.pts.length-1,next:[this.trial.def.pts[this.trial.i].x,this.trial.def.pts[this.trial.i].z]}})}this.draw(t,f)}stuck(t){let e=this.controls.out,i=Math.abs(this.ph.speed)<.7&&Math.max(e.throttle,e.brake)>.5;return this.sk=i?(this.sk??0)+t:0,this.sk>3.5}draw(t,e){let{renderer:i,scene:n,sky:r,weather:a,reflect:o,ph:l}=this,c=this.rig.cam,h=i.shadowMap;i.info.reset(),r.light.castShadow&&(this.shadowDirty||this.frame%this.shadowEvery===0)&&(h.needsUpdate=!0,this.shadowDirty=!1),xt.on&&this.shadow.update(t,this.pos,c,this.car.root);let d=a.water>.3?1:0;o.pick(this.pos,c,l.riv,a.rise,d),this.hidden??=[this.water.mesh,this.tracks.mesh,this.parts.mesh,this.air.rain,this.air.drops,this.air.hits,this.air.motes,...this.forest.fields.map(_=>_.mesh),...xt.on?this.forest.sets.flatMap(_=>Object.values(_).flat()):[]],o.v&&this.state!=="paused"&&(h.needsUpdate&&(h.needsUpdate=!1,this.wantShadow=!0),o.render(n,c,this.hidden,c.aspect),this.wantShadow&&(h.needsUpdate=!0,this.wantShadow=!1)),this.post.grade(t,a.kind,r);let u=this.tmp.copy(vt.uSunDir.value).multiplyScalar(4e3).add(c.position).project(c),f=u.z<1&&Math.abs(u.x)<1.5&&Math.abs(u.y)<1.5;this.sun2.set(u.x*.5+.5,u.y*.5+.5);let p=r.s.sunI>.5?1:0;this.fade=Math.max(0,this.fade-t*1.9),this.lens=qe(this.lens??0,e?0:a.rain*.55,.6,t),this.post.render(n,c,{exposure:r.exposure,sun:f?this.sun2:null,rayK:p*(1-a.overcast)*ht(.35+vt.uMist.value*16)*.62,lens:this.save.gfx.preset?this.lens:0,fade:ht(this.fade)})}loop(t){if(xt.on){let n=this.save.gfx.fps??30,r=t-(this.prev??t-40);if(r<1e3/n-5)return;if(this.prev=t,this.tick(ht(r/1e3,.001,.07)),!document.hidden){let a=this.gov.trim;this.gov.phone(r,n)&&(this.gov.trim!==a&&this.forest.setTrim(this.gov.trim),this.size())}return}let e=t-(this.prev??t);if(this.prev=t,e<=0)return;this.tick(ht(e/1e3,.001,.07));let i=this.gov.k;!document.hidden&&this.gov.update(e,this.touch)!==i&&this.size()}};var xd=(s,t)=>{let e=document.getElementById("load");document.body.classList.add("loading"),e.querySelector(".bar").remove(),document.getElementById("loadText").textContent=s,console.error(t)},bm=document.getElementById("view"),la;try{la=new _h(bm)}catch(s){xd("This browser could not start WebGL 2. Try a current version of Chrome, Edge, Firefox or Safari.",s)}la&&(bm.addEventListener("webglcontextlost",s=>{s.preventDefault(),xd("The graphics driver stopped. Reload the page to carry on.","context lost")}),la.init().then(()=>{if(location.hash==="#test"){window.fd=la;return}la.renderer.setAnimationLoop(s=>la.loop(s))}).catch(s=>xd("Something went wrong while loading. Reload the page to try again.",s)));})();
