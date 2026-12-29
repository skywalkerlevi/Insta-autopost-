(()=>{var em=Object.defineProperty;var nm=(s,t)=>{for(var e in t)em(s,e,{get:t[e],enumerable:!0})};var Yd=0,Wh=1,Zd=2;var ks=1,$d=2,Ur=3,hs=0,dn=1,be=2,Gs=0,us=1,ei=2,Xh=3,qh=4,Jd=5;var Vs=100,Kd=101,Qd=102,jd=103,tf=104,ef=200,nf=201,sf=202,rf=203,Yh=204,Zh=205,af=206,of=207,lf=208,cf=209,hf=210,uf=211,df=212,ff=213,pf=214,Yo=0,Zo=1,$o=2,_r=3,Jo=4,Ko=5,Qo=6,jo=7,Al=0,mf=1,gf=2,Nn=0,$h=1,Jh=2,Kh=3,Qh=4,jh=5,tu=6,eu=7;var nu=300,Zi=301,ds=302,ka=303,Ga=304,Ti=1e3,bi=1001,tl=1002,Ne=1003,El=1004;var iu=1005;var Qe=1006,vf=1007;var Vn=1008;var _n=1009,su=1010,ru=1011,Fr=1012,Rl=1013,mi=1014,fn=1015,Rn=1016,Cl=1017,Pl=1018,Hs=1020,au=35902,ou=35899,lu=1021,cu=1022,Hn=1023,Ai=1026,Pi=1027,Or=1028,Il=1029,fs=1030,Ll=1031;var Dl=1033,Va=33776,Ha=33777,Wa=33778,Xa=33779,Nl=35840,Ul=35841,Fl=35842,Ol=35843,Bl=36196,zl=37492,kl=37496,Gl=37488,Vl=37489,qa=37490,Hl=37491,Wl=37808,Xl=37809,ql=37810,Yl=37811,Zl=37812,$l=37813,Jl=37814,Kl=37815,Ql=37816,jl=37817,tc=37818,ec=37819,nc=37820,ic=37821,sc=36492,rc=36494,ac=36495,oc=36283,lc=36284,Ya=36285,cc=36286;var da=2300,el=2301,Xo=2302,Lh=2303,Dh=2400,Nh=2401,Uh=2402;var xf=3200;var Za=0,_f=1,gi="",Ye="srgb",fa="srgb-linear",pa="linear",Me="srgb";var qo=7680;var yf=519,Mf=512,Sf=513,bf=514,hu=515,wf=516,Tf=517,uu=518,du=519,fu=35044,Ii=35048;var pu="300 es",Jn=2e3,yr=2001;function im(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var sm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sm.Float16Array=Float16Array);function rm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ma(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Af(){let s=ma("canvas");return s.style.display="block",s}var hd={},Mr=null;function ga(...s){let t="THREE."+s.shift();Mr?Mr("log",t,...s):console.log(t,...s)}function Ef(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Kt(...s){s=Ef(s);let t="THREE."+s.shift();if(Mr)Mr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Yt(...s){s=Ef(s);let t="THREE."+s.shift();if(Mr)Mr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Kn(...s){let t=s.join(" ");t in hd||(hd[t]=!0,Kt(...s))}function Rf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Cf={[Yo]:Yo,[$o]:Qo,[Jo]:Jo,[_r]:Ko,[Zo]:Zo,[Qo]:$o,[jo]:jo,[Ko]:_r},Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sh=Math.PI/180,va=180/Math.PI;function ps(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[s&255]+gn[s>>8&255]+gn[s>>16&255]+gn[s>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function le(s,t,e){return Math.max(t,Math.min(e,s))}function am(s,t){return(s%t+t)%t}function rh(s,t,e){return(1-e)*s+e*t}function hc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function uc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function If(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var ot=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==m){let g=l*u+c*f+h*m+d*x;g<0&&(u=-u,f=-f,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);p=Math.sin(p*_)/b,o=Math.sin(o*_)/b,l=l*p+u*o,c=c*p+f*o,h=h*p+m*o,d=d*p+x*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+m*o,d=d*p+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-o*f,t[e+2]=c*m+h*f+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ud.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ud.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ah.copy(this).projectOnVector(t),this.sub(ah)}reflect(t){return this.sub(ah.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ah=new L,ud=new We,ee=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],_=i[1],b=i[4],S=i[7],y=i[2],M=i[5],v=i[8];return r[0]=a*x+o*_+l*y,r[3]=a*g+o*b+l*M,r[6]=a*p+o*S+l*v,r[1]=c*x+h*_+d*y,r[4]=c*g+h*b+d*M,r[7]=c*p+h*S+d*v,r[2]=u*x+f*_+m*y,r[5]=u*g+f*b+m*M,r[8]=u*p+f*S+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=e*d+n*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=u*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oh.makeScale(t,e)),this}rotate(t){return Kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oh.makeRotation(-t)),this}translate(t,e){return Kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oh=new ee,dd=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fd=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function om(){let s={enabled:!0,workingColorSpace:fa,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Me&&(i.r=Hi(i.r),i.g=Hi(i.g),i.b=Hi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(i.r=xr(i.r),i.g=xr(i.g),i.b=xr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===gi?pa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[fa]:{primaries:t,whitePoint:n,transfer:pa,toXYZ:dd,fromXYZ:fd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:dd,fromXYZ:fd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),s}var fe=om();function Hi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function xr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var tr,nl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{tr===void 0&&(tr=ma("canvas")),tr.width=t.width,tr.height=t.height;let i=tr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=tr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ma("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Hi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hi(e[n]/255)*255):e[n]=Hi(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lm=0,Sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(lh(i[a].image)):r.push(lh(i[a]))}else r=lh(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function lh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?nl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var cm=0,ch=new L,hn=class s extends Ei{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=bi,i=bi,r=Qe,a=Vn,o=Hn,l=_n,c=s.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=ps(),this.name="",this.source=new Sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ch).x}get height(){return this.source.getSize(ch).y}get depth(){return this.source.getSize(ch).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ti:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ti:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=nu;hn.DEFAULT_ANISOTROPY=1;var xe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,S=(f+1)/2,y=(p+1)/2,M=(h+u)/4,v=(d+x)/4,w=(m+g)/4;return b>S&&b>y?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=M/n,r=v/n):S>y?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=M/i,r=w/i):y<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(y),n=v/r,i=w/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},il=class extends Ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new hn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Sr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ze=class extends il{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ds=class extends hn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sl=class extends hn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var re=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,c,h,d,u,f,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,d,u,f,m,x,g)}set(t,e,n,i,r,a,o,l,c,h,d,u,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/er.setFromMatrixColumn(t,0).length(),r=1/er.setFromMatrixColumn(t,1).length(),a=1/er.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,m=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u+x*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,m=o*h,x=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hm,t,um)}lookAt(t,e,n){let i=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),es.crossVectors(n,On),es.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),es.crossVectors(n,On)),es.normalize(),po.crossVectors(On,es),i[0]=es.x,i[4]=po.x,i[8]=On.x,i[1]=es.y,i[5]=po.y,i[9]=On.y,i[2]=es.z,i[6]=po.z,i[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],_=n[3],b=n[7],S=n[11],y=n[15],M=i[0],v=i[4],w=i[8],P=i[12],R=i[1],I=i[5],F=i[9],D=i[13],B=i[2],k=i[6],V=i[10],G=i[14],$=i[3],q=i[7],tt=i[11],H=i[15];return r[0]=a*M+o*R+l*B+c*$,r[4]=a*v+o*I+l*k+c*q,r[8]=a*w+o*F+l*V+c*tt,r[12]=a*P+o*D+l*G+c*H,r[1]=h*M+d*R+u*B+f*$,r[5]=h*v+d*I+u*k+f*q,r[9]=h*w+d*F+u*V+f*tt,r[13]=h*P+d*D+u*G+f*H,r[2]=m*M+x*R+g*B+p*$,r[6]=m*v+x*I+g*k+p*q,r[10]=m*w+x*F+g*V+p*tt,r[14]=m*P+x*D+g*G+p*H,r[3]=_*M+b*R+S*B+y*$,r[7]=_*v+b*I+S*k+y*q,r[11]=_*w+b*F+S*V+y*tt,r[15]=_*P+b*D+S*G+y*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15],_=l*f-c*u,b=o*f-c*d,S=o*u-l*d,y=a*f-c*h,M=a*u-l*h,v=a*d-o*h;return e*(x*_-g*b+p*S)-n*(m*_-g*y+p*M)+i*(m*b-x*y+p*v)-r*(m*S-x*M+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],_=e*o-n*a,b=e*l-i*a,S=e*c-r*a,y=n*l-i*o,M=n*c-r*o,v=i*c-r*l,w=h*x-d*m,P=h*g-u*m,R=h*p-f*m,I=d*g-u*x,F=d*p-f*x,D=u*p-f*g,B=_*D-b*F+S*I+y*R-M*P+v*w;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/B;return t[0]=(o*D-l*F+c*I)*k,t[1]=(i*F-n*D-r*I)*k,t[2]=(x*v-g*M+p*y)*k,t[3]=(u*M-d*v-f*y)*k,t[4]=(l*R-a*D-c*P)*k,t[5]=(e*D-i*R+r*P)*k,t[6]=(g*S-m*v-p*b)*k,t[7]=(h*v-u*S+f*b)*k,t[8]=(a*F-o*R+c*w)*k,t[9]=(n*R-e*F-r*w)*k,t[10]=(m*M-x*S+p*_)*k,t[11]=(d*S-h*M-f*_)*k,t[12]=(o*P-a*I-l*w)*k,t[13]=(e*I-n*P+i*w)*k,t[14]=(x*b-m*y-g*_)*k,t[15]=(h*y-d*b+u*_)*k,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,x=a*h,g=a*d,p=o*d,_=l*c,b=l*h,S=l*d,y=n.x,M=n.y,v=n.z;return i[0]=(1-(x+p))*y,i[1]=(f+S)*y,i[2]=(m-b)*y,i[3]=0,i[4]=(f-S)*M,i[5]=(1-(u+p))*M,i[6]=(g+_)*M,i[7]=0,i[8]=(m+b)*v,i[9]=(g-_)*v,i[10]=(1-(u+x))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=er.set(i[0],i[1],i[2]).length(),o=er.set(i[4],i[5],i[6]).length(),l=er.set(i[8],i[9],i[10]).length();r<0&&(a=-a),li.copy(this);let c=1/a,h=1/o,d=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=d,li.elements[9]*=d,li.elements[10]*=d,e.setFromRotationMatrix(li),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Jn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Jn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===yr)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Jn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Jn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===yr)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},er=new L,li=new re,hm=new L(0,0,0),um=new L(1,1,1),es=new L,po=new L,On=new L,pd=new re,md=new We,In=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return md.setFromEuler(this),this.setFromQuaternion(md,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dm=0,gd=new L,nr=new We,Bi=new re,mo=new L,ta=new L,fm=new L,pm=new We,vd=new L(1,0,0),xd=new L(0,1,0),_d=new L(0,0,1),yd={type:"added"},mm={type:"removed"},ir={type:"childadded",child:null},hh={type:"childremoved",child:null},uh=!0,dh=!0,un=class s extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new In,n=new We,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new re},normalMatrix:{value:new ee}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=uh,this.matrixWorldAutoUpdate=dh,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(vd,t)}rotateY(t){return this.rotateOnAxis(xd,t)}rotateZ(t){return this.rotateOnAxis(_d,t)}translateOnAxis(t,e){return gd.copy(t).applyQuaternion(this.quaternion),this.position.add(gd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vd,t)}translateY(t){return this.translateOnAxis(xd,t)}translateZ(t){return this.translateOnAxis(_d,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?mo.copy(t):mo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(ta,mo,this.up):Bi.lookAt(mo,ta,this.up),this.quaternion.setFromRotationMatrix(Bi),i&&(Bi.extractRotation(i.matrixWorld),nr.setFromRotationMatrix(Bi),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yd),ir.child=t,this.dispatchEvent(ir),ir.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mm),hh.child=t,this.dispatchEvent(hh),hh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yd),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,t,fm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,pm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dh=t}};un.DEFAULT_UP=new L(0,1,0);var Ce=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},gm={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function fh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=fe.workingColorSpace){if(t=am(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=fh(a,r,t+1/3),this.g=fh(a,r,t),this.b=fh(a,r,t-1/3)}return fe.colorSpaceToWorking(this,i),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=Lf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return fe.workingToColorSpace(vn.copy(this),t),Math.round(le(vn.r*255,0,255))*65536+Math.round(le(vn.g*255,0,255))*256+Math.round(le(vn.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(vn.copy(this),e);let n=vn.r,i=vn.g,r=vn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=Ye){fe.workingToColorSpace(vn.copy(this),t);let e=vn.r,n=vn.g,i=vn.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(Rs),ci.s===0&&(ci.h=Rs.h),Rs.s===0&&(Rs.h=ci.h);let n=rh(ci.h,Rs.h,e),i=rh(ci.s,Rs.s,e),r=rh(ci.l,Rs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Zt;Zt.NAMES=Lf;var di=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hi=new L,zi=new L,ph=new L,ki=new L,sr=new L,rr=new L,Md=new L,mh=new L,gh=new L,vh=new L,xh=new xe,_h=new xe,yh=new xe,wr=class s{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),hi.subVectors(t,e),i.cross(hi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){hi.subVectors(i,e),zi.subVectors(n,e),ph.subVectors(t,e);let a=hi.dot(hi),o=hi.dot(zi),l=hi.dot(ph),c=zi.dot(zi),h=zi.dot(ph),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return xh.setScalar(0),_h.setScalar(0),yh.setScalar(0),xh.fromBufferAttribute(t,e),_h.fromBufferAttribute(t,n),yh.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(xh,r.x),a.addScaledVector(_h,r.y),a.addScaledVector(yh,r.z),a}static isFrontFacing(t,e,n,i){return hi.subVectors(n,e),zi.subVectors(t,e),hi.cross(zi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),hi.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;sr.subVectors(i,n),rr.subVectors(r,n),mh.subVectors(t,n);let l=sr.dot(mh),c=rr.dot(mh);if(l<=0&&c<=0)return e.copy(n);gh.subVectors(t,i);let h=sr.dot(gh),d=rr.dot(gh);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(sr,a);vh.subVectors(t,r);let f=sr.dot(vh),m=rr.dot(vh);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(rr,o);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Md.subVectors(r,i),o=(d-h)/(d-h+(f-m)),e.copy(i).addScaledVector(Md,o);let p=1/(g+x+u);return a=x*p,o=u*p,e.copy(n).addScaledVector(sr,a).addScaledVector(rr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),go.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)),go.applyMatrix4(t.matrixWorld),this.union(go)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ea),vo.subVectors(this.max,ea),ar.subVectors(t.a,ea),or.subVectors(t.b,ea),lr.subVectors(t.c,ea),!Mh(vm,ar,or,lr,vo)))return!1;ns.subVectors(or,ar),is.subVectors(lr,or),Cs.subVectors(ar,lr);let e=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Cs.z,Cs.y,ns.z,0,-ns.x,is.z,0,-is.x,Cs.z,0,-Cs.x,-ns.y,ns.x,0,-is.y,is.x,0,-Cs.y,Cs.x,0];return Mh(e,ar,or,lr,vo)?(xo.crossVectors(ns,is),e=[xo.x,xo.y,xo.z],Mh(e,ar,or,lr,vo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gi=[new L,new L,new L,new L,new L,new L,new L,new L],ui=new L,go=new Qn,ar=new L,or=new L,lr=new L,ns=new L,is=new L,Cs=new L,ea=new L,vo=new L,xo=new L,Ps=new L,vm=[1,0,0,0,1,0,0,0,1];function Mh(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ps.fromArray(s,r);let o=i.x*Math.abs(Ps.x)+i.y*Math.abs(Ps.y)+i.z*Math.abs(Ps.z),l=t.dot(Ps),c=e.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ke=new L,_o=new ot,xm=0,De=class extends Ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fu,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=t!==void 0?uc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_o.fromBufferAttribute(this,e),_o.applyMatrix3(t),this.setXY(e,_o.x,_o.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):If(t,this.array)}};var Tr=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ar=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},_m=new Qn,na=new L,Sh=new L,fi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_m.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;na.subVectors(t,this.center);let e=na.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(na,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(na.copy(t.center).add(Sh)),this.expandByPoint(na.copy(t.center).sub(Sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ym=0,$n=new re,bh=new un,cr=new L,Bn=new Qn,ia=new Qn,Mi=new L,yo=new L,Mo=new L,ye=class s extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(im(t)?Ar:Tr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return bh.lookAt(t),bh.updateMatrix(),this.applyMatrix4(bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(yo.addVectors(this.boundingBox.min,Bn.min),Mo.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(yo),this.boundingBox.expandByPoint(Mo)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ia.setFromBufferAttribute(o),this.morphTargetsRelative?(yo.addVectors(Bn.min,ia.min),Mo.addVectors(Bn.max,ia.max),Bn.expandByPoint(yo),Bn.expandByPoint(Mo)):(Bn.expandByPoint(ia.min),Bn.expandByPoint(ia.max))}Bn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Mi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Mi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Mi.fromBufferAttribute(o,c),l&&(cr.fromBufferAttribute(t,c),Mi.add(cr)),i=Math.max(i,n.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new De(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new L,l[P]=new L;let h=new L,d=new L,u=new L,f=new ot,m=new ot,x=new ot,g=new L,p=new L;function _(P,R,I){c[P]=c[R]=c[I]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,I),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,R),x.fromBufferAttribute(r,I),d.sub(h),u.sub(h),m.sub(f),x.sub(f);let F=1/(m.x*x.y-x.x*m.y);isFinite(F)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(F),p.copy(u).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(F),o[P].add(g),o[R].add(g),o[I].add(g),l[P].add(p),l[R].add(p),l[I].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,R=b.length;P<R;++P){let I=b[P],F=I.start,D=I.count;for(let B=F,k=Math.min(t.count,F+D);B<k;B+=3)_(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let S=new L,y=new L,M=new L,v=new L;function w(P){M.fromBufferAttribute(i,P),v.copy(M);let R=o[P];S.copy(R),S.sub(M.multiplyScalar(M.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(v.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(v,S).normalize()),y.crossVectors(v,R);let F=y.dot(l[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,F)}for(let P=0,R=n.count;P<R;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,d=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mi.fromBufferAttribute(t,e),Mi.normalize(),t.setXYZ(e,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new De(u,h,d)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_a=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fu,this.updateRanges=[],this.version=0,this.uuid=ps()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Sd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Sd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Sd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ps()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Tn=new L,Er=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?uc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ga("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new De(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ga("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):If(t,this.data.array)}},wh=new L,Mm=new L,Sm=new ee,zn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=wh.subVectors(n,e).cross(Mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(wh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sm.getNormalMatrix(t),i=this.coplanarPoint(wh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bm=0,Ri=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=us,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yh,this.blendDst=Zh,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qo,this.stencilZFail=qo,this.stencilZPass=qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Rr=class extends Ri{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hr,sa=new L,ur=new L,dr=new L,fr=new ot,ra=new ot,Df=new re,So=new L,aa=new L,bo=new L,bd=new ot,Th=new ot,wd=new ot,ya=class extends un{constructor(t=new Rr){if(super(),this.isSprite=!0,this.type="Sprite",hr===void 0){hr=new ye;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _a(e,5);hr.setIndex([0,1,2,0,2,3]),hr.setAttribute("position",new Er(n,3,0,!1)),hr.setAttribute("uv",new Er(n,2,3,!1))}this.geometry=hr,this.material=t,this.center=new ot(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Yt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ur.setFromMatrixScale(this.matrixWorld),Df.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),dr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ur.multiplyScalar(-dr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;wo(So.set(-.5,-.5,0),dr,a,ur,i,r),wo(aa.set(.5,-.5,0),dr,a,ur,i,r),wo(bo.set(.5,.5,0),dr,a,ur,i,r),bd.set(0,0),Th.set(1,0),wd.set(1,1);let o=t.ray.intersectTriangle(So,aa,bo,!1,sa);if(o===null&&(wo(aa.set(-.5,.5,0),dr,a,ur,i,r),Th.set(0,1),o=t.ray.intersectTriangle(So,bo,aa,!1,sa),o===null))return;let l=t.ray.origin.distanceTo(sa);l<t.near||l>t.far||e.push({distance:l,point:sa.clone(),uv:wr.getInterpolation(sa,So,aa,bo,bd,Th,wd,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function wo(s,t,e,n,i,r){fr.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ra.x=r*fr.x-i*fr.y,ra.y=i*fr.x+r*fr.y):ra.copy(fr),s.copy(t),s.x+=ra.x,s.y+=ra.y,s.applyMatrix4(Df)}var Vi=new L,Ah=new L,To=new L,Ao=new L,rl=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ah.copy(t).add(e).multiplyScalar(.5),To.copy(e).sub(t).normalize(),Ao.copy(this.origin).sub(Ah);let r=t.distanceTo(e)*.5,a=-this.direction.dot(To),o=Ao.dot(this.direction),l=-Ao.dot(To),c=Ao.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ah).addScaledVector(To,u),f}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let n=Vi.dot(this.direction),i=Vi.dot(Vi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,m=e.x-a.x,x=e.y-a.y,g=e.z-a.z,p=n.x-a.x,_=n.y-a.y,b=n.z-a.z,S=Math.abs(l),y=Math.abs(c),M=Math.abs(h),v,w,P,R,I,F,D,B,k,V,G,$;if(S>=y&&S>=M?(P=l,F=d,k=m,$=p,l>=0?(v=c,w=h,R=u,I=f,D=x,B=g,V=_,G=b):(v=h,w=c,R=f,I=u,D=g,B=x,V=b,G=_)):y>=M?(P=c,F=u,k=x,$=_,c>=0?(v=h,w=l,R=f,I=d,D=g,B=m,V=b,G=p):(v=l,w=h,R=d,I=f,D=m,B=g,V=p,G=b)):(P=h,F=f,k=g,$=b,h>=0?(v=l,w=c,R=d,I=u,D=m,B=x,V=p,G=_):(v=c,w=l,R=u,I=d,D=x,B=m,V=_,G=p)),P===0)return null;let q=v/P,tt=w/P,H=1/P,lt=R-q*F,St=I-tt*F,Y=D-q*k,pt=B-tt*k,Q=V-q*$,rt=G-tt*$,E=Q*pt-rt*Y,U=lt*rt-St*Q,j=Y*St-pt*lt;if(i){if(E<0||U<0||j<0)return null}else if((E<0||U<0||j<0)&&(E>0||U>0||j>0))return null;let nt=E+U+j;if(nt===0)return null;let Et=H*(E*F+U*k+j*$);return(nt>0?Et<0:Et>0)?null:this.at(Et/nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rs=class extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Td=new re,Is=new rl,Eo=new fi,Ad=new L,Ro=new L,Co=new L,Po=new L,Ed=new L,Rd=new L,Cd=new L,Io=new ot,Lo=new ot,Do=new ot,Eh=new xe,No=new xe,Pd=new L,Uo=new L,jt=class extends un{constructor(t=new ye,e=new rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){No.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Eh.fromBufferAttribute(a[c],e),o?No.addScaledVector(Eh,d):No.addScaledVector(Eh.sub(n),d))}n.add(No)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(r),Is.copy(t.ray).recast(t.near),!(Eo.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Eo,Ad)===null||Is.origin.distanceToSquared(Ad)>(t.far-t.near)**2))&&(Td.copy(r).invert(),Is.copy(t.ray).applyMatrix4(Td),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Is)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let S=_,y=b;S<y;S+=3){let M=o.getX(S),v=o.getX(S+1),w=o.getX(S+2);i=Fo(this,p,t,n,c,h,d,M,v,w),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=o.getX(g),b=o.getX(g+1),S=o.getX(g+2);i=Fo(this,a,t,n,c,h,d,_,b,S),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=_,y=b;S<y;S+=3){let M=S,v=S+1,w=S+2;i=Fo(this,p,t,n,c,h,d,M,v,w),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=g,b=g+1,S=g+2;i=Fo(this,a,t,n,c,h,d,_,b,S),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function wm(s,t,e,n,i,r,a,o){let l;if(t.side===dn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===hs,o),l===null)return null;Uo.copy(o),Uo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Uo);return c<e.near||c>e.far?null:{distance:c,point:Uo.clone(),object:s}}function Fo(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Ro),s.getVertexAttribute("position",l,Co),s.getVertexAttribute("position",c,Po);let h=wm(s,t,e,n,Ro,Co,Po,Pd);if(h){let d=new L;wr.getBarycoord(Pd,Ro,Co,Po,d),i&&(s.getVertexAttribute("uv",o,Io),s.getVertexAttribute("uv",l,Lo),s.getVertexAttribute("uv",c,Do),h.uv=new ot().addScaledVector(Io,d.x).addScaledVector(Lo,d.y).addScaledVector(Do,d.z)),r&&(s.getVertexAttribute("uv1",o,Io),s.getVertexAttribute("uv1",l,Lo),s.getVertexAttribute("uv1",c,Do),h.uv1=new ot().addScaledVector(Io,d.x).addScaledVector(Lo,d.y).addScaledVector(Do,d.z)),a&&(s.getVertexAttribute("normal",o,Ed),s.getVertexAttribute("normal",l,Rd),s.getVertexAttribute("normal",c,Cd),h.normal=new L().addScaledVector(Ed,d.x).addScaledVector(Rd,d.y).addScaledVector(Cd,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};wr.getNormal(Ro,Co,Po,u.normal),h.face=u,h.barycoord=d}return h}var Wi=class extends hn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Ne,h=Ne,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class extends De{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},pr=new re,Id=new re,Oo=[],Ld=new Qn,Tm=new re,oa=new jt,la=new fi,Ma=class extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new An(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Tm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),Ld.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union(Ld)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),la.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(la)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(n),t.ray.intersectsSphere(la)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,pr),Id.multiplyMatrices(n,pr),oa.matrixWorld=Id,oa.raycast(t,Oo);for(let a=0,o=Oo.length;a<o;a++){let l=Oo[a];l.instanceId=r,l.object=this,e.push(l)}Oo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new An(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wi(new Float32Array(i*this.count),i,this.count,Or,fn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ls=new fi,Am=new ot(.5,.5),Bo=new L,jn=class{constructor(t=new zn,e=new zn,n=new zn,i=new zn,r=new zn,a=new zn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],_=r[12],b=r[13],S=r[14],y=r[15];if(i[0].setComponents(c-a,f-h,p-m,y-_).normalize(),i[1].setComponents(c+a,f+h,p+m,y+_).normalize(),i[2].setComponents(c+o,f+d,p+x,y+b).normalize(),i[3].setComponents(c-o,f-d,p-x,y-b).normalize(),n)i[4].setComponents(l,u,g,S).normalize(),i[5].setComponents(c-l,f-u,p-g,y-S).normalize();else if(i[4].setComponents(c-l,f-u,p-g,y-S).normalize(),e===Jn)i[5].setComponents(c+l,f+u,p+g,y+S).normalize();else if(e===yr)i[5].setComponents(l,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(t){Ls.center.set(0,0,0);let e=Am.distanceTo(t.center);return Ls.radius=.7071067811865476+e,Ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Bo.x=i.normal.x>0?t.max.x:t.min.x,Bo.y=i.normal.y>0?t.max.y:t.min.y,Bo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dd=new re,al=class s{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Dd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new jn),n[i].setFromProjectionMatrix(Dd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new jn),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Sa=class extends hn{constructor(t=[],e=Zi,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xi=class extends hn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qi=class extends hn{constructor(t,e,n=mi,i,r,a,o=Ne,l=Ne,c,h=Ai,d=1){if(h!==Ai&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ba=class extends qi{constructor(t,e=mi,n=Zi,i,r,a=Ne,o=Ne,l,c=Ai){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wa=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xn=class s extends ye{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2));function m(x,g,p,_,b,S,y,M,v,w,P){let R=S/v,I=y/w,F=S/2,D=y/2,B=M/2,k=v+1,V=w+1,G=0,$=0,q=new L;for(let tt=0;tt<V;tt++){let H=tt*I-D;for(let lt=0;lt<k;lt++){let St=lt*R-F;q[x]=St*_,q[g]=H*b,q[p]=B,c.push(q.x,q.y,q.z),q[x]=0,q[g]=0,q[p]=M>0?1:-1,h.push(q.x,q.y,q.z),d.push(lt/v),d.push(1-tt/w),G+=1}}for(let tt=0;tt<w;tt++)for(let H=0;H<v;H++){let lt=u+H+k*tt,St=u+H+k*(tt+1),Y=u+(H+1)+k*(tt+1),pt=u+(H+1)+k*tt;l.push(lt,St,pt),l.push(St,Y,pt),$+=6}o.addGroup(f,$,P),f+=$,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ln=class s extends ye{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,x=[],g=n/2,p=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(f,2));function _(){let S=new L,y=new L,M=0,v=(e-t)/n;for(let w=0;w<=r;w++){let P=[],R=w/r,I=R*(e-t)+t;for(let F=0;F<=i;F++){let D=F/i,B=D*l+o,k=Math.sin(B),V=Math.cos(B);y.x=I*k,y.y=-R*n+g,y.z=I*V,d.push(y.x,y.y,y.z),S.set(k,v,V).normalize(),u.push(S.x,S.y,S.z),f.push(D,1-R),P.push(m++)}x.push(P)}for(let w=0;w<i;w++)for(let P=0;P<r;P++){let R=x[P][w],I=x[P+1][w],F=x[P+1][w+1],D=x[P][w+1];(t>0||P!==0)&&(h.push(R,I,D),M+=3),(e>0||P!==r-1)&&(h.push(I,F,D),M+=3)}c.addGroup(p,M,0),p+=M}function b(S){let y=m,M=new ot,v=new L,w=0,P=S===!0?t:e,R=S===!0?1:-1;for(let F=1;F<=i;F++)d.push(0,g*R,0),u.push(0,R,0),f.push(.5,.5),m++;let I=m;for(let F=0;F<=i;F++){let B=F/i*l+o,k=Math.cos(B),V=Math.sin(B);v.x=P*V,v.y=g*R,v.z=P*k,d.push(v.x,v.y,v.z),u.push(0,R,0),M.x=k*.5+.5,M.y=V*.5*R+.5,f.push(M.x,M.y),m++}for(let F=0;F<i;F++){let D=y+F,B=I+F;S===!0?h.push(B,B+1,D):h.push(B+1,B,D),w+=3}c.addGroup(p,w,S===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],u=n[i+1]-h,f=(a-h)/u;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new ot:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,i=[],r=[],a=[],o=new L,l=new re;for(let f=0;f<=t;f++){let m=f/t;i[f]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(le(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(le(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Cr=class extends En{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ol=class extends Cr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mu(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,i(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Nd=new L,Ud=new L,Rh=new mu,Ch=new mu,Ph=new mu,Pr=class extends En{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Ud.subVectors(i[0],i[1]).add(i[0]),c=Ud);let d=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Nd.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Nd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Rh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,x,g),Ch.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,x,g),Ph.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Rh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ch.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Ph.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Rh.calc(l),Ch.calc(l),Ph.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Fd(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Em(s,t){let e=1-s;return e*e*t}function Rm(s,t){return 2*(1-s)*s*t}function Cm(s,t){return s*s*t}function ha(s,t,e,n){return Em(s,t)+Rm(s,e)+Cm(s,n)}function Pm(s,t){let e=1-s;return e*e*e*t}function Im(s,t){let e=1-s;return 3*e*e*s*t}function Lm(s,t){return 3*(1-s)*s*s*t}function Dm(s,t){return s*s*s*t}function ua(s,t,e,n,i){return Pm(s,t)+Im(s,e)+Lm(s,n)+Dm(s,i)}var Ta=class extends En{constructor(t=new ot,e=new ot,n=new ot,i=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ot){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ua(t,i.x,r.x,a.x,o.x),ua(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ll=class extends En{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ua(t,i.x,r.x,a.x,o.x),ua(t,i.y,r.y,a.y,o.y),ua(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Aa=class extends En{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cl=class extends En{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends En{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ha(t,i.x,r.x,a.x),ha(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends En{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ha(t,i.x,r.x,a.x),ha(t,i.y,r.y,a.y),ha(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Fd(o,l.x,c.x,h.x,d.x),Fd(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ot().fromArray(i))}return this}},hl=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:Pr,CubicBezierCurve:Ta,CubicBezierCurve3:ll,EllipseCurve:Cr,LineCurve:Aa,LineCurve3:cl,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:Ra,SplineCurve:Ca}),ul=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new hl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ns=class extends ul{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Aa(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Ea(this.currentPoint.clone(),new ot(t,e),new ot(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Ta(this.currentPoint.clone(),new ot(t,e),new ot(n,i),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ca(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Cr(t,e,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ti=class extends Ns{constructor(t){super(t),this.uuid=ps(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ns().fromJSON(i))}return this}};function Nm(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Nf(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=zm(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,d=l;for(let u=e;u<i;u+=e){let f=s[u],m=s[u+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Pa(r,a,e,o,l,c,0),a}function Nf(s,t,e,n,i){let r;if(i===Jm(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Od(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Od(a/n|0,s[a],s[a+1],r);return r&&Ir(r,r.next)&&(La(r),r=r.next),r}function Us(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ir(e,e.next)||Ge(e.prev,e,e.next)===0)){if(La(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Pa(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Wm(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Fm(s,n,i,r):Um(s)){t.push(l.i,s.i,c.i),La(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Om(Us(s),t),Pa(s,t,e,n,i,r,2)):a===2&&Bm(s,t,e,n,i,r):Pa(Us(s),t,e,n,i,r,1);break}}}function Um(s){let t=s.prev,e=s,n=s.next;if(Ge(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),d=Math.min(o,l,c),u=Math.max(i,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&ca(i,o,r,l,a,c,m.x,m.y)&&Ge(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Fm(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Ge(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,u=a.y,f=Math.min(o,l,c),m=Math.min(h,d,u),x=Math.max(o,l,c),g=Math.max(h,d,u),p=Fh(f,m,t,e,n),_=Fh(x,g,t,e,n),b=s.prevZ,S=s.nextZ;for(;b&&b.z>=p&&S&&S.z<=_;){if(b.x>=f&&b.x<=x&&b.y>=m&&b.y<=g&&b!==i&&b!==a&&ca(o,h,l,d,c,u,b.x,b.y)&&Ge(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=f&&S.x<=x&&S.y>=m&&S.y<=g&&S!==i&&S!==a&&ca(o,h,l,d,c,u,S.x,S.y)&&Ge(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=x&&b.y>=m&&b.y<=g&&b!==i&&b!==a&&ca(o,h,l,d,c,u,b.x,b.y)&&Ge(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=_;){if(S.x>=f&&S.x<=x&&S.y>=m&&S.y<=g&&S!==i&&S!==a&&ca(o,h,l,d,c,u,S.x,S.y)&&Ge(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Om(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Ir(n,i)&&Ff(n,e,e.next,i)&&Ia(n,i)&&Ia(i,n)&&(t.push(n.i,e.i,i.i),La(e),La(e.next),e=s=i),e=e.next}while(e!==s);return Us(e)}function Bm(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ym(a,o)){let l=Of(a,o);a=Us(a,a.next),l=Us(l,l.next),Pa(a,t,e,n,i,r,0),Pa(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function zm(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Nf(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(qm(c))}i.sort(km);for(let r=0;r<i.length;r++)e=Gm(i[r],e);return e}function km(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Gm(s,t){let e=Vm(s,t);if(!e)return t;let n=Of(e,s);return Us(n,n.next),Us(e,e.next)}function Vm(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Ir(s,e))return e;do{if(Ir(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Uf(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);Ia(e,s)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Hm(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Hm(s,t){return Ge(s.prev,s,t.prev)<0&&Ge(t.next,s,s.next)<0}function Wm(s,t,e,n){let i=s;do i.z===0&&(i.z=Fh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Xm(i)}function Xm(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function Fh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function qm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Uf(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function ca(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Uf(s,t,e,n,i,r,a,o)}function Ym(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Zm(s,t)&&(Ia(s,t)&&Ia(t,s)&&$m(s,t)&&(Ge(s.prev,s,t.prev)||Ge(s,t.prev,t))||Ir(s,t)&&Ge(s.prev,s,s.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ir(s,t){return s.x===t.x&&s.y===t.y}function Ff(s,t,e,n){let i=ko(Ge(s,t,e)),r=ko(Ge(s,t,n)),a=ko(Ge(e,n,s)),o=ko(Ge(e,n,t));return!!(i!==r&&a!==o||i===0&&zo(s,e,t)||r===0&&zo(s,n,t)||a===0&&zo(e,s,n)||o===0&&zo(e,t,n))}function zo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ko(s){return s>0?1:s<0?-1:0}function Zm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Ff(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ia(s,t){return Ge(s.prev,s,s.next)<0?Ge(s,t,s.next)>=0&&Ge(s,s.prev,t)>=0:Ge(s,t,s.prev)<0||Ge(s,s.next,t)<0}function $m(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Of(s,t){let e=Oh(s.i,s.x,s.y),n=Oh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Od(s,t,e,n){let i=Oh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function La(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Oh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jm(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Bh=class{static triangulate(t,e,n=2){return Nm(t,e,n)}},wi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Bd(t),zd(n,t);let a=t.length;e.forEach(Bd);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,zd(n,e[l]);let o=Bh.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Bd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function zd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Da=class s extends ye{constructor(t=new ti([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new te(i,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Km,b,S=!1,y,M,v,w;if(p){b=p.getSpacedPoints(h),S=!0,u=!1;let J=p.isCatmullRomCurve3?p.closed:!1;y=p.computeFrenetFrames(h,J),M=new L,v=new L,w=new L}u||(g=0,f=0,m=0,x=0);let P=o.extractPoints(c),R=P.shape,I=P.holes;!wi.isClockWise(R)&&(R=R.reverse());for(let J=0,mt=I.length;J<mt;J++){let ht=I[J];wi.isClockWise(ht)&&(I[J]=ht.reverse())}function D(J){let ht=10000000000000001e-36,Rt=J[0];for(let vt=1;vt<=J.length;vt++){let qt=vt%J.length,Ft=J[qt],ie=Ft.x-Rt.x,ce=Ft.y-Rt.y,me=ie*ie+ce*ce,O=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(Rt.x),Math.abs(Rt.y)),ze=ht*O*O;if(me<=ze){J.splice(qt,1),vt--;continue}Rt=Ft}}D(R),I.forEach(D);let B=I.length,k=R;for(let J=0;J<B;J++){let mt=I[J];R=R.concat(mt)}function V(J,mt,ht){return mt||Yt("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(mt,ht)}let G=R.length;function $(J,mt,ht){let Rt,vt,qt,Ft=J.x-mt.x,ie=J.y-mt.y,ce=ht.x-J.x,me=ht.y-J.y,O=Ft*Ft+ie*ie,ze=Ft*me-ie*ce;if(Math.abs(ze)>Number.EPSILON){let ae=Math.sqrt(O),Se=Math.sqrt(ce*ce+me*me),_t=mt.x-ie/ae,ke=mt.y+Ft/ae,Ht=ht.x-me/Se,$t=ht.y+ce/Se,C=((Ht-_t)*me-($t-ke)*ce)/(Ft*me-ie*ce);Rt=_t+Ft*C-J.x,vt=ke+ie*C-J.y;let T=Rt*Rt+vt*vt;if(T<=2)return new ot(Rt,vt);qt=Math.sqrt(T/2)}else{let ae=!1;Ft>Number.EPSILON?ce>Number.EPSILON&&(ae=!0):Ft<-Number.EPSILON?ce<-Number.EPSILON&&(ae=!0):Math.sign(ie)===Math.sign(me)&&(ae=!0),ae?(Rt=-ie,vt=Ft,qt=Math.sqrt(O)):(Rt=Ft,vt=ie,qt=Math.sqrt(O/2))}return new ot(Rt/qt,vt/qt)}let q=[];for(let J=0,mt=k.length,ht=mt-1,Rt=J+1;J<mt;J++,ht++,Rt++)ht===mt&&(ht=0),Rt===mt&&(Rt=0),q[J]=$(k[J],k[ht],k[Rt]);let tt=[],H,lt=q.concat();for(let J=0,mt=B;J<mt;J++){let ht=I[J];H=[];for(let Rt=0,vt=ht.length,qt=vt-1,Ft=Rt+1;Rt<vt;Rt++,qt++,Ft++)qt===vt&&(qt=0),Ft===vt&&(Ft=0),H[Rt]=$(ht[Rt],ht[qt],ht[Ft]);tt.push(H),lt=lt.concat(H)}let St;if(g===0)St=wi.triangulateShape(k,I);else{let J=[],mt=[];for(let ht=0;ht<g;ht++){let Rt=ht/g,vt=f*Math.cos(Rt*Math.PI/2),qt=m*Math.sin(Rt*Math.PI/2)+x;for(let Ft=0,ie=k.length;Ft<ie;Ft++){let ce=V(k[Ft],q[Ft],qt);U(ce.x,ce.y,-vt),Rt===0&&J.push(ce)}for(let Ft=0,ie=B;Ft<ie;Ft++){let ce=I[Ft];H=tt[Ft];let me=[];for(let O=0,ze=ce.length;O<ze;O++){let ae=V(ce[O],H[O],qt);U(ae.x,ae.y,-vt),Rt===0&&me.push(ae)}Rt===0&&mt.push(me)}}St=wi.triangulateShape(J,mt)}let Y=St.length,pt=m+x;for(let J=0;J<G;J++){let mt=u?V(R[J],lt[J],pt):R[J];S?(v.copy(y.normals[0]).multiplyScalar(mt.x),M.copy(y.binormals[0]).multiplyScalar(mt.y),w.copy(b[0]).add(v).add(M),U(w.x,w.y,w.z)):U(mt.x,mt.y,0)}for(let J=1;J<=h;J++)for(let mt=0;mt<G;mt++){let ht=u?V(R[mt],lt[mt],pt):R[mt];S?(v.copy(y.normals[J]).multiplyScalar(ht.x),M.copy(y.binormals[J]).multiplyScalar(ht.y),w.copy(b[J]).add(v).add(M),U(w.x,w.y,w.z)):U(ht.x,ht.y,d/h*J)}for(let J=g-1;J>=0;J--){let mt=J/g,ht=f*Math.cos(mt*Math.PI/2),Rt=m*Math.sin(mt*Math.PI/2)+x;for(let vt=0,qt=k.length;vt<qt;vt++){let Ft=V(k[vt],q[vt],Rt);U(Ft.x,Ft.y,d+ht)}for(let vt=0,qt=I.length;vt<qt;vt++){let Ft=I[vt];H=tt[vt];for(let ie=0,ce=Ft.length;ie<ce;ie++){let me=V(Ft[ie],H[ie],Rt);S?U(me.x,me.y+b[h-1].y,b[h-1].x+ht):U(me.x,me.y,d+ht)}}}Q(),rt();function Q(){let J=i.length/3;if(u){let mt=0,ht=G*mt;for(let Rt=0;Rt<Y;Rt++){let vt=St[Rt];j(vt[2]+ht,vt[1]+ht,vt[0]+ht)}mt=h+g*2,ht=G*mt;for(let Rt=0;Rt<Y;Rt++){let vt=St[Rt];j(vt[0]+ht,vt[1]+ht,vt[2]+ht)}}else{for(let mt=0;mt<Y;mt++){let ht=St[mt];j(ht[2],ht[1],ht[0])}for(let mt=0;mt<Y;mt++){let ht=St[mt];j(ht[0]+G*h,ht[1]+G*h,ht[2]+G*h)}}n.addGroup(J,i.length/3-J,0)}function rt(){let J=i.length/3,mt=0;E(k,mt),mt+=k.length;for(let ht=0,Rt=I.length;ht<Rt;ht++){let vt=I[ht];E(vt,mt),mt+=vt.length}n.addGroup(J,i.length/3-J,1)}function E(J,mt){let ht=J.length;for(;--ht>=0;){let Rt=ht,vt=ht-1;vt<0&&(vt=J.length-1);for(let qt=0,Ft=h+g*2;qt<Ft;qt++){let ie=G*qt,ce=G*(qt+1),me=mt+Rt+ie,O=mt+vt+ie,ze=mt+vt+ce,ae=mt+Rt+ce;nt(me,O,ze,ae)}}}function U(J,mt,ht){l.push(J),l.push(mt),l.push(ht)}function j(J,mt,ht){Et(J),Et(mt),Et(ht);let Rt=i.length/3,vt=_.generateTopUV(n,i,Rt-3,Rt-2,Rt-1);Dt(vt[0]),Dt(vt[1]),Dt(vt[2])}function nt(J,mt,ht,Rt){Et(J),Et(mt),Et(Rt),Et(mt),Et(ht),Et(Rt);let vt=i.length/3,qt=_.generateSideWallUV(n,i,vt-6,vt-3,vt-2,vt-1);Dt(qt[0]),Dt(qt[1]),Dt(qt[3]),Dt(qt[1]),Dt(qt[2]),Dt(qt[3])}function Et(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function Dt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Qm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new hl[i.type]().fromJSON(i)),new s(n,t.options)}},Km={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ot(r,a),new ot(o,l),new ot(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],m=t[i*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ot(a,1-l),new ot(c,1-d),new ot(u,1-m),new ot(x,1-p)]:[new ot(o,1-l),new ot(h,1-d),new ot(f,1-m),new ot(g,1-p)]}};function Qm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fs=class s extends ye{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=le(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new L,u=new ot,f=new L,m=new L,x=new L,g=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let _=0;_<=e;_++){let b=n+_*h*i,S=Math.sin(b),y=Math.cos(b);for(let M=0;M<=t.length-1;M++){d.x=t[M].x*S,d.y=t[M].y,d.z=t[M].x*y,a.push(d.x,d.y,d.z),u.x=_/e,u.y=M/(t.length-1),o.push(u.x,u.y);let v=l[3*M+0]*S,w=l[3*M+1],P=l[3*M+0]*y;c.push(v,w,P)}}for(let _=0;_<e;_++)for(let b=0;b<t.length-1;b++){let S=b+_*t.length,y=S,M=S+t.length,v=S+t.length+1,w=S+1;r.push(y,M,w),r.push(v,w,M)}this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("uv",new te(o,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var je=class s extends ye{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*u-a;for(let b=0;b<c;b++){let S=b*d-r;m.push(S,-_,0),x.push(0,0,1),g.push(b/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let b=_+c*p,S=_+c*(p+1),y=_+1+c*(p+1),M=_+1+c*p;f.push(b,S,M),f.push(S,y,M)}this.setIndex(f),this.setAttribute("position",new te(m,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Os=class s extends ye{constructor(t=new ti([new ot(0,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new te(i,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(a,2));function c(h){let d=i.length/3,u=h.extractPoints(e),f=u.shape,m=u.holes;wi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let _=m[g];wi.isClockWise(_)===!0&&(m[g]=_.reverse())}let x=wi.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let _=m[g];f=f.concat(_)}for(let g=0,p=f.length;g<p;g++){let _=f[g];i.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,p=x.length;g<p;g++){let _=x[g],b=_[0]+d,S=_[1]+d,y=_[2]+d;n.push(b,S,y),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return jm(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function jm(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var as=class s extends ye{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new L,u=new L,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let _=[],b=p/n,S=a+b*o,y=t*Math.cos(S),M=Math.sqrt(t*t-y*y),v=0;p===0&&a===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let P=w/e,R=i+P*r;d.x=-M*Math.cos(R),d.y=y,d.z=M*Math.sin(R),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(P+v,1-b),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let b=h[p][_+1],S=h[p][_],y=h[p+1][_],M=h[p+1][_+1];(p!==0||a>0)&&f.push(b,S,M),(p!==n-1||l<Math.PI)&&f.push(S,y,M)}this.setIndex(f),this.setAttribute("position",new te(m,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var pi=class s extends ye{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],u=new L,f=new L,m=new L;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let p=0;p<=i;p++){let _=p/i*r;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(p/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=i;g++){let p=(i+1)*x+g-1,_=(i+1)*(x-1)+g-1,b=(i+1)*(x-1)+g,S=(i+1)*x+g;l.push(p,_,S),l.push(_,b,S)}this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Lr=class s extends ye{constructor(t=new Ra(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new ot,h=new L,d=[],u=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(f,2));function x(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),_(),p()}function g(b){h=t.getPointAt(b/e,h);let S=a.normals[b],y=a.binormals[b];for(let M=0;M<=i;M++){let v=M/i*Math.PI*2,w=Math.sin(v),P=-Math.cos(v);l.x=P*S.x+w*y.x,l.y=P*S.y+w*y.y,l.z=P*S.z+w*y.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=e;b++)for(let S=1;S<=i;S++){let y=(i+1)*(b-1)+(S-1),M=(i+1)*b+(S-1),v=(i+1)*b+S,w=(i+1)*(b-1)+S;m.push(y,M,w),m.push(M,v,w)}}function _(){for(let b=0;b<=e;b++)for(let S=0;S<=i;S++)c.x=b/e,c.y=S/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new hl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ws(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(kd(i))i.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(kd(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function yn(s){let t={};for(let e=0;e<s.length;e++){let n=Ws(s[e]);for(let i in n)t[i]=n[i]}return t}function kd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function t0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function gu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Bf={clone:Ws,merge:yn},e0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ue=class extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e0,this.fragmentShader=n0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=t0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ot().fromArray(i.value);break;case"v3":this.uniforms[n].value=new L().fromArray(i.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(i.value);break;case"m4":this.uniforms[n].value=new re().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},dl=class extends Ue{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dn=class extends Ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Bs=class extends Dn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var kn=class extends Ri{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Al,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fl=class extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pl=class extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function mr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Go(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var os=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ml=class extends os{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nh:r=t,o=2*e-n;break;case Uh:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nh:a=t,l=2*n-e;break;case Uh:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,_=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,b=(-1-f)*g+(1.5+f)*x+.5*m,S=f*g-f*x;for(let y=0;y!==o;++y)r[y]=p*a[h+y]+_*a[c+y]+b*a[l+y]+S*a[d+y];return r}},gl=class extends os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},vl=class extends os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},xl=class extends os{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(i-e),x=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*m;return r}let u=o*2,f=t-1;for(let m=0;m!==o;++m){let x=a[c+m],g=a[l+m],p=f*u+m*2,_=d[p],b=d[p+1],S=t*u+m*2,y=h[S],M=h[S+1],v=s0(n,e,_,y,i);r[m]=zf(v,x,b,M,g)}return r}};function zf(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function i0(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function s0(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=zf(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=i0(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Gn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mr(e,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:mr(t.times,Array),values:mr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Go(t.settings)&&(n.settings={inTangents:mr(t.settings.inTangents,Array),outTangents:mr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case da:e=this.InterpolantFactoryMethodDiscrete;break;case el:e=this.InterpolantFactoryMethodLinear;break;case Xo:e=this.InterpolantFactoryMethodSmooth;break;case Lh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return da;case this.InterpolantFactoryMethodLinear:return el;case this.InterpolantFactoryMethodSmooth:return Xo;case this.InterpolantFactoryMethodBezier:return Lh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Go(this.settings)&&(Gd(this.settings.inTangents,t),Gd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Go(this.settings)&&(Vd(this.settings.inTangents,t),Vd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Yt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&rm(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Xo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let x=e[d+m];if(x!==e[u+m]||x!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Go(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Gd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Vd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=el;var ls=class extends Gn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=da;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends Gn{constructor(t,e,n,i){super(t,e,n,i)}};_l.prototype.ValueTypeName="color";var yl=class extends Gn{constructor(t,e,n,i){super(t,e,n,i)}};yl.prototype.ValueTypeName="number";var Ml=class extends os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)We.slerpFlat(r,0,a,c-o,a,c,l);return r}},Na=class extends Gn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ml(this.times,this.values,this.getValueSize(),t)}};Na.prototype.ValueTypeName="quaternion";Na.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Gn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=da;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends Gn{constructor(t,e,n,i){super(t,e,n,i)}};Sl.prototype.ValueTypeName="vector";var bl=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kf=new bl,wl=class{constructor(t){this.manager=t!==void 0?t:kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var zs=class extends un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ua=class extends zs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ih=new re,Hd=new L,Wd=new L,Dr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jn,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hd),Wd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Ih.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ih,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===yr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ih)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Vo=new L,Ho=new We,Si=new L,Fa=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Vo,Ho,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,Ho,Si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Vo,Ho,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,Ho,Si.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ss=new L,Xd=new ot,qd=new ot,nn=class extends Fa{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=va*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return va*2*Math.atan(Math.tan(sh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,Xd,qd),e.subVectors(qd,Xd)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sh*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zh=class extends Dr{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=va*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Oa=class extends zs{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new zh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},kh=class extends Dr{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},Ba=class extends zs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new kh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Yi=class extends Fa{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gh=class extends Dr{constructor(){super(new Yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},za=class extends zs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Gh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ci=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var gr=-90,vr=1,Nr=class extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new nn(gr,vr,t,e);i.layers=this.layers,this.add(i);let r=new nn(gr,vr,t,e);r.layers=this.layers,this.add(r);let a=new nn(gr,vr,t,e);a.layers=this.layers,this.add(a);let o=new nn(gr,vr,t,e);o.layers=this.layers,this.add(o);let l=new nn(gr,vr,t,e);l.layers=this.layers,this.add(l);let c=new nn(gr,vr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Tl=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var vu="\\[\\]\\.:\\/",r0=new RegExp("["+vu+"]","g"),xu="[^"+vu+"]",a0="[^"+vu.replace("\\.","")+"]",o0=/((?:WC+[\/:])*)/.source.replace("WC",xu),l0=/(WCOD+)?/.source.replace("WCOD",a0),c0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xu),h0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xu),u0=new RegExp("^"+o0+l0+c0+h0+"$"),d0=["material","materials","bones","map"],Wo=["__proto__","constructor","prototype"],Vh=class{constructor(t,e,n){let i=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(r0,"")}static parseTrackName(t){let e=u0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);d0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Wo.includes(n)||Wo.includes(e.objectIndex)||Wo.includes(i)||Wo.includes(r)){Yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Vh;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uy=new Float32Array(1);var Hh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function _u(s,t,e,n){let i=f0(n);switch(e){case lu:return s*t;case Or:return s*t/i.components*i.byteLength;case Il:return s*t/i.components*i.byteLength;case fs:return s*t*2/i.components*i.byteLength;case Ll:return s*t*2/i.components*i.byteLength;case cu:return s*t*3/i.components*i.byteLength;case Hn:return s*t*4/i.components*i.byteLength;case Dl:return s*t*4/i.components*i.byteLength;case Va:case Ha:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Wa:case Xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ul:case Ol:return Math.max(s,16)*Math.max(t,8)/4;case Nl:case Fl:return Math.max(s,8)*Math.max(t,8)/2;case Bl:case zl:case Gl:case Vl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case kl:case qa:case Hl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ql:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case $l:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case jl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case tc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ec:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case nc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ic:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case sc:case rc:case ac:return Math.ceil(s/4)*Math.ceil(t/4)*16;case oc:case lc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ya:case cc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function f0(s){switch(s){case _n:case su:return{byteLength:1,components:1};case Fr:case ru:case Rn:return{byteLength:2,components:1};case Cl:case Pl:return{byteLength:2,components:4};case mi:case Rl:case fn:return{byteLength:4,components:1};case au:case ou:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function lp(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function _0(s){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=s.HALF_FLOAT;else if(h instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=s.SHORT;else if(h instanceof Uint32Array)m=s.UNSIGNED_INT;else if(h instanceof Int32Array)m=s.INT;else if(h instanceof Int8Array)m=s.BYTE;else if(h instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,d);else{u.sort(i);let f=0;for(let m=1;m<u.length;m++){let x=u[f],g=u[m];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,u[f]=g)}u.length=f+1;for(let m=0,x=u.length;m<x;m++){let g=u[m];s.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M0=`#ifdef USE_ALPHAHASH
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
#endif`,S0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A0=`#ifdef USE_AOMAP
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
#endif`,E0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R0=`#ifdef USE_BATCHING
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
#endif`,C0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D0=`#ifdef USE_IRIDESCENCE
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
#endif`,N0=`#ifdef USE_BUMPMAP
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,H0=`#define PI 3.141592653589793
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
} // validated`,W0=`vec3 transformedNormal = objectNormal;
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
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$0="gl_FragColor = linearToOutputTexel( gl_FragColor );",J0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ag=`#ifdef USE_GRADIENTMAP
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
}`,og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ug=`#ifdef USE_ANISOTROPY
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
#endif`,dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gg=`PhysicalMaterial material;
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
#endif`,vg=`uniform sampler2D dfgLUT;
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
}`,xg=`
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
#endif`,_g=`#if defined( RE_IndirectDiffuse )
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
#endif`,yg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cg=`#if defined( USE_POINTS_UV )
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
#endif`,Pg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ng=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`#ifdef USE_MORPHTARGETS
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
#endif`,Fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vg=`#ifdef USE_NORMALMAP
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
#endif`,Hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sv=`float getShadowMask() {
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
}`,rv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,av=`#ifdef USE_SKINNING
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
#endif`,ov=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lv=`#ifdef USE_SKINNING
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
#endif`,cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fv=`#ifdef USE_TRANSMISSION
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
#endif`,pv=`#ifdef USE_TRANSMISSION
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_v=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yv=`uniform sampler2D t2D;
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sv=`uniform float backgroundBlurriness;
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tv=`#include <common>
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
}`,Av=`#if DEPTH_PACKING == 3200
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
}`,Ev=`#define DISTANCE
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
}`,Rv=`#define DISTANCE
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iv=`uniform float scale;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Dv=`#include <common>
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Uv=`#define LAMBERT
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
}`,Fv=`#define LAMBERT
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
}`,Ov=`#define MATCAP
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
}`,Bv=`#define MATCAP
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
}`,zv=`#define NORMAL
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
}`,kv=`#define NORMAL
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
}`,Gv=`#define PHONG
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
}`,Vv=`#define PHONG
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
}`,Hv=`#define STANDARD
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
}`,Wv=`#define STANDARD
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
}`,Xv=`#define TOON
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
}`,qv=`#define TOON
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
}`,Yv=`uniform float size;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,$v=`#include <common>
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
}`,Jv=`uniform vec3 color;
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
}`,Kv=`uniform float rotation;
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
}`,Qv=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:y0,alphahash_pars_fragment:M0,alphamap_fragment:S0,alphamap_pars_fragment:b0,alphatest_fragment:w0,alphatest_pars_fragment:T0,aomap_fragment:A0,aomap_pars_fragment:E0,batching_pars_vertex:R0,batching_vertex:C0,begin_vertex:P0,beginnormal_vertex:I0,bsdfs:L0,iridescence_fragment:D0,bumpmap_pars_fragment:N0,clipping_planes_fragment:U0,clipping_planes_pars_fragment:F0,clipping_planes_pars_vertex:O0,clipping_planes_vertex:B0,color_fragment:z0,color_pars_fragment:k0,color_pars_vertex:G0,color_vertex:V0,common:H0,defaultnormal_vertex:W0,displacementmap_pars_vertex:X0,displacementmap_vertex:q0,emissivemap_fragment:Y0,emissivemap_pars_fragment:Z0,colorspace_fragment:$0,colorspace_pars_fragment:J0,envmap_fragment:K0,envmap_common_pars_fragment:Q0,envmap_pars_fragment:j0,envmap_pars_vertex:tg,envmap_physical_pars_fragment:ug,envmap_vertex:eg,fog_vertex:ng,fog_pars_vertex:ig,fog_fragment:sg,fog_pars_fragment:rg,gradientmap_pars_fragment:ag,lightmap_pars_fragment:og,lights_lambert_fragment:lg,lights_lambert_pars_fragment:cg,lights_pars_begin:hg,lights_toon_fragment:dg,lights_toon_pars_fragment:fg,lights_phong_fragment:pg,lights_phong_pars_fragment:mg,lights_physical_fragment:gg,lights_physical_pars_fragment:vg,lights_fragment_begin:xg,lights_fragment_maps:_g,lights_fragment_end:yg,lightprobes_pars_fragment:Mg,logdepthbuf_fragment:Sg,logdepthbuf_pars_fragment:bg,logdepthbuf_pars_vertex:wg,logdepthbuf_vertex:Tg,map_fragment:Ag,map_pars_fragment:Eg,map_particle_fragment:Rg,map_particle_pars_fragment:Cg,metalnessmap_fragment:Pg,metalnessmap_pars_fragment:Ig,morphinstance_vertex:Lg,morphcolor_vertex:Dg,morphnormal_vertex:Ng,morphtarget_pars_vertex:Ug,morphtarget_vertex:Fg,normal_fragment_begin:Og,normal_fragment_maps:Bg,normal_pars_fragment:zg,normal_pars_vertex:kg,normal_vertex:Gg,normalmap_pars_fragment:Vg,clearcoat_normal_fragment_begin:Hg,clearcoat_normal_fragment_maps:Wg,clearcoat_pars_fragment:Xg,iridescence_pars_fragment:qg,opaque_fragment:Yg,packing:Zg,premultiplied_alpha_fragment:$g,project_vertex:Jg,dithering_fragment:Kg,dithering_pars_fragment:Qg,roughnessmap_fragment:jg,roughnessmap_pars_fragment:tv,shadowmap_pars_fragment:ev,shadowmap_pars_vertex:nv,shadowmap_vertex:iv,shadowmask_pars_fragment:sv,skinbase_vertex:rv,skinning_pars_vertex:av,skinning_vertex:ov,skinnormal_vertex:lv,specularmap_fragment:cv,specularmap_pars_fragment:hv,tonemapping_fragment:uv,tonemapping_pars_fragment:dv,transmission_fragment:fv,transmission_pars_fragment:pv,uv_pars_fragment:mv,uv_pars_vertex:gv,uv_vertex:vv,worldpos_vertex:xv,background_vert:_v,background_frag:yv,backgroundCube_vert:Mv,backgroundCube_frag:Sv,cube_vert:bv,cube_frag:wv,depth_vert:Tv,depth_frag:Av,distance_vert:Ev,distance_frag:Rv,equirect_vert:Cv,equirect_frag:Pv,linedashed_vert:Iv,linedashed_frag:Lv,meshbasic_vert:Dv,meshbasic_frag:Nv,meshlambert_vert:Uv,meshlambert_frag:Fv,meshmatcap_vert:Ov,meshmatcap_frag:Bv,meshnormal_vert:zv,meshnormal_frag:kv,meshphong_vert:Gv,meshphong_frag:Vv,meshphysical_vert:Hv,meshphysical_frag:Wv,meshtoon_vert:Xv,meshtoon_frag:qv,points_vert:Yv,points_frag:Zv,shadow_vert:$v,shadow_frag:Jv,sprite_vert:Kv,sprite_frag:Qv},Ka=class extends Ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Sa(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new xn(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Gs});r.uniforms.tEquirect.value=e;let a=new jt(i,r),o=e.minFilter;return e.minFilter===Vn&&(e.minFilter=Qe),new Nr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},pc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Nr(1,10,null),this._boxMesh=new jt(new xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Zi||t.mapping===ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function mc(s,t,e){return new Ka(s,{minFilter:Vn,generateMipmaps:t,type:Rn,colorSpace:fa,depthBuffer:e})}function kr(s,t,e){return new Ue({name:s,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:dn,blending:Gs,depthTest:!1,depthWrite:!1})}function Gf(s){return kr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vf(s){return kr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var jv=256,Hf=256,tx=512,Su=class{constructor(t){this._cubeMapGenerator=new pc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(hc(6/r),16),jv),o=Math.min(2*a,Hf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=mc(a,!1,!1),n.texture.minFilter=Qe);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ex());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Zi||t.mapping===ds?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(hc(i),Hf),tx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ex(){return kr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var It={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Di={basic:{uniforms:yn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:yn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:yn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:yn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:yn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:yn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:yn([It.points,It.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:yn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:yn([It.common,It.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:yn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:yn([It.sprite,It.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:yn([It.common,It.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:yn([It.lights,It.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Di.physical={uniforms:yn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var dc={r:0,b:0,g:0},nx=new re,cp=new ee;cp.set(-1,0,0,0,1,0,0,0,1);function ix(s,t,e,n,i,r){let a=new Zt(0),o=i===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,m=null;function x(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let v=M.mapping;(v===Zi||v===ds||v===ka||v===Ga)&&y.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(y):M=t.get(M)}return M}function g(y){let M=y.background,v=f.get(y);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(y,v));let w=y.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==w){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new Su(s)),v.renderTarget=m.fromTexture(M,w,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=w}return v.renderTarget.texture}function p(y){let M=!1,v=x(y);v===null?b(a,o):v&&v.isColor&&(b(v,1),M=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(y,M){let v=x(M);v&&v.isCubeTexture?(c===void 0&&(c=new jt(new xn(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:Ws(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(nx.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cp),c.material.toneMapped=fe.getTransfer(v.colorSpace)!==Me,(h!==v||d!==v.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new jt(new je(2,2),new Ue({name:"BackgroundMaterial",uniforms:Ws(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=fe.getTransfer(v.colorSpace)!==Me,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function b(y,M){y.getRGB(dc,gu(s)),e.buffers.color.setClear(dc.r,dc.g,dc.b,M,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),o=M,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,b(a,o)},render:p,addToRenderList:_,dispose:S}}function sx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(I,F,D,B,k){let V=!1,G=d(I,B,D,F);r!==G&&(r=G,c(r.object)),V=f(I,B,D,k),V&&m(I,B,D,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,S(I,F,D,B),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function d(I,F,D,B){let k=B.wireframe===!0,V=n[F.id];V===void 0&&(V={},n[F.id]=V);let G=I.isInstancedMesh===!0?I.id:0,$=V[G];$===void 0&&($={},V[G]=$);let q=$[D.id];q===void 0&&(q={},$[D.id]=q);let tt=q[k];return tt===void 0&&(tt=u(l()),q[k]=tt),tt}function u(I){let F=[],D=[],B=[];for(let k=0;k<e;k++)F[k]=0,D[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:B,object:I,attributes:{},index:null}}function f(I,F,D,B){let k=r.attributes,V=F.attributes,G=0,$=D.getAttributes();for(let q in $)if($[q].location>=0){let H=k[q],lt=V[q];if(lt===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(lt=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(lt=I.instanceColor)),H===void 0||H.attribute!==lt||lt&&H.data!==lt.data)return!0;G++}return r.attributesNum!==G||r.index!==B}function m(I,F,D,B){let k={},V=F.attributes,G=0,$=D.getAttributes();for(let q in $)if($[q].location>=0){let H=V[q];H===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(H=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(H=I.instanceColor));let lt={};lt.attribute=H,H&&H.data&&(lt.data=H.data),k[q]=lt,G++}r.attributes=k,r.attributesNum=G,r.index=B}function x(){let I=r.newAttributes;for(let F=0,D=I.length;F<D;F++)I[F]=0}function g(I){p(I,0)}function p(I,F){let D=r.newAttributes,B=r.enabledAttributes,k=r.attributeDivisors;D[I]=1,B[I]===0&&(s.enableVertexAttribArray(I),B[I]=1),k[I]!==F&&(s.vertexAttribDivisor(I,F),k[I]=F)}function _(){let I=r.newAttributes,F=r.enabledAttributes;for(let D=0,B=F.length;D<B;D++)F[D]!==I[D]&&(s.disableVertexAttribArray(D),F[D]=0)}function b(I,F,D,B,k,V,G){G===!0?s.vertexAttribIPointer(I,F,D,k,V):s.vertexAttribPointer(I,F,D,B,k,V)}function S(I,F,D,B){x();let k=B.attributes,V=D.getAttributes(),G=F.defaultAttributeValues;for(let $ in V){let q=V[$];if(q.location>=0){let tt=k[$];if(tt===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor)),tt!==void 0){let H=tt.normalized,lt=tt.itemSize,St=t.get(tt);if(St===void 0)continue;let Y=St.buffer,pt=St.type,Q=St.bytesPerElement,rt=pt===s.INT||pt===s.UNSIGNED_INT||tt.gpuType===Rl;if(tt.isInterleavedBufferAttribute){let E=tt.data,U=E.isInterleavedBuffer===!0?E.stride:E.itemSize,j=tt.offset;if(E.isInstancedInterleavedBuffer||E.isInstancedBufferAttribute){for(let nt=0;nt<q.locationSize;nt++)p(q.location+nt,E.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=E.meshPerAttribute*E.count)}else for(let nt=0;nt<q.locationSize;nt++)g(q.location+nt);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let nt=0;nt<q.locationSize;nt++)b(q.location+nt,lt/q.locationSize,pt,H,U*Q,(j+lt/q.locationSize*nt)*Q,rt)}else{if(tt.isInstancedBufferAttribute){for(let E=0;E<q.locationSize;E++)p(q.location+E,tt.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let E=0;E<q.locationSize;E++)g(q.location+E);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let E=0;E<q.locationSize;E++)b(q.location+E,lt/q.locationSize,pt,H,lt*Q,lt/q.locationSize*E*Q,rt)}}else if(G!==void 0){let H=G[$];if(H!==void 0)switch(H.length){case 2:s.vertexAttrib2fv(q.location,H);break;case 3:s.vertexAttrib3fv(q.location,H);break;case 4:s.vertexAttrib4fv(q.location,H);break;default:s.vertexAttrib1fv(q.location,H)}}}}_()}function y(){P();for(let I in n){let F=n[I];for(let D in F){let B=F[D];for(let k in B){let V=B[k];for(let G in V)h(V[G].object),delete V[G];delete B[k]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;let F=n[I.id];for(let D in F){let B=F[D];for(let k in B){let V=B[k];for(let G in V)h(V[G].object),delete V[G];delete B[k]}}delete n[I.id]}function v(I){for(let F in n){let D=n[F];for(let B in D){let k=D[B];if(k[I.id]===void 0)continue;let V=k[I.id];for(let G in V)h(V[G].object),delete V[G];delete k[I.id]}}}function w(I){for(let F in n){let D=n[F],B=I.isInstancedMesh===!0?I.id:0,k=D[B];if(k!==void 0){for(let V in k){let G=k[V];for(let $ in G)h(G[$].object),delete G[$];delete k[V]}delete D[B],Object.keys(D).length===0&&delete n[F]}}}function P(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:y,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function rx(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ax(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==Hn&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let w=v===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==_n&&v!==fn&&!w&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:S,maxSamples:y,samples:M}}function ox(s){let t=this,e=null,n=0,i=!1,r=!1,a=new zn,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=s.get(d);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,b=_*4,S=p.clippingState||null;l.value=S,S=h(m,u,b,f);for(let y=0;y!==b;++y)S[y]=e[y];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,S=f;b!==x;++b,S+=4)a.copy(d[b]).applyMatrix4(_,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Wf=256,lx=3,cx=20,hp=256,up=16,hx=3,ux=new L,dx=new Zt,zr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=ux}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(dx));let g=new Nr(n,i,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Wf,hc(t))}_fromTexture(t,e){t.mapping===Zi||t.mapping===ds?this._setSize(t.image.length===0?Wf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=mc(t,!1,!1),n=Math.log2(t)-lx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fx(),this._integrationMaterial=px());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/up);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-hx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(hp*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=mx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function fx(){return kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hp}u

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
	`)}function px(){return kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:up}},`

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
	`)}function mx(){return kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cx}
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
	`)}function gx(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ka||f===Ga)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new Ka(m.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===ka||f===Ga,x=f===Zi||f===ds;if(m||x){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new zr(s)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return m&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new zr(s)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===ka?u.mapping=Zi:f===Ga&&(u.mapping=ds),u}function l(u){let f=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function vx(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Kn("WebGLRenderer: "+n+" extension not supported."),i}}}function xx(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let g in x)t.update(x[g],s.ARRAY_BUFFER)}function d(m){let x=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let _=x!==null?x.count:g.count-1,b=g.count>=65535?Ar:Tr,S=new b(Math.ceil(_/3)*6,1),y=S.array;if(x!==null){let v=x.array;p=x.version;for(let w=0,P=0;w<_;w+=3){let R=v[w+0],I=v[w+1],F=v[w+2];y[P++]=R,y[P++]=I,y[P++]=I,y[P++]=F,y[P++]=F,y[P++]=R}}else{p=g.version;for(let v=0,w=0;v<_;v+=3){let P=v+0,R=v+1,I=v+2;y[w++]=P,y[w++]=R,y[w++]=R,y[w++]=I,y[w++]=I,y[w++]=P}}S.version=p;let M=r.get(m);M&&t.remove(M),r.set(m,S)}function u(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in i){let x=i[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function _x(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function yx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Mx(s,t,e){let n=new WeakMap,i=new xe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let P=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let S=o.attributes.position.count*b,y=1;S>t.maxTextureSize&&(y=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let M=new Float32Array(S*y*4*d),v=new Ds(M,S,y,d);v.type=fn,v.needsUpdate=!0;let w=b*4;for(let R=0;R<d;R++){let I=g[R],F=p[R],D=_[R],B=S*y*4*R;for(let k=0;k<I.count;k++){let V=k*w;f===!0&&(i.fromBufferAttribute(I,k),M[B+V+0]=i.x,M[B+V+1]=i.y,M[B+V+2]=i.z,M[B+V+3]=0),m===!0&&(i.fromBufferAttribute(F,k),M[B+V+4]=i.x,M[B+V+5]=i.y,M[B+V+6]=i.z,M[B+V+7]=0),x===!0&&(i.fromBufferAttribute(D,k),M[B+V+8]=i.x,M[B+V+9]=i.y,M[B+V+10]=i.z,M[B+V+11]=D.itemSize===4?i.w:1)}}u={count:d,texture:v,size:new ot(S,y)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Sx(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var bx={[$h]:"LINEAR_TONE_MAPPING",[Jh]:"REINHARD_TONE_MAPPING",[Kh]:"CINEON_TONE_MAPPING",[Qh]:"ACES_FILMIC_TONE_MAPPING",[tu]:"AGX_TONE_MAPPING",[eu]:"NEUTRAL_TONE_MAPPING",[jh]:"CUSTOM_TONE_MAPPING"};function wx(s,t,e,n,i,r){let a=new Ze(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ye;h.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new te([0,2,0,0,2,0],2));let d=new dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new jt(h,d),f=new Yi(-1,1,1,-1,0,1),m=null,x=null,g=!1,p,_=null,b=[],S=!1,y=performance.now();this.setSize=function(M,v){a.setSize(M,v),o!==null&&o.setSize(M,v),l!==null&&l.setSize(M,v);for(let w=0;w<b.length;w++){let P=b[w];P.setSize&&P.setSize(M,v)}},this.setEffects=function(M){b=M,S=b.length>0&&b[0].isRenderPass===!0;let v=a.width,w=a.height;b.length>0&&o===null&&(o=new Ze(v,w,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new Ze(v,w,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let P=i===!0&&b.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new qi(v,w),r===!0&&(c.format=Pi,c.type=Hs)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<b.length;R++){let I=b[R];I.setSize&&I.setSize(v,w),P&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(M,v){if(g||M.toneMapping===Nn&&b.length===0)return!1;if(_=v,v!==null){let w=v.width,P=v.height;(a.width!==w||a.height!==P)&&this.setSize(w,P)}return S===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=Nn,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=p,g=!0;let v=performance.now(),w=(v-y)/1e3;y=v;let P=a,R=o;for(let I=0;I<b.length;I++){let F=b[I];F.enabled!==!1&&(F.render(M,R,P,w),F.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(m!==M.outputColorSpace||x!==M.toneMapping){m=M.outputColorSpace,x=M.toneMapping,d.defines={},fe.getTransfer(m)===Me&&(d.defines.SRGB_TRANSFER="");let I=bx[x];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(_),M.render(u,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var dp=new hn,fp=new qi(1,1),pp=new ba(1),mp=new Ds,gp=new sl,vp=new Sa,Xf=[],qf=[],Yf=new Float32Array(16),Zf=new Float32Array(9),$f=new Float32Array(4);function Gr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Xf[i];if(r===void 0&&(r=new Float32Array(i),Xf[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function sn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function rn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function vc(s,t){let e=qf[t];e===void 0&&(e=new Int32Array(t),qf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Tx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Ax(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;s.uniform2fv(this.addr,t),rn(e,t)}}function Ex(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;s.uniform3fv(this.addr,t),rn(e,t)}}function Rx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;s.uniform4fv(this.addr,t),rn(e,t)}}function Cx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;$f.set(n),s.uniformMatrix2fv(this.addr,!1,$f),rn(e,n)}}function Px(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Zf.set(n),s.uniformMatrix3fv(this.addr,!1,Zf),rn(e,n)}}function Ix(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Yf.set(n),s.uniformMatrix4fv(this.addr,!1,Yf),rn(e,n)}}function Lx(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Dx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;s.uniform2iv(this.addr,t),rn(e,t)}}function Nx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;s.uniform3iv(this.addr,t),rn(e,t)}}function Ux(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;s.uniform4iv(this.addr,t),rn(e,t)}}function Fx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ox(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;s.uniform2uiv(this.addr,t),rn(e,t)}}function Bx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;s.uniform3uiv(this.addr,t),rn(e,t)}}function zx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;s.uniform4uiv(this.addr,t),rn(e,t)}}function xc(s){return s.version===0&&(s.compareFunction=du,s.needsUpdate=!0),s}function kx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=xc(fp):r=dp,e.setTexture2D(t||r,i)}function Gx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||gp,i)}function Vx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=xc(pp):r=vp,e.setTextureCube(t||r,i)}function Hx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||mp,i)}function Wx(s){switch(s){case 5126:return Tx;case 35664:return Ax;case 35665:return Ex;case 35666:return Rx;case 35674:return Cx;case 35675:return Px;case 35676:return Ix;case 5124:case 35670:return Lx;case 35667:case 35671:return Dx;case 35668:case 35672:return Nx;case 35669:case 35673:return Ux;case 5125:return Fx;case 36294:return Ox;case 36295:return Bx;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Hx}}function Xx(s,t){s.uniform1fv(this.addr,t)}function qx(s,t){let e=Gr(t,this.size,2);s.uniform2fv(this.addr,e)}function Yx(s,t){let e=Gr(t,this.size,3);s.uniform3fv(this.addr,e)}function Zx(s,t){let e=Gr(t,this.size,4);s.uniform4fv(this.addr,e)}function $x(s,t){let e=Gr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Jx(s,t){let e=Gr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Kx(s,t){let e=Gr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Qx(s,t){s.uniform1iv(this.addr,t)}function jx(s,t){s.uniform2iv(this.addr,t)}function t_(s,t){s.uniform3iv(this.addr,t)}function e_(s,t){s.uniform4iv(this.addr,t)}function n_(s,t){s.uniform1uiv(this.addr,t)}function i_(s,t){s.uniform2uiv(this.addr,t)}function s_(s,t){s.uniform3uiv(this.addr,t)}function r_(s,t){s.uniform4uiv(this.addr,t)}function a_(s,t,e){let n=this.cache,i=t.length,r=vc(e,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=xc(fp):a=dp;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function o_(s,t,e){let n=this.cache,i=t.length,r=vc(e,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||gp,r[a])}function l_(s,t,e){let n=this.cache,i=t.length,r=vc(e,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=xc(pp):a=vp;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function c_(s,t,e){let n=this.cache,i=t.length,r=vc(e,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||mp,r[a])}function h_(s){switch(s){case 5126:return Xx;case 35664:return qx;case 35665:return Yx;case 35666:return Zx;case 35674:return $x;case 35675:return Jx;case 35676:return Kx;case 5124:case 35670:return Qx;case 35667:case 35671:return jx;case 35668:case 35672:return t_;case 35669:case 35673:return e_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}var bu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wx(e.type)}},wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=h_(e.type)}},Tu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},yu=/(\w+)(\])?(\[|\.)?/g;function Jf(s,t){s.seq.push(t),s.map[t.id]=t}function u_(s,t,e){let n=s.name,i=n.length;for(yu.lastIndex=0;;){let r=yu.exec(n),a=yu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Jf(e,c===void 0?new bu(o,s,t):new wu(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Tu(o),Jf(e,d)),e=d}}}var Br=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);u_(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Kf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var d_=37297,f_=0;function p_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Qf=new ee;function m_(s){fe._getMatrix(Qf,fe.workingColorSpace,s);let t=`mat3( ${Qf.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(s)){case pa:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function jf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+p_(s.getShaderSource(t),o)}else return r}function g_(s,t){let e=m_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var v_={[$h]:"Linear",[Jh]:"Reinhard",[Kh]:"Cineon",[Qh]:"ACESFilmic",[tu]:"AgX",[eu]:"Neutral",[jh]:"Custom"};function x_(s,t){let e=v_[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fc=new L;function __(){fe.getLuminanceCoefficients(fc);let s=fc.x.toFixed(4),t=fc.y.toFixed(4),e=fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ja).join(`
`)}function M_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function S_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ja(s){return s!==""}function tp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ep(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(s){return s.replace(b_,w_)}function w_(s,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Au(e)}var T_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function np(s){return s.replace(T_,A_)}function A_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ip(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var E_={[ks]:"SHADOWMAP_TYPE_PCF",[Ur]:"SHADOWMAP_TYPE_VSM"};function R_(s){return E_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var C_={[ds]:"ENVMAP_MODE_REFRACTION"};function P_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":C_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var I_={[Al]:"ENVMAP_BLENDING_MULTIPLY",[mf]:"ENVMAP_BLENDING_MIX",[gf]:"ENVMAP_BLENDING_ADD"};function L_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":I_[s.combine]||"ENVMAP_BLENDING_NONE"}function D_(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=R_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=P_(e),d=L_(e),u=y_(e),f=M_(r),m=i.createProgram(),x,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ja).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ja).join(`
`),g.length>0&&(g+=`
`)):(x=[ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ja).join(`
`),g=[ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?ne.tonemapping_pars_fragment:"",e.toneMapping!==Nn?x_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,g_("linearToOutputTexel",e.outputColorSpace),__(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ja).join(`
`)),a=Au(a),a=tp(a,e),a=ep(a,e),o=Au(o),o=tp(o,e),o=ep(o,e),a=np(a),o=np(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=p+x+a,b=p+g+o,S=Kf(i,i.VERTEX_SHADER,_),y=Kf(i,i.FRAGMENT_SHADER,b);i.attachShader(m,S),i.attachShader(m,y),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function M(R){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(m)||"",F=i.getShaderInfoLog(S)||"",D=i.getShaderInfoLog(y)||"",B=I.trim(),k=F.trim(),V=D.trim(),G=!0,$=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,S,y);else{let q=jf(i,S,"vertex"),tt=jf(i,y,"fragment");Yt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+q+`
`+tt)}else B!==""?Kt("WebGLProgram: Program Info Log:",B):(k===""||V==="")&&($=!1);$&&(R.diagnostics={runnable:G,programLog:B,vertexShader:{log:k,prefix:x},fragmentShader:{log:V,prefix:g}})}i.deleteShader(S),i.deleteShader(y),v=new Br(i,m),w=S_(i,m)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(m,d_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=f_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=y,this}var N_=0,Eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ru(t),e.set(t,n)),n}},Ru=class{constructor(t){this.id=N_++,this.code=t,this.usedTimes=0}};function U_(s){return s===fs||s===qa||s===Ya}function F_(s,t,e,n,i,r){let a=new xa,o=new Eu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,w,P,R,I,F){let D=R.fog,B=I.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=t.get(v.envMap||k,V),$=u[v.type],q=n.precision;v.precision!==null&&(q=n.getMaxPrecision(v.precision),q!==v.precision&&Kt("WebGLProgram.getParameters:",v.precision,"not supported, using",q,"instead."));let tt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,H=tt!==void 0?tt.length:0,lt=0;B.morphAttributes.position!==void 0&&(lt=1),B.morphAttributes.normal!==void 0&&(lt=2),B.morphAttributes.color!==void 0&&(lt=3);let St,Y,pt,Q;if($){let Pt=Di[$];St=Pt.vertexShader,Y=Pt.fragmentShader}else{St=v.vertexShader,Y=v.fragmentShader;let Pt=o.getVertexShaderStage(v),oe=o.getFragmentShaderStage(v);o.update(v,Pt,oe),pt=Pt.id,Q=oe.id}let rt=s.getRenderTarget(),E=s.state.buffers.depth.getReversed(),U=I.isInstancedMesh===!0,j=I.isBatchedMesh===!0,nt=!!v.map,Et=!!v.matcap,Dt=!!G,J=Dt&&G.isPMREMTexture===!0,mt=!!v.aoMap,ht=!!v.lightMap,Rt=!!v.bumpMap&&v.wireframe===!1,vt=!!v.normalMap,qt=!!v.displacementMap,Ft=!!v.emissiveMap,ie=!!v.metalnessMap,ce=!!v.roughnessMap,me=v.anisotropy>0,O=v.clearcoat>0,ze=v.diffuseRoughness>0,ae=v.dispersion>0,Se=v.retroreflectivity>0,_t=v.iridescence>0,ke=v.sheen>0,Ht=v.transmission>0,$t=me&&!!v.anisotropyMap,C=O&&!!v.clearcoatMap,T=O&&!!v.clearcoatNormalMap,W=O&&!!v.clearcoatRoughnessMap,ut=ze&&!!v.diffuseRoughnessMap,at=_t&&!!v.iridescenceMap,yt=_t&&!!v.iridescenceThicknessMap,bt=ke&&!!v.sheenColorMap,it=ke&&!!v.sheenRoughnessMap,st=!!v.specularMap,Mt=!!v.specularColorMap,Bt=!!v.specularIntensityMap,N=Ht&&!!v.transmissionMap,et=Ht&&!!v.thicknessMap,dt=!!v.gradientMap,xt=!!v.alphaMap,At=v.alphaTest>0,Ct=!!v.alphaHash,Jt=!!v.extensions,ft=Nn;v.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ft=s.toneMapping);let se=J?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Vt={shaderID:$,shaderType:v.type,shaderName:v.name,vertexShader:St,fragmentShader:Y,defines:v.defines,customVertexShaderID:pt,customFragmentShaderID:Q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:q,batching:j,batchingColor:j&&I._colorsTexture!==null,instancing:U,instancingColor:U&&I.instanceColor!==null,instancingMorph:U&&I.morphTexture!==null,outputColorSpace:rt===null?s.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:nt,matcap:Et,envMap:Dt,envMapMode:Dt&&G.mapping,envMapPMREM:J,envMapMaxLod:J?se.length-1:null,envMapSize:J?se[0].width:null,aoMap:mt,lightMap:ht,bumpMap:Rt,normalMap:vt,displacementMap:qt,emissiveMap:Ft,normalMapObjectSpace:vt&&v.normalMapType===_f,normalMapTangentSpace:vt&&v.normalMapType===Za,packedNormalMap:vt&&v.normalMapType===Za&&U_(v.normalMap.format),metalnessMap:ie,roughnessMap:ce,anisotropy:me,anisotropyMap:$t,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:ze,diffuseRoughnessMap:ut,dispersion:ae,retroreflection:Se,iridescence:_t,iridescenceMap:at,iridescenceThicknessMap:yt,sheen:ke,sheenColorMap:bt,sheenRoughnessMap:it,specularMap:st,specularColorMap:Mt,specularIntensityMap:Bt,transmission:Ht,transmissionMap:N,thicknessMap:et,gradientMap:dt,opaque:v.transparent===!1&&v.blending===us&&v.alphaToCoverage===!1,alphaMap:xt,alphaTest:At,alphaHash:Ct,combine:v.combine,mapUv:nt&&f(v.map.channel),aoMapUv:mt&&f(v.aoMap.channel),lightMapUv:ht&&f(v.lightMap.channel),bumpMapUv:Rt&&f(v.bumpMap.channel),normalMapUv:vt&&f(v.normalMap.channel),displacementMapUv:qt&&f(v.displacementMap.channel),emissiveMapUv:Ft&&f(v.emissiveMap.channel),metalnessMapUv:ie&&f(v.metalnessMap.channel),roughnessMapUv:ce&&f(v.roughnessMap.channel),anisotropyMapUv:$t&&f(v.anisotropyMap.channel),clearcoatMapUv:C&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:at&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:it&&f(v.sheenRoughnessMap.channel),specularMapUv:st&&f(v.specularMap.channel),specularColorMapUv:Mt&&f(v.specularColorMap.channel),specularIntensityMapUv:Bt&&f(v.specularIntensityMap.channel),transmissionMapUv:N&&f(v.transmissionMap.channel),thicknessMapUv:et&&f(v.thicknessMap.channel),alphaMapUv:xt&&f(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(vt||me),vertexNormals:!!B.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&(nt||xt),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||B.attributes.normal===void 0&&vt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:E,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:lt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:ft,decodeVideoTexture:nt&&v.map.isVideoTexture===!0&&fe.getTransfer(v.map.colorSpace)===Me,decodeVideoTextureEmissive:Ft&&v.emissiveMap.isVideoTexture===!0&&fe.getTransfer(v.emissiveMap.colorSpace)===Me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===be,flipSided:v.side===dn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Jt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&v.extensions.multiDraw===!0||j)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function x(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)w.push(P),w.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(g(w,v),p(w,v)),w.push(v.customProgramCacheKey),w.join()}function g(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function p(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let w=u[v.type],P;if(w){let R=Di[w];P=Bf.clone(R.uniforms)}else P=v.uniforms;return P}function b(v,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new D_(s,w,v,i),c.push(P),h.set(w,P)),P}function S(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function y(v){o.remove(v)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:b,releaseProgram:S,releaseShaderCache:y,programs:c,dispose:M}}function O_(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function B_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function sp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function rp(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,x,g,p){let _=s[t];return _===void 0?(_={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:p},s[t]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=m,_.materialVariant=a(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=g,_.group=p),t++,_}function l(u,f,m,x,g,p,_){_.reversedDepth===!0&&(g=-g);let b=o(u,f,m,x,g,p);m.transmission>0?n.push(b):m.transparent===!0?i.push(b):e.push(b)}function c(u,f,m,x,g,p){let _=o(u,f,m,x,g,p);m.transmission>0?n.unshift(_):m.transparent===!0?i.unshift(_):e.unshift(_)}function h(u,f){e.length>1&&e.sort(u||B_),n.length>1&&n.sort(f||sp),i.length>1&&i.sort(f||sp)}function d(){for(let u=t,f=s.length;u<f;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function z_(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new rp,s.set(n,[a])):i>=r.length?(a=new rp,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function k_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Zt};break;case"SpotLight":e={position:new L,direction:new L,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function G_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var V_=0;function H_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function W_(s){let t=new k_,e=G_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new L,r=new re,a=new re;function o(c){let h=0,d=0,u=0,f=0,m=0,x=0,g=0,p=0,_=0,b=0,S=0,y=0,M=0,v=0,w=0,P=0;c.sort(H_);for(let I=0,F=c.length;I<F;I++){let D=c[I],B=D.color,k=D.intensity,V=D.distance,G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===fs?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=B.r*k,d+=B.g*k,u+=B.b*k;else if(D.isSunLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,tt=e.get(D);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[m]=tt,n.sunShadowMap[m]=G;let H=q.getViewportCount();for(let lt=0;lt<H;lt++)n.sunShadowMatrix[x+lt]=q.getMatrix(lt),n.sunShadowCascade[x+lt]=q._cascadeData[lt];x+=H,m++}n.sun[f]=$,f++}else if(D.isDirectionalLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,tt=e.get(D);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,n.directionalShadow[g]=tt,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=D.shadow.matrix,y++}n.directional[g]=$,g++}else if(D.isSpotLight){let $=t.get(D);$.position.setFromMatrixPosition(D.matrixWorld),$.color.copy(B).multiplyScalar(k),$.distance=V,$.coneCos=Math.cos(D.angle),$.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),$.decay=D.decay,n.spot[_]=$;let q=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,q.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[_]=q.matrix,D.castShadow){let tt=e.get(D);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,n.spotShadow[_]=tt,n.spotShadowMap[_]=G,v++}_++}else if(D.isRectAreaLight){let $=t.get(D);$.color.copy(B).multiplyScalar(k),$.halfWidth.set(D.width*.5,0,0),$.halfHeight.set(0,D.height*.5,0),n.rectArea[b]=$,b++}else if(D.isPointLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),$.distance=D.distance,$.decay=D.decay,D.castShadow){let q=D.shadow,tt=e.get(D);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,tt.shadowCameraNear=q.camera.near,tt.shadowCameraFar=q.camera.far,n.pointShadow[p]=tt,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=D.shadow.matrix,M++}n.point[p]=$,p++}else if(D.isHemisphereLight){let $=t.get(D);$.skyColor.copy(D.color).multiplyScalar(k),$.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[S]=$,S++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==p||R.spotLength!==_||R.rectAreaLength!==b||R.hemiLength!==S||R.numSunShadows!==m||R.numDirectionalShadows!==y||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=b,n.point.length=p,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+w-P,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=P,R.sunLength=f,R.directionalLength=g,R.pointLength=p,R.spotLength=_,R.rectAreaLength=b,R.hemiLength=S,R.numSunShadows=m,R.numDirectionalShadows=y,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=w,n.version=V_++)}function l(c,h){let d=0,u=0,f=0,m=0,x=0,g=0,p=h.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let S=c[_];if(S.isSunLight){let y=n.sun[d];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(p),d++}else if(S.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),u++}else if(S.isSpotLight){let y=n.spot[m];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),m++}else if(S.isRectAreaLight){let y=n.rectArea[x];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function ap(s){let t=new W_(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function X_(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new ap(s),t.set(i,[o])):r>=a.length?(o=new ap(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var q_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y_=`uniform sampler2D shadow_pass;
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
}`,Z_=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],$_=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],op=new re,$a=new L,Mu=new L;function J_(s,t,e){let n=new jn,i=new ot,r=new ot,a=new xe,o=new fl,l=new pl,c={},h=e.maxTextureSize,d={[hs]:dn,[dn]:hs,[be]:be},u=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:q_,fragmentShader:Y_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new ye;m.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new jt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ks;let p=this.type;this.render=function(M,v,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===$d&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ks);let P=s.getRenderTarget(),R=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Gs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=p!==this.type;D&&v.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(k=>k.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,k=M.length;B<k;B++){let V=M[B],G=V.shadow;if(G===void 0){Kt("WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let $=G.getFrameExtents();i.multiply($),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/$.x),i.x=r.x*$.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/$.y),i.y=r.y*$.y,G.mapSize.y=r.y));let q=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ur){if(V.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ze(i.x,i.y,{format:fs,type:Rn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),G.map.texture.name=V.name+".shadowMap",G.map.depthTexture=new qi(i.x,i.y,fn),G.map.depthTexture.name=V.name+".shadowMapDepth",G.map.depthTexture.format=Ai,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ne,G.map.depthTexture.magFilter=Ne}else V.isPointLight?(G.map=new Ka(i.x),G.map.depthTexture=new ba(i.x,mi)):(G.map=new Ze(i.x,i.y),G.map.depthTexture=new qi(i.x,i.y,mi)),G.map.depthTexture.name=V.name+".shadowMap",G.map.depthTexture.format=Ai,this.type===ks?(G.map.depthTexture.compareFunction=q?uu:hu,G.map.depthTexture.minFilter=Qe,G.map.depthTexture.magFilter=Qe):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ne,G.map.depthTexture.magFilter=Ne);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);let tt=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();V.isPointLight!==!0&&G.updateMatrices(V,w);let H=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let lt=0;lt<tt;lt++){let St=G.getCamera(lt);if(V.isPointLight){let Y=G.camera,pt=G.matrix,Q=V.distance||Y.far;Q!==Y.far&&(Y.far=Q,Y.updateProjectionMatrix()),$a.setFromMatrixPosition(V.matrixWorld),Y.position.copy($a),Mu.copy(Y.position),Mu.add(Z_[lt]),Y.up.copy($_[lt]),Y.lookAt(Mu),Y.updateMatrixWorld(),pt.makeTranslation(-$a.x,-$a.y,-$a.z),op.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),G._frustum.setFromProjectionMatrix(op,Y.coordinateSystem,Y.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,lt),s.clear();else{lt===0&&(s.setRenderTarget(G.map),s.clear());let Y=G.getViewport(lt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),F.viewport(a)}n=G.getFrustum(lt),S(v,w,St,V,H,this.type)}G.isPointLightShadow!==!0&&this.type===Ur&&_(G,w),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(P,R,I)};function _(M,v){let w=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ze(i.x,i.y,{format:fs,type:Rn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(v,null,w,u,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(v,null,w,f,x,null)}function b(M,v,w,P){let R=null,I=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)R=I;else if(R=w.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=R.uuid,D=v.uuid,B=c[F];B===void 0&&(B={},c[F]=B);let k=B[D];k===void 0&&(k=R.clone(),B[D]=k,v.addEventListener("dispose",y)),R=k}if(R.visible=v.visible,R.wireframe=v.wireframe,P===Ur?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:d[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=s.properties.get(R);F.light=w}return R}function S(M,v,w,P,R,I){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===Ur)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let B=t.update(M),k=M.material;if(Array.isArray(k)){let V=B.groups;for(let G=0,$=V.length;G<$;G++){let q=V[G],tt=k[q.materialIndex];if(tt&&tt.visible){let H=b(M,tt,P,I);M.onBeforeShadow(s,M,v,w,B,H,q),s.renderBufferDirect(w,null,B,H,M,q),M.onAfterShadow(s,M,v,w,B,H,q)}}}else if(k.visible){let V=b(M,k,P,I);M.onBeforeShadow(s,M,v,w,B,V,null),s.renderBufferDirect(w,null,B,V,M,null),M.onAfterShadow(s,M,v,w,B,V,null)}}let D=M.children;for(let B=0,k=D.length;B<k;B++)S(D[B],v,w,P,R,I)}function y(M){M.target.removeEventListener("dispose",y);for(let w in c){let P=c[w],R=M.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function K_(s,t){function e(){let N=!1,et=new xe,dt=null,xt=new xe(0,0,0,0);return{setMask:function(At){dt!==At&&!N&&(s.colorMask(At,At,At,At),dt=At)},setLocked:function(At){N=At},setClear:function(At,Ct,Jt,ft,se){se===!0&&(At*=ft,Ct*=ft,Jt*=ft),et.set(At,Ct,Jt,ft),xt.equals(et)===!1&&(s.clearColor(At,Ct,Jt,ft),xt.copy(et))},reset:function(){N=!1,dt=null,xt.set(-1,0,0,0)}}}function n(){let N=!1,et=!1,dt=null,xt=null,At=null;return{setReversed:function(Ct){if(et!==Ct){let Jt=t.get("EXT_clip_control");Ct?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),et=Ct;let ft=At;At=null,this.setClear(ft)}},getReversed:function(){return et},setTest:function(Ct){Ct?E(s.DEPTH_TEST):U(s.DEPTH_TEST)},setMask:function(Ct){dt!==Ct&&!N&&(s.depthMask(Ct),dt=Ct)},setFunc:function(Ct){if(et&&(Ct=Cf[Ct]),xt!==Ct){switch(Ct){case Yo:s.depthFunc(s.NEVER);break;case Zo:s.depthFunc(s.ALWAYS);break;case $o:s.depthFunc(s.LESS);break;case _r:s.depthFunc(s.LEQUAL);break;case Jo:s.depthFunc(s.EQUAL);break;case Ko:s.depthFunc(s.GEQUAL);break;case Qo:s.depthFunc(s.GREATER);break;case jo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xt=Ct}},setLocked:function(Ct){N=Ct},setClear:function(Ct){At!==Ct&&(At=Ct,et&&(Ct=1-Ct),s.clearDepth(Ct))},reset:function(){N=!1,dt=null,xt=null,At=null,et=!1}}}function i(){let N=!1,et=null,dt=null,xt=null,At=null,Ct=null,Jt=null,ft=null,se=null;return{setTest:function(Vt){N||(Vt?E(s.STENCIL_TEST):U(s.STENCIL_TEST))},setMask:function(Vt){et!==Vt&&!N&&(s.stencilMask(Vt),et=Vt)},setFunc:function(Vt,Pt,oe){(dt!==Vt||xt!==Pt||At!==oe)&&(s.stencilFunc(Vt,Pt,oe),dt=Vt,xt=Pt,At=oe)},setOp:function(Vt,Pt,oe){(Ct!==Vt||Jt!==Pt||ft!==oe)&&(s.stencilOp(Vt,Pt,oe),Ct=Vt,Jt=Pt,ft=oe)},setLocked:function(Vt){N=Vt},setClear:function(Vt){se!==Vt&&(s.clearStencil(Vt),se=Vt)},reset:function(){N=!1,et=null,dt=null,xt=null,At=null,Ct=null,Jt=null,ft=null,se=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],x=null,g=!1,p=null,_=null,b=null,S=null,y=null,M=null,v=null,w=new Zt(0,0,0),P=0,R=!1,I=null,F=null,D=null,B=null,k=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,$=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=$>=1):q.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=$>=2);let tt=null,H={},lt=s.getParameter(s.SCISSOR_BOX),St=s.getParameter(s.VIEWPORT),Y=new xe().fromArray(lt),pt=new xe().fromArray(St);function Q(N,et,dt,xt){let At=new Uint8Array(4),Ct=s.createTexture();s.bindTexture(N,Ct),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Jt=0;Jt<dt;Jt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(et,0,s.RGBA,1,1,xt,0,s.RGBA,s.UNSIGNED_BYTE,At):s.texImage2D(et+Jt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,At);return Ct}let rt={};rt[s.TEXTURE_2D]=Q(s.TEXTURE_2D,s.TEXTURE_2D,1),rt[s.TEXTURE_CUBE_MAP]=Q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[s.TEXTURE_2D_ARRAY]=Q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),rt[s.TEXTURE_3D]=Q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),E(s.DEPTH_TEST),a.setFunc(_r),vt(!1),qt(Wh),E(s.CULL_FACE),ht(Gs);function E(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function U(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function j(N,et){return N===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===et&&u[s.READ_FRAMEBUFFER]===et?!1:(s.bindFramebuffer(s.FRAMEBUFFER,et),u[s.DRAW_FRAMEBUFFER]=et,u[s.READ_FRAMEBUFFER]=et,!0):u[N]===et?!1:(s.bindFramebuffer(N,et),u[N]=et,!0)}function nt(N){return N===s.FRAMEBUFFER&&(N=s.DRAW_FRAMEBUFFER),u[N]||null}function Et(N,et){let dt=m,xt=!1;if(N){dt=f.get(et),dt===void 0&&(dt=[],f.set(et,dt));let At=N.textures;if(dt.length!==At.length||dt[0]!==s.COLOR_ATTACHMENT0){for(let Ct=0,Jt=At.length;Ct<Jt;Ct++)dt[Ct]=s.COLOR_ATTACHMENT0+Ct;dt.length=At.length,xt=!0}}else dt[0]!==s.BACK&&(dt[0]=s.BACK,xt=!0);xt&&s.drawBuffers(dt)}function Dt(N){return x!==N?(s.useProgram(N),x=N,!0):!1}let J={[Vs]:s.FUNC_ADD,[Kd]:s.FUNC_SUBTRACT,[Qd]:s.FUNC_REVERSE_SUBTRACT};J[jd]=s.MIN,J[tf]=s.MAX;let mt={[ef]:s.ZERO,[nf]:s.ONE,[sf]:s.SRC_COLOR,[Yh]:s.SRC_ALPHA,[hf]:s.SRC_ALPHA_SATURATE,[lf]:s.DST_COLOR,[af]:s.DST_ALPHA,[rf]:s.ONE_MINUS_SRC_COLOR,[Zh]:s.ONE_MINUS_SRC_ALPHA,[cf]:s.ONE_MINUS_DST_COLOR,[of]:s.ONE_MINUS_DST_ALPHA,[uf]:s.CONSTANT_COLOR,[df]:s.ONE_MINUS_CONSTANT_COLOR,[ff]:s.CONSTANT_ALPHA,[pf]:s.ONE_MINUS_CONSTANT_ALPHA};function ht(N,et,dt,xt,At,Ct,Jt,ft,se,Vt){if(N===Gs){g===!0&&(U(s.BLEND),g=!1);return}if(g===!1&&(E(s.BLEND),g=!0),N!==Jd){if(N!==p||Vt!==R){if((_!==Vs||y!==Vs)&&(s.blendEquation(s.FUNC_ADD),_=Vs,y=Vs),Vt)switch(N){case us:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ei:s.blendFunc(s.ONE,s.ONE);break;case Xh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Yt("WebGLState: Invalid blending: ",N);break}else switch(N){case us:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ei:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Xh:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qh:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",N);break}b=null,S=null,M=null,v=null,w.set(0,0,0),P=0,p=N,R=Vt}return}At=At||et,Ct=Ct||dt,Jt=Jt||xt,(et!==_||At!==y)&&(s.blendEquationSeparate(J[et],J[At]),_=et,y=At),(dt!==b||xt!==S||Ct!==M||Jt!==v)&&(s.blendFuncSeparate(mt[dt],mt[xt],mt[Ct],mt[Jt]),b=dt,S=xt,M=Ct,v=Jt),(ft.equals(w)===!1||se!==P)&&(s.blendColor(ft.r,ft.g,ft.b,se),w.copy(ft),P=se),p=N,R=!1}function Rt(N,et){N.side===be?U(s.CULL_FACE):E(s.CULL_FACE);let dt=N.side===dn;et&&(dt=!dt),vt(dt),N.blending===us&&N.transparent===!1?ht(Gs):ht(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let xt=N.stencilWrite;o.setTest(xt),xt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ie(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?E(s.SAMPLE_ALPHA_TO_COVERAGE):U(s.SAMPLE_ALPHA_TO_COVERAGE)}function vt(N){I!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),I=N)}function qt(N){N!==Yd?(E(s.CULL_FACE),N!==F&&(N===Wh?s.cullFace(s.BACK):N===Zd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):U(s.CULL_FACE),F=N}function Ft(N){N!==D&&(G&&s.lineWidth(N),D=N)}function ie(N,et,dt){N?(E(s.POLYGON_OFFSET_FILL),(B!==et||k!==dt)&&(B=et,k=dt,a.getReversed()&&(et=-et,dt=-dt),s.polygonOffset(et,dt))):U(s.POLYGON_OFFSET_FILL)}function ce(N){N?E(s.SCISSOR_TEST):U(s.SCISSOR_TEST)}function me(N){N===void 0&&(N=s.TEXTURE0+V-1),tt!==N&&(s.activeTexture(N),tt=N)}function O(N,et,dt){dt===void 0&&(tt===null?dt=s.TEXTURE0+V-1:dt=tt);let xt=H[dt];xt===void 0&&(xt={type:void 0,texture:void 0},H[dt]=xt),(xt.type!==N||xt.texture!==et)&&(tt!==dt&&(s.activeTexture(dt),tt=dt),s.bindTexture(N,et||rt[N]),xt.type=N,xt.texture=et)}function ze(){let N=H[tt];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ae(){try{s.compressedTexImage2D(...arguments)}catch(N){Yt("WebGLState:",N)}}function Se(){try{s.compressedTexImage3D(...arguments)}catch(N){Yt("WebGLState:",N)}}function _t(){try{s.texSubImage2D(...arguments)}catch(N){Yt("WebGLState:",N)}}function ke(){try{s.texSubImage3D(...arguments)}catch(N){Yt("WebGLState:",N)}}function Ht(){try{s.compressedTexSubImage2D(...arguments)}catch(N){Yt("WebGLState:",N)}}function $t(){try{s.compressedTexSubImage3D(...arguments)}catch(N){Yt("WebGLState:",N)}}function C(){try{s.texStorage2D(...arguments)}catch(N){Yt("WebGLState:",N)}}function T(){try{s.texStorage3D(...arguments)}catch(N){Yt("WebGLState:",N)}}function W(){try{s.texImage2D(...arguments)}catch(N){Yt("WebGLState:",N)}}function ut(){try{s.texImage3D(...arguments)}catch(N){Yt("WebGLState:",N)}}function at(N){return d[N]!==void 0?d[N]:s.getParameter(N)}function yt(N,et){d[N]!==et&&(s.pixelStorei(N,et),d[N]=et)}function bt(N){Y.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function it(N){pt.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),pt.copy(N))}function st(N,et){let dt=c.get(et);dt===void 0&&(dt=new WeakMap,c.set(et,dt));let xt=dt.get(N);xt===void 0&&(xt=s.getUniformBlockIndex(et,N.name),s.uniformBlockBinding(et,xt,xt),dt.set(N,xt))}function Mt(N,et,dt){let At=c.get(et).get(N);l[At]!==dt&&(s.bindBufferBase(s.UNIFORM_BUFFER,At,dt),l[At]=dt)}function Bt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},tt=null,H={},u={},l={},f=new WeakMap,m=[],x=null,g=!1,p=null,_=null,b=null,S=null,y=null,M=null,v=null,w=new Zt(0,0,0),P=0,R=!1,I=null,F=null,D=null,B=null,k=null,Y.set(0,0,s.canvas.width,s.canvas.height),pt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:E,disable:U,bindFramebuffer:j,getBoundFramebuffer:nt,drawBuffers:Et,useProgram:Dt,setBlending:ht,setMaterial:Rt,setFlipSided:vt,setCullFace:qt,setLineWidth:Ft,setPolygonOffset:ie,setScissorTest:ce,activeTexture:me,bindTexture:O,unbindTexture:ze,compressedTexImage2D:ae,compressedTexImage3D:Se,texImage2D:W,texImage3D:ut,pixelStorei:yt,getParameter:at,updateUBOMapping:st,uniformBlockBinding:Mt,texStorage2D:C,texStorage3D:T,texSubImage2D:_t,texSubImage3D:ke,compressedTexSubImage2D:Ht,compressedTexSubImage3D:$t,scissor:bt,viewport:it,reset:Bt}}function Q_(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,x=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,T){return g?new OffscreenCanvas(C,T):ma("canvas")}function _(C,T,W){let ut=1,at=$t(C);if((at.width>W||at.height>W)&&(ut=W/Math.max(at.width,at.height)),ut<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let yt=Math.floor(ut*at.width),bt=Math.floor(ut*at.height);u===void 0&&(u=p(yt,bt));let it=T?p(yt,bt):u;return it.width=yt,it.height=bt,it.getContext("2d").drawImage(C,0,0,yt,bt),Kt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+yt+"x"+bt+")."),it}else return"data"in C&&Kt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),C;return C}function b(C){return C.type===fn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){s.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(C,T,W,ut,at,yt=!1){if(C!==null){if(s[C]!==void 0)return s[C];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let bt;ut&&(bt=t.get("EXT_texture_norm16"),bt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=T;if(T===s.RED&&(W===s.FLOAT&&(it=s.R32F),W===s.HALF_FLOAT&&(it=s.R16F),W===s.UNSIGNED_BYTE&&(it=s.R8),W===s.UNSIGNED_SHORT&&bt&&(it=bt.R16_EXT),W===s.SHORT&&bt&&(it=bt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(it=s.R8UI),W===s.UNSIGNED_SHORT&&(it=s.R16UI),W===s.UNSIGNED_INT&&(it=s.R32UI),W===s.BYTE&&(it=s.R8I),W===s.SHORT&&(it=s.R16I),W===s.INT&&(it=s.R32I)),T===s.RG&&(W===s.FLOAT&&(it=s.RG32F),W===s.HALF_FLOAT&&(it=s.RG16F),W===s.UNSIGNED_BYTE&&(it=s.RG8),W===s.UNSIGNED_SHORT&&bt&&(it=bt.RG16_EXT),W===s.SHORT&&bt&&(it=bt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(it=s.RG8UI),W===s.UNSIGNED_SHORT&&(it=s.RG16UI),W===s.UNSIGNED_INT&&(it=s.RG32UI),W===s.BYTE&&(it=s.RG8I),W===s.SHORT&&(it=s.RG16I),W===s.INT&&(it=s.RG32I)),T===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(it=s.RGB8UI),W===s.UNSIGNED_SHORT&&(it=s.RGB16UI),W===s.UNSIGNED_INT&&(it=s.RGB32UI),W===s.BYTE&&(it=s.RGB8I),W===s.SHORT&&(it=s.RGB16I),W===s.INT&&(it=s.RGB32I)),T===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(it=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(it=s.RGBA16UI),W===s.UNSIGNED_INT&&(it=s.RGBA32UI),W===s.BYTE&&(it=s.RGBA8I),W===s.SHORT&&(it=s.RGBA16I),W===s.INT&&(it=s.RGBA32I)),T===s.RGB&&(W===s.UNSIGNED_SHORT&&bt&&(it=bt.RGB16_EXT),W===s.SHORT&&bt&&(it=bt.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(it=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(it=s.R11F_G11F_B10F)),T===s.RGBA){let st=yt?pa:fe.getTransfer(at);W===s.FLOAT&&(it=s.RGBA32F),W===s.HALF_FLOAT&&(it=s.RGBA16F),W===s.UNSIGNED_BYTE&&(it=st===Me?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&bt&&(it=bt.RGBA16_EXT),W===s.SHORT&&bt&&(it=bt.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(it=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(it=s.RGB5_A1)}return(it===s.R16F||it===s.R32F||it===s.RG16F||it===s.RG32F||it===s.RGBA16F||it===s.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function v(C,T){let W;return C?T===null||T===mi||T===Hs?W=s.DEPTH24_STENCIL8:T===fn?W=s.DEPTH32F_STENCIL8:T===Fr&&(W=s.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===mi||T===Hs?W=s.DEPTH_COMPONENT24:T===fn?W=s.DEPTH_COMPONENT32F:T===Fr&&(W=s.DEPTH_COMPONENT16),W}function w(C,T){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ne&&C.minFilter!==Qe?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function P(C){let T=new WeakRef(C);n.get(C).__ref=T,m.add(T),x.register(C,T,T)}function R(C){let T=n.get(C).__ref;T!==void 0&&(m.delete(T),x.unregister(T))}function I(C){D(C.target)}function F(C){B(C.target)}function D(C){C.removeEventListener("dispose",I),R(C),V(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function B(C){C.removeEventListener("dispose",F),R(C),$(C)}function k(){for(let C of m){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?B(T):D(T))}m.clear(),d.clear()}function V(C){let T=n.get(C);if(T.__webglInit===void 0)return;let W=C.source,ut=f.get(W);if(ut){let at=ut[T.__cacheKey];at.usedTimes--,at.usedTimes===0&&G(C),Object.keys(ut).length===0&&f.delete(W)}n.remove(C)}function G(C){let T=n.get(C);s.deleteTexture(T.__webglTexture);let W=C.source,ut=f.get(W);delete ut[T.__cacheKey],a.memory.textures--}function $(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&D(W),C.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(T.__webglFramebuffer[at]))for(let yt=0;yt<T.__webglFramebuffer[at].length;yt++)s.deleteFramebuffer(T.__webglFramebuffer[at][yt]);else s.deleteFramebuffer(T.__webglFramebuffer[at]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[at])}else{if(Array.isArray(T.__webglFramebuffer))for(let at=0;at<T.__webglFramebuffer.length;at++)s.deleteFramebuffer(T.__webglFramebuffer[at]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let at=0;at<T.__webglColorRenderbuffer.length;at++)T.__webglColorRenderbuffer[at]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[at]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ut=C.textures;for(let at=0,yt=ut.length;at<yt;at++){let bt=n.get(ut[at]);bt.__webglTexture&&(s.deleteTexture(bt.__webglTexture),a.memory.textures--),n.remove(ut[at])}n.remove(C)}let q=0;function tt(){q=0}function H(){return q}function lt(C){q=C}function St(){let C=q;return C>=i.maxTextures&&Kt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),q+=1,C}function Y(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function pt(C,T){let W=n.get(C);if(C.isVideoTexture&&ke(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let ut=C.image;if(ut===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(W,C,T);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+T)}function Q(C,T){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){ht(W,C,T);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+T)}function rt(C,T){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){ht(W,C,T);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+T)}function E(C,T){let W=n.get(C);if(C.version>0&&W.__version!==C.version){Rt(W,C,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+T)}let U={[Ti]:s.REPEAT,[bi]:s.CLAMP_TO_EDGE,[tl]:s.MIRRORED_REPEAT},j={[Ne]:s.NEAREST,[El]:s.NEAREST_MIPMAP_NEAREST,[iu]:s.NEAREST_MIPMAP_LINEAR,[Qe]:s.LINEAR,[vf]:s.LINEAR_MIPMAP_NEAREST,[Vn]:s.LINEAR_MIPMAP_LINEAR},nt={[Mf]:s.NEVER,[du]:s.ALWAYS,[Sf]:s.LESS,[hu]:s.LEQUAL,[bf]:s.EQUAL,[uu]:s.GEQUAL,[wf]:s.GREATER,[Tf]:s.NOTEQUAL};function Et(C,T){let W=T.magFilter,ut=T.minFilter;if(T.type===fn&&T.format!==Ai&&T.format!==Pi&&t.has("OES_texture_float_linear")===!1&&((W!==Ne||ut!==Ne&&ut!==El)&&Kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Ne,ut=ut!==Ne&&ut!==Qe&&T.mipmaps.length>0?El:Ne),s.texParameteri(C,s.TEXTURE_WRAP_S,U[T.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,U[T.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,U[T.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,j[W]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,j[ut]),T.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,nt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ne||T.minFilter!==iu&&T.minFilter!==Vn||T.type===fn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Dt(C,T){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",I),P(T));let ut=T.source,at=f.get(ut);at===void 0&&(at={},f.set(ut,at));let yt=Y(T);if(yt!==C.__cacheKey){at[yt]===void 0&&(at[yt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),at[yt].usedTimes++;let bt=at[C.__cacheKey];bt!==void 0&&(at[C.__cacheKey].usedTimes--,bt.usedTimes===0&&G(T)),C.__cacheKey=yt,C.__webglTexture=at[yt].texture}return W}function J(C,T,W){return Math.floor(Math.floor(C/W)/T)}function mt(C,T,W,ut){let yt=C.updateRanges;if(yt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,W,ut,T.data);else{yt.sort((Bt,N)=>Bt.start-N.start);let bt=0;for(let Bt=1;Bt<yt.length;Bt++){let N=yt[bt],et=yt[Bt],dt=N.start+N.count,xt=J(et.start,T.width,4),At=J(N.start,T.width,4);et.start<=dt+1&&xt===At&&J(et.start+et.count-1,T.width,4)===xt?N.count=Math.max(N.count,et.start+et.count-N.start):(++bt,yt[bt]=et)}yt.length=bt+1;let it=e.getParameter(s.UNPACK_ROW_LENGTH),st=e.getParameter(s.UNPACK_SKIP_PIXELS),Mt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Bt=0,N=yt.length;Bt<N;Bt++){let et=yt[Bt],dt=Math.floor(et.start/4),xt=Math.ceil(et.count/4),At=dt%T.width,Ct=Math.floor(dt/T.width),Jt=xt,ft=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,At),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(s.TEXTURE_2D,0,At,Ct,Jt,ft,W,ut,T.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,it),e.pixelStorei(s.UNPACK_SKIP_PIXELS,st),e.pixelStorei(s.UNPACK_SKIP_ROWS,Mt)}}function ht(C,T,W){let ut=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ut=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ut=s.TEXTURE_3D);let at=Dt(C,T),yt=T.source;e.bindTexture(ut,C.__webglTexture,s.TEXTURE0+W);let bt=n.get(yt);if(yt.version!==bt.__version||at===!0){if(e.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ft=fe.getPrimaries(fe.workingColorSpace),se=T.colorSpace===gi?null:fe.getPrimaries(T.colorSpace),Vt=T.colorSpace===gi||ft===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let st=_(T.image,!1,i.maxTextureSize);st=Ht(T,st);let Mt=r.convert(T.format,T.colorSpace),Bt=r.convert(T.type),N=M(T.internalFormat,Mt,Bt,T.normalized,T.colorSpace,T.isVideoTexture);Et(ut,T);let et,dt=T.mipmaps,xt=T.isVideoTexture!==!0,At=bt.__version===void 0||at===!0,Ct=yt.dataReady,Jt=w(T,st);if(T.isDepthTexture)N=v(T.format===Pi,T.type),At&&(xt?e.texStorage2D(s.TEXTURE_2D,1,N,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,N,st.width,st.height,0,Mt,Bt,null));else if(T.isDataTexture)if(dt.length>0){xt&&At&&e.texStorage2D(s.TEXTURE_2D,Jt,N,dt[0].width,dt[0].height);for(let ft=0,se=dt.length;ft<se;ft++)et=dt[ft],xt?Ct&&e.texSubImage2D(s.TEXTURE_2D,ft,0,0,et.width,et.height,Mt,Bt,et.data):e.texImage2D(s.TEXTURE_2D,ft,N,et.width,et.height,0,Mt,Bt,et.data);T.generateMipmaps=!1}else xt?(At&&e.texStorage2D(s.TEXTURE_2D,Jt,N,st.width,st.height),Ct&&mt(T,st,Mt,Bt)):e.texImage2D(s.TEXTURE_2D,0,N,st.width,st.height,0,Mt,Bt,st.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){xt&&At&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Jt,N,dt[0].width,dt[0].height,st.depth);for(let ft=0,se=dt.length;ft<se;ft++)if(et=dt[ft],T.format!==Hn)if(Mt!==null)if(xt){if(Ct)if(T.layerUpdates.size>0){let Vt=_u(et.width,et.height,T.format,T.type);for(let Pt of T.layerUpdates){let oe=et.data.subarray(Pt*Vt/et.data.BYTES_PER_ELEMENT,(Pt+1)*Vt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ft,0,0,Pt,et.width,et.height,1,Mt,oe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ft,0,0,0,et.width,et.height,st.depth,Mt,et.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ft,N,et.width,et.height,st.depth,0,et.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Ct&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ft,0,0,0,et.width,et.height,st.depth,Mt,Bt,et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ft,N,et.width,et.height,st.depth,0,Mt,Bt,et.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{xt&&At&&e.texStorage2D(s.TEXTURE_2D,Jt,N,dt[0].width,dt[0].height);for(let ft=0,se=dt.length;ft<se;ft++)et=dt[ft],T.format!==Hn?Mt!==null?xt?Ct&&e.compressedTexSubImage2D(s.TEXTURE_2D,ft,0,0,et.width,et.height,Mt,et.data):e.compressedTexImage2D(s.TEXTURE_2D,ft,N,et.width,et.height,0,et.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Ct&&e.texSubImage2D(s.TEXTURE_2D,ft,0,0,et.width,et.height,Mt,Bt,et.data):e.texImage2D(s.TEXTURE_2D,ft,N,et.width,et.height,0,Mt,Bt,et.data)}else if(T.isDataArrayTexture)if(xt){if(At&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Jt,N,st.width,st.height,st.depth),Ct)if(T.layerUpdates.size>0){let ft=_u(st.width,st.height,T.format,T.type);for(let se of T.layerUpdates){let Vt=st.data.subarray(se*ft/st.data.BYTES_PER_ELEMENT,(se+1)*ft/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,se,st.width,st.height,1,Mt,Bt,Vt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Mt,Bt,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,N,st.width,st.height,st.depth,0,Mt,Bt,st.data);else if(T.isData3DTexture)xt?(At&&e.texStorage3D(s.TEXTURE_3D,Jt,N,st.width,st.height,st.depth),Ct&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Mt,Bt,st.data)):e.texImage3D(s.TEXTURE_3D,0,N,st.width,st.height,st.depth,0,Mt,Bt,st.data);else if(T.isFramebufferTexture){if(At)if(xt)e.texStorage2D(s.TEXTURE_2D,Jt,N,st.width,st.height);else{let ft=st.width,se=st.height;for(let Vt=0;Vt<Jt;Vt++)e.texImage2D(s.TEXTURE_2D,Vt,N,ft,se,0,Mt,Bt,null),ft>>=1,se>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ft=s.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==ft){ft.appendChild(st),d.add(T),ft.onpaint=oe=>{let Je=oe.changedElements;for(let ai of d)Je.includes(ai.image)&&(ai.needsUpdate=!0)},ft.requestPaint();return}let se;try{se=ft.getElementImageDefaultSize(st)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;ft.requestPaint();return}let Vt=Math.ceil(se.width),Pt=Math.ceil(se.height);if(Vt===0||Pt===0)return;(At||C.__width!==Vt||C.__height!==Pt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Vt,Pt,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=Vt,C.__height=Pt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,st,{width:Vt,height:Pt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(dt.length>0){if(xt&&At){let ft=$t(dt[0]);e.texStorage2D(s.TEXTURE_2D,Jt,N,ft.width,ft.height)}for(let ft=0,se=dt.length;ft<se;ft++)et=dt[ft],xt?Ct&&e.texSubImage2D(s.TEXTURE_2D,ft,0,0,Mt,Bt,et):e.texImage2D(s.TEXTURE_2D,ft,N,Mt,Bt,et);T.generateMipmaps=!1}else if(xt){if(At){let ft=$t(st);e.texStorage2D(s.TEXTURE_2D,Jt,N,ft.width,ft.height)}Ct&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Mt,Bt,st)}else e.texImage2D(s.TEXTURE_2D,0,N,Mt,Bt,st);b(T)&&T.mipmapsAutoUpdate===!0&&S(ut),bt.__version=yt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Rt(C,T,W){if(T.image.length!==6)return;let ut=Dt(C,T),at=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+W);let yt=n.get(at);if(at.version!==yt.__version||ut===!0){e.activeTexture(s.TEXTURE0+W);let bt=fe.getPrimaries(fe.workingColorSpace),it=T.colorSpace===gi?null:fe.getPrimaries(T.colorSpace),st=T.colorSpace===gi||bt===it?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Mt=T.isCompressedTexture||T.image[0].isCompressedTexture,Bt=T.image[0]&&T.image[0].isDataTexture,N=[];for(let Pt=0;Pt<6;Pt++)!Mt&&!Bt?N[Pt]=_(T.image[Pt],!0,i.maxCubemapSize):N[Pt]=Bt?T.image[Pt].image:T.image[Pt],N[Pt]=Ht(T,N[Pt]);let et=N[0],dt=r.convert(T.format,T.colorSpace),xt=r.convert(T.type),At=M(T.internalFormat,dt,xt,T.normalized,T.colorSpace),Ct=T.isVideoTexture!==!0,Jt=yt.__version===void 0||ut===!0,ft=at.dataReady,se=w(T,et);Et(s.TEXTURE_CUBE_MAP,T);let Vt;if(T.isDepthTexture){if(At=v(T.format===Pi,T.type),Jt)if(Ct)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,At,et.width,et.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,At,et.width,et.height,0,dt,xt,null)}else if(Mt){Ct&&Jt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,se,At,et.width,et.height);for(let Pt=0;Pt<6;Pt++){Vt=N[Pt].mipmaps;for(let oe=0;oe<Vt.length;oe++){let Je=Vt[oe];T.format!==Hn?dt!==null?Ct?ft&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,oe,0,0,Je.width,Je.height,dt,Je.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,oe,At,Je.width,Je.height,0,Je.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?ft&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,oe,0,0,Je.width,Je.height,dt,xt,Je.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,oe,At,Je.width,Je.height,0,dt,xt,Je.data)}}}else{if(Vt=T.mipmaps,Ct&&Jt){Vt.length>0&&se++;let Pt=$t(N[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,se,At,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(Bt){Ct?ft&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,N[Pt].width,N[Pt].height,dt,xt,N[Pt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,At,N[Pt].width,N[Pt].height,0,dt,xt,N[Pt].data);for(let oe=0;oe<Vt.length;oe++){let ai=Vt[oe].image[Pt].image;Ct?ft&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,oe+1,0,0,ai.width,ai.height,dt,xt,ai.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,oe+1,At,ai.width,ai.height,0,dt,xt,ai.data)}}else{Ct?ft&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,dt,xt,N[Pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,At,dt,xt,N[Pt]);for(let oe=0;oe<Vt.length;oe++){let Je=Vt[oe];Ct?ft&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,oe+1,0,0,dt,xt,Je.image[Pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,oe+1,At,dt,xt,Je.image[Pt])}}}b(T)&&T.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),yt.__version=at.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function vt(C,T,W,ut,at,yt){let bt=r.convert(W.format,W.colorSpace),it=r.convert(W.type),st=M(W.internalFormat,bt,it,W.normalized,W.colorSpace),Mt=n.get(T),Bt=n.get(W);if(Bt.__renderTarget=T,!Mt.__hasExternalTextures){let N=Math.max(1,T.width>>yt),et=Math.max(1,T.height>>yt);at===s.TEXTURE_3D||at===s.TEXTURE_2D_ARRAY?e.texImage3D(at,yt,st,N,et,T.depth,0,bt,it,null):e.texImage2D(at,yt,st,N,et,0,bt,it,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),_t(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,at,Bt.__webglTexture,0,Se(T)):(at===s.TEXTURE_2D||at>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ut,at,Bt.__webglTexture,yt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function qt(C,T,W){if(s.bindRenderbuffer(s.RENDERBUFFER,C),T.depthBuffer){let ut=T.depthTexture,at=ut&&ut.isDepthTexture?ut.type:null,yt=v(T.stencilBuffer,at),bt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;_t(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(T),yt,T.width,T.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(T),yt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,yt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,C)}else{let ut=T.textures;for(let at=0;at<ut.length;at++){let yt=ut[at],bt=r.convert(yt.format,yt.colorSpace),it=r.convert(yt.type),st=M(yt.internalFormat,bt,it,yt.normalized,yt.colorSpace);_t(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(T),st,T.width,T.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(T),st,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,st,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ft(C,T,W){let ut=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(T.depthTexture);at.__renderTarget=T;let yt=ut?T.depthTexture.image[0]:T.depthTexture.image;(!at.__webglTexture||yt.width!==T.width||yt.height!==T.height)&&(yt.width=T.width,yt.height=T.height,T.depthTexture.needsUpdate=!0),ut?E(T.depthTexture,0):pt(T.depthTexture,0);let bt=at.__webglTexture,it=Se(T),st=ut?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,Mt=T.depthTexture.format===Pi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ai)_t(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Mt,st,bt,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,Mt,st,bt,0);else if(T.depthTexture.format===Pi)_t(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Mt,st,bt,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,Mt,st,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(C){let T=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let ut=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ut){let at=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ut.removeEventListener("dispose",at)};ut.addEventListener("dispose",at),T.__depthDisposeCallback=at}T.__boundDepthTexture=ut}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let ut=0;ut<6;ut++)Ft(T.__webglFramebuffer[ut],C,ut);else C.texture.mipmaps.length>0?Ft(T.__webglFramebuffer[0],C,0):Ft(T.__webglFramebuffer,C,0);else if(W){T.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ut]),T.__webglDepthbuffer[ut]===void 0)T.__webglDepthbuffer[ut]=s.createRenderbuffer(),qt(T.__webglDepthbuffer[ut],C,!1);else{let at=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=T.__webglDepthbuffer[ut];s.bindRenderbuffer(s.RENDERBUFFER,yt),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,yt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),qt(T.__webglDepthbuffer,C,!1);else{let at=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,yt),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,yt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ce(C,T,W){let ut=n.get(C);T!==void 0&&vt(ut.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&ie(C)}function me(C){let T=C.texture,W=n.get(C),ut=n.get(T);C.addEventListener("dispose",F),P(C);let at=C.textures,yt=C.isWebGLCubeRenderTarget===!0,bt=at.length>1;if(bt||(ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture()),ut.__version=T.version,a.memory.textures++),yt){W.__webglFramebuffer=[];for(let it=0;it<6;it++)if(T.mipmaps.length>0){W.__webglFramebuffer[it]=[];for(let st=0;st<T.mipmaps.length;st++)W.__webglFramebuffer[it][st]=s.createFramebuffer()}else W.__webglFramebuffer[it]=s.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let it=0;it<T.mipmaps.length;it++)W.__webglFramebuffer[it]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(bt)for(let it=0,st=at.length;it<st;it++){let Mt=n.get(at[it]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&_t(C)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let it=0;it<at.length;it++){let st=at[it];W.__webglColorRenderbuffer[it]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[it]);let Mt=r.convert(st.format,st.colorSpace),Bt=r.convert(st.type),N=M(st.internalFormat,Mt,Bt,st.normalized,st.colorSpace,C.isXRRenderTarget===!0),et=Se(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,et,N,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+it,s.RENDERBUFFER,W.__webglColorRenderbuffer[it])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),qt(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(yt){e.bindTexture(s.TEXTURE_CUBE_MAP,ut.__webglTexture),Et(s.TEXTURE_CUBE_MAP,T);for(let it=0;it<6;it++)if(T.mipmaps.length>0)for(let st=0;st<T.mipmaps.length;st++)vt(W.__webglFramebuffer[it][st],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else vt(W.__webglFramebuffer[it],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);b(T)?S(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let it=0,st=at.length;it<st;it++){let Mt=at[it],Bt=n.get(Mt),N=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(N,Bt.__webglTexture),Et(N,Mt),vt(W.__webglFramebuffer,C,Mt,s.COLOR_ATTACHMENT0+it,N,0),b(Mt)&&S(N)}e.unbindTexture()}else{let it=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(it=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(it,ut.__webglTexture),Et(it,T),T.mipmaps.length>0)for(let st=0;st<T.mipmaps.length;st++)vt(W.__webglFramebuffer[st],C,T,s.COLOR_ATTACHMENT0,it,st);else vt(W.__webglFramebuffer,C,T,s.COLOR_ATTACHMENT0,it,0);b(T)?S(it):T.mipmaps.length>0&&s.texParameteri(it,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ie(C)}function O(C){let T=C.textures;for(let W=0,ut=T.length;W<ut;W++){let at=T[W];if(b(at)&&at.mipmapsAutoUpdate===!0){let yt=y(C),bt=n.get(at).__webglTexture;e.bindTexture(yt,bt),S(yt),e.unbindTexture()}}}let ze=[];function ae(C){if(C.samples>0){if(_t(C)===!1){let T=C.textures,W=C.width,ut=C.height,at=s.COLOR_BUFFER_BIT,yt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=n.get(C),it=T.length>1;if(it)for(let Mt=0;Mt<T.length;Mt++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Mt=0;Mt<T.length;Mt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(at|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(at|=s.STENCIL_BUFFER_BIT)),it){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[Mt]);let Bt=n.get(T[Mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Bt,0)}s.blitFramebuffer(0,0,W,ut,0,0,W,ut,at,s.NEAREST),l===!0&&(ze.length=0,ze.push(s.COLOR_ATTACHMENT0+Mt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ze.push(yt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ze))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),it)for(let Mt=0;Mt<T.length;Mt++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,bt.__webglColorRenderbuffer[Mt]);let Bt=n.get(T[Mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,Bt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Se(C){return Math.min(i.maxSamples,C.samples)}function _t(C){let T=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ke(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Ht(C,T){let W=C.colorSpace,ut=C.format,at=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==fa&&W!==gi&&(fe.getTransfer(W)===Me?(ut!==Hn||at!==_n)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",W)),T}function $t(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=St,this.resetTextureUnits=tt,this.getTextureUnits=H,this.setTextureUnits=lt,this.setTexture2D=pt,this.setTexture2DArray=Q,this.setTexture3D=rt,this.setTextureCube=E,this.rebindTextures=ce,this.setupRenderTarget=me,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=_t,this.dispose=k}function j_(s,t){function e(n,i=gi){let r,a=fe.getTransfer(i);if(n===_n)return s.UNSIGNED_BYTE;if(n===Cl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Pl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===au)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ou)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===su)return s.BYTE;if(n===ru)return s.SHORT;if(n===Fr)return s.UNSIGNED_SHORT;if(n===Rl)return s.INT;if(n===mi)return s.UNSIGNED_INT;if(n===fn)return s.FLOAT;if(n===Rn)return s.HALF_FLOAT;if(n===lu)return s.ALPHA;if(n===cu)return s.RGB;if(n===Hn)return s.RGBA;if(n===Ai)return s.DEPTH_COMPONENT;if(n===Pi)return s.DEPTH_STENCIL;if(n===Or)return s.RED;if(n===Il)return s.RED_INTEGER;if(n===fs)return s.RG;if(n===Ll)return s.RG_INTEGER;if(n===Dl)return s.RGBA_INTEGER;if(n===Va||n===Ha||n===Wa||n===Xa)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nl||n===Ul||n===Fl||n===Ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bl||n===zl||n===kl||n===Gl||n===Vl||n===qa||n===Hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bl||n===zl)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Gl)return r.COMPRESSED_R11_EAC;if(n===Vl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===qa)return r.COMPRESSED_RG11_EAC;if(n===Hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===$l||n===Jl||n===Kl||n===Ql||n===jl||n===tc||n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ql)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$l)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ql)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ec)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ic)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sc||n===rc||n===ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===sc)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oc||n===lc||n===Ya||n===cc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ey=`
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

}`,Cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new wa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ue({vertexShader:ty,fragmentShader:ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends Ei{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new Cu,p={},_=e.getContextAttributes(),b=null,S=null,y=[],M=[],v=new ot,w=null,P=null,R=new nn;R.viewport=new xe;let I=new nn;I.viewport=new xe;let F=[R,I],D=new Tl,B=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let pt=y[Y];return pt===void 0&&(pt=new br,y[Y]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(Y){let pt=y[Y];return pt===void 0&&(pt=new br,y[Y]=pt),pt.getGripSpace()},this.getHand=function(Y){let pt=y[Y];return pt===void 0&&(pt=new br,y[Y]=pt),pt.getHandSpace()};function V(Y){let pt=M.indexOf(Y.inputSource);if(pt===-1)return;let Q=y[pt];Q!==void 0&&(Q.update(Y.inputSource,Y.frame,c||a),Q.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",$);for(let Y=0;Y<y.length;Y++){let pt=M[Y];pt!==null&&(M[Y]=null,y[Y].disconnect(pt))}B=null,k=null,g.reset();for(let Y in p)delete p[Y];if(t.setRenderTarget(b),f=null,u=null,d=null,i=null,S=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),P!==null){let Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",G),i.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,rt=null,E=null;_.depth&&(E=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=_.stencil?Pi:Ai,rt=_.stencil?Hs:mi);let U={colorFormat:e.RGBA8,depthFormat:E,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(U),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Ze(u.textureWidth,u.textureHeight,{format:Hn,type:_n,depthTexture:new qi(u.textureWidth,u.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Q={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Q),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Ze(f.framebufferWidth,f.framebufferHeight,{format:Hn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),St.setContext(i),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(Y){for(let pt=0;pt<Y.removed.length;pt++){let Q=Y.removed[pt],rt=M.indexOf(Q);rt>=0&&(M[rt]=null,y[rt].disconnect(Q))}for(let pt=0;pt<Y.added.length;pt++){let Q=Y.added[pt],rt=M.indexOf(Q);if(rt===-1){for(let U=0;U<y.length;U++)if(U>=M.length){M.push(Q),rt=U;break}else if(M[U]===null){M[U]=Q,rt=U;break}if(rt===-1)break}let E=y[rt];E&&E.connect(Q)}}function q(Y,pt){pt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(pt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let pt=Y.near,Q=Y.far;g.texture!==null&&(g.depthNear>0&&(pt=g.depthNear),g.depthFar>0&&(Q=g.depthFar)),D.near=I.near=R.near=pt,D.far=I.far=R.far=Q,(B!==D.near||k!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,k=D.far),D.layers.mask=Y.layers.mask|6,R.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let rt=Y.parent,E=D.cameras;q(D,rt);for(let U=0;U<E.length;U++)q(E[U],rt);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),tt(Y,D,rt)};function tt(Y,pt,Q){Q===null?Y.matrix.copy(pt.matrixWorld):(Y.matrix.copy(Q.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(pt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(pt.projectionMatrix),Y.projectionMatrixInverse.copy(pt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=va*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Y){return p[Y]};let H=null;function lt(Y,pt){if(h=pt.getViewerPose(c||a),m=pt,h!==null){let Q=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let rt=!1;Q.length!==D.cameras.length&&(D.cameras.length=0,rt=!0);for(let nt=0;nt<Q.length;nt++){let Et=Q[nt],Dt=null;if(f!==null)Dt=f.getViewport(Et);else{let mt=d.getViewSubImage(u,Et);Dt=mt.viewport,nt===0&&(t.setRenderTargetTextures(S,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(S))}let J=F[nt];J===void 0&&(J=new nn,J.layers.enable(nt),J.viewport=new xe,F[nt]=J),J.matrix.fromArray(Et.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Et.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),nt===0&&(D.matrix.copy(J.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),rt===!0&&D.cameras.push(J)}let E=i.enabledFeatures;if(E&&E.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let nt=d.getDepthInformation(Q[0]);nt&&nt.isValid&&nt.texture&&g.init(nt,i.renderState)}if(E&&E.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let nt=0;nt<Q.length;nt++){let Et=Q[nt].camera;if(Et){let Dt=p[Et];Dt||(Dt=new wa,p[Et]=Dt);let J=d.getCameraImage(Et);Dt.sourceTexture=J}}}}for(let Q=0;Q<y.length;Q++){let rt=M[Q],E=y[Q];rt!==null&&E!==void 0&&E.update(rt,pt,c||a)}H&&H(Y,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),m=null}let St=new lp;St.setAnimationLoop(lt),this.setAnimationLoop=function(Y){H=Y},this.dispose=function(){}}},ny=new re,xp=new ee;xp.set(-1,0,0,0,1,0,0,0,1);function iy(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,gu(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,_,b,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,S)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,_,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===dn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===dn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),b=_.envMap,S=_.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(ny.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(xp),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function sy(s,t,e,n){let i={},r={};function a(_,b){let S=b.program;n.uniformBlockBinding(_,S,i[_.id])}function o(_,b){let S=i[_.id];S===void 0&&(m(_),S=l(_),i[_.id]=S,_.addEventListener("dispose",g));let y=b.program;n.updateUBOMapping(_,y);let M=t.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let b=s.createBuffer(),S=_.__size,y=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,S,y),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(_){let b=i[_.id],S=_.uniforms,y=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let M=0,v=S.length;M<v;M++){let w=S[M];if(Array.isArray(w))for(let P=0,R=w.length;P<R;P++)h(w[P],M,P,y);else h(w,M,0,y)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,b,S,y){if(u(_,b,S,y)===!0){let M=_.__offset,v=_.value;if(Array.isArray(v)){let w=0;for(let P=0;P<v.length;P++){let R=v[P],I=x(R,!0);d(R,_.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,_.__data)}}function d(_,b,S){typeof _=="number"||typeof _=="boolean"?b[S]=_:_.isMatrix3?(b[S]=_.elements[0],b[S+1]=_.elements[1],b[S+2]=_.elements[2],b[S+3]=0,b[S+4]=_.elements[3],b[S+5]=_.elements[4],b[S+6]=_.elements[5],b[S+7]=0,b[S+8]=_.elements[6],b[S+9]=_.elements[7],b[S+10]=_.elements[8],b[S+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-S),S):_.toArray(b,S)}function u(_,b,S,y){let M=_.value,v=b+"_"+S;if(Array.isArray(M)){y[v]===void 0&&(y[v]=[]);let w=y[v],P=!1;for(let R=0;R<M.length;R++)f(M[R],w,R)===!0&&(P=!0);return P}return f(M,y,v)}function f(_,b,S){if(b[S]===void 0)return typeof _=="number"||typeof _=="boolean"?b[S]=_:ArrayBuffer.isView(_)?b[S]=_.slice():b[S]=_.clone(),!0;{let y=b[S];if(typeof _=="number"||typeof _=="boolean"){if(y!==_)return b[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(y.equals(_)===!1)return y.copy(_),!0}}return!1}function m(_){let b=_.uniforms,S=0,y=16;for(let v=0,w=b.length;v<w;v++){let P=Array.isArray(b[v])?b[v]:[b[v]];for(let R=0,I=P.length;R<I;R++){let F=P[R],D=Array.isArray(F.value)?F.value:[F.value],B=Array.isArray(b[v])||Array.isArray(F.value),k=S;for(let G=0,$=D.length;G<$;G++){let q=D[G],tt=x(q,B),H=S%y,lt=H%tt.boundary,St=H+lt;S+=lt,St!==0&&y-St<tt.storage&&(S+=y-St),G===0&&(k=S),S+=tt.storage}let V=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new V((S-k)/Float32Array.BYTES_PER_ELEMENT),F.__offset=k}}let M=S%y;return M>0&&(S+=y-M),_.__size=S,_.__cache={},this}function x(_,b){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(_){let b=_.target;b.removeEventListener("dispose",g),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:p}}var ry=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function ay(){return Li===null&&(Li=new Wi(ry,16,16,fs,Rn),Li.name="DFG_LUT",Li.minFilter=Qe,Li.magFilter=Qe,Li.wrapS=bi,Li.wrapT=bi,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var gc=class{constructor(t={}){let{canvas:e=Af(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=_n}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=f,g=new Set([Dl,Ll,Il]),p=new Set([_n,mi,Fr,Hs,Cl,Pl]),_=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,M=null,v=[],w=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,F=null,D=null,B=null,k=null;this._outputColorSpace=Ye;let V=0,G=0,$=null,q=-1,tt=null,H=new xe,lt=new xe,St=null,Y=new Zt(0),pt=0,Q=e.width,rt=e.height,E=1,U=null,j=null,nt=new xe(0,0,Q,rt),Et=new xe(0,0,Q,rt),Dt=!1,J=new jn,mt=new al,ht=!1,Rt=!1,vt=new re,qt=new L,Ft=new xe,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function me(){return $===null?E:1}let O=n;function ze(A,z){return e.getContext(A,z)}let ae,Se,_t,ke,Ht,$t,C,T,W,ut,at,yt,bt,it,st,Mt,Bt,N,et,dt,xt,At,Ct;try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),O===null){let z="webgl2";if(O=ze(z,A),O===null)throw ze(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(A){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Yt("WebGLRenderer: "+A.message),A}function Jt(){ae=new vx(O),ae.init(),xt=new j_(O,ae),Se=new ax(O,ae,t,xt),_t=new K_(O,ae),Se.reversedDepthBuffer&&u&&_t.buffers.depth.setReversed(!0),D=O.createFramebuffer(),B=O.createFramebuffer(),k=O.createFramebuffer(),ke=new yx(O),Ht=new O_,$t=new Q_(O,ae,_t,Ht,Se,xt,ke),C=new gx(R),T=new _0(O),At=new sx(O,T),W=new xx(O,T,ke,At),ut=new Sx(O,W,T,At,ke),N=new Mx(O,Se,$t),st=new ox(Ht),at=new F_(R,C,ae,Se,At,st),yt=new iy(R,Ht),bt=new z_,it=new X_(ae),Bt=new ix(R,C,_t,ut,m,l),Mt=new J_(R,ut,Se),Ct=new sy(O,ke,Se,_t),et=new rx(O,ae,ke),dt=new _x(O,ae,ke),ke.programs=at.programs,R.capabilities=Se,R.extensions=ae,R.properties=Ht,R.renderLists=bt,R.shadowMap=Mt,R.state=_t,R.info=ke}x!==_n&&(P=new wx(x,e.width,e.height,o,i,r));let ft=new Pu(R,O);this.xr=ft,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=ae.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ae.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return E},this.setPixelRatio=function(A){A===void 0||A===E||(E=A,this.setSize(Q,rt,!1))},this.getSize=function(A){return A.set(Q,rt)},this.setSize=function(A,z,K=!0){if(ft.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=A,rt=z,e.width=Math.floor(A*E),e.height=Math.floor(z*E),K===!0&&(e.style.width=A+"px",e.style.height=z+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(Q*E,rt*E).floor()},this.setDrawingBufferSize=function(A,z,K){Q=A,rt=z,E=K,e.width=Math.floor(A*K),e.height=Math.floor(z*K),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(x===_n){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(H)},this.getViewport=function(A){return A.copy(nt)},this.setViewport=function(A,z,K,X){A.isVector4?nt.set(A.x,A.y,A.z,A.w):nt.set(A,z,K,X),_t.viewport(H.copy(nt).multiplyScalar(me()).round())},this.getScissor=function(A){return A.copy(Et)},this.setScissor=function(A,z,K,X){A.isVector4?Et.set(A.x,A.y,A.z,A.w):Et.set(A,z,K,X),_t.scissor(lt.copy(Et).multiplyScalar(me()).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(A){_t.setScissorTest(Dt=A)},this.setOpaqueSort=function(A){U=A},this.setTransparentSort=function(A){j=A},this.getClearColor=function(A){return A.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,K=!0){let X=0;if(A){let Z=!1;if($!==null){let wt=$.texture.format;Z=g.has(wt)}if(Z){let wt=$.texture.type,zt=p.has(wt),Tt=Bt.getClearColor(),Nt=Bt.getClearAlpha(),Xt=Tt.r,Qt=Tt.g,de=Tt.b;zt?(_[0]=Xt,_[1]=Qt,_[2]=de,_[3]=Nt,O.clearBufferuiv(O.COLOR,0,_)):(b[0]=Xt,b[1]=Qt,b[2]=de,b[3]=Nt,O.clearBufferiv(O.COLOR,0,b))}else X|=O.COLOR_BUFFER_BIT}z&&(X|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(X|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&O.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),P!==null&&P.dispose(),Bt.dispose(),bt.dispose(),it.dispose(),$t.dispose(),Ht.dispose(),C.dispose(),ut.dispose(),W.dispose(),At.dispose(),Ct.dispose(),at.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",td),ft.removeEventListener("sessionend",ed),Ts.stop()};function se(A){A.preventDefault(),ga("WebGLRenderer: Context Lost."),I=!0}function Vt(){ga("WebGLRenderer: Context Restored."),I=!1;let A=ke.autoReset,z=Mt.enabled,K=Mt.autoUpdate,X=Mt.needsUpdate,Z=Mt.type;Jt(),ke.autoReset=A,Mt.enabled=z,Mt.autoUpdate=K,Mt.needsUpdate=X,Mt.type=Z}function Pt(A){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function oe(A){let z=A.target;z.removeEventListener("dispose",oe),Je(z)}function Je(A){ai(A),Ht.remove(A)}function ai(A){let z=Ht.get(A).programs;z!==void 0&&(z.forEach(function(K){at.releaseProgram(K)}),(A.isShaderMaterial||A.isNodeMaterial)&&at.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,K,X,Z,wt){z===null&&(z=ie);let zt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Tt=Qp(A,z,K,X,Z);_t.setMaterial(X,zt);let Nt=K.index,Xt=1;if(X.wireframe===!0){if(Nt=W.getWireframeAttribute(K),Nt===void 0)return;Xt=2}let Qt=K.drawRange,de=K.attributes.position,Gt=Qt.start*Xt,he=(Qt.start+Qt.count)*Xt;wt!==null&&(Gt=Math.max(Gt,wt.start*Xt),he=Math.min(he,(wt.start+wt.count)*Xt)),Nt!==null?(Gt=Math.max(Gt,0),he=Math.min(he,Nt.count)):de!=null&&(Gt=Math.max(Gt,0),he=Math.min(he,de.count));let He=he-Gt;if(He<0||He===1/0)return;At.setup(Z,X,Tt,K,Nt);let Re,Ae=et;if(Nt!==null&&(Re=T.get(Nt),Ae=dt,Ae.setIndex(Re)),Z.isMesh)X.wireframe===!0?(_t.setLineWidth(X.wireframeLinewidth*me()),Ae.setMode(O.LINES)):Ae.setMode(O.TRIANGLES);else if(Z.isLine){let pn=X.linewidth;pn===void 0&&(pn=1),_t.setLineWidth(pn*me()),Z.isLineSegments?Ae.setMode(O.LINES):Z.isLineLoop?Ae.setMode(O.LINE_LOOP):Ae.setMode(O.LINE_STRIP)}else Z.isPoints?Ae.setMode(O.POINTS):Z.isSprite&&Ae.setMode(O.TRIANGLES);if(Z.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))Ae.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let pn=Z._multiDrawStarts,kt=Z._multiDrawCounts,wn=Z._multiDrawCount,_e=Nt?T.get(Nt).bytesPerElement:1,As=Ht.get(X).currentProgram.getUniforms();for(let mn=0;mn<wn;mn++)As.setValue(O,"_gl_DrawID",mn),Ae.render(pn[mn]/_e,kt[mn])}else if(Z.isInstancedMesh)Ae.renderInstances(Gt,He,Z.count);else if(K.isInstancedBufferGeometry){let pn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,kt=Math.min(K.instanceCount,pn);Ae.renderInstances(Gt,He,kt)}else Ae.render(Gt,He)};function ju(A,z,K,X){F!==null&&A.isNodeMaterial&&F.setObject(X,A),ht===!0&&st.setState(A,K,!1),A.transparent===!0&&A.side===be&&A.forceSinglePass===!1?(A.side=dn,A.needsUpdate=!0,jr(A,z,X),A.side=hs,A.needsUpdate=!0,jr(A,z,X),A.side=be):jr(A,z,X)}this.compile=function(A,z,K=null){K===null&&(K=A),F!==null&&F.renderStart(A,z,K),M=it.get(K),M.init(z),w.push(M),K.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),A!==K&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),Rt=this.localClippingEnabled,ht=st.init(this.clippingPlanes,Rt),ht===!0&&st.setGlobalState(this.clippingPlanes,z),F!==null&&Mt.render(M.state.shadowsArray,K,z);let X=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let wt=Z.material;if(wt)if(Array.isArray(wt))for(let zt=0;zt<wt.length;zt++){let Tt=wt[zt];ju(Tt,K,z,Z),X.add(Tt)}else ju(wt,K,z,Z),X.add(wt)}),M=w.pop(),F!==null&&F.renderEnd(),X},this.compileAsync=function(A,z,K=null){let X=this.compile(A,z,K);return new Promise(Z=>{function wt(){if(X.forEach(function(zt){let Nt=Ht.get(zt).currentProgram;(Nt===void 0||Nt.isReady())&&X.delete(zt)}),X.size===0){Z(A);return}setTimeout(wt,10)}ae.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let nh=null;function Jp(A){nh&&nh(A)}function td(){Ts.stop()}function ed(){Ts.start()}let Ts=new lp;Ts.setAnimationLoop(Jp),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(A){nh=A,ft.setAnimationLoop(A),A===null?Ts.stop():Ts.start()},ft.addEventListener("sessionstart",td),ft.addEventListener("sessionend",ed),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(A,z);let K=ft.enabled===!0&&ft.isPresenting===!0,X=P!==null&&($===null||K)&&P.begin(R,$);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(z),z=ft.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,z,$),M=it.get(A,w.length),M.init(z),M.state.textureUnits=$t.getTextureUnits(),w.push(M),vt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?mt.setFromArrayCamera(z):J.setFromProjectionMatrix(vt,Jn,z.reversedDepth),Rt=this.localClippingEnabled,ht=st.init(this.clippingPlanes,Rt),y=bt.get(A,v.length),y.init(),v.push(y),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let zt=R.xr.getDepthSensingMesh();zt!==null&&ih(zt,z,-1/0,R.sortObjects)}ih(A,z,0,R.sortObjects),y.finish(),F!==null&&F.updateLights(M.state.lightsArray),R.sortObjects===!0&&y.sort(U,j),ce=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,ce&&Bt.addToRenderList(y,A),this.info.autoReset===!0&&this.info.reset(),ht===!0&&st.beginShadows();let Z=M.state.shadowsArray;if(Mt.render(Z,A,z),ht===!0&&st.endShadows(),(X&&P.hasRenderPass())===!1){let zt=y.opaque,Tt=y.transmissive;if(M.setupLights(),z.isArrayCamera){let Nt=z.cameras;if(Tt.length>0)for(let Xt=0,Qt=Nt.length;Xt<Qt;Xt++){let de=Nt[Xt];id(zt,Tt,A,de)}ce&&Bt.render(A);for(let Xt=0,Qt=Nt.length;Xt<Qt;Xt++){let de=Nt[Xt];nd(y,A,de,de.viewport)}}else Tt.length>0&&id(zt,Tt,A,z),ce&&Bt.render(A),nd(y,A,z)}$!==null&&G===0&&($t.updateMultisampleRenderTarget($),$t.updateRenderTargetMipmap($)),X&&P.end(R),A.isScene===!0&&A.onAfterRender(R,A,z),At.resetDefaultState(),q=-1,tt=null,w.pop(),w.length>0?(M=w[w.length-1],$t.setTextureUnits(M.state.textureUnits),ht===!0&&st.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?y=v[v.length-1]:y=null,F!==null&&F.renderEnd()};function ih(A,z,K,X){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let zt=z.isArrayCamera?mt:J;if(!A.frustumCulled||A.intersectsFrustum(zt)){X&&Ft.setFromMatrixPosition(A.matrixWorld).applyMatrix4(vt);let Tt=ut.update(A),Nt=A.material;Nt.visible&&y.push(A,Tt,Nt,K,Ft.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){let zt=z.isArrayCamera?mt:J;if(!A.frustumCulled||A.intersectsFrustum(zt)){let Tt=ut.update(A),Nt=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ft.copy(A.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Ft.copy(Tt.boundingSphere.center)),Ft.applyMatrix4(A.matrixWorld).applyMatrix4(vt)),Array.isArray(Nt)){let Xt=Tt.groups;for(let Qt=0,de=Xt.length;Qt<de;Qt++){let Gt=Xt[Qt],he=Nt[Gt.materialIndex];he&&he.visible&&y.push(A,Tt,he,K,Ft.z,Gt,z)}}else Nt.visible&&y.push(A,Tt,Nt,K,Ft.z,null,z)}}}let wt=A.children;for(let zt=0,Tt=wt.length;zt<Tt;zt++)ih(wt[zt],z,K,X)}function nd(A,z,K,X){let{opaque:Z,transmissive:wt,transparent:zt}=A;M.setupLightsView(K),ht===!0&&st.setGlobalState(R.clippingPlanes,K),X&&_t.viewport(H.copy(X)),Z.length>0&&uo(Z,z,K),wt.length>0&&uo(wt,z,K),zt.length>0&&uo(zt,z,K),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function id(A,z,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[X.id]===void 0){let Gt=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[X.id]=new Ze(1,1,{generateMipmaps:!0,type:Gt?Rn:_n,minFilter:Vn,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let wt=M.state.transmissionRenderTarget[X.id],zt=X.viewport||H;wt.setSize(zt.z*R.transmissionResolutionScale,zt.w*R.transmissionResolutionScale);let Tt=R.getRenderTarget(),Nt=R.getActiveCubeFace(),Xt=R.getActiveMipmapLevel();R.setRenderTarget(wt),R.getClearColor(Y),pt=R.getClearAlpha(),pt<1&&R.setClearColor(16777215,.5),R.clear(),ce&&Bt.render(K);let Qt=R.toneMapping;R.toneMapping=Nn;let de=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),M.setupLightsView(X),ht===!0&&st.setGlobalState(R.clippingPlanes,X),uo(A,K,X),$t.updateMultisampleRenderTarget(wt),$t.updateRenderTargetMipmap(wt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let he=0,He=z.length;he<He;he++){let Re=z[he],{object:Ae,geometry:pn,material:kt,group:wn}=Re;if(kt.side===be&&Ae.layers.test(X.layers)){let _e=kt.side;kt.side=dn,kt.needsUpdate=!0,sd(Ae,K,X,pn,kt,wn),kt.side=_e,kt.needsUpdate=!0,Gt=!0}}Gt===!0&&($t.updateMultisampleRenderTarget(wt),$t.updateRenderTargetMipmap(wt))}R.setRenderTarget(Tt,Nt,Xt),R.setClearColor(Y,pt),de!==void 0&&(X.viewport=de),R.toneMapping=Qt}function uo(A,z,K){let X=z.isScene===!0?z.overrideMaterial:null;for(let Z=0,wt=A.length;Z<wt;Z++){let zt=A[Z],{object:Tt,geometry:Nt,group:Xt}=zt,Qt=zt.material;Qt.allowOverride===!0&&X!==null&&(Qt=X),Tt.layers.test(K.layers)&&sd(Tt,z,K,Nt,Qt,Xt)}}function sd(A,z,K,X,Z,wt){F!==null&&Z.isNodeMaterial&&F.setObject(A,Z),A.onBeforeRender(R,z,K,X,Z,wt),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(R,z,K,X,A,wt),Z.transparent===!0&&Z.side===be&&Z.forceSinglePass===!1?(Z.side=dn,Z.needsUpdate=!0,R.renderBufferDirect(K,z,X,Z,A,wt),Z.side=hs,Z.needsUpdate=!0,R.renderBufferDirect(K,z,X,Z,A,wt),Z.side=be):R.renderBufferDirect(K,z,X,Z,A,wt),A.onAfterRender(R,z,K,X,Z,wt)}function rd(A){let z=0;for(let K of A)K.texture!==null&&z++;return z}function jr(A,z,K){z.isScene!==!0&&(z=ie);let X=Ht.get(A),Z=M.state.lights,wt=M.state.shadowsArray,zt=Z.state.version,Tt=at.getParameters(A,Z.state,wt,z,K,M.state.lightProbeGridArray),Nt=at.getProgramCacheKey(Tt),Xt=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,X.fog=z.fog;let Qt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=C.get(A.envMap||X.environment,Qt),X.envMapRotation=X.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Xt===void 0&&(A.addEventListener("dispose",oe),Xt=new Map,X.programs=Xt,X.programVariants=new Map);let de=Xt.get(Nt);if(de!==void 0){if(X.currentProgram===de&&X.lightsStateVersion===zt)return od(A,Tt),de}else Tt.uniforms=at.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,K,Tt),A.onBeforeCompile(Tt,R),de=at.acquireProgram(Tt,Nt),Xt.set(Nt,de),X.uniforms=Tt.uniforms;let Gt=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Gt.clippingPlanes=st.uniform),od(A,Tt),X.needsLights=tm(A),X.lightsStateVersion=zt,X.needsLights&&(Gt.ambientLightColor.value=Z.state.ambient,Gt.sunLights.value=Z.state.sun,Gt.sunLightShadows.value=Z.state.sunShadow,Gt.directionalLights.value=Z.state.directional,Gt.directionalLightShadows.value=Z.state.directionalShadow,Gt.spotLights.value=Z.state.spot,Gt.spotLightShadows.value=Z.state.spotShadow,Gt.rectAreaLights.value=Z.state.rectArea,Gt.ltc_1.value=Z.state.rectAreaLTC1,Gt.ltc_2.value=Z.state.rectAreaLTC2,Gt.pointLights.value=Z.state.point,Gt.pointLightShadows.value=Z.state.pointShadow,Gt.hemisphereLights.value=Z.state.hemi,Gt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Gt.sunShadowCascade.value=Z.state.sunShadowCascade,Gt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Gt.spotLightMatrix.value=Z.state.spotLightMatrix,Gt.spotLightMap.value=Z.state.spotLightMap,Gt.pointShadowMatrix.value=Z.state.pointShadowMatrix),X.numLightProbeGrids=rd(M.state.lightProbeGridArray),X.currentProgram=de,X.uniformsList=null,de}function Kp(A,z,K,X,Z){let wt=Ht.get(A),zt=wt.currentProgram.id+","+X+","+Z,Tt=wt.programVariants.get(zt);return Tt===void 0?(Tt=jr(A,z,K),wt.programVariants.set(zt,Tt)):(wt.currentProgram=Tt,wt.uniformsList=null,wt.outputColorSpace=X,wt.toneMapping=Z),Tt}function ad(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=Br.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function od(A,z){let K=Ht.get(A);K.outputColorSpace=z.outputColorSpace,K.batching=z.batching,K.batchingColor=z.batchingColor,K.instancing=z.instancing,K.instancingColor=z.instancingColor,K.instancingMorph=z.instancingMorph,K.skinning=z.skinning,K.morphTargets=z.morphTargets,K.morphNormals=z.morphNormals,K.morphColors=z.morphColors,K.morphTargetsCount=z.morphTargetsCount,K.numClippingPlanes=z.numClippingPlanes,K.numIntersection=z.numClipIntersection,K.vertexAlphas=z.vertexAlphas,K.vertexTangents=z.vertexTangents,K.toneMapping=z.toneMapping}function Qp(A,z,K,X,Z){z.isScene!==!0&&(z=ie),$t.resetTextureUnits();let wt=z.fog,zt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?z.environment:null,Tt=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:fe.workingColorSpace,Nt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Xt=C.get(X.envMap||zt,Nt),Qt=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,de=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Gt=!!K.morphAttributes.position,he=!!K.morphAttributes.normal,He=!!K.morphAttributes.color,Re=Nn;X.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Re=R.toneMapping);let Ae=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,pn=Ae!==void 0?Ae.length:0,kt=Ht.get(X),wn=M.state.lights;if(ht===!0&&(Rt===!0||A!==tt)){let Ie=A===tt&&X.id===q;st.setState(X,A,Ie)}let _e=!1,As=!1;X.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==wn.state.version||Z.isBatchedMesh&&kt.batching===!1||!Z.isBatchedMesh&&kt.batching===!0||Z.isBatchedMesh&&kt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&kt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&kt.instancing===!1||!Z.isInstancedMesh&&kt.instancing===!0||Z.isSkinnedMesh&&kt.skinning===!1||!Z.isSkinnedMesh&&kt.skinning===!0||Z.isInstancedMesh&&kt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&kt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&kt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&kt.instancingMorph===!1&&Z.morphTexture!==null||kt.envMap!==Xt||X.fog===!0&&kt.fog!==wt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==st.numPlanes||kt.numIntersection!==st.numIntersection)||kt.vertexAlphas!==Qt||kt.vertexTangents!==de||kt.morphTargets!==Gt||kt.morphNormals!==he||kt.morphColors!==He||kt.morphTargetsCount!==pn||kt.numLightProbeGrids!==rd(M.state.lightProbeGridArray)?_e=!0:(kt.outputColorSpace!==Tt||kt.toneMapping!==Re)&&(As=!0):(_e=!0,kt.__version=X.version);let mn=kt.currentProgram;(_e===!0||As===!0)&&(mn=As===!0?Kp(X,z,Z,Tt,Re):jr(X,z,Z),F&&X.isNodeMaterial&&F.onUpdateProgram(X,mn,kt));let fo=!1,ts=!1,Es=!1,ve=mn.getUniforms(),on=kt.uniforms;if(_t.useProgram(mn.program)&&(fo=!0,ts=!0,Es=!0),X.id!==q&&(q=X.id,ts=!0),fo||tt!==A){_t.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ve.setValue(O,"projectionMatrix",A.projectionMatrix),ve.setValue(O,"viewMatrix",A.matrixWorldInverse);let en=ve.map.cameraPosition;en!==void 0&&en.setValue(O,qt.setFromMatrixPosition(A.matrixWorld)),Se.logarithmicDepthBuffer&&ve.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ve.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),tt!==A&&(tt=A,ts=!0,Es=!0)}if(kt.needsLights&&(wn.state.sunShadowMap.length>0&&ve.setValue(O,"sunShadowMap",wn.state.sunShadowMap,$t),wn.state.directionalShadowMap.length>0&&ve.setValue(O,"directionalShadowMap",wn.state.directionalShadowMap,$t),wn.state.spotShadowMap.length>0&&ve.setValue(O,"spotShadowMap",wn.state.spotShadowMap,$t),wn.state.pointShadowMap.length>0&&ve.setValue(O,"pointShadowMap",wn.state.pointShadowMap,$t)),Z.isSkinnedMesh){ve.setOptional(O,Z,"bindMatrix"),ve.setOptional(O,Z,"bindMatrixInverse");let Ie=Z.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),ve.setValue(O,"boneTexture",Ie.boneTexture,$t))}Z.isBatchedMesh&&(ve.setOptional(O,Z,"batchingTexture"),ve.setValue(O,"batchingTexture",Z._matricesTexture,$t),ve.setOptional(O,Z,"batchingIdTexture"),ve.setValue(O,"batchingIdTexture",Z._indirectTexture,$t),ve.setOptional(O,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ve.setValue(O,"batchingColorTexture",Z._colorsTexture,$t));let oi=K.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&N.update(Z,K,mn),(ts||kt.receiveShadow!==Z.receiveShadow)&&(kt.receiveShadow=Z.receiveShadow,ve.setValue(O,"receiveShadow",Z.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&z.environment!==null&&(on.envMapIntensity.value=z.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=ay()),ts){if(ve.setValue(O,"toneMappingExposure",R.toneMappingExposure),kt.needsLights&&jp(on,Es),wt&&X.fog===!0&&yt.refreshFogUniforms(on,wt),yt.refreshMaterialUniforms(on,X,E,rt,M.state.transmissionRenderTarget[A.id]),kt.needsLights&&kt.numLightProbeGrids>0){let Ie=S,en=0;for(let yi of M.state.lightProbeGridArray)yi.texture!==null&&(Ie.textures[en]=yi.texture,Ie.min[en]=yi.boundingBox.min,Ie.max[en]=yi.boundingBox.max,Ie.resolution[en]=yi.resolution,Ie.intensity[en]=yi.intensity,en++);for(let yi in Ie)Ie[yi].length=en;on.probesSH.value=Ie.textures,on.probesMin.value=Ie.min,on.probesMax.value=Ie.max,on.probesResolution.value=Ie.resolution,on.probesIntensity.value=Ie.intensity}Br.upload(O,ad(kt),on,$t)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Br.upload(O,ad(kt),on,$t),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ve.setValue(O,"center",Z.center),ve.setValue(O,"modelViewMatrix",Z.modelViewMatrix),ve.setValue(O,"normalMatrix",Z.normalMatrix),ve.setValue(O,"modelMatrix",Z.matrixWorld),X.uniformsGroups!==void 0){let Ie=X.uniformsGroups;for(let en=0,yi=Ie.length;en<yi;en++){let cd=Ie[en];Ct.update(cd,mn),Ct.bind(cd,mn)}}return mn}function jp(A,z){A.ambientLightColor.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function tm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(A,z,K){let X=Ht.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ht.get(A.texture).__webglTexture=z,Ht.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let K=Ht.get(A);K.__webglFramebuffer=z,K.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,K=0){$=A,V=z,G=K;let X=null,Z=!1,wt=!1;if(A){let Tt=Ht.get(A);if(Tt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(O.FRAMEBUFFER,Tt.__webglFramebuffer),H.copy(A.viewport),lt.copy(A.scissor),St=A.scissorTest,_t.viewport(H),_t.scissor(lt),_t.setScissorTest(St),q=-1;return}else if(Tt.__webglFramebuffer===void 0)$t.setupRenderTarget(A);else if(Tt.__hasExternalTextures)$t.rebindTextures(A,Ht.get(A.texture).__webglTexture,Ht.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Qt=A.depthTexture;if(Tt.__boundDepthTexture!==Qt){if(Qt!==null&&Ht.has(Qt)&&(A.width!==Qt.image.width||A.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(A)}}let Nt=A.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(wt=!0);let Xt=Ht.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Xt[z])?X=Xt[z][K]:X=Xt[z],Z=!0):A.samples>0&&$t.useMultisampledRTT(A)===!1?X=Ht.get(A).__webglMultisampledFramebuffer:Array.isArray(Xt)?X=Xt[K]:X=Xt,H.copy(A.viewport),lt.copy(A.scissor),St=A.scissorTest}else H.copy(nt).multiplyScalar(E).round(),lt.copy(Et).multiplyScalar(E).round(),St=Dt;if(K!==0&&(X=D),_t.bindFramebuffer(O.FRAMEBUFFER,X)&&_t.drawBuffers(A,X),_t.viewport(H),_t.scissor(lt),_t.setScissorTest(St),Z){let Tt=Ht.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+z,Tt.__webglTexture,K)}else if(wt){let Tt=z;for(let Nt=0;Nt<A.textures.length;Nt++){let Xt=Ht.get(A.textures[Nt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Nt,Xt.__webglTexture,K,Tt)}}else if(A!==null&&K!==0){let Tt=Ht.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Tt.__webglTexture,K)}q=-1};function ld(A){let z=Ht.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=Se.textureFormatReadable(A.format),z.__typeReadable=Se.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,K,X,Z,wt,zt,Tt=0){if(!(A&&A.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&zt!==void 0&&(Nt=Nt[zt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let Xt=_t.getBoundFramebuffer(O.READ_FRAMEBUFFER);_t.bindFramebuffer(O.READ_FRAMEBUFFER,Nt);try{let Qt=A.textures[Tt],de=Qt.format,Gt=Qt.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Tt);let he=ld(Qt);if(he.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-X&&K>=0&&K<=A.height-Z&&O.readPixels(z,K,X,Z,xt.convert(de),xt.convert(Gt),wt)}finally{_t.bindFramebuffer(O.READ_FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(A,z,K,X,Z,wt,zt,Tt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&zt!==void 0&&(Nt=Nt[zt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(z>=0&&z<=A.width-X&&K>=0&&K<=A.height-Z){let Xt=_t.getBoundFramebuffer(O.READ_FRAMEBUFFER);_t.bindFramebuffer(O.READ_FRAMEBUFFER,Nt);let Qt=A.textures[Tt],de=Qt.format,Gt=Qt.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Tt);let he=ld(Qt);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,He),O.bufferData(O.PIXEL_PACK_BUFFER,wt.byteLength,O.STREAM_READ),O.readPixels(z,K,X,Z,xt.convert(de),xt.convert(Gt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(O.READ_FRAMEBUFFER,Xt);let Re=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Rf(O,Re,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,He),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,wt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(He),O.deleteSync(Re),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,K=0){let X=Math.pow(2,-K),Z=Math.floor(A.image.width*X),wt=Math.floor(A.image.height*X),zt=z!==null?z.x:0,Tt=z!==null?z.y:0;$t.setTexture2D(A,0),_t.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,K,0,0,zt,Tt,Z,wt),_t.unbindTexture()},this.copyTextureToTexture=function(A,z,K=null,X=null,Z=0,wt=0){let zt,Tt,Nt,Xt,Qt,de,Gt,he,He,Re=A.isCompressedTexture?A.mipmaps[wt]:A.image;if(K!==null)zt=K.max.x-K.min.x,Tt=K.max.y-K.min.y,Nt=K.isBox3?K.max.z-K.min.z:1,Xt=K.min.x,Qt=K.min.y,de=K.isBox3?K.min.z:0;else{let ve=Math.pow(2,-Z);zt=Math.floor(A.width*ve),Tt=Math.floor(A.height*ve),A.isDataArrayTexture?Nt=Re.depth:A.isData3DTexture?Nt=Math.floor(Re.depth*ve):Nt=1,Xt=0,Qt=0,de=0}X!==null?(Gt=X.x,he=X.y,He=X.z):(Gt=0,he=0,He=0);let Ae=xt.convert(z.format),pn=xt.convert(z.type),kt;z.isData3DTexture?($t.setTexture3D(z,0),kt=O.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?($t.setTexture2DArray(z,0),kt=O.TEXTURE_2D_ARRAY):($t.setTexture2D(z,0),kt=O.TEXTURE_2D),_t.activeTexture(O.TEXTURE0),_t.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),_t.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),_t.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);let wn=_t.getParameter(O.UNPACK_ROW_LENGTH),_e=_t.getParameter(O.UNPACK_IMAGE_HEIGHT),As=_t.getParameter(O.UNPACK_SKIP_PIXELS),mn=_t.getParameter(O.UNPACK_SKIP_ROWS),fo=_t.getParameter(O.UNPACK_SKIP_IMAGES);_t.pixelStorei(O.UNPACK_ROW_LENGTH,Re.width),_t.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Re.height),_t.pixelStorei(O.UNPACK_SKIP_PIXELS,Xt),_t.pixelStorei(O.UNPACK_SKIP_ROWS,Qt),_t.pixelStorei(O.UNPACK_SKIP_IMAGES,de);let ts=A.isDataArrayTexture||A.isData3DTexture,Es=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let ve=Ht.get(A),on=Ht.get(z),oi=Ht.get(ve.__renderTarget),Ie=Ht.get(on.__renderTarget);_t.bindFramebuffer(O.READ_FRAMEBUFFER,oi.__webglFramebuffer),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let en=0;en<Nt;en++)ts&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ht.get(A).__webglTexture,Z,de+en),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ht.get(z).__webglTexture,wt,He+en)),O.blitFramebuffer(Xt,Qt,Xt+zt,Qt+Tt,Gt,he,Gt+zt,he+Tt,O.DEPTH_BUFFER_BIT,O.NEAREST);_t.bindFramebuffer(O.READ_FRAMEBUFFER,null),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||Ht.has(A)){let ve=Ht.get(A),on=Ht.get(z);_t.bindFramebuffer(O.READ_FRAMEBUFFER,B),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let oi=0;oi<Nt;oi++)ts?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ve.__webglTexture,Z,de+oi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ve.__webglTexture,Z),Es?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,on.__webglTexture,wt,He+oi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,on.__webglTexture,wt),Z!==0?O.blitFramebuffer(Xt,Qt,Xt+zt,Qt+Tt,Gt,he,Gt+zt,he+Tt,O.COLOR_BUFFER_BIT,O.NEAREST):Es?O.copyTexSubImage3D(kt,wt,Gt,he,He+oi,Xt,Qt,zt,Tt):O.copyTexSubImage2D(kt,wt,Gt,he,Xt,Qt,zt,Tt);_t.bindFramebuffer(O.READ_FRAMEBUFFER,null),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Es?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(kt,wt,Gt,he,He,zt,Tt,Nt,Ae,pn,Re.data):z.isCompressedArrayTexture?O.compressedTexSubImage3D(kt,wt,Gt,he,He,Re.width,Re.height,Nt,Ae,Re.data):O.texSubImage3D(kt,wt,Gt,he,He,zt,Tt,Nt,Ae,pn,Re):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,wt,Gt,he,zt,Tt,Ae,pn,Re.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,wt,Gt,he,Re.width,Re.height,Ae,Re.data):O.texSubImage2D(O.TEXTURE_2D,wt,Gt,he,zt,Tt,Ae,pn,Re);_t.pixelStorei(O.UNPACK_ROW_LENGTH,wn),_t.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_e),_t.pixelStorei(O.UNPACK_SKIP_PIXELS,As),_t.pixelStorei(O.UNPACK_SKIP_ROWS,mn),_t.pixelStorei(O.UNPACK_SKIP_IMAGES,fo),wt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&O.generateMipmap(kt),_t.unbindTexture()},this.initRenderTarget=function(A){Ht.get(A).__webglFramebuffer===void 0&&$t.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?$t.setTextureCube(A,0):A.isData3DTexture?$t.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?$t.setTexture2DArray(A,0):$t.setTexture2D(A,0),_t.unbindTexture()},this.resetState=function(){V=0,G=0,$=null,_t.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var Ui={};nm(Ui,{A:()=>qn,B:()=>Sn,BRIDGE:()=>Xr,CABIN:()=>to,CELL:()=>we,FORDS:()=>Mc,H:()=>Fe,HALF:()=>pe,N:()=>Lt,NRM:()=>Ni,PLACES:()=>ii,ROADS:()=>vi,SIZE:()=>Cn,SPAWN:()=>ly,ZONES:()=>Iu,basinAt:()=>Du,canopyAt:()=>io,deckAt:()=>Ji,generate:()=>Fu,grassAt:()=>Nu,gravelAt:()=>qr,groundAt:()=>ue,halfWidthAt:()=>xs,maskMeadow:()=>Zs,maskMountain:()=>ms,maskMud:()=>Ys,mudAt:()=>Lu,river:()=>Mn,riverAt:()=>xi,riverLevel:()=>Wr,riverWidth:()=>eo,roadDist:()=>vs,rockAt:()=>no,slopeAt:()=>Sc,zoneAt:()=>Uu});var ct=(s,t=0,e=1)=>s<t?t:s>e?e:s,gt=(s,t,e)=>s+(t-s)*e,Ot=(s,t,e)=>{let n=ct((e-s)/(t-s));return n*n*(3-2*n)},Ve=(s,t,e,n)=>gt(s,t,1-Math.exp(-e*n)),$i=(s,t,e)=>s<t?Math.min(t,s+e):Math.max(t,s-e),Xn=(s,t)=>(s%t+t)%t;function qs(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Xs=new Uint8Array(512),Qa=new Float32Array(256),ja=new Float32Array(256);{let s=qs(90210),t=Array.from({length:256},(e,n)=>n);for(let e=255;e>0;e--){let n=s()*(e+1)|0;[t[e],t[n]]=[t[n],t[e]]}for(let e=0;e<512;e++)Xs[e]=t[e&255];for(let e=0;e<256;e++){let n=s()*Math.PI*2;Qa[e]=Math.cos(n)*1.5,ja[e]=Math.sin(n)*1.5}}function ge(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,a=e&255,o=n&255,l=i*i*i*(i*(i*6-15)+10),c=r*r*r*(r*(r*6-15)+10),h=Xs[a]+o,d=Xs[a+1]+o,u=Xs[h],f=Xs[d],m=Xs[h+1],x=Xs[d+1],g=Qa[u]*i+ja[u]*r,p=Qa[f]*(i-1)+ja[f]*r,_=Qa[m]*i+ja[m]*(r-1),b=Qa[x]*(i-1)+ja[x]*(r-1);return gt(gt(g,p,l),gt(_,b,l),c)}function Vr(s,t,e=4){let n=0,i=.5;for(let r=0;r<e;r++)n+=i*ge(s,t),s=s*2.03+17.1,t=t*2.03-9.7,i*=.5;return n}function _c(s,t,e=4){let n=0,i=.5;for(let r=0;r<e;r++){let a=1-Math.abs(ge(s,t))*1.4;n+=i*a*a,s=s*2.07+31.7,t=t*2.07+11.3,i*=.5}return n}function yc(s,t,e=!1){let n=s.length,i=[],r=a=>e?s[Xn(a,n)]:s[ct(a,0,n-1)];for(let a=0;a<(e?n:n-1);a++){let o=r(a-1),l=r(a),c=r(a+1),h=r(a+2),d=Math.max(2,Math.ceil(Math.hypot(c[0]-l[0],c[1]-l[1])/t));for(let u=0;u<d;u++){let f=u/d,m=f*f,x=m*f,g=p=>.5*(2*l[p]+(c[p]-o[p])*f+(2*o[p]-5*l[p]+4*c[p]-h[p])*m+(3*l[p]-o[p]-3*c[p]+h[p])*x);i.push([g(0),g(1)])}}return e||i.push([...s[n-1]]),i}var Un=()=>new Promise(s=>setTimeout(s,0));var Cn=1536,Lt=1025,we=1.5,pe=768,Fe=new Float32Array(Lt*Lt),Ni=new Uint8Array(Lt*Lt*4),qn=new Uint8Array(Lt*Lt*4),Sn=new Uint8Array(Lt*Lt*4),oy=[[-160,-800],[-90,-640],[-105,-500],[-30,-360],[30,-200],[55,-30],[20,130],[70,290],[125,440],[230,580],[250,800]],Mn=yc(oy,6),Wr=s=>gt(17,2.5,s/(Mn.length-1)),eo=s=>7.6+2.2*ge(s*.13,4.2),Iu=[{id:"forest",name:"Dense Forest"},{id:"mountain",name:"Mountain Trail"},{id:"river",name:"River Crossing"},{id:"mud",name:"Muddy Forest"},{id:"meadow",name:"Open Meadow"}],ms=(s,t)=>Ot(560,170,Math.hypot(s+500,t+540)+60*ge(s/160,t/160)),Zs=(s,t)=>Ot(400,250,Math.hypot(s-390,(t+130)*.95)+60*ge(s/120,t/120+9)),Ys=(s,t)=>Ot(330,200,Math.hypot(s-420,t-480)+40*ge(s/120+5,t/120)),vi=[{id:"loop",closed:!0,hw:3.3,pts:[[-470,330],[-500,180],[-430,60],[-510,-60],[-590,-170],[-560,-300],[-440,-330],[-360,-420],[-420,-540],[-300,-600],[-185,-530],[-60,-478],[40,-470],[190,-540],[340,-480],[420,-340],[330,-210],[400,-70],[530,40],[500,190],[560,330],[450,450],[300,400],[200,458],[55,432],[-20,400],[-110,470],[-240,400],[-350,460]]},{id:"ridge",hw:2.7,kind:"rock",pts:[[-560,-300],[-640,-390],[-590,-470],[-650,-560],[-560,-610],[-500,-670],[-545,-700]]},{id:"bog",hw:3,kind:"mud",pts:[[560,330],[610,440],[545,575],[430,612],[345,545],[385,480],[300,400]]},{id:"ford",hw:2.8,pts:[[330,-210],[205,-150],[100,-50],[10,-15],[-70,45],[-190,0],[-300,75],[-430,60]]},{id:"hay",hw:3.4,kind:"grass",pts:[[400,-70],[265,5],[225,140],[330,240],[500,190]]},{id:"deer",hw:2.2,pts:[[-190,0],[-150,130],[-235,255],[-180,330],[-240,400]]}],to={x:-492,z:372},ly={road:"loop",i:4},Xr={hw:2.6,a:null,b:null,h:0},Mc=[],ii=[{id:"cabin",name:"Ranger Cabin",x:-478,z:352,camp:!0},{id:"summit",name:"Summit Lookout",x:-543,z:-698},{id:"bridge",name:"Timber Bridge",x:-106,z:-497},{id:"ford",name:"Middle Ford",x:48,z:-28},{id:"oak",name:"Lone Oak",x:300,z:82},{id:"camp",name:"Meadow Camp",x:512,z:118,camp:!0},{id:"bog",name:"Black Bog",x:505,z:598},{id:"glade",name:"Deer Glade",x:-205,z:215}],Hr=(s,t)=>t*Lt+s,ni=s=>(s+pe)/we;function ue(s,t){let e=ct(ni(s),0,Lt-1.001),n=ct(ni(t),0,Lt-1.001),i=e|0,r=n|0;e-=i,n-=r;let a=Hr(i,r),o=Fe[a],l=Fe[a+1],c=Fe[a+Lt],h=Fe[a+Lt+1];return e+n<1?o+(l-o)*e+(c-o)*n:h+(c-h)*(1-e)+(l-h)*(1-n)}var gs=(s,t,e,n)=>{let i=ct(ni(e),0,Lt-1.001),r=ct(ni(n),0,Lt-1.001),a=i|0,o=r|0;i-=a,r-=o;let l=Hr(a,o)*4+t,c=Lt*4;return gt(gt(s[l],s[l+4],i),gt(s[l+c],s[l+c+4],i),r)/255},vs=(s,t)=>gs(qn,0,s,t)*12,Lu=(s,t)=>gs(qn,1,s,t),no=(s,t)=>gs(qn,2,s,t),Du=(s,t)=>gs(qn,3,s,t),io=(s,t)=>gs(Sn,0,s,t),qr=(s,t)=>gs(Sn,1,s,t),Nu=(s,t)=>gs(Sn,2,s,t),xs=(s,t)=>gs(Sn,3,s,t)*6;function Sc(s,t){return Math.hypot(ue(s+1.5,t)-ue(s-1.5,t),ue(s,t+1.5)-ue(s,t-1.5))/(2*1.5)}function xi(s,t,e={}){let n=1e9,i=0;for(let h=0;h<Mn.length;h+=4){let d=(Mn[h][0]-s)**2+(Mn[h][1]-t)**2;d<n&&(n=d,i=h)}n=1e9;let r=i,a=0;for(let h=Math.max(0,i-5);h<Math.min(Mn.length-1,i+5);h++){let d=Mn[h],u=Mn[h+1],f=u[0]-d[0],m=u[1]-d[1],x=ct(((s-d[0])*f+(t-d[1])*m)/(f*f+m*m)),g=(d[0]+f*x-s)**2+(d[1]+m*x-t)**2;g<n&&(n=g,r=h,a=x)}let o=Mn[r],l=Mn[Math.min(r+1,Mn.length-1)],c=Math.hypot(l[0]-o[0],l[1]-o[1])||1;return e.d=Math.sqrt(n),e.level=gt(Wr(r),Wr(r+1),a),e.w=eo(r+a),e.fx=(l[0]-o[0])/c,e.fz=(l[1]-o[1])/c,e.s=r+a,e}function Uu(s,t){if(xi(s,t).d<26)return 2;let e=ms(s,t),n=Zs(s,t),i=Ys(s,t);return e>.45&&e>n?1:i>.5?3:n>.5?4:0}async function Fu(s){let n=new Float32Array(66049),i=new Float32Array(257*257),r=new Float32Array(257*257),a={};for(let y=0;y<257;y++){y%40===0&&(s(.02+.2*y/257),await Un());for(let M=0;M<257;M++){let v=M*we*4-pe,w=y*we*4-pe,P=y*257+M;xi(v,w,a),i[P]=a.d,r[P]=a.level;let R=ms(v,w),I=Zs(v,w),F=Ys(v,w),D=1-.72*I-.55*F,B=v+40*ge(v/210,w/210),k=w+40*ge(v/210+7,w/210-3),V=17+D*(30*Vr(B/330,k/330,3)+10*Vr(B/95+3,k/95,3))+2.2*Vr(v/34,w/34,2);V+=R*(34+92*_c(B/380+1.7,k/380+.4,4)*Ot(0,1,R))-F*4;let G=Ot(610,790,Math.max(Math.abs(v),Math.abs(w))+30*ge(v/90,w/90));V+=G*(52+40*ge(v/170,w/170))*Ot(14,150,a.d);let $=a.level+1.1;n[P]=gt($,Math.max(V,$+1.5*Ot(20,60,a.d)),Ot(12,95,a.d))}}let o=(y,M)=>n[ct(M,0,256)*257+ct(y,0,256)],l=(y,M,v,w,P)=>M+.5*P*(v-y+P*(2*y-5*M+4*v-w+P*(3*(M-v)+w-y)));for(let y=0;y<Lt;y++){y%100===0&&(s(.22+.2*y/Lt),await Un());let M=y/4,v=Math.min(M|0,255),w=M-v,P=[0,0,0,0];for(let R=0;R<Lt;R++){let I=R/4,F=Math.min(I|0,255),D=I-F;for(let V=0;V<4;V++)P[V]=l(o(F-1,v-1+V),o(F,v-1+V),o(F+1,v-1+V),o(F+2,v-1+V),D);let B=R*we-pe,k=y*we-pe;Fe[Hr(R,y)]=l(P[0],P[1],P[2],P[3],w)+.42*ge(B/11,k/11)+.13*ge(B/4.1,k/4.1)}}let c=new Float32Array(Lt*Lt).fill(99),h=new Float32Array(Lt*Lt),d=new Float32Array(Lt*Lt).fill(8),u=new Float32Array(Lt*Lt),f=[-100,-495],m=(y,M)=>yc(vi.find(v=>v.id===y).pts,2,y==="loop").filter(v=>Math.hypot(v[0]-f[0],v[1]-f[1])>M).reduce((v,w)=>{let P=xi(w[0],w[1]).d;return P<v[2]?[w[0],w[1],P]:v},[0,0,1e9]),x=Mc;x.push(m("ford",0),m("loop",60)),yp(Mn.map((y,M)=>[y[0],y[1],Wr(M),eo(M)]),24,(y,M,v,w)=>{M<c[y]&&(c[y]=M,h[y]=v,d[y]=w)});for(let y=0;y<Lt*Lt;y++)if(c[y]<24){let M=c[y],v=d[y],w=y%Lt*we-pe,P=(y/Lt|0)*we-pe,R=Math.max(...x.map(I=>Ot(24,11,Math.hypot(w-I[0],P-I[1]))));u[y]=R,Fe[y]=M<v?h[y]-_p(M,v,R):gt(h[y]+(M-v)*.14,Fe[y],Ot(v+.5,v+13,M))}s(.46),await Un();let g=new Float32Array(Lt*Lt).fill(99),p=new Float32Array(Lt*Lt).fill(3),_=new Float32Array(Lt*Lt),b=new Uint8Array(Lt*Lt);for(let y of vi){let M=y.path=yc(y.pts,2,y.closed),v=M.length,w=M.map(Q=>xi(Q[0],Q[1])),P=M.map(Q=>ue(Q[0],Q[1])),R=M.map((Q,rt)=>w[rt].d<w[rt].w+5&&Math.hypot(Q[0]-f[0],Q[1]-f[1])<45),I=y.kind==="rock"?9:14,F=P.slice();M.forEach((Q,rt)=>{R[rt]?F[rt]=w[rt].level+3:w[rt].d<w[rt].w+4&&(F[rt]=w[rt].level-.3)});for(let Q=0;Q<3;Q++)F=F.map((rt,E)=>{let U=0,j=0;for(let nt=-I;nt<=I;nt++){let Et=y.closed?Xn(E+nt,v):ct(E+nt,0,v-1),Dt=I+1-Math.abs(nt);U+=F[Et]*Dt,j+=Dt}return U/j});let D=y.kind==="rock"?.27:.17,B=Q=>Math.hypot(M[Xn(Q+1,v)][0]-M[Q][0],M[Xn(Q+1,v)][1]-M[Q][1])*D,k=y.closed?2*v:v-1,V=(Q,rt)=>{for(let E=0;E<k;E++){let U=E%v,j=(U+1)%v;Q[j]=Math.min(Q[j],Q[U]+B(U)),rt[j]=Math.max(rt[j],rt[U]-B(U))}for(let E=k;E-- >0;){let U=E%v,j=(U+1)%v;Q[U]=Math.min(Q[U],Q[j]+B(U)),rt[U]=Math.max(rt[U],rt[j]-B(U))}return[Q,rt]},[G,$]=V(F.slice(),F.slice()),q=Q=>R[Q]?w[Q].level+3:w[Q].d<w[Q].w+3?w[Q].level-.3:null,[tt,H]=V(M.map((Q,rt)=>q(rt)??1e9),M.map((Q,rt)=>q(rt)??-1e9));if(F=F.map((Q,rt)=>ct((G[rt]+$[rt])/2,H[rt],tt[rt])),!y.closed){let Q=0,rt=0,E=Math.max(D,.2);for(let U=0;U<v;U++){let j=E*Math.max(0,Q-4);F[U]=ct(F[U],P[0]-j,P[0]+j),Q+=B(U%(v-1))/D}if(y.id!=="ridge")for(let U=v-1;U>=0;U--){let j=E*Math.max(0,rt-4);F[U]=ct(F[U],P[v-1]-j,P[v-1]+j),rt+=B(Math.max(U-1,0))/D}}y.h=F;let lt=M.map((Q,rt)=>{let E=Ys(Q[0],Q[1]),U=ge(rt*.043+y.hw*9,3.3),j=ms(Q[0],Q[1])<.2?1:0;return y.kind==="mud"?Ot(-.25,.2,U):E>.3?Ot(.05,.4,U)*.9:j*Ot(.42,.62,U)*.75}),St=M.map((Q,rt)=>[Q[0],Q[1],F[rt],lt[rt],R[rt]?1:0]);y.closed&&St.push(St[0]);let Y=new Map,pt=y.hw+(y.id==="loop"||y.kind==="rock"?34:13);yp(St,pt,(Q,rt,E,U,j)=>{let nt=Y.get(Q);(!nt||rt<nt[0])&&Y.set(Q,[rt,E,U,j])});for(let[Q,[rt,E,U,j]]of Y){if(j>.5){rt<g[Q]&&rt<y.hw&&(g[Q]=Math.max(rt,5));continue}Fe[Q]=gt(E-.06*Ot(y.hw,0,rt),Fe[Q],Ot(y.hw+.8,y.hw+ct(Math.abs(Fe[Q]-E)*1.9,11,33),rt)),rt<g[Q]&&(g[Q]=rt,p[Q]=y.hw,b[Q]=y.kind==="rock"?1:y.kind==="grass"?2:0),_[Q]=Math.max(_[Q],U*Ot(y.hw+2.2,y.hw-.6,rt))}if(s(.46+.3*(vi.indexOf(y)+1)/vi.length),await Un(),y.id==="loop"){let Q=R.map((U,j)=>U?j:-1).filter(U=>U>=0),rt=Q[0]-2,E=Q[Q.length-1]+2;Xr.a=[...M[rt],F[rt]],Xr.b=[...M[E],F[E]]}}let S=(y,M,v)=>{let w=ue(y,M);for(let P=Math.floor(ni(M-v*1.8));P<ni(M+v*1.8);P++)for(let R=Math.floor(ni(y-v*1.8));R<ni(y+v*1.8);R++){let I=Hr(R,P),F=Math.hypot(R*we-pe-y,P*we-pe-M);Fe[I]=gt(w,Fe[I],Math.max(Ot(v,v*1.8,F),Ot(4.5,1,g[I])))}};S(to.x,to.z,13),S(524,126,10);for(let y=0;y<Lt*Lt;y++)c[y]<d[y]&&(Fe[y]=Math.min(Fe[y],h[y]-_p(c[y],d[y],u[y])));for(let y=0;y<Lt;y++){y%128===0&&(s(.77+.13*y/Lt),await Un());for(let M=0;M<Lt;M++){let v=Hr(M,y),w=v*4,P=M*we-pe,R=y*we-pe,I=Fe[y*Lt+Math.max(M-1,0)],F=Fe[y*Lt+Math.min(M+1,Lt-1)],D=Fe[Math.max(y-1,0)*Lt+M],B=Fe[Math.min(y+1,Lt-1)*Lt+M],k=(I-F)/(2*we),V=(D-B)/(2*we),G=1/Math.hypot(k,1,V),$=Math.hypot(k,V);Ni[w]=(k*G*.5+.5)*255,Ni[w+1]=(V*G*.5+.5)*255,Ni[w+2]=ct($)*255,Ni[w+3]=255;let q=ms(P,R),tt=Zs(P,R),H=Ys(P,R),lt=Ot(p[v]+1,p[v]-.8,g[v]),St=ge(P/23,R/23)+.5*ge(P/9,R/9),Y=Math.max(_[v],H*Ot(.35,.75,St+.15)*Ot(.3,.1,$)*.9*(g[v]>p[v]+2?1:0)),pt=Ot(d[v]+9,d[v]+1.5,c[v]+3*ge(P/6,R/6)),Q=ct(q*Ot(.42,.8,$+.3*St)+(b[v]===1?lt*.75:0)+q*lt*.3+Ot(.75,1.1,$)*.8);Y*=1-pt;let rt=ct((.5+.75*ge(P/5.2,R/5.2)+.3*ge(P/13,R/13))*(.3+.7*Math.max(lt,Y))+Y*.22)*Ot(.2,.07,$)*(1-Q*.7);qn[w]=ct(g[v]/12)*255,qn[w+1]=Y*255,qn[w+2]=Q*255,qn[w+3]=rt*255;let E=Ot(-.35,.25,ge(P/19+40,R/19)),U=ct(Math.max(tt,.22+.7*E)*(1-lt*(b[v]===2?.55:.97))*(1-Y)*(1-Q)*(1-pt*.85)*Ot(1,.5,$));Sn[w+1]=pt*255,Sn[w+2]=U*255,Sn[w+3]=p[v]/6*255}}for(let y=0;y<Lt*Lt;y++)if(_[y]>.02){let M=y%Lt*we-pe,v=(y/Lt|0)*we-pe;Fe[y]-=_[y]*(.16+.2*ge(M/3.7,v/3.7))}s(.9),await Un()}var _p=(s,t,e)=>gt(1.25,.4,e)*(1-(s/t)**2)**.7+.02;function yp(s,t,e){for(let n=0;n<s.length-1;n++){let i=s[n],r=s[n+1],a=r[0]-i[0],o=r[1]-i[1],l=a*a+o*o||1,c=Math.max(0,Math.ceil(ni(Math.min(i[0],r[0])-t))),h=Math.min(Lt-1,Math.floor(ni(Math.max(i[0],r[0])+t))),d=Math.max(0,Math.ceil(ni(Math.min(i[1],r[1])-t))),u=Math.min(Lt-1,Math.floor(ni(Math.max(i[1],r[1])+t)));for(let f=d;f<=u;f++)for(let m=c;m<=h;m++){let x=m*we-pe,g=f*we-pe,p=ct(((x-i[0])*a+(g-i[1])*o)/l),_=Math.hypot(i[0]+a*p-x,i[1]+o*p-g);_<t&&e(Hr(m,f),_,i[2]+(r[2]-i[2])*p,i[3]+(r[3]-i[3])*p,i[4]+(r[4]-i[4])*p)}}}function Ji(s,t){let{a:e,b:n,hw:i}=Xr,r=n[0]-e[0],a=n[1]-e[1],o=Math.hypot(r,a),l=((s-e[0])*r+(t-e[1])*a)/o,c=((s-e[0])*a-(t-e[1])*r)/o;return l<-.4||l>o+.4||Math.abs(c)>i?-1/0:gt(e[2],n[2],ct(l/o))+.12}var Ki=(s=0,t=0,e=0)=>({value:new L(s,t,e)}),Yn=(s=0)=>({value:s}),Wt={uTime:Yn(),uWind:Yn(.4),uWet:Yn(),uPud:Yn(.1),uRain:Yn(),uSunDir:Ki(0,1,0),uSunCol:Ki(1,1,1),uAmb:Ki(.4,.5,.6),uFogCol:Ki(.6,.7,.8),uFogSun:Ki(1,.9,.7),uHaze:Yn(6e-4),uMist:Yn(0),uMistH:Yn(.16),uFogBase:Yn(0),uFogQ:Yn(1),uHeadPos:Ki(),uHeadDir:Ki(0,0,1),uHead:Yn(0),uCam:Ki(),uCar:Ki(),uRise:Yn(0),uRefl:{value:null},uReflM:{value:new re},uReflOn:Yn(0)},_s=`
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
}`,cy=["uTime","uHaze","uMist","uMistH","uFogBase","uFogQ","uHead","uSunDir","uFogCol","uFogSun","uHeadPos","uHeadDir"],$s=(s=[])=>Object.fromEntries([...cy,...s].map(t=>[t,Wt[t]])),hy=`uniform float uTime,uWind;
vec3 fdSway(vec3 wp,float k){float t=uTime*1.3+wp.x*.12+wp.z*.09;return vec3(sin(t)+.5*sin(t*2.3+wp.z),0.,cos(t*.8+wp.x*.3))*k*uWind;}`;function Xe(s,t={}){return s.fog=!1,t.defines&&(s.defines={...s.defines,...t.defines}),s.customProgramCacheKey=()=>(t.key??"")+s.type,s.onBeforeCompile=e=>{Object.assign(e.uniforms,$s(["uWind",...t.use??[]]),t.u),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;
${hy}
${t.vertHead??""}`).replace("#include <beginnormal_vertex>",t.vertNormal??"#include <beginnormal_vertex>").replace("#include <begin_vertex>",`#include <begin_vertex>
${t.vert??""}`).replace("#include <project_vertex>",`vec4 fdW=vec4(transformed,1.);
#ifdef USE_INSTANCING
fdW=instanceMatrix*fdW;
#endif
fdW=modelMatrix*fdW;${t.vertWorld??""}
vWP=fdW.xyz;vec4 mvPosition=viewMatrix*fdW;gl_Position=projectionMatrix*mvPosition;`).replace("#include <worldpos_vertex>",`#if defined(USE_ENVMAP)||defined(DISTANCE)||defined(USE_SHADOWMAP)||defined(USE_TRANSMISSION)||NUM_SPOT_LIGHT_COORDS>0
vec4 worldPosition=fdW;
#endif`);let n=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;
${_s}
${t.fragHead??""}`).replace("#include <tonemapping_fragment>",`gl_FragColor.rgb=fdFog(gl_FragColor.rgb,vWP);
#include <tonemapping_fragment>`);for(let[i,r]of Object.entries(t.frag??{}))n=n.replace(`#include <${i}>`,r);e.fragmentShader=n,t.done?.(e)},s}ne.lights_fragment_maps=ne.lights_fragment_maps.replace(/irradiance \+= getIBLIrradiance\([^;]*;/,"");var bc={lights_fragment_end:`#include <lights_fragment_end>
  { vec3 L=normalize((viewMatrix*vec4(uSunDir,0.)).xyz);float b=pow(max(dot(-geometryViewDir,L),0.),2.5);
    reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.2,1.1,.5)*uSunCol*(b*.42+.035)*vAO; }`};var Yr=96,Js=Yr/we,wc=Cn/Yr,uy=[1,2,4,8],Qi={};function bp(){let s=(t,e,n,i)=>{let r=new Wi(t,Lt,Lt,e,n);return r.magFilter=r.minFilter=i,r.needsUpdate=!0,r};Qi.tH={value:s(Fe,Or,fn,Ne)};for(let[t,e]of[["tNr",Ni],["tA",qn],["tB",Sn]]){let n=s(e,Hn,_n,Qe);Qi[t]={value:n}}}var ys=`
uniform highp sampler2D tH;
float hTx(ivec2 c){return texelFetch(tH,clamp(c,ivec2(0),ivec2(${Lt-1})),0).r;}
float groundH(vec2 p){vec2 g=clamp((p+${pe}.)/${we},vec2(0.),vec2(${Lt-1}.001-.01));ivec2 i=ivec2(g);vec2 f=g-vec2(i);
 float a=hTx(i),b=hTx(i+ivec2(1,0)),c=hTx(i+ivec2(0,1)),d=hTx(i+ivec2(1));
 return f.x+f.y<1.?a+(b-a)*f.x+(c-a)*f.y:d+(c-d)*(1.-f.x)+(b-d)*(1.-f.y);}
vec2 mapUV(vec2 p){return ((p+${pe}.)/${we}+.5)/${Lt}.;}`;function Mp(s,t){let e=s.length,n=new Uint8Array(t*t*4*e),i=document.createElement("canvas");i.width=i.height=t;let r=i.getContext("2d",{willReadFrequently:!0});s.forEach((o,l)=>{r.drawImage(o,0,0,t,t),n.set(r.getImageData(0,0,t,t).data,l*t*t*4)});let a=new Ds(n,t,t,e);return a.wrapS=a.wrapT=Ti,a.minFilter=Vn,a.magFilter=Qe,a.generateMipmaps=!0,a.needsUpdate=!0,a}var Sp=["grass","forest","dirt","mud","rock","gravel","meadow"],Tc=class{constructor(t,e){this.group=new Ce,t.add(this.group),this.assets=e,this.tex={},this.u={...Qi,tD:{value:null},tN:{value:null}},this.bounds=[];for(let n=0;n<wc;n++)for(let i=0;i<wc;i++){let r=1e9,a=-1e9;for(let o=0;o<=Js;o+=2)for(let l=0;l<=Js;l+=2){let c=Fe[(n*Js+o)*Lt+i*Js+l];c<r&&(r=c),c>a&&(a=c)}this.bounds.push({i,j:n,box:new Qn(new L(i*Yr-pe,r-2,n*Yr-pe),new L((i+1)*Yr-pe,a+2,(n+1)*Yr-pe))})}this.lods=uy.map(n=>{let i=Js/n,r=new Ci,a=[],o=[],l=i+3;for(let d=-1;d<=i+1;d++)for(let u=-1;u<=i+1;u++){let f=u<0||d<0||u>i||d>i;a.push(Math.min(Math.max(u,0),i)*n,f?-1:0,Math.min(Math.max(d,0),i)*n)}for(let d=0;d<l-1;d++)for(let u=0;u<l-1;u++){let f=d*l+u;o.push(f,f+l,f+1,f+1,f+l,f+l+1)}r.setAttribute("position",new te(a,3)),r.setAttribute("normal",new te(a.map((d,u)=>u%3===1?1:0),3)),r.setIndex(o);let c=new An(new Float32Array(wc*wc*2),2);c.setUsage(Ii),r.setAttribute("aOff",c),r.instanceCount=0;let h=new jt(r);return h.frustumCulled=!1,h.receiveShadow=!0,h.userData.skirt=n,this.group.add(h),h}),this.material=this.makeMaterial(),this.lods.forEach(n=>{n.material=this.material}),this.far=this.makeFar(),t.add(this.far),this.fr=new jn,this.pm=new re}setQuality(t){let e=[512,1024,1024][t.textures];this.size!==e&&(this.u.tD.value?.dispose(),this.u.tN.value?.dispose(),this.u.tD.value=Mp(Sp.map(n=>this.assets.img[`ground_${n}_d`]),e),this.u.tD.value.colorSpace=Ye,this.u.tN.value=Mp(Sp.map(n=>this.assets.img[`ground_${n}_n`]),e),this.size=e),this.u.tD.value.anisotropy=this.u.tN.value.anisotropy=[1,4,8][t.textures],this.u.tD.value.needsUpdate=this.u.tN.value.needsUpdate=!0,this.material.defines.TQ=t.preset,this.material.needsUpdate=!0,this.range=[[30,120,300],[60,190,420],[110,280,600]][t.preset]}makeMaterial(){let t=new Dn({roughness:1,metalness:0});return Xe(t,{key:"terrain",defines:{TQ:1},use:["uWet","uPud","uRain","uRefl","uReflM","uReflOn","uCar","uSunCol"],u:this.u,vertHead:`attribute vec2 aOff;varying float vSk;${ys}`,vertWorld:`vec2 gc=aOff+position.xz;fdW=vec4(gc.x*${we}-${pe}.,hTx(ivec2(gc+.5))+position.y*2.5,gc.y*${we}-${pe}.,1.);vSk=position.y;`,fragHead:`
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
  vec2 mu=((vWP.xz+${pe}.)/${we}+.5)/${Lt}.;vec4 ma=texture2D(tA,mu),mb=texture2D(tB,mu),nr=texture2D(tNr,mu);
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
  #include <opaque_fragment>`}})}makeFar(){let n=new je(2,2,170,170);n.rotateX(-Math.PI/2);let i=n.attributes.position,r=new Float32Array(i.count*3);for(let o=0;o<i.count;o++){let l=i.getX(o),c=i.getZ(o),h=M=>Math.sign(M)*(Math.abs(M)*.22+.78*Math.abs(M)**2.6)*5200,d=h(l),u=h(c),f=Math.max(Math.abs(d),Math.abs(u)),m=Ot(pe-40,3400,f),x=Ot(400,-2600,u)*.6+Ot(200,-2600,d)*.5+.35,g=45+70*Vr(d/700,u/700,4)+m*x*620*_c(d/1900+3,u/1900-1,3)+m*90;f<pe+30&&(g=f<pe-60?-40:Math.min(ue(d,u),g)-8),i.setXYZ(o,d,g,u);let p=Ot(330,470,g+60*ge(d/120,u/120)),_=Ot(210,330,g+90*ge(d/90,u/90)),b=.8+.5*ge(d/60,u/60),S=[[.032,.052,.022],[.17,.165,.155],[.75,.79,.85]],y=M=>(S[0][M]*b*(1-_)+S[1][M]*b*_)*(1-p)+S[2][M]*p;r.set([y(0),y(1),y(2)],o*3)}n.setAttribute("color",new De(r,3)),n.computeVertexNormals();let a=new jt(n,Xe(new kn({vertexColors:!0}),{key:"far",frag:{color_fragment:`#include <color_fragment>
float fn=fdNoise(vWP.xz*.09)*.5+fdNoise(vWP.xz*.31)*.5;diffuseColor.rgb*=.55+.9*fn;`}}));return a.frustumCulled=!1,a}update(t){this.pm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.fr.setFromProjectionMatrix(this.pm);let e=t.position,n=[0,0,0,0];for(let i of this.bounds){if(!this.fr.intersectsBox(i.box))continue;let r=i.box.distanceToPoint(e),a=r<this.range[0]?0:r<this.range[1]?1:r<this.range[2]?2:3,o=this.lods[a].geometry.attributes.aOff;o.array[n[a]*2]=i.i*Js,o.array[n[a]*2+1]=i.j*Js,n[a]++}this.lods.forEach((i,r)=>{i.geometry.instanceCount=n[r],i.visible=n[r]>0,i.geometry.attributes.aOff.needsUpdate=!0})}};var ln={img:{},geo:{}};async function wp(s){let t=window.FD_ASSETS,e=Object.keys(t.tex),n=0;await Promise.all(e.map(async a=>{let o=new Image;o.src=t.tex[a],await o.decode(),ln.img[a]=o,s(++n/e.length)}));let i=atob(t.bin),r=new Uint8Array(i.length);for(let a=0;a<i.length;a++)r[a]=i.charCodeAt(a);for(let[a,o]of Object.entries(t.meta)){ln.geo[a]={};for(let[l,c]of Object.entries(o)){let h=new Uint16Array(r.buffer,c.p,c.n*3),d=new Int8Array(r.buffer,c.nr,c.n*4),u=new Uint16Array(r.buffer,c.uv,c.n*2),f=new Float32Array(c.n*3),m=new Float32Array(c.n*3),x=new Float32Array(c.n*2);for(let p=0;p<c.n;p++){for(let _=0;_<3;_++)f[p*3+_]=c.mn[_]+h[p*3+_]/65535*(c.mx[_]-c.mn[_]),m[p*3+_]=d[p*4+_]/127;x[p*2]=c.ul+u[p*2]/65535*(c.uh-c.ul),x[p*2+1]=c.ul+u[p*2+1]/65535*(c.uh-c.ul)}let g=new ye;g.setAttribute("position",new De(f,3)),g.setAttribute("normal",new De(m,3)),g.setAttribute("uv",new De(x,2)),g.setIndex(new De((c.w===2?new Uint16Array(r.buffer,c.ix,c.i):new Uint32Array(r.buffer,c.ix,c.i)).slice(),1)),ln.geo[a][l]=g}}return delete t.bin,ln}var Ou=new Map;function Oe(s,t=!0,e=!0){if(Ou.has(s))return Ou.get(s);let n=new hn(ln.img[s]);return n.flipY=!1,n.colorSpace=t?Ye:gi,e&&(n.wrapS=n.wrapT=Ti),n.anisotropy=4,n.needsUpdate=!0,Ou.set(s,n),n}var{HALF:cn}=Ui,_i=32,an=Cn/_i,Zr=[{id:"fir_b",h:14.6,w:8.2,r:.2,c:9.4,s:[1.15,1.95]},{id:"fir_c",h:15.2,w:8.4,r:.19,c:10,s:[1.1,1.85]},{id:"leaf_a",h:15.4,w:17.5,r:.3,c:9,s:[.75,1.3]},{id:"leaf_b",h:13.8,w:15.4,r:.27,c:8,s:[.75,1.35]},{id:"spruce",h:7.2,w:5.2,r:.12,c:2.6,s:[.55,1.9]}],zu=[],ku=Array.from({length:an*an},()=>[]),Gu=Array.from({length:an*an},()=>[]),Tp=(s,t)=>ct((t+cn)/_i|0,0,an-1)*an+ct((s+cn)/_i|0,0,an-1),Ec={density:1};function Pc(s,t,e,n){let i=ct((s-e+cn)/_i|0,0,an-1),r=ct((s+e+cn)/_i|0,0,an-1),a=ct((t-e+cn)/_i|0,0,an-1),o=ct((t+e+cn)/_i|0,0,an-1);for(let l=a;l<=o;l++)for(let c=i;c<=r;c++){for(let h of ku[l*an+c])h.pr<Ec.density&&h.rad>0&&Math.abs(h.x-s)<e+1&&Math.abs(h.z-t)<e+1&&n(h.x,h.z,h.rad,h.y+12);for(let h of Gu[l*an+c])h.rad>0&&Math.abs(h.x-s)<e+h.rad&&Math.abs(h.z-t)<e+h.rad&&n(h.x,h.z,h.rad,h.top)}for(let l of Fi)Math.abs(l.x-s)<e+l.rad&&Math.abs(l.z-t)<e+l.rad&&n(l.x,l.z,l.rad,l.top)}var Fi=[];async function Rp(s){let t=qs(4711),e=4.3,n=Math.floor(Cn/e),i={},r=ii.map(l=>[l.x,l.z,{cabin:17,camp:17,oak:20,glade:24,summit:15}[l.id]??0]);for(let l=1;l<n;l++){l%50===0&&(s(l/n),await new Promise(c=>setTimeout(c)));for(let c=1;c<n;c++){let h=(c+(t()-.5)*.95)*e-cn,d=(l+(t()-.5)*.95)*e-cn,u=t(),f=t(),m=t(),x=t(),g=vs(h,d),p=xs(h,d);if(g<p+1.7+u*1.2||qr(h,d)>.3)continue;let _=Sc(h,d);if(_>1)continue;let b=Zs(h,d),S=ms(h,d),y=Ys(h,d),M=ue(h,d),v=ge(h/38,d/38)+.4*ge(h/13,d/13);if(r.some(F=>F[2]&&Math.hypot(h-F[0],d-F[1])<F[2]))continue;let w=.74+.5*v;if(w=gt(w,.028+.5*Ot(.62,.85,v),b),w=gt(w,(.42+.5*v)*Ot(128,78,M),S),w=gt(w,.5+.45*v,y),w*=Ot(1,.6,_),f>w){f<w+.16&&u>.5&&b<.5&&S<.7&&a(4,h,d,M,.25+m*.3,x);continue}let P=gt(gt(.66,.96,S),.18,b)-y*.3+.3*ge(h/70+9,d/70),R=m<P?u<.38?0:u<.68?1:4:u<.55?2:3,I=Zr[R];a(R,h,d,M,gt(I.s[0],I.s[1],t())*(1-S*.25)*(y>.5?.92:1),x)}}a(2,300,82,ue(300,82),1.75,0);function a(l,c,h,d,u,f){let m={k:l,x:c,z:h,y:d-.12*u-Sc(c,h)*.25,s:u,rot:t()*6.283,tint:t(),pr:f,rad:l===4&&u<.8?0:Zr[l].r*u};zu.push(m),ku[Tp(c,h)].push(m)}let o=new Float32Array(Lt*Lt);for(let l of zu){let c=[2.6,2.7,5,4.6,1.9][l.k]*l.s,h=(l.x+cn)/we,d=(l.z+cn)/we,u=c/we;for(let f=Math.max(0,Math.ceil(d-u));f<=Math.min(Lt-1,d+u);f++)for(let m=Math.max(0,Math.ceil(h-u));m<=Math.min(Lt-1,h+u);m++){let x=Math.hypot(m-h,f-d)/u;x<1&&(o[f*Lt+m]+=(1-x*x)*.85)}}for(let l=0;l<o.length;l++)Sn[l*4]=Math.min(1,o[l])*255;for(let l=0;l<15500;l++){let c=(t()-.5)*(Cn-8),h=(t()-.5)*(Cn-8),d=vs(c,h),u=xs(c,h),f=no(c,h),m=qr(c,h),x=io(c,h),g=t(),p=ue(c,h);xi(c,h,i);let _=null,b=1,S=0;if(m>.35){if(g<.5||i.d>i.w+6)continue;_="boulder",b=.22+t()**3*1.5,(Math.min(...Mc.map(M=>Math.hypot(c-M[0],h-M[1])),Math.hypot(c+103,h+494))<12||d<u+2)&&(b=Math.min(b,.16))}else if(f>.3||ms(c,h)>.4&&g<.5){if(_="boulder",b=.35+t()**3.2*3.6,d<u+.6+b*1.1){if(d<u-.6||g>.4)continue;b=.22}}else{if(d<u+1.6||Zs(c,h)>.6&&g>.08)continue;if(g<.1){if(_="boulder",b=.25+t()**3*1.8,d<u+1+b)continue}else if(x>.15){if(_=g<.3?"log":g<.5?"stump":"branch",b=_==="log"?1.2+t()*1.5:_==="stump"?.7+t()*.7:.8+t()*1.4,_!=="branch"&&d<u+3.2)continue}else continue}_==="boulder"&&b>.42?S=b*.72:_==="stump"&&(S=.42*b),Gu[Tp(c,h)].push({k:_,x:c,z:h,y:p+{boulder:-.16,log:.03,stump:-.02,branch:.1}[_]*b,s:b,sy:_==="boulder"?.65+t()*.5:1,rot:t()*6.283,tilt:_==="boulder"?(t()-.5)*.7:0,rad:S,top:p+(_==="boulder"?.62*b:.45*b),tint:.8+t()*.35})}}function dy(s,t,e,n){return Xe(new kn({map:s,side:be,alphaTest:e?.36:0}),{key:"leaf"+n+(e?"a":""),use:["uSunCol","uCar"],vertHead:"varying float vAO;varying float vFd;",vertNormal:`vec3 objectNormal=normalize(mix(normal,normalize(position-vec3(0.,${(t.c*.82).toFixed(1)},0.)),.72));`,vert:`vAO=mix(.42,1.,smoothstep(.0,${(t.w*.36).toFixed(2)},length(transformed.xz)+max(transformed.y-${t.c.toFixed(1)},0.)*.35));`,vertWorld:"float hh=max(transformed.y,0.)*.05;fdW.xyz+=fdSway(fdW.xyz,hh*hh*.55)+fdSway(fdW.xyz*7.,.018);vFd=length(instanceMatrix[3].xyz-cameraPosition);",fragHead:"varying float vAO;varying float vFd;uniform vec3 uSunCol,uCar;uniform vec2 uFade;",u:{uFade:Rc},frag:{...bc,map_fragment:`${Cp}
#include <map_fragment>
diffuseColor.rgb*=${e?"vec3(.8,.66,.62)":fy};`,alphatest_fragment:`if(vFd>uFade.x+fdHash(gl_FragCoord.xy)*uFade.y)discard;
#include <alphatest_fragment>`,normal_fragment_begin:"vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;",aomap_fragment:"reflectedLight.indirectDiffuse*=vAO;reflectedLight.directDiffuse*=mix(.55,1.,vAO);"}})}var fy="vec3(2.2,2.2,2.1)",Cp="vec3 ca=uCar+vec3(0.,.6,0.)-cameraPosition;float ct=clamp(dot(vWP-cameraPosition,ca)/max(dot(ca,ca),.01),0.,.86);if(length(vWP-cameraPosition-ca*ct)<(.45+1.5*ct)*(.55+.9*fdHash(gl_FragCoord.xy+.5)))discard;",Rc={value:new ot(110,14)};function Ac(s,t,e,n=1){return Xe(new kn({map:s,normalMap:t??null}),{key:"wood"+e+n,use:["uWet"],vertHead:"varying float vFd;varying float vHy;",vert:"vHy=transformed.y;",vertWorld:"float hh=max(transformed.y,0.)*.05;fdW.xyz+=fdSway(fdW.xyz,hh*hh*.55);vFd=length(instanceMatrix[3].xyz-cameraPosition);",u:{uFade:Rc},fragHead:"varying float vFd;varying float vHy;uniform vec2 uFade;uniform float uWet;",frag:{alphatest_fragment:"if(vFd>uFade.x+fdHash(gl_FragCoord.xy)*uFade.y)discard;",map_fragment:`#include <map_fragment>
diffuseColor.rgb*=`+n.toFixed(1)+"*mix(1.,.6,uWet*.8)*mix(.6,1.,smoothstep(0.,1.2,vHy));"}})}function py(s){return Xe(new Dn({map:Oe(s+"_d"),normalMap:Oe(s+"_n",!1),roughness:.92}),{key:"stone"+(s==="boulder"?1:0),use:["uWet"],fragHead:"uniform float uWet;varying float vUpN;",vertHead:"varying float vUpN;",vertWorld:"vUpN=normalize(mat3(instanceMatrix)*objectNormal).y;",frag:{map_fragment:`#include <map_fragment>
diffuseColor.rgb*=mix(1.,.55,uWet);${s==="boulder"?"float ms=smoothstep(.35,.85,vUpN+fdNoise(vWP.xz*2.3)*.6-.35);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.075,.022)*(.6+fdNoise(vWP.xz*19.)),ms*.7);":""}`,roughnessmap_fragment:"float roughnessFactor=mix(roughness,.42,uWet);"}})}function my(){let s=ln.geo.fir_b,t={};for(let[e,n,i]of[["twig","twig",1],["twig_m","twig_m",1],["twig_l","twig_l",1],["trunk_m","trunk",0],["trunk_m","trunk_m",0],["trunk_l","trunk_l",0]]){let r=s[e].clone(),a=r.attributes.position;for(let o=0;o<a.count;o++){let l=a.getX(o),c=a.getY(o),h=a.getZ(o);if(i){let d=ct((c-3.7)/10.4),u=1.05*(1-d)**.8+.1;a.setXYZ(o,l*u,.25+d*6.9,h*u)}else a.setXYZ(o,l*.32,c*.8,h*.32)}t[n]=r}ln.geo.spruce=t}var Cc=class{constructor(t,e){this.scene=t,this.r=e,my();let n={fir:Ac(Oe("fir_trunk_d"),Oe("fir_trunk_n",!1),"n",2.1),root:Ac(Oe("fir_root_d"),null,"",1.5),dead:Ac(Oe("fir_dead_d"),null,"",1.5),leaf:Ac(Oe("leaf_trunk_d"),Oe("leaf_trunk_n",!1),"n")};this.sets=Zr.map((a,o)=>{let l=ln.geo[a.id],c=o<2||o===4,h=dy(Oe(c?"fir_twig_d":"leaf_twig_d"),a,!c,o),d=c?n.fir:n.leaf,u=[[l.trunk,d],[l.twig,h]],f=[[l.trunk_m,d],[l.twig_m,h]],m=[[l.trunk_l,d],[l.twig_l,h]];return l.root&&u.push([l.root,n.root]),l.dead&&u.push([l.dead,n.dead]),{near:u.map(x=>this.inst(...x,90,!1)),mid:f.map(x=>this.inst(...x,320,!1)),low:m.map(x=>{let g=this.inst(...x,760,!0);return g.onBeforeShadow=()=>{g.count=g.userData.all},g.onAfterShadow=()=>{g.count=g.userData.n},g})}});let i=a=>py(a),r=ln.geo;this.props=Object.fromEntries(["boulder","log","stump","branch"].map(a=>{let o=a==="branch"?Xe(new kn({map:Oe("branch_d")}),{key:"br"}):i(a);return[a,{near:this.inst(r[a].near,o,260,!0),far:r[a].far?this.inst(r[a].far,o,900,!1):null,m:o}]})),this.tmp=new re,this.q=new We,this.e=new In,this.v=new L,this.sv=new L,this.col=new Zt,this.fr=new jn,this.last=new L(1e9),this.tick=0,this.bake(),this.makeFar(),this.makeFields()}inst(t,e,n,i){let r=new Ma(t,e,n);return r.count=0,r.castShadow=i,r.receiveShadow=!0,r.frustumCulled=!1,r.instanceMatrix.setUsage(Ii),r.setColorAt(0,new Zt(1,1,1)),r.instanceColor.setUsage(Ii),this.scene.add(r),r}setQuality(t){Ec.density=[.62,.85,1][t.preset],this.R0=[0,13,26][t.preset],this.RM=[17,38,60][t.preset],this.R1=[42,74,108][t.preset],this.span=[0,34,52,68][t.shadows],Rc.value.set(this.R1,this.R1*.14),this.last.set(1e9,0,0),this.propR=[70,120,170][t.preset];let e=t.vegetation;for(let n of this.fields){let[i,r]=n.lod[e];n.mesh.geometry.instanceCount=i,n.mesh.visible=i>0;let a=Math.ceil(Math.sqrt(i));n.u.uW.value=r,n.u.uSide.value=a}this.cells.forEach(n=>{n.geometry.instanceCount=n.userData.order.filter(i=>i<Ec.density).length}),this.shadowTrees=t.shadows>0}bake(){let i=()=>{let f=new Ze(2048,384*Zr.length,{generateMipmaps:!0,minFilter:Vn,magFilter:Qe,samples:0});return f.texture.anisotropy=4,f};this.atlas=i(),this.atlasN=i();let r=this.r,a=new di,o=new Yi(-1,1,1,-1,.1,100),l=r.getRenderTarget(),c=r.autoClear,h=r.getClearColor(new Zt),d=r.getClearAlpha(),u=(f,m,x)=>new Ue({side:be,uniforms:{map:{value:f},uN:{value:0},uL:{value:m},uK:{value:new L(...x.w<9?m?[2.2,2.2,2.1]:[2,2,2]:m?[.8,.66,.62]:[1,1,1])}},vertexShader:`varying vec2 vU;varying vec3 vN;varying float vA;uniform float uL;void main(){vU=uv;vec3 n=mix(normal,normalize(position-vec3(0.,${(x.c*.82).toFixed(2)},0.)),uL*.72);vN=(modelViewMatrix*vec4(n,0.)).xyz;vA=uL>.5?mix(.42,1.,smoothstep(0.,${(x.w*.36).toFixed(2)},length(position.xz)+max(position.y-${x.c.toFixed(2)},0.)*.35)):.8;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:"uniform sampler2D map;uniform vec3 uK;uniform float uN;varying vec2 vU;varying vec3 vN;varying float vA;void main(){vec4 c=texture2D(map,vU);if(c.a<.42)discard;gl_FragColor=uN>.5?vec4(normalize(vN)*.5+.5,1.):vec4(sqrt(c.rgb*uK*vA),1.);}"});r.autoClear=!1;for(let[f,m]of[[this.atlas,0],[this.atlasN,1]])r.setRenderTarget(f),r.setScissorTest(!1),r.setClearColor(m?new Zt().setRGB(.5,.75,.85):new Zt().setRGB(.24,.27,.13),0),r.clear(),Zr.forEach((x,g)=>{let p=ln.geo[x.id],_=g<2||g===4,b=new Ce;a.clear(),a.add(b);for(let[S,y,M]of[["trunk",_?"fir_trunk_d":"leaf_trunk_d",0],["root","fir_root_d",0],["dead","fir_dead_d",0],["twig",_?"fir_twig_d":"leaf_twig_d",1]])if(p[S]){let v=new jt(p[S],u(Oe(y),M,x));v.material.uniforms.uN.value=m,b.add(v)}o.left=-x.w/2,o.right=x.w/2,o.top=x.h,o.bottom=0,o.position.set(0,0,50),o.lookAt(0,0,0),o.updateProjectionMatrix();for(let S=0;S<8;S++)b.rotation.y=-S/8*Math.PI*2,f.viewport.set(S*256,g*384,256,384),f.scissor.set(S*256,g*384,256,384),f.scissorTest=!0,r.setRenderTarget(f),r.render(a,o);b.children.forEach(S=>S.material.dispose())}),f.scissorTest=!1,f.viewport.set(0,0,f.width,f.height);r.setRenderTarget(l),r.autoClear=c,r.setClearColor(h,d)}makeFar(){let e=Cn/192,n=Array.from({length:e*e},()=>[]);zu.forEach(r=>n[ct((r.z+cn)/192|0,0,e-1)*e+ct((r.x+cn)/192|0,0,e-1)].push(r));let i=new je(1,1);i.translate(0,.5,0),this.farMat=Xe(new kn({side:be}),{key:"farTree",use:["uSunCol"],u:{tC:{value:this.atlas.texture},tNn:{value:this.atlasN.texture},uFade:Rc},vertHead:`attribute vec4 aP;attribute vec3 aD;varying vec2 vU;varying float vT,vK;varying float vFd;varying vec3 vR,vF;varying float vHt;
const vec2 DIM[5]=vec2[5](${Zr.map(r=>`vec2(${r.w.toFixed(1)},${r.h.toFixed(1)})`).join()});`,vertWorld:`vec3 to=cameraPosition-aP.xyz;vFd=length(to);vec3 f=normalize(vec3(to.x,0.,to.z));vec3 rt=vec3(f.z,0.,-f.x);int k=int(aD.y+.5);vec2 dm=DIM[k]*aP.w;
 vec3 hh=vec3(0.);fdW=vec4(aP.xyz+rt*position.x*dm.x+vec3(0.,position.y*dm.y,0.)+fdSway(aP.xyz,position.y*position.y*.16),1.);if(vFd<uFade.x-1.)fdW.xyz=vec3(0.,-999.,0.);
 float an=atan(f.x,f.z)-aD.x;float v=mod(floor(an/6.28318*8.+.5),8.);vU=vec2((v+clamp(position.x+.5,.004,.996))/8.,(aD.y+clamp(position.y,.002,.998))/5.);vT=aD.z;vR=rt;vF=f;vHt=position.y;vK=aD.y;`.replace("uniform",""),fragHead:"uniform sampler2D tC,tNn;uniform vec2 uFade;uniform vec3 uSunCol;varying vec2 vU;varying float vT,vK;varying float vFd;varying vec3 vR,vF;varying float vHt;",frag:{map_fragment:"vec4 tc=texture2D(tC,vU);float al=tc.a*(1.+min(vFd,500.)*.0018);if(al<.45||vFd<uFade.x+fdHash(gl_FragCoord.xy)*uFade.y)discard;diffuseColor.rgb=tc.rgb*tc.rgb*mix(vec3(.72,.8,.7),vec3(1.2,1.12,.85),vT)*mix(.62,1.,smoothstep(.1,.6,vHt));",normal_fragment_begin:"vec3 nt=texture2D(tNn,vU).xyz*2.-1.;vec3 nw=normalize(vR*nt.x+vec3(0.,1.,0.)*nt.y+vF*nt.z);vec3 normal=normalize((viewMatrix*vec4(nw,0.)).xyz);vec3 nonPerturbedNormal=normal;",lights_fragment_end:bc.lights_fragment_end.replace("*vAO","*.6*smoothstep(.15,.5,vHt)")},done:r=>{r.vertexShader=r.vertexShader.replace("attribute vec4 aP;","uniform vec2 uFade;attribute vec4 aP;")}}),this.cells=n.map((r,a)=>{r.sort((x,g)=>x.pr-g.pr);let o=new Ci;o.index=i.index,o.setAttribute("position",i.attributes.position),o.setAttribute("normal",i.attributes.normal),o.setAttribute("uv",i.attributes.uv);let l=new Float32Array(r.length*4),c=new Float32Array(r.length*3),h=1e9,d=-1e9;r.forEach((x,g)=>{l.set([x.x,x.y,x.z,x.s],g*4),c.set([x.rot,x.k,x.tint],g*3),h=Math.min(h,x.y),d=Math.max(d,x.y+30)}),o.setAttribute("aP",new An(l,4)),o.setAttribute("aD",new An(c,3)),o.instanceCount=r.length;let u=new jt(o,this.farMat),f=(a%e+.5)*192-cn,m=((a/e|0)+.5)*192-cn;return o.boundingSphere=new fi(new L(f,(h+d)/2,m),Math.hypot(192*.72,(d-h)/2)),u.userData.order=r.map(x=>x.pr),u.receiveShadow=!1,r.length&&this.scene.add(u),u})}makeFields(){let t=ln.geo;this.fields=[];let e=(r,a,o)=>{let l=o.lod[2][0],c=new Ci;c.index=r.index;for(let m of["position","normal","uv"])c.setAttribute(m,r.attributes[m]);let h=new Float32Array(l);for(let m=0;m<l;m++)h[m]=m;c.setAttribute("aI",new An(h,1));let d={...Qi,uW:{value:50},uSide:{value:100}},u=Xe(new kn({map:a,side:be,alphaTest:o.alpha??.4}),{key:"field"+o.id,u:d,use:["uCar","uSunCol","uWet"],vertHead:`attribute float aI;uniform float uW,uSide;uniform vec3 uCar;uniform sampler2D tA,tB;varying float vAO;varying vec3 vTn;${ys}
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`,vertNormal:"vec3 objectNormal=normalize(vec3(normal.x*.35,1.,normal.z*.35));",vertWorld:`float st=uW/uSide;vec2 g=vec2(mod(aI,uSide),floor(aI/uSide));vec2 c0=floor(cameraPosition.xz/st-uSide*.5);vec2 cell=c0+mod(g-c0,uSide);
 float r1=hs(cell*.731+${o.seed}.1),r2=hs(cell*.517+${o.seed}.7),r3=hs(cell*.319+${o.seed}.9);vec2 p=(cell+vec2(r1,r2))*st;vec2 mu=mapUV(p);vec4 a=texture2D(tA,mu),b=texture2D(tB,mu);
 float dn=${o.density};float dc=distance(p,cameraPosition.xz)/(uW*.5);float s=step(r3,dn*(1.-smoothstep(.08,.5,b.g)))*smoothstep(1.,.82,dc)*(${o.size[0].toFixed(2)}+${(o.size[1]-o.size[0]).toFixed(2)}*r2*r1*1.8);
 float an=r1*6.283,cs=cos(an),sn=sin(an);vec3 q=transformed*s;q.xz=mat2(cs,sn,-sn,cs)*q.xz;float hn=position.y*s;
 vec3 bs=vec3(p.x,groundH(p)-.02*s,p.y);vec3 w=bs+q;w+=fdSway(bs,hn*${o.sway??".16"});
 vec2 aw=w.xz-uCar.xz;float cd=length(aw);float pr=smoothstep(1.9,.7,cd)*step(abs(bs.y-uCar.y),2.5);w.y-=hn*.78*pr;w.xz+=aw/max(cd,.1)*hn*.6*pr;
 fdW=s>.001?vec4(w,1.):vec4(0.,-999.,0.,1.);vAO=mix(.45,1.,smoothstep(0.,${o.top??".4"},hn))*(1.-b.r*.42);vTn=${o.tint};`,fragHead:"varying float vAO;varying vec3 vTn;uniform vec3 uSunCol,uCar;uniform float uWet;",frag:{map_fragment:(o.big?Cp:"")+`
#include <map_fragment>
diffuseColor.rgb*=vTn*mix(1.,.72,uWet);`,normal_fragment_begin:"vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;",...bc,aomap_fragment:"reflectedLight.indirectDiffuse*=vAO;reflectedLight.directDiffuse*=vAO;"}}),f=new jt(c,u);f.frustumCulled=!1,f.receiveShadow=!0,f.userData.under=!0,this.scene.add(f),this.fields.push({mesh:f,u:d,lod:o.lod})},n="smoothstep(b.a*6.+.1,b.a*6.+1.3,a.r*12.)",i=Oe("tuft_d");e(t.tuft.near,i,{id:"g",big:1,seed:3,density:"b.b*1.15*mix(.35,1.,smoothstep(b.a*6.-.6,b.a*6.+.8,a.r*12.))",size:[.55,1.35],tint:"mix(vec3(.25,.35,.14),vec3(.56,.57,.27),r1*r1)",lod:[[3600,34],[16900,60],[4e4,88]]}),e(t.mat.near,i,{id:"m",seed:8,density:`(.2+b.b)*${n}`,size:[.5,1.05],tint:"mix(vec3(.22,.33,.13),vec3(.42,.47,.21),r2)",lod:[[1600,30],[9025,50],[25600,72]]}),e(t.fern.near,Oe("fern_d"),{id:"f",seed:5,density:`smoothstep(.1,.6,b.r)*.75*${n}*(1.-a.b)*(1.-b.g)*(1.-a.g*.7)`,size:[.45,1.25],tint:"mix(vec3(.6,.75,.5),vec3(1.1,1.05,.6),r1)",sway:".06",lod:[[220,46],[1100,80],[2500,104]]}),e(t.shrub.near,Oe("shrub_d"),{id:"s",big:1,seed:7,alpha:0,density:`.42*${n}*(1.-a.b*.8)*(1.-b.g)*step(b.a*6.+1.6,a.r*12.)`,size:[.7,1.5],tint:"mix(vec3(.6,.85,.45),vec3(1.1,1.05,.6),r2)",sway:".05",top:"1.",lod:[[0,50],[196,70],[484,100]]}),e(t.shrub.b,Oe("shrub_d"),{id:"t",big:1,seed:11,alpha:0,density:`.36*${n}*(1.-a.b*.8)*(1.-b.g)*step(b.a*6.+1.4,a.r*12.)`,size:[.6,1.4],tint:"mix(vec3(.55,.8,.4),vec3(1.05,.95,.5),r1)",sway:".05",top:"1.",lod:[[64,44],[196,70],[484,100]]}),e(t.nettle.near,Oe("nettle_d"),{id:"n",seed:13,alpha:0,density:`.5*${n}*(1.-a.b)*(1.-b.g)`,size:[1.6,4.4],tint:"vec3(1.9,2.4,1.6)",sway:".1",lod:[[0,30],[500,36],[1600,52]]}),e(t.dandelion.near,Oe("dandelion_d"),{id:"d",seed:17,alpha:0,density:`.55*b.b*(1.-b.r)*${n}`,size:[1,2],tint:"vec3(1.1)",top:".12",lod:[[0,20],[380,26],[1200,38]]})}update(t,e){if(++this.tick%6&&this.last.distanceTo(t.position)<5)return;this.last.copy(t.position),this.tmp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.fr.setFromProjectionMatrix(this.tmp);let n=t.position,i=this.sph??=new fi,r=this.sets.map(()=>[0,0,0]),a=this.sets.map(()=>[]),o=this.R1*1.16,l={boulder:[0,0],log:[0,0],stump:[0,0],branch:[0,0]},c=this.propR,h=Math.max(o,c),d=ct((n.x-h+cn)/_i|0,0,an-1),u=ct((n.x+h+cn)/_i|0,0,an-1),f=ct((n.z-h+cn)/_i|0,0,an-1),m=ct((n.z+h+cn)/_i|0,0,an-1);for(let x=f;x<=m;x++)for(let g=d;g<=u;g++){for(let p of ku[x*an+g]){if(p.pr>=Ec.density)continue;let _=Math.hypot(p.x-n.x,p.z-n.z);if(_>o)continue;let b=this.shadowTrees&&Math.hypot(p.x-e.x,p.z-e.z)<this.span;if(i.center.set(p.x,p.y+8*p.s,p.z),i.radius=9*p.s,!b&&!this.fr.intersectsSphere(i))continue;let S=_<this.R0?0:_<this.RM?1:2,y=this.sets[p.k][Ap[S]],M=r[p.k][S];if(!(M>=y[0].instanceMatrix.count)){r[p.k][S]++,S<2&&b&&a[p.k].push(p),this.tmp.compose(this.v.set(p.x,p.y,p.z),this.q.setFromAxisAngle(Ep,p.rot),this.sv.set(p.s,p.s*(.92+p.tint*.16),p.s)),this.col.setRGB(gt(.72,1.2,p.tint),gt(.8,1.12,p.tint),gt(.7,.85,p.tint));for(let v of y)v.setMatrixAt(M,this.tmp),v.setColorAt(M,this.col)}}for(let p of Gu[x*an+g]){let _=Math.hypot(p.x-n.x,p.z-n.z),b=p.s>1.4?c:c*(.3+p.s*.35);if(_>b||(i.center.set(p.x,p.y,p.z),i.radius=2*p.s,_>30&&!this.fr.intersectsSphere(i)))continue;let S=this.props[p.k],y=_<14+p.s*12||!S.far?0:1,M=y?S.far:S.near,v=l[p.k][y];v>=M.instanceMatrix.count||(l[p.k][y]++,this.tmp.compose(this.v.set(p.x,p.y,p.z),this.q.setFromEuler(this.e.set(p.tilt,p.rot,p.tilt*.7)),this.sv.set(p.s,p.s*p.sy,p.s)),M.setMatrixAt(v,this.tmp),M.setColorAt(v,this.col.setScalar(p.tint)))}}this.sets.forEach((x,g)=>{let p=r[g][2],_=p;for(let b of a[g]){if(p>=760)break;this.tmp.compose(this.v.set(b.x,b.y,b.z),this.q.setFromAxisAngle(Ep,b.rot),this.sv.set(b.s,b.s*(.92+b.tint*.16),b.s));for(let S of x.low)S.setMatrixAt(p,this.tmp);p++}Ap.forEach((b,S)=>x[b].forEach(y=>{Bu(y,S<2?r[g][S]:p),S===2&&(y.userData.all=p,y.userData.n=y.count=_)}))});for(let x in l)Bu(this.props[x].near,l[x][0]),this.props[x].far&&Bu(this.props[x].far,l[x][1])}},Ap=["near","mid","low"],Ep=new L(0,1,0);function Bu(s,t){s.count=t,s.visible=t>0,t&&(s.instanceMatrix.clearUpdateRanges(),s.instanceMatrix.addUpdateRange(0,t*16),s.instanceMatrix.needsUpdate=!0,s.instanceColor.clearUpdateRanges(),s.instanceColor.addUpdateRange(0,t*3),s.instanceColor.needsUpdate=!0)}function Ms(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ye;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let d=s[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,d=[];for(let u=0;u<s.length;++u){let f=s[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=s[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Pp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][u]);let m=Pp(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Pp(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?fn:h.gpuType;if(i===-1&&(i=d),i!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new De(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<e;m++){let x=h.getComponent(u,m);o.setComponent(u+d,m,x)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}var gy=new Float64Array(1),KS=new Int32Array(gy.buffer);function Ip(s,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=s.index?s.toNonIndexed():s,i=n.attributes.position,r=i.count,a;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)a=i.array;else{a=new Float64Array(r*3);for(let y=0;y<r;y++)a[3*y+0]=i.getX(y),a[3*y+1]=i.getY(y),a[3*y+2]=i.getZ(y)}let o=Math.cos(t),l=(1+1e-10)/e,c=r/3,h=new Float64Array(c*3);for(let y=0;y<c;y++){let M=9*y,v=a[M+0],w=a[M+1],P=a[M+2],R=a[M+3],I=a[M+4],F=a[M+5],D=a[M+6],B=a[M+7],k=a[M+8],V=D-R,G=B-I,$=k-F,q=v-R,tt=w-I,H=P-F,lt=G*H-$*tt,St=$*q-V*H,Y=V*tt-G*q,pt=1/(Math.sqrt(lt*lt+St*St+Y*Y)||1);h[3*y+0]=lt*pt,h[3*y+1]=St*pt,h[3*y+2]=Y*pt}let d=new Int32Array(r),u=new Float64Array(r*3),f=1;for(;f<r*2;)f<<=1;let m=f-1,x=new Int32Array(f),g=0;for(let y=0;y<r;y++){let M=3*y,v=Math.trunc(a[M+0]*l),w=Math.trunc(a[M+1]*l),P=Math.trunc(a[M+2]*l),R=(Math.imul(v,73856093)^Math.imul(w,19349663)^Math.imul(P,83492791))&m;for(;;){let I=x[R];if(I===0){let D=3*g;u[D+0]=v,u[D+1]=w,u[D+2]=P,x[R]=g+1,d[y]=g++;break}let F=3*(I-1);if(u[F+0]===v&&u[F+1]===w&&u[F+2]===P){d[y]=I-1;break}R=R+1&m}}let p=new Int32Array(g+1);for(let y=0;y<r;y++)p[d[y]+1]++;for(let y=0;y<g;y++)p[y+1]+=p[y];let _=new Int32Array(r),b=p.slice(0,g);for(let y=0;y<c;y++){let M=3*y;_[b[d[M+0]]++]=y,_[b[d[M+1]]++]=y,_[b[d[M+2]]++]=y}let S=new Float32Array(r*3);for(let y=0;y<c;y++){let M=3*y,v=h[M+0],w=h[M+1],P=h[M+2];for(let R=0;R<3;R++){let I=M+R,F=d[I],D=0,B=0,k=0;for(let G=p[F],$=p[F+1];G<$;G++){let q=3*_[G],tt=h[q+0],H=h[q+1],lt=h[q+2];v*tt+w*H+P*lt>o&&(D+=tt,B+=H,k+=lt)}let V=1/(Math.sqrt(D*D+B*B+k*k)||1);S[3*I+0]=D*V,S[3*I+1]=B*V,S[3*I+2]=k*V}}return n.setAttribute("normal",new De(S,3,!1)),n}var Te=qs(77);function Ks(s,t,e,n){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new Xi(i);return r.colorSpace=Ye,r.anisotropy=4,n&&(r.wrapS=r.wrapT=Ti),r}var Vu=(s,t,e,n,i)=>{s.fillStyle=n,s.fillRect(0,0,t,e);for(let r=0;r<260;r++){let a=Te()*e,o=Te()*.16;s.strokeStyle=Te()<.6?`rgba(${i},${o})`:`rgba(255,240,215,${o*.5})`,s.lineWidth=.5+Te()*1.8,s.beginPath(),s.moveTo(0,a);for(let l=0;l<=t;l+=32)s.lineTo(l,a+Math.sin(l*.02+r)*2.5);s.stroke()}for(let r=0;r<5;r++){let a=Te()*t,o=Te()*e;s.fillStyle=`rgba(${i},.5)`,s.beginPath(),s.ellipse(a,o,7,3.5,0,0,7),s.fill()}},si=(s,t)=>Xe(new Dn({roughness:.9,...s}),{key:"st"+t,use:["uWet"],fragHead:"uniform float uWet;",frag:{map_fragment:`#include <map_fragment>
diffuseColor.rgb*=mix(1.,.6,uWet)*(.86+.28*fdNoise(vWP.xz*1.7+vWP.y*2.));`,roughnessmap_fragment:"float roughnessFactor=mix(roughness,.4,uWet);"}}),Ic=class{constructor(t){this.scene=t,this.group=new Ce,t.add(this.group);let e=Ks(512,128,(i,r,a)=>Vu(i,r,a,"#8a7458","40,26,14"),!0),n=Ks(512,128,(i,r,a)=>Vu(i,r,a,"#8c857a","38,34,30"),!0);this.mat={wood:si({map:e},"w"),grey:si({map:n},"w"),bark:si({map:Oe("fir_trunk_d"),normalMap:Oe("fir_trunk_n",!1)},"b"),dark:si({color:"#2a2724"},"p"),roof:si({map:Ks(256,256,(i,r,a)=>{i.fillStyle="#3b3a33",i.fillRect(0,0,r,a);for(let o=0;o<8;o++)for(let l=-1;l<9;l++){let c=44+Te()*34;i.fillStyle=`rgb(${c+6},${c+4},${c-4})`,i.fillRect(l*32+o%2*16+1,o*32,30,30-Te()*3),i.fillStyle="rgba(0,0,0,.4)",i.fillRect(l*32+o%2*16,o*32+28,32,4)}for(let o=0;o<40;o++)i.fillStyle=`rgba(74,96,40,${Te()*.4})`,i.beginPath(),i.arc(Te()*r,Te()*a,4+Te()*16,0,7),i.fill()},!0),side:be},"r"),canvas:si({map:Ks(128,128,(i,r,a)=>{i.fillStyle="#b7ab8c",i.fillRect(0,0,r,a);for(let o=0;o<900;o++)i.fillStyle=`rgba(${Te()<.5?"80,70,50":"230,220,195"},${Te()*.12})`,i.fillRect(Te()*r,Te()*a,Te()<.5?1:14,Te()<.5?14:1)},!0),side:be},"c"),stone:si({map:Oe("boulder_d"),normalMap:Oe("boulder_n",!1)},"s"),hay:si({map:Ks(128,128,(i,r,a)=>{i.fillStyle="#a98c4c",i.fillRect(0,0,r,a);for(let o=0;o<1400;o++){i.strokeStyle=`rgba(${Te()<.5?"90,66,26":"226,200,128"},.5)`,i.beginPath();let l=Te()*r,c=Te()*a;i.moveTo(l,c),i.lineTo(l+(Te()-.5)*20,c+(Te()-.5)*5),i.stroke()}},!0)},"h")},this.win=Xe(new Dn({color:"#1a1712",emissive:"#ffb45e",emissiveIntensity:0,roughness:.15}),{key:"pl"}),this.red=si({color:"#a83a22",side:be},"p"),this.white=si({color:"#d9d4c6",side:be},"p"),this.bridge(),this.cabin(),this.camp(),this.summit(),this.signs(),this.bench(300,88,Math.PI),this.fireT=0}put(t,e,n,i,r=0,a=!0){let o=new Ce,l=new Map;for(let[c,h]of t)(l.get(c)??l.set(c,[]).get(c)).push(h.index?h.toNonIndexed():h);for(let[c,h]of l){let d=new jt(Ms(h),c);d.castShadow=d.receiveShadow=a,o.add(d)}return o.position.set(e,n,i),o.rotation.y=r,this.group.add(o),o}bridge(){let{a:t,b:e,hw:n}=Xr,i=e[0]-t[0],r=e[1]-t[1],a=Math.hypot(i,r),o=Math.atan2(i,r),l=[],c=this.mat.grey,h=Math.atan2(e[2]-t[2],a),d=[(t[0]+e[0])/2,(t[2]+e[2])/2,(t[1]+e[1])/2];for(let g=0,p=Math.floor(a/.27);g<p;g++)l.push([c,vy(n*2+.1+Te()*.12,.085,.245,(Te()-.5)*.05,.078+(Te()-.5)*.012,-a/2+g*.27+.13,0,(Te()-.5)*.012)]);for(let g of[-1.9,-.7,.7,1.9])l.push([c,Be(.26,.4,a+.6,g,-.17,0)]);for(let g of[-1,1]){l.push([c,Be(.1,.14,a,g*n,1.12,0)],[c,Be(.07,.16,a,g*(n-.02),.62,0)],[c,Be(.2,.16,a,g*(n-.06),.2,0)]);for(let p=0;p<=Math.round(a/2.4);p++){let _=-a/2+p*a/Math.round(a/2.4);l.push([c,Be(.15,1.42,.15,g*(n+.07),.5,_)]);let b=new xn(.07,.95,.07);b.rotateZ(g*.55),b.translate(g*(n+.36),.24,_),l.push([c,b])}}let u=this.mat.bark;for(let g of[-.3,0,.3])for(let p of[-1.9,0,1.9])l.push([u,Fn(.2,6,p*1.12,-3.3,g*a,"y",p*.035)]);for(let g of[-.3,0,.3])l.push([u,Fn(.17,5.6,0,-.55,g*a,"x")]);let f=this.put(l,...d,o);f.rotation.order="YXZ",f.rotation.x=-h;let m=i/a,x=r/a;for(let g=-.2;g<=a+.2;g+=.55)for(let p of[-1,1])Fi.push({x:t[0]+m*g+x*p*(n+.16),z:t[1]+x*g-m*p*(n+.16),rad:.17,top:40})}cabin(){let{x:t,z:e}=to,n=ue(t,e),i=this.mat.bark,r=this.mat.wood,a=[],o=7,l=5.4,c=10,h=.135;for(let p=0;p<c;p++){let _=.22+p*h*1.86;for(let b of[-1,1])p<7&&b>0?a.push([i,Fn(h,2.35,-2.35,_,l/2,"x")],[i,Fn(h,2.6,2.2,_,l/2,"x")]):a.push([i,Fn(h,o+.7,0,_,b*l/2,"x")]),a.push([i,Fn(h,l+.7,b*o/2,_+h*.93,0,"z")])}let d=.22+c*h*1.86;for(let p of[-1,1]){let _=new je(o+1.5,3.95);_.attributes.uv.array.forEach((y,M,v)=>{v[M]=y*(M%2?1.6:3.2)}),_.rotateX(-Math.PI/2+p*.62),_.translate(0,d+.78,p*1.52),a.push([this.mat.roof,_],[r,Be(o+1.5,.14,.05,0,d-.34,p*3.13)]);let b=new ti([new ot(-l/2-.1,0),new ot(l/2+.1,0),new ot(0,1.86)]),S=new Os(b);S.rotateY(Math.PI/2),S.translate(p*o/2,d-.08,0),S.attributes.uv.array.forEach((y,M,v)=>{v[M]=y*.8}),a.push([this.mat.grey,S])}a.push([r,Be(.98,1.95,.09,-.62,1.06,l/2+.02)],[this.mat.dark,Be(.05,.16,.08,-.28,1.05,l/2+.08)],[this.mat.grey,Be(1.25,.12,.2,-.62,2.08,l/2)],[this.mat.grey,Be(o+.8,.16,1.9,0,.1,l/2+1.05)],[this.mat.grey,Be(1.5,.1,.4,-.6,.02,l/2+2.15)]);for(let p of[-3.4,-1.3,1.2,3.4])a.push([i,Fn(.085,2.3,p,1.25,l/2+1.8,"y")]);a.push([i,Fn(.09,o+1.2,0,2.38,l/2+1.8,"x")]);let u=new je(o+1.5,2.3);u.attributes.uv.array.forEach((p,_,b)=>{b[_]=p*(_%2?.9:3.2)}),u.rotateX(-Math.PI/2+.2),u.translate(0,2.62,l/2+1.05),a.push([this.mat.roof,u]);for(let p=0;p<26;p++){let _=ln.geo.boulder.far.clone();_.scale(.46,.42,.46),_.rotateY(p*2.1),_.translate(o/2+.5+p%2*.3-.12,.2+(p>>1)*.36,-.35+(p%4>1?.3:-.1)),a.push([this.mat.stone,_])}for(let p=0;p<40;p++)a.push([i,Fn(.085,.55,-o/2-.5,.12+(p/8|0)*.165,-1.6+p%8*.175+(p/8&1)*.08,"x")]);let f=[[this.win,Be(.86,.72,.05,1.65,1.42,l/2+.1)],[this.win,Be(.05,.72,.95,-o/2-.12,1.4,.3)],[this.win,Be(.05,.72,.95,o/2+.12,1.4,-1.5)]];a.push(...f);for(let[p,_,b]of[[1.65,l/2+.14,0],[-o/2-.16,.3,1],[o/2+.16,-1.5,1]])for(let S of[-1,0,1])a.push([this.mat.grey,b?Be(.05,.84,.07,p,1.41,_+S*.5):Be(.07,.84,.05,p+S*.46,1.41,_)],[this.mat.grey,b?Be(.05,.07,1.1,p,1.41+S*.4,_):Be(1,.07,.05,p,1.41+S*.4,_)]);let m=Math.atan2(-478-t,345-e);this.put(a,t,n-.02,e,m);let x=Math.cos(m),g=Math.sin(m);for(let p=-o/2-.8;p<=o/2+.9;p+=.8)for(let _=-l/2;_<=l/2+1.9;_+=.8)(Math.abs(p)>o/2-.3||_<-l/2+.5||_>l/2+1.1)&&Fi.push({x:t+p*x+_*g,z:e-p*g+_*x,rad:.45,top:n+4});this.lamp=new Ba("#ffb45e",0,16,1.6),this.lamp.position.set(t+g*4,n+2.1,e+x*4),this.scene.add(this.lamp),this.sign(t+g*9+x*4,e+x*9-g*4,m,[["RANGER CABIN",0],["repairs",0]])}camp(){let[t,e]=[524,126],n=[],i=ue(t,e),r=(o,l)=>ue(t+o,e+l)-i;for(let[o,l,c]of[[5,4,2.4],[-1.5,7.5,3.3]]){let h=new ye,d=1.35,u=1.75,f=1.9,m=[],x=7,g=p=>{let _=Math.abs(p);return[p*d*(1-.18*Math.sin(_*Math.PI)),u*(1-_)*(1-.1*Math.sin(_*Math.PI))]};for(let p=0;p<x;p++){let _=g(p/x*2-1),b=g((p+1)/x*2-1),S=1.04;m.push(_[0]*S,_[1],f,b[0]*S,b[1],f,b[0]*S,b[1],-f,_[0]*S,_[1],f,b[0]*S,b[1],-f,_[0]*S,_[1],-f);for(let y of[-1,1])(y<0||Math.abs(_[0])>.3)&&m.push(_[0],_[1],y*f*.98,b[0],b[1],y*f*.98,(_[0]+b[0])/2,0,y*f*.98,_[0],_[1],y*f*.98,(_[0]+b[0])/2,0,y*f*.98,_[0],0,y*f*.98)}h.setAttribute("position",new te(m,3)),h.setAttribute("uv",new te(m.filter((p,_)=>_%3!==1).map(p=>p*.5),2)),h.computeVertexNormals(),h.rotateY(c),h.translate(o,r(o,l),l),n.push([this.mat.canvas,h]),Fi.push({x:t+o,z:e+l,rad:1.5,top:i+2});for(let p of[-1,1])n.push([this.mat.wood,Fn(.03,1.95,o+Math.sin(c)*1.95*p,r(o,l)+.95,l+Math.cos(c)*1.95*p,"y")])}for(let o=0;o<9;o++){let l=o/9*6.283,c=ln.geo.boulder.far.clone();c.scale(.2,.17,.2),c.rotateY(l*3),c.translate(Math.cos(l)*.62,.02,Math.sin(l)*.62),n.push([this.mat.stone,c])}for(let o=0;o<5;o++){let l=new Ln(.05,.06,.85,7);l.rotateZ(.95),l.translate(.2,.2,0),l.rotateY(o*1.26),n.push([this.mat.bark,l])}for(let[o,l,c]of[[0,-2.1,0],[2.1,-.3,1.4],[-2.2,.2,1.7]]){let h=Fn(.22,1.7,0,.16,0,"x");h.rotateY(c),h.translate(o,r(o,l),l),n.push([this.mat.bark,h])}for(let[o,l,c]of[[-7,-3,.3],[-8.6,-2.2,.5],[-7.6,-2.7,.4],[-10,5,1.2]]){let h=o===-7.6,d=new xn(1.5,.75,.85);d.rotateY(c),d.translate(o,r(o,l)+(h?1.1:.36),l),n.push([this.mat.hay,d]),Fi.push({x:t+o,z:e+l,rad:.8,top:i+1.5})}this.put(n,t,i,e);let a=new Ue({transparent:!0,depthWrite:!1,blending:ei,uniforms:{uTime:Wt.uTime,uA:{value:1}},vertexShader:"varying vec2 vU;void main(){vU=uv;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=vec2(position.x*1.,(position.y+.5)*1.5);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 vU;uniform float uTime,uA;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){vec2 p=vU-vec2(.5,0.);p.x+=(n(vec2(p.x*3.,vU.y*4.-uTime*2.4))-.5)*.35*vU.y;float w=.3*(1.-vU.y)*smoothstep(-.05,.18,vU.y);float f=smoothstep(w,w*.2,abs(p.x))*smoothstep(.95,.3,vU.y+n(vec2(p.x*7.,vU.y*6.-uTime*4.))*.5);gl_FragColor=vec4(mix(vec3(1.,.22,.03),vec3(1.,.75,.3),f)*f*2.4*uA,1.);}"});this.fire=new jt(new je(1,1),a),this.fire.position.set(t,i+.1,e),this.fire.frustumCulled=!1,this.scene.add(this.fire),this.campY=i,Fi.push({x:t,z:e,rad:.7,top:i+1}),this.sign(t-14,e+1,-1.2,[["MEADOW CAMP",0],["repairs",0]])}summit(){let t=ii.find(a=>a.id==="summit"),e=t.x-7,n=t.z-9,i=ue(e,n),r=[];for(let a=0;a<16;a++){let o=a/16,l=ln.geo.boulder.far.clone(),c=gt(.85,.28,o);l.scale(c,c*.7,c),l.rotateY(a*2.4),l.translate(Math.cos(a*2.4)*(1-o)*.55,o*1.75,Math.sin(a*2.4)*(1-o)*.55),r.push([this.mat.stone,l])}r.push([this.mat.grey,Fn(.035,3.6,0,2.6,0,"y")]),this.put(r,e,i,n),Fi.push({x:e,z:n,rad:1,top:i+2}),this.flag(e,i+3.9,n,.9),this.bench(e+6,n-1,.3)}flag(t,e,n,i){let r=new je(1.1,.62,10,3);r.translate(.55,0,0);let a=Xe(new kn({color:"#c14a20",side:be}),{key:"flag",vertWorld:"float fk=uv.x;fdW.xyz+=vec3(0.,sin(uTime*7.-fk*8.)*.05-fk*fk*.12*(1.-uWind),sin(uTime*6.-fk*7.)*.13)*fk;"});a.defines={USE_UV:""};let o=new jt(r,a);return o.position.set(t,e,n),o.scale.setScalar(i),o.castShadow=!0,this.group.add(o),o}bench(t,e,n){let i=ue(t,e),r=this.mat.grey;this.put([[r,Be(1.7,.07,.4,0,.46,0)],[r,Be(1.7,.26,.06,0,.82,-.22)],[r,Be(.1,.9,.1,-.7,.45,-.2)],[r,Be(.1,.9,.1,.7,.45,-.2)],[r,Be(.1,.45,.1,-.7,.22,.14)],[r,Be(.1,.45,.1,.7,.22,.14)]],t,i,e,n)}sign(t,e,n,i){let r=ue(t,e),a=[[this.mat.grey,Be(.13,2.3,.13,0,1.1,0)]],o=this.put(a,t,r,e,n);Fi.push({x:t,z:e,rad:.12,top:r+2}),i.forEach(([l,c],h)=>{let f=Ks(512,104,(y,M,v)=>{Vu(y,M,v,"#74603f","40,26,14"),y.fillStyle="#efe5cb",y.font=`700 ${l.length>13?50:62}px "Saira Condensed",sans-serif`,y.textAlign="center",y.textBaseline="middle",y.fillText(l.toUpperCase(),M/2,v/2+4)}),m=si({map:f},"w"),x=new ti([[-1.35/2,-.27/2],[1.35/2,-.27/2],[1.35/2+(c?.16:0),0],[1.35/2,.27/2],[-1.35/2,.27/2]].map(y=>new ot(...y))),g=new Os(x),p=(y,M)=>{let v=y.attributes.position,w=y.attributes.uv;for(let P=0;P<v.count;P++)w.setXY(P,M?.5-v.getX(P)/1.35:v.getX(P)/1.35+.5,v.getY(P)/.27+.5);return y};p(g),g.translate(0,0,.035);let _=p(new Os(x),!0);_.scale(1,1,-1),_.index.array.reverse(),_.translate(0,0,-.035),g.computeVertexNormals(),_.computeVertexNormals();let b=new Ce;for(let y of[g,_]){let M=new jt(y,m);M.castShadow=!0,b.add(M)}let S=new jt(new xn(1.35,.27,.066),this.mat.grey);b.add(S),b.position.set(0,2.02-h*.32,.1),c&&(b.position.z=0,b.rotation.y=c-Math.PI/2-n,b.children.forEach(y=>y.position.x=.55)),o.add(b)})}signs(){let t=[[-430,60,[["Mountain Trail",[-560,-300]],["River Ford",[10,-15]],["Ranger Cabin",[-492,330]]]],[-560,-300,[["Summit",[-640,-390]],["Timber Bridge",[-360,-420]],["Dense Forest",[-510,-60]]]],[330,-210,[["River Ford",[100,-50]],["Meadow Camp",[530,40]],["Timber Bridge",[190,-540]]]],[400,-70,[["Lone Oak",[225,140]],["Meadow Camp",[530,60]]]],[560,330,[["Black Bog",[545,575]],["Muddy Forest",[300,400]],["Open Meadow",[500,190]]]],[-240,400,[["Deer Glade",[-180,300]],["Ranger Cabin",[-440,340]],["Muddy Forest",[55,432]]]]];for(let[e,n,i]of t){let r=null,a=-1;for(let o=0;o<24;o++)for(let l of[7,8.5,10]){let c=e+Math.cos(o/24*6.283)*l,h=n+Math.sin(o/24*6.283)*l,d=vs(c,h)-xs(c,h);d>.9&&(a<0||d<a)&&(a=d,r=[c,h])}r&&this.sign(...r,0,i.map(([o,l])=>[o,Math.atan2(l[0]-r[0],l[1]-r[1])||.01]))}}gate(t,e,n,i,r){let a=ue(t,e),o=[],l=r+1.1;for(let u of[-1,1]){let f=ue(t+Math.cos(n)*l*u,e-Math.sin(n)*l*u)-a;o.push([this.mat.bark,Fn(.1,5,u*l,2.1+f,0,"y")]),Fi.push({x:t+Math.cos(n)*l*u,z:e-Math.sin(n)*l*u,rad:.13,top:a+5})}o.push([this.mat.bark,Fn(.075,l*2+.7,0,4.25,0,"x")]);let c=this.put(o,t,a,e,n),h=Ks(1024,128,(u,f,m)=>{u.fillStyle="#20261f",u.fillRect(0,0,f,m),u.strokeStyle="#e59a3c",u.lineWidth=5,u.strokeRect(9,9,f-18,m-18),u.fillStyle="#f2e8d0",u.font='700 78px "Saira Condensed",sans-serif',u.textAlign="center",u.textBaseline="middle",u.fillText(i.toUpperCase(),f/2,m/2+5)}),d=si({map:h},"w");for(let u of[0,Math.PI]){let f=new jt(new je(4.6,.575),d);f.position.set(0,3.82,u?-.02:.02),f.rotation.y=u,f.castShadow=!0,c.add(f)}return c}update(t,e){this.win.emissiveIntensity=t*3,this.lamp.intensity=t*26,this.fire.material.uniforms.uA.value=.5+t*.5}},Lp=(s,t,e,n)=>{let i=s.attributes.uv,r=s.attributes.normal,a=s.attributes.position,o=Math.max(t,e,n);for(let l=0;l<i.count;l++){let c=[a.getX(l),a.getY(l),a.getZ(l)],h=o===t?0:o===e?1:2,d=Math.abs(r.getX(l))>.5?0:Math.abs(r.getY(l))>.5?1:2,u=[0,1,2].find(f=>f!==h&&f!==d)??0;i.setXY(l,c[h]*.5,c[u]*1.7+.3)}return s};function Be(s,t,e,n,i,r){let a=Lp(new xn(s,t,e),s,t,e);return a.translate(n,i,r),a}function vy(s,t,e,n,i,r,a,o){let l=Lp(new xn(s,t,e),s,t,e),c=Te();return l.attributes.uv.array.forEach((h,d,u)=>{u[d]=h+(d%2?c:c*3)}),l.rotateY(o),l.translate(n,i,r),l}function Fn(s,t,e,n,i,r,a=0){let o=new Ln(s*.96,s,t,10),l=Te();return o.attributes.uv.array.forEach((c,h,d)=>{d[h]=h%2?c*t*.5+l:c}),r==="x"&&o.rotateZ(Math.PI/2),r==="z"&&o.rotateX(Math.PI/2),a&&o.rotateZ(a),o.translate(e,n,i),o}var Hu=[[0,[.006,.012,.034],[.018,.03,.062],[.55,.7,1],1.15,[.3,.42,.72],.4,1,1.95],[4.6,[.01,.02,.052],[.045,.055,.09],[.55,.7,1],.85,[.32,.42,.72],.32,.8,1.8],[5.7,[.07,.12,.26],[.45,.32,.32],[1,.62,.42],.06,[.5,.54,.74],.5,.2,1.35],[6.5,[.13,.24,.5],[.95,.63,.45],[1,.64,.38],2.4,[.6,.64,.84],.72,0,1.12],[7.6,[.15,.31,.66],[.92,.75,.58],[1,.8,.57],3.7,[.6,.69,.88],1,0,1.06],[10,[.12,.3,.74],[.6,.74,.9],[1,.93,.82],4.7,[.55,.7,.95],1.25,0,1.06],[13,[.11,.29,.76],[.56,.72,.92],[1,.96,.89],5,[.55,.7,.95],1.3,0,1.05],[16.5,[.13,.3,.68],[.74,.74,.74],[1,.88,.7],4.5,[.57,.68,.9],1.2,0,1.05],[18.3,[.15,.26,.54],[1.05,.68,.42],[1,.68,.38],3.6,[.58,.62,.82],.86,0,1.06],[19.2,[.13,.18,.4],[.82,.47,.31],[1,.56,.3],1.9,[.54,.54,.78],.66,0,1.2],[19.9,[.055,.085,.22],[.3,.22,.27],[1,.5,.36],.1,[.42,.46,.74],.44,.25,1.45],[21,[.01,.02,.055],[.045,.06,.11],[.55,.7,1],.95,[.32,.43,.74],.42,.85,1.85],[24,[.006,.012,.034],[.018,.03,.062],[.55,.7,1],1.15,[.3,.42,.72],.4,1,1.95]],Oi=(s,t,e)=>s.map((n,i)=>gt(n,t[i],e)),Dc={sunrise:6.55,day:11.5,sunset:18.75,night:22.6};function xy(s){let t=0;for(;Hu[t+1][0]<s;)t++;let e=Hu[t],n=Hu[t+1],i=Ot(0,1,(s-e[0])/(n[0]-e[0]));return{zen:Oi(e[1],n[1],i),hor:Oi(e[2],n[2],i),sun:Oi(e[3],n[3],i),sunI:gt(e[4],n[4],i),amb:Oi(e[5],n[5],i),ambI:gt(e[6],n[6],i),stars:gt(e[7],n[7],i),exp:gt(e[8],n[8],i)}}var _y=`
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
}`,Lc=class{constructor(t,e){this.scene=t,this.r=e,this.hour=7.1,this.mode="auto",this.speed=24/1080,this.target=null;let n=()=>({value:new L});this.u={uZen:n(),uHor:n(),uSunC:n(),uMoonDir:n(),uCloudL:n(),uCloudD:n(),uCov:{value:.3},uStars:{value:0},uOver:{value:0},uGround:{value:1},uDisc:{value:1},uFogW:{value:0},uTime:Wt.uTime,uSunDir:{value:new L(0,1,0)},uFogCol:Wt.uFogCol};let i=new Ue({uniforms:this.u,side:dn,depthWrite:!1,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:_y});this.dome=new jt(new as(1,32,20),i),this.dome.frustumCulled=!1,this.dome.renderOrder=5,t.add(this.dome),this.envScene=new di,this.envScene.add(new jt(this.dome.geometry,i)),this.pm=new zr(e),this.light=new za(16777215,1),this.light.castShadow=!0,t.add(this.light,this.light.target),this.hemi=new Ua(16777215,4478259,1),t.add(this.hemi),this.sinceEnv=99,this.envKey="",this.right=new L,this.up=new L,this.q=new L}setMode(t){this.mode=t,this.target=Dc[t]??null}setQuality(t){let e=[0,1024,2048,3072][t.shadows];this.span=[0,30,48,64][t.shadows];let n=this.light.shadow;this.light.castShadow=e>0,e&&(n.mapSize.x!==e&&(n.mapSize.set(e,e),n.map?.dispose(),n.map=null),Object.assign(n.camera,{left:-this.span,right:this.span,top:this.span,bottom:-this.span,near:1,far:260}),n.camera.updateProjectionMatrix(),n.bias=-6e-4,n.radius=t.shadows>1?2.2:1,this.texel=this.span*2/e,n.normalBias=this.texel*2.4)}update(t,e,n,i){if(this.target!==null){let V=Xn(this.target-this.hour,24);this.hour=V<.02||V>23.98?this.target:Xn(this.hour+Math.min(V,Math.max(V*1.6,.7)*t),24)}else this.mode==="auto"&&(this.hour=Xn(this.hour+t*this.speed,24));let r=this.hour,a=this.s=xy(r),o=e.overcast,l=(r-6)/13*Math.PI,c=Math.sin(ct(l,-.35,Math.PI+.35)),h=gt(-1.25,1.35,ct((r-6)/13,-.05,1.05)),d=r>5.7&&r<19.75,u=this.u.uSunDir.value;u.set(-Math.sin(h)*Math.cos(c*1.02),Math.max(c,-.3)*.86,-Math.cos(h)*-.55*Math.cos(c*.9)).normalize();let f=Xn(r-19.75,24)/9.95,m=this.u.uMoonDir.value;m.set(Math.cos(f*Math.PI)*.8,.25+Math.sin(ct(f)*Math.PI)*.55,.5).normalize();let x=d?u:m;x.y<.05&&(x.y=.05),Wt.uSunDir.value.copy(x).normalize();let g=e.flash,p=a.sunI*(1-.93*o),_=gt(1,.55,o*Ot(0,1,a.sunI));this.light.color.setRGB(...a.sun),this.light.intensity=p*.92,Wt.uSunCol.value.set(...a.sun).multiplyScalar(p);let b=.3*a.amb[0]+.55*a.amb[1]+.15*a.amb[2];a.amb=Oi(a.amb,[b*1.03,b,b*.98],.5*Ot(.3,.7,a.ambI));let S=Oi(a.amb,[.78,.84,.92].map(V=>V*(.35+.65*a.amb[2])),o*.8),y=a.ambI*(1+.22*o*(a.ambI>.3?1:0))+g*2.5;this.hemi.color.setRGB(...S),this.hemi.intensity=y*3.6,this.hemi.groundColor.setRGB(S[0]*.5,S[1]*.47,S[2]*.3),Wt.uAmb.value.set(...S).multiplyScalar(y);let M=this.u,v=.3*a.hor[0]+.5*a.hor[1]+.2*a.hor[2],w=Oi(a.zen,[v*.72,v*.78,v*.86],o*.8),P=Oi(a.hor,[v*.92,v*.97,v*1.03],o*.75);M.uZen.value.set(...w).addScalar(g*.5),M.uHor.value.set(...P).addScalar(g*.6),M.uSunC.value.set(...a.sun).multiplyScalar(Math.min(a.sunI*.5,1.8)*(d?1:0));let R=Oi(a.hor.map((V,G)=>V*.45+a.sun[G]*Math.min(a.sunI,4)*.2*(d?1:.3)),[v*.95,v,v*1.05],o),I=[v*.52,v*.57,v*.66];M.uCloudL.value.set(...R).addScalar(g*.7),M.uCloudD.value.set(...I).multiplyScalar(gt(1,.8,o)).addScalar(g*.3),M.uCov.value=e.clouds,M.uStars.value=a.stars*(1-o),M.uOver.value=o,M.uGround.value=a.ambI,M.uFogW.value=e.fogSky;let F=Ot(4.8,6.2,r)*Ot(9.4,7,r),D=ct(a.stars),B=Oi(P,w,.22).map(V=>V*_+g*.25);if(Wt.uFogCol.value.set(...B).multiplyScalar(gt(.82,1,o)),Wt.uFogSun.value.set(...B).add(this.q.set(...a.sun).multiplyScalar(p*.13)),Wt.uHaze.value=55e-5+e.haze+D*9e-4,Wt.uMist.value=e.mist+F*.011*(1-o*.5)+D*.0045+Ot(17.8,19.4,r)*Ot(21,19.6,r)*.004,Wt.uMistH.value=gt(.16,.035,ct(e.mist*26)),this.night=1-Ot(.36,.74,a.ambI*(1-.28*o)),this.exposure=a.exp*gt(1,1.12,o),this.morning=F,this.light.castShadow){let V=Wt.uSunDir.value,G=this.texel;this.right.set(V.z,0,-V.x).normalize(),this.up.crossVectors(V,this.right);let $=Math.round(n.dot(this.right)/G)*G,q=Math.round(n.dot(this.up)/G)*G,tt=n.dot(V);this.light.target.position.set(0,0,0).addScaledVector(this.right,$).addScaledVector(this.up,q).addScaledVector(V,tt),this.light.position.copy(this.light.target.position).addScaledVector(V,130)}this.sinceEnv+=t;let k=[r*6,o*14,e.clouds*8,Wt.uMist.value*90].map(Math.round).join();if(this.sinceEnv>i&&k!==this.envKey){this.envKey=k,this.sinceEnv=0,M.uDisc.value=0;let V=this.r.toneMapping;this.r.toneMapping=Nn;let G=this.env;this.env=this.pm.fromScene(this.envScene,0,.1,10),this.scene.environment=this.env.texture,G?.dispose(),M.uDisc.value=1,this.r.toneMapping=V}}};var Nc={sunny:{overcast:0,clouds:.32,mist:0,haze:0,fogSky:.12,rain:0,wind:.35},cloudy:{overcast:.82,clouds:.95,mist:8e-4,haze:6e-4,fogSky:.3,rain:0,wind:.6},rainy:{overcast:1,clouds:1.1,mist:.003,haze:.0017,fogSky:.6,rain:1,wind:.95},foggy:{overcast:.7,clouds:.8,mist:.032,haze:.0035,fogSky:1,rain:0,wind:.12}},Dp={light:.35,moderate:.68,heavy:1},yy={sunny:["cloudy","cloudy","foggy"],cloudy:["rainy","rainy","sunny"],rainy:["cloudy","foggy","sunny"],foggy:["sunny","cloudy"]},Uc=class{constructor(){this.mode="auto",this.kind="sunny",this.intensity="moderate",this.timer=100,this.wet=.12,this.water=.12,this.flash=0,this.bolt=14,this.thunder=null,Object.assign(this,Nc.sunny),this.rain=0}set(t){this.mode=t,t!=="auto"?this.kind=t:this.timer=70}settle(t,e){this.kind=t,Object.assign(this,Nc[t]),this.rain=Nc[t].rain*Dp[this.intensity],e!==void 0&&(this.wet=this.water=e)}update(t,e){if(this.mode==="auto"&&(this.timer-=t)<0){let o=yy[this.kind];this.kind=o[Math.random()*o.length|0],this.timer=75+Math.random()*95,this.kind==="rainy"&&(this.intensity=["light","moderate","moderate","heavy"][Math.random()*4|0])}let n=Nc[this.kind],i=this.kind==="rainy"?Dp[this.intensity]:0;for(let o of["overcast","clouds","mist","haze","fogSky","wind"])this[o]=Ve(this[o],n[o]*(o==="haze"&&i?.5+i*.9:1),.28,t);this.rain=$i(this.rain,i*ct((this.overcast-.45)*2.4),t*.12);let r=e>7&&e<19?1:.3,a=(.004+.011*(1-this.overcast)*r)*(this.rain>.02?0:1);this.wet=ct(this.wet+t*(this.rain*.034-a),.06,1),this.water=ct(this.water+t*(this.rain*.0125-a*.42),.06,1),this.flash=Math.max(0,this.flash-t*5),this.thunder=null,this.rain>.8&&(this.bolt-=t)<0&&(this.bolt=9+Math.random()*22,this.flash=.5+Math.random()*.5,this.thunder=.6+Math.random()*2.4),Wt.uWet.value=this.wet,Wt.uPud.value=this.water,Wt.uRain.value=this.rain,Wt.uWind.value=gt(this.wind,this.wind*1.2,Math.sin(Wt.uTime.value*.3)*.5+.5),Wt.uRise.value=this.rise}get rise(){return this.water*.42}};var Fc=class{constructor(t){let e=Mn,n=e.length,i=[],r=[],a=[],o=[],l=6,c=0;for(let u=0;u<n;u++){let f=e[Math.max(0,u-1)],m=e[Math.min(n-1,u+1)],x=Math.hypot(m[0]-f[0],m[1]-f[1]),g=(m[0]-f[0])/x,p=(m[1]-f[1])/x;u&&(c+=Math.hypot(e[u][0]-e[u-1][0],e[u][1]-e[u-1][1]));let _=eo(u)+7;for(let b=0;b<=l;b++){let S=(b/l*2-1)*_;i.push(e[u][0]-p*S,Wr(u),e[u][1]+g*S),r.push(S,c),a.push(g,p)}if(u)for(let b=0;b<l;b++){let S=u*(l+1)+b,y=S-l-1;o.push(y,y+1,S,S,y+1,S+1)}}let h=new ye;h.setAttribute("position",new te(i,3)),h.setAttribute("uv",new te(r,2)),h.setAttribute("aF",new te(a,2)),h.setIndex(o),this.u={...Qi,...$s(["uSunCol","uAmb","uRefl","uReflM","uReflOn","uRise","uRain","uCar"]),tW:{value:Oe("water_n",!1)},uZenith:{value:new L},uCarV:{value:0}};let d=new Ue({uniforms:this.u,transparent:!0,depthWrite:!1,side:be,vertexShader:"attribute vec2 aF;uniform float uRise;varying vec3 vWP;varying vec2 vU,vF;void main(){vU=uv;vF=aF;vec4 w=modelMatrix*vec4(position+vec3(0.,uRise,0.),1.);vWP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vWP;varying vec2 vU,vF;uniform sampler2D tW,uRefl;uniform mat4 uReflM;uniform vec3 uSunCol,uAmb,uZenith,uCar;uniform float uReflOn,uRain,uRise,uCarV;${_s}${ys}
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
}`});this.mesh=new jt(h,d),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,t.add(this.mesh)}},Oc=class{constructor(t){this.r=t,this.cam=new nn,this.level=0,this.tick=0,this.none=new Wi(new Uint8Array([90,110,120,255]),1,1),this.none.needsUpdate=!0,Wt.uRefl.value=this.none,this.v=0,this.plane=new zn,this.q=new xe,this.c=new xe,this.up=new L(0,1,0)}setQuality(t){this.v=t,this.rt?.dispose(),this.rt=null,Wt.uReflOn.value=0,Wt.uRefl.value=this.none,t&&(this.rt=new Ze(t===1?384:768,t===1?216:432,{type:Rn,generateMipmaps:!1}))}pick(t,e,n,i,r){let a=n.d<n.w+55;this.near=a,this.want=a||r>.3;let o=a?n.level+i:t.y-.72;this.level=Math.abs(this.level-o)>4?o:gt(this.level,o,.2)}render(t,e,n,i){if(!this.v||!this.want||e.position.y<this.level+.15){Wt.uReflOn.value=0;return}let r=this.v===1?3:2;if(this.tick++%r&&Wt.uReflOn.value)return;let a=this.cam,o=this.level,l=this.r;a.fov=e.fov,a.aspect=i,a.near=e.near,a.far=this.v===1?700:1600,a.updateProjectionMatrix();let c=e.position,h=e.getWorldDirection(new L);a.position.set(c.x,2*o-c.y,c.z),a.up.set(0,-1,0),a.lookAt(c.x+h.x,2*o-c.y-h.y,c.z+h.z),a.updateMatrixWorld(),a.matrixWorldInverse.copy(a.matrixWorld).invert(),Wt.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse),this.plane.setFromNormalAndCoplanarPoint(this.up,new L(0,o-.05,0)).applyMatrix4(a.matrixWorldInverse);let d=a.projectionMatrix.elements,u=this.c.set(this.plane.normal.x,this.plane.normal.y,this.plane.normal.z,this.plane.constant),f=this.q;f.set((Math.sign(u.x)+d[8])/d[0],(Math.sign(u.y)+d[9])/d[5],-1,(1+d[10])/d[14]),u.multiplyScalar(2/u.dot(f)),d[2]=u.x,d[6]=u.y,d[10]=u.z+1,d[14]=u.w,a.projectionMatrixInverse.copy(a.projectionMatrix).invert();let m=n.map(_=>_.visible);n.forEach(_=>{_.visible=!1}),Wt.uReflOn.value=0,Wt.uRefl.value=this.none;let x=l.shadowMap.autoUpdate,g=l.getRenderTarget(),p=Wt.uFogQ.value;l.shadowMap.autoUpdate=!1,Wt.uFogQ.value=0,l.setRenderTarget(this.rt),l.clear(),l.render(t,a),l.setRenderTarget(g),l.shadowMap.autoUpdate=x,Wt.uFogQ.value=p,n.forEach((_,b)=>{_.visible=m[b]}),Wt.uRefl.value=this.rt.texture,Wt.uReflOn.value=1}};var so=new L;function ri(s,t,e,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;so.copy(t),so[n]=0,so.normalize();let c=.5*a/(a+o),h=1-so.angleTo(s)/l;return Math.sign(so[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Bc=class s extends xn{constructor(t=1,e=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,c=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,x=new L,g=.5/a;for(let p=0,_=0;p<d.length;p+=3,_+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),f[_+0]=ri(x,c,"z","y",r,n),f[_+1]=1-ri(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[_+0]=1-ri(x,c,"z","y",r,n),f[_+1]=1-ri(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[_+0]=1-ri(x,c,"x","z",r,t),f[_+1]=ri(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[_+0]=1-ri(x,c,"x","z",r,t),f[_+1]=1-ri(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[_+0]=1-ri(x,c,"x","y",r,t),f[_+1]=1-ri(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[_+0]=ri(x,c,"x","y",r,t),f[_+1]=1-ri(x,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var Ee={f:1.38,r:-1.34,x:.8,R:.43,w:.285};ye.prototype.ni=function(){return this.index?this.toNonIndexed():this};var bs=(s,t,e)=>new L(s,t,e),Kr=class{constructor(){this.p={}}add(t,e,n){e=e.ni(),n&&e.applyMatrix4(n);for(let i of Object.keys(e.attributes))i!=="position"&&i!=="normal"&&e.deleteAttribute(i);return(this.p[t]??=[]).push(e),e}both(t,e){for(let n of[-1,1])this.add(t,e(n))}build(t,e){let n={};for(let i in this.p){let r=new jt(Ms(this.p[i]),t[i]);r.castShadow=i!=="glass",r.receiveShadow=!0,e.add(r),n[i]=r}return n}},Ut=(s,t,e,n,i,r,a=.012,o=0,l=0,c=0)=>{let h=a?new Bc(s,t,e,Math.min(s,t,e)>.07&&a>.015?2:1,Math.min(a,s/2.01,t/2.01,e/2.01)):new xn(s,t,e);return h.rotateX(o),h.rotateY(l),h.rotateZ(c),h.translate(n,i,r),h},tn=(s,t,e,n,i,r,a,o=20,l=!1)=>{let c=new Ln(s,t,e,o,1,l);return n==="x"&&c.rotateZ(-Math.PI/2),n==="z"&&c.rotateX(Math.PI/2),c.translate(i,r,a),c},Pn=(s,t,e=24,n=8)=>new Lr(new Pr(s.map(i=>bs(...i)),!1,"catmullrom",.15),e,t,n),$r=s=>{let t=new ti;return s.forEach((e,n)=>n?t.lineTo(...e):t.moveTo(...e)),t},ao=(s,t,e=.012,n=2,i=14)=>Ip(new Da(s,{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:n,curveSegments:i}),.62),zc=(s,t,e,n,i)=>{let r=ao(s,t-2*n,n,3,i);return r.translate(0,0,-(t-2*n)/2),r.applyMatrix4(new re().makeBasis(bs(0,0,1),bs(0,1,0),bs(-1,0,0))),r.translate(e,0,0),r},ro=(s,t)=>{let e=s.attributes.position,n=bs();for(let i=0;i<e.count;i++)n.fromBufferAttribute(e,i),t(n),e.setXYZ(i,n.x,n.y,n.z);return s},Wu=(s,t,e,n)=>{let i=new ye;return i.setAttribute("position",new te([...s,...t,...e,...s,...e,...n],3)),i.computeVertexNormals(),i},Jr=s=>Math.max(0,s-1.28)*.15,Yu={uMud:{value:0},uGlow:{value:0}};function Ss(s,t,e=1){return Xe(s,{key:"car"+t,use:["uWet","uRain"],u:{uMud:Yu.uMud},vertHead:"varying vec3 vLP,vLN;",vert:"vLP=position;vLN=normal;",fragHead:`uniform float uMud,uWet,uRain;varying vec3 vLP,vLN;float gDirt,gRainy;
float dn(vec3 p){return fdNoise(p.zy*vec2(3.1,3.7)+p.x*2.)*.55+fdNoise(p.zy*11.+p.x*5.)*.3+fdNoise(p.zx*31.+p.y*17.)*.15;}`,frag:{map_fragment:`float dq=dn(vLP),dh=smoothstep(1.45,.45,vLP.y+(dq-.5)*.5),arch=max(exp(-pow(length(vLP.zy-vec2(${Ee.f},.55))/.72,4.)),exp(-pow(length(vLP.zy-vec2(${Ee.r-.12},.6))/.8,4.)));
 gDirt=clamp((dh*.55+arch*.75+smoothstep(-1.6,-2.2,vLP.z)*.35)*uMud*1.7-(1.-dq)*.62+uMud*.22,0.,1.)*${e.toFixed(2)};gDirt=smoothstep(.08,.42,gDirt);
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.16,.115,.07),vec3(.075,.05,.03),uWet)*(.7+.6*dq),gDirt*.94);gRainy=uWet*uRain;`,roughnessmap_fragment:"float roughnessFactor=mix(mix(roughness,min(roughness,.22),uWet*.6),mix(.9,.5,uWet),gDirt);",metalnessmap_fragment:"float metalnessFactor=metalness*(1.-gDirt);",normal_fragment_maps:"if(gRainy>.05){vec3 w=vec3(0.);for(int i=0;i<2;i++){vec2 q=(abs(vLN.y)>.6?vLP.xz:vec2(vLP.z+vLP.x,vLP.y+uTime*.02*float(i)))*(38.+float(i)*29.);vec2 id=floor(q),o=fract(q)-.5-(vec2(fdHash(id),fdHash(id+9.))-.5)*.5;float r=length(o),R=.1+.25*fdHash(id+4.);if(r<R)w.xy+=o/R*.55;}normal=normalize(normal+w*min(gRainy*1.6,1.)*(1.-gDirt));}",clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
vec3 clearcoatNormal=normal;
#endif`,lights_physical_fragment:`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat*=1.-gDirt;
#endif`}})}function Xu(s,t,e){let n=document.createElement("canvas");n.width=s,n.height=t;let i=n.getContext("2d");e(i,s,t);let r=new Xi(n);return r.colorSpace=Ye,r.anisotropy=4,Object.assign(r,{g:i})}var qu={liner:"1.1",seat:".5",dash:".45",trim:".35"};function Np(){let s=new Ce,t=new Ce;s.add(t);let e=(E,U,j=0,nt={})=>new Dn({color:E,roughness:U,metalness:j,...nt}),n={paint:Ss(new Bs({color:"#a84a06",roughness:.5,metalness:.1,envMapIntensity:.4,clearcoat:.7,clearcoatRoughness:.1}),"paint"),black:Ss(e("#101112",.55),"std"),plastic:Ss(e("#1a1b1c",.82),"std"),steel:Ss(e("#2b2d2f",.5,.7),"std"),chrome:Ss(e("#9fa3a8",.22,1),"std",.7),roof:Ss(e("#d9d6cc",.5),"std"),rubber:Ss(e("#242322",.93),"std",.9),under:e("#0d0d0d",.95),rim:Ss(e("#3a3c3f",.38,.85),"std",.8),glass:Xe(new Bs({color:"#0a1210",roughness:.04,metalness:0,transparent:!0,opacity:.55,side:be,depthWrite:!1}),{key:"glass"}),lens:Xe(new Bs({color:"#dfe8ee",roughness:.05,transparent:!0,opacity:.28,depthWrite:!1}),{key:"glass"}),liner:e("#4a463f",1,0,{envMapIntensity:.15}),seat:e("#3a3229",.9,0,{envMapIntensity:.25}),dash:e("#232322",.85,0,{envMapIntensity:.22}),trim:e("#6b4a2c",.6),line:e("#060606",.9),orange:e("#ff8a1c",.3),head:e("#a4a9ad",.2,0,{emissive:"#fff1d6",emissiveIntensity:0}),tail:e("#5a0808",.25,0,{emissive:"#ff1408",emissiveIntensity:0}),bar:e("#e8eef2",.25,0,{emissive:"#eaf2ff",emissiveIntensity:0}),rev:e("#cfcfcf",.3,0,{emissive:"#ffffff",emissiveIntensity:0})};for(let E of["under","liner","seat","dash","trim","line","orange","head","tail","bar","rev"])Xe(n[E],{key:"pl"+(qu[E]||""),use:["uAmb"],fragHead:"uniform vec3 uAmb;",frag:qu[E]?{emissivemap_fragment:`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*uAmb*${qu[E]};`}:{}});let i=new Kr,r=new ti,a=(E,U=.52)=>{let j=Math.asin(.13/U);r.absarc(E,.5,U,Math.PI-j,j,!0)};r.moveTo(-2.1,1.24),r.lineTo(-2.12,.72),r.lineTo(-2.02,.63),a(Ee.r),r.lineTo(.8,.58),a(Ee.f),r.lineTo(2,.68),r.lineTo(2.04,.8),r.lineTo(2.03,1.13),r.quadraticCurveTo(2.02,1.2,1.94,1.215),r.lineTo(.86,1.29),r.lineTo(-2.04,1.3),r.quadraticCurveTo(-2.1,1.3,-2.1,1.24),i.both("paint",E=>ro(zc(r,.13,E*.835,.035,18),U=>{U.x-=E*Math.max(0,.95-U.y)*.1,U.z>1.6&&(U.x-=E*(U.z-1.6)**2*.16)})),i.both("paint",E=>Ut(.03,.035,2.62,E*.905,1.175,-.78,.014)),i.both("plastic",E=>Ut(.03,.11,1.5,E*.9,.665,.02,.012));let o=$r([[-.79,0],[-.79,.035],[-.7,.06],[-.46,.062],[-.38,.095],[.38,.095],[.46,.062],[.7,.06],[.79,.035],[.79,0]]);i.add("paint",ro(ao(o,1.16,.014,2),E=>{E.y+=1.225-(E.z>.9?(E.z-.9)**2*.75:0)-E.z*.055,E.x*=1-Math.max(0,E.z-.74)**2*.3,E.z+=.84})),i.add("black",Ut(1.52,.05,.14,0,1.285,.82));for(let E of[-.42,.42])i.add("black",Ut(.3,.012,.16,E,1.318,1.12,.004,.05));i.add("paint",Ut(1.62,.16,.1,0,1.12,2,.035)),i.add("paint",Ut(1.62,.12,.12,0,.8,1.99,.03)),i.both("paint",E=>Ut(.15,.36,.1,E*.75,.96,2,.035)),i.add("under",Ut(1.36,.36,.06,0,.96,1.93,0));for(let E=0;E<5;E++)i.add("black",Ut(.72,.028,.05,0,.87+E*.048,2,.01));i.add("black",Ut(.05,.3,.055,0,.96,2,.012)),i.add("steel",Ut(.2,.06,.02,0,.965,2.035,.008)),i.both("chrome",E=>{let U=new pi(.126,.017,10,36);return U.translate(E*.54,.965,2.035),U}),i.both("chrome",E=>{let U=new Fs([[.03,-.07],[.07,-.05],[.105,0],[.12,.04]].map(j=>new ot(...j)),28);return U.rotateX(Math.PI/2),U.translate(E*.54,.965,1.985),U}),i.both("head",E=>tn(.052,.052,.03,"z",E*.54,.965,1.99,20)),i.both("head",E=>{let U=new pi(.098,.008,6,32);return U.translate(E*.54,.965,2.022),U}),i.both("lens",E=>{let U=new as(.12,24,10,0,6.29,0,1.2);return U.rotateX(Math.PI/2),U.scale(1,1,.35),U.translate(E*.54,.965,2),U}),i.both("orange",E=>tn(.036,.036,.03,"z",E*.755,.97,2.045,18)),i.both("orange",E=>Ut(.012,.035,.07,E*.9,1.09,1.72,.005));let l=$r([[.84,1.27],[.47,1.93],[-1.97,1.95],[-2.07,1.27]]);for(let E of[[[.69,1.33],[.41,1.85],[-.2,1.86],[-.2,1.33]],[[-.31,1.33],[-.31,1.86],[-1.1,1.87],[-1.1,1.33]],[[-1.22,1.35],[-1.22,1.87],[-1.87,1.87],[-1.93,1.35]]]){let U=new Ns;E.forEach((j,nt)=>{let Et=E[(nt+1)%4],Dt=E[(nt+3)%4],J=.06,mt=(vt,qt)=>{let Ft=Math.hypot(qt[0]-vt[0],qt[1]-vt[1]);return[vt[0]+(qt[0]-vt[0])/Ft*J,vt[1]+(qt[1]-vt[1])/Ft*J]},ht=mt(j,Dt),Rt=mt(j,Et);nt?U.lineTo(...ht):U.moveTo(...ht),U.quadraticCurveTo(...j,...Rt)}),U.closePath(),l.holes.push(U)}i.both("paint",E=>ro(zc(l,.055,E*.835,.014,6),U=>{U.x-=E*Jr(U.y)})),i.both("glass",E=>Wu([E*(.83-Jr(1.3)),1.3,.72],[E*(.83-Jr(1.9)),1.9,.4],[E*(.83-Jr(1.9)),1.9,-1.95],[E*(.83-Jr(1.3)),1.3,-2])),i.add("glass",Wu([-.77,1.3,.835],[.77,1.3,.835],[.7,1.92,.49],[-.7,1.92,.49])),i.add("glass",Wu([.72,1.4,-2.07],[-.72,1.4,-2.07],[-.67,1.86,-2],[.67,1.86,-2])),i.both("black",E=>Pn([[E*.79,1.29,.85],[E*.75,1.6,.68],[E*.715,1.92,.5]],.022,6,6)),i.add("black",Ut(1.44,.05,.05,0,1.925,.485,.02));for(let[E,U]of[[-.34,.5],[.3,.5]])i.add("line",Ut(.6,.014,.018,E,1.355,.81,.005,0,0,U*.1)),i.add("line",Ut(.03,.03,.04,E+.28,1.325,.84,.01));let c=$r([[-.755,0],[-.74,.045],[-.66,.075],[.66,.075],[.74,.045],[.755,0]]);i.add("roof",ro(ao(c,2.46,.016,2),E=>{E.y+=1.925+.018*Math.cos(E.x*2)-Math.max(0,E.z-2.1)**2*.35-Math.max(0,.25-E.z)**2*.4,E.z-=1.99}));for(let E=-2;E<=2;E++)i.add("roof",Ut(.05,.02,1.9,E*.23,2.015,-.8,.009));i.add("liner",Ut(1.4,.03,2.36,0,1.893,-.74,.01)),i.add("paint",Ut(1.6,.62,.09,0,.99,-2.06,.035)),i.add("paint",Ut(1.62,.1,.1,0,1.345,-2.055,.025)),i.add("paint",Ut(1.42,.08,.09,0,1.9,-1.995,.025)),i.both("paint",E=>Ut(.1,.56,.09,E*(.765-Jr(1.62)),1.62,-2.03,.03,-.13,0,E*.14)),i.add("black",Ut(.64,.05,.03,-.35,1.18,-2.115,.012)),i.add("line",Ut(.012,.6,.01,.74,1,-2.106,0)),i.both("black",E=>Ut(.13,.34,.04,E*.83,1.02,-2.115,.015)),i.both("tail",E=>Ut(.1,.13,.03,E*.83,1.1,-2.13,.012)),i.both("orange",E=>Ut(.1,.07,.03,E*.83,.985,-2.13,.012)),i.both("rev",E=>Ut(.1,.06,.03,E*.83,.905,-2.13,.012)),i.both("line",E=>Ms([[.8,.95,.64],[-.255,.95,.64],[-1.15,1.1,.36]].map(([U,j,nt])=>Ut(.006,nt,.012,E*(.901-Math.max(0,.95-j)*.1),j,U,0).ni()).concat(Ut(.006,.012,1.94,E*.898,.64,-.17,0).ni()))),i.both("black",E=>Ms([-.12,-1.02].map(U=>Ut(.03,.035,.17,E*.92,1.1,U,.012).ni()))),i.both("black",E=>Ms([[.76,1.12],[.76,.78],[-.29,1.12],[-.29,.78]].map(([U,j])=>tn(.014,.014,.07,"y",E*.912,j,U,8).ni()))),i.both("black",E=>Ut(.1,.24,.17,E*1.03,1.42,.66,.035,0,E*-.12)),i.both("black",E=>Pn([[E*.86,1.31,.66],[E*.94,1.33,.67],[E*1,1.36,.67]],.016,6,6)),i.both("chrome",E=>Ut(.075,.2,.006,E*1.03,1.42,.572,.002,0,E*-.12));let h=(E,U)=>{let j=new ti,nt=.16,Et=.505;return j.absarc(E,.5,.58,Math.PI+nt,-nt,!0),j.absarc(E,.5,Et,-nt,Math.PI+nt,!1),ro(zc(j,.13,U*.925,.014,22),J=>{J.x-=U*(Math.hypot(J.z-E,J.y-.5)-Et)*.55*(U*J.x>.93?1:0)})};for(let E of[Ee.f,Ee.r]){i.both("plastic",U=>h(E,U)),i.both("under",U=>{let j=new Ln(.51,.51,.72,24,1,!0,Math.PI/2-.1,Math.PI+.2);return j.rotateZ(Math.PI/2),j.translate(U*.52,.5,E),j});for(let U of[-1,1])for(let j of[.35,1.05,2.09,2.79])i.add("steel",tn(.011,.011,.012,"x",U*.975,.5+Math.sin(j)*.542,E+Math.cos(j)*.542,6))}let d=$r([[-.93,-.14],[-.93,.02],[-.62,.2],[.62,.2],[.93,.02],[.93,-.14]]),u=(E,U,j)=>{let nt=ao(d,.17,.016,2);return nt.rotateX(U>0?Math.PI/2:-Math.PI/2),nt.translate(0,j+(U>0?.085:-.085),E),nt};i.add("steel",u(2.12,1,.66)),i.add("steel",u(-2.16,-1,.62)),i.add("steel",Ut(1.2,.2,.03,0,.5,2.12,.01,.5));for(let E=-4;E<=4;E++)i.add("line",Ut(.03,.1,.012,E*.11,.5,2.137,.004,.5));i.add("black",Ut(.46,.13,.03,0,.67,2.325,.012)),i.add("line",Ut(.26,.035,.036,0,.67,2.326,.012)),i.add("orange",Ut(.05,.09,.03,0,.62,2.36,.01)),i.add("chrome",Pn([[-.02,.58,2.36],[0,.54,2.375],[.02,.58,2.36]],.009,8,6)),i.both("orange",E=>{let U=new pi(.038,.012,8,16);return U.rotateY(Math.PI/2),U.translate(E*.42,.6,2.36),U}),i.both("chrome",E=>tn(.05,.05,.03,"z",E*.7,.665,2.235,18)),i.both("lens",E=>tn(.046,.046,.034,"z",E*.7,.665,2.238,18)),i.add("steel",Pn([[-.5,.74,2.27],[-.48,1,2.25],[-.36,1.14,2.23],[.36,1.14,2.23],[.48,1,2.25],[.5,.74,2.27]],.026,40,10)),i.both("orange",E=>{let U=new pi(.036,.011,8,16);return U.rotateY(Math.PI/2),U.translate(E*.5,.58,-2.4),U}),i.both("rubber",E=>Ut(.3,.3,.012,E*.82,.4,Ee.r-.62,.004,-.06)),i.both("rubber",E=>Ut(.26,.2,.012,E*.82,.47,Ee.f-.6,.004,-.1)),i.both("steel",E=>Pn([[E*.82,.56,.8],[E*.97,.5,.7],[E*.98,.5,-.68],[E*.82,.56,-.78]],.034,30,10)),i.both("steel",E=>Ms([.45,-.05,-.5].map(U=>Pn([[E*.55,.52,U],[E*.96,.5,U]],.022,2,6).ni()))),i.add("plastic",Pn([[-.89,1.1,1.3],[-.93,1.16,1.16],[-.92,1.28,.92],[-.85,1.62,.72],[-.8,1.95,.55],[-.8,2.08,.5]],.036,30,10)),i.add("plastic",Ut(.1,.13,.12,-.8,2.12,.53,.03)),i.add("plastic",Ut(.05,.14,.3,-.9,1.1,1.36,.02));for(let E of[-1,1]){i.add("black",Pn([[E*.68,2.11,.3],[E*.69,2.115,-.8],[E*.68,2.11,-1.9]],.018,10,8)),i.add("black",Pn([[E*.66,2.21,.3],[E*.68,2.215,-.8],[E*.66,2.21,-1.9]],.014,10,8));for(let U of[.28,-.42,-1.14,-1.86])i.add("black",Pn([[E*.7,1.98,U],[E*.69,2.11,U],[E*.67,2.21,U]],.013,4,6))}for(let E of[.3,-1.9])i.add("black",Pn([[-.66,2.21,E],[.66,2.21,E]],.014,4,8));for(let E=0;E<9;E++)i.add("black",Ut(1.36,.018,.055,0,2.112,.22-E*.262,.006));i.add("black",Ut(1.16,.075,.08,0,2.17,.37,.02));for(let E=0;E<10;E++)i.add("bar",Ut(.088,.045,.012,-.495+E*.11,2.17,.411,.006));i.add("lens",Ut(1.12,.055,.008,0,2.17,.422,.003)),i.add("plastic",Ut(.62,.2,.52,-.3,2.23,-1.42,.04)),i.add("black",Ut(.64,.03,.54,-.3,2.31,-1.42,.012));for(let E of[-1.28,-1.56])i.add("orange",Ut(.63,.205,.03,-.3,2.232,E,.01));i.add("steel",Ut(.17,.34,.46,.5,2.29,-1.45,.03)),i.add("black",tn(.03,.03,.05,"y",.5,2.48,-1.32,12)),i.add("trim",tn(.075,.075,1,"x",.02,2.2,-.86,16)),i.add("line",Pn([[.72,1.3,1.14],[.76,1.8,1.1],[.74,2.5,1.02]],.004,12,5)),i.add("line",tn(.014,.018,.05,"y",.72,1.3,1.14,8)),i.both("under",E=>Ut(.1,.13,3.9,E*.42,.6,0,.01)),i.add("under",Ut(1.5,.05,2,0,.64,-.35,0)),i.add("under",Ut(.7,.3,.8,0,.6,1.2,.05)),i.add("steel",tn(.07,.07,.5,"z",-.32,.5,-.9,14)),i.add("steel",Pn([[-.32,.5,-1.1],[-.4,.56,-1.6],[-.6,.5,-2.25]],.03,14,8)),i.add("under",Ut(1.56,.5,.05,0,.98,-1.98,0)),i.add("under",Ut(1.56,.64,.06,0,.95,.86,0));let f=$r([[.86,.72],[.86,1.3],[.7,1.325],[.5,1.3],[.43,1.22],[.45,1.05],[.55,.95],[.6,.72]]);i.add("dash",zc(f,1.52,0,.02)),i.add("dash",Ut(.46,.1,.2,.38,1.325,.48,.04,-.12)),i.add("trim",Ut(1.5,.05,.02,0,1.17,.437,.008)),i.add("dash",Ut(.26,.24,.05,0,1.17,.44,.02,-.1)),i.add("dash",Ut(.24,.28,1,0,.82,-.02,.03)),i.add("chrome",tn(.01,.012,.2,"y",0,1.03,.2,8)),i.add("dash",Ut(.05,.08,.05,0,1.14,.2,.022)),i.both("black",E=>Pn([[E*.7,1.36,.56],[E*.69,1.46,.57],[E*.67,1.56,.55]],.014,6,6));for(let[E,U,j]of[[.38,-.28,.48],[-.38,-.28,.48],[0,-1.12,1.3]])i.add("seat",Ut(j,.14,.5,E,.93,U,.05)),i.add("seat",Ut(j,.6,.13,E,1.22,U-.29,.05,-.16)),j<1&&(i.add("seat",Ut(.27,.16,.09,E,1.6,U-.36,.035,-.1)),i.both("seat",nt=>Ut(.07,.4,.15,E+nt*.2,1.18,U-.25,.03,-.16)),i.add("trim",Ut(.24,.38,.02,E,1.24,U-.215,.008,-.16)));i.both("dash",E=>Ut(.03,.56,2.4,E*.755,.98,-.5,.01)),i.both("trim",E=>Ut(.05,.05,.3,E*.725,1.05,.1,.02)),i.add("dash",Ut(.24,.06,.03,0,1.82,.42,.012)),i.add("chrome",Ut(.22,.045,.006,0,1.82,.403,.002));let m=i.build(n,t);m.glass.renderOrder=3,m.lens.renderOrder=2;let x=Xu(256,64,(E,U,j)=>{E.fillStyle="#e9e6da",E.fillRect(0,0,U,j),E.strokeStyle="#222",E.lineWidth=4,E.strokeRect(5,5,U-10,j-10),E.fillStyle="#1c1c1c",E.font="700 44px sans-serif",E.textAlign="center",E.fillText("FD 4X4",U/2,48)});for(let[E,U,j,nt]of[[0,.775,2.33,0],[-.35,.88,-2.112,Math.PI]]){let Et=new jt(new je(.42,.105),Xe(new Dn({map:x,roughness:.5}),{key:"pl"}));Et.position.set(E,U,j),Et.rotation.y=nt,t.add(Et)}let g=Xu(512,224,()=>{}),p=new jt(new je(.34,.149),new rs({map:g,toneMapped:!1}));p.position.set(.38,1.332,.372),p.rotation.set(0,Math.PI,0),p.rotateX(-.2),t.add(p);let _=new Ce,b=new Kr;b.add("trim",new pi(.185,.016,10,40));for(let E of[Math.PI/2+Math.PI,.15,Math.PI-.15])b.add("steel",Ut(.17,.03,.012,Math.cos(E)*.1,Math.sin(E)*.1,0,.004,0,0,E));b.add("dash",tn(.055,.06,.05,"z",0,0,.005,20)),b.build(n,_);let S=new Ce;S.position.set(.38,1.2,.3),S.rotation.x=.42,S.add(_),t.add(S);let y=new Kr,M=Ee.R,v=Ee.w/2,w=[[.245,-v*.8],[.26,-v*.97],[.3,-v*1.04],[.37,-v*1.02],[.398,-v*.93],[.406,-v*.7],[.408,0],[.406,v*.7],[.398,v*.93],[.37,v*1.02],[.3,v*1.04],[.26,v*.97],[.245,v*.8]].map(E=>new ot(...E)),P=new Fs(w,48);P.rotateZ(-Math.PI/2),y.add("rubber",P);for(let E=0;E<24;E++){let U=E/24*Math.PI*2,j=(nt,Et,Dt,J,mt,ht=M-.013)=>{let Rt=Ut(Et,.034,Dt,0,0,0,0,0,mt);Rt.translate(nt,ht,0),Rt.rotateX(U+J),y.add("rubber",Rt)};j(-.046,.068,.052,0,.32),j(.046,.068,.052,.131,.32),j(-v+.03,.066,.06,.131,-.1,M-.018),j(v-.03,.066,.06,0,-.1,M-.018);for(let nt of[-1,1]){let Et=Ut(.014,.05,.03,0,0,0,0);Et.translate(nt*(v+.003),.373,0),Et.rotateX(U+(nt>0?0:.131)),y.add("rubber",Et)}}let R=new Fs([[.21,-v*.8],[.243,-v*.84],[.243,-v*.7],[.2,-v*.5],[.2,v*.55],[.24,v*.7],[.246,v*.86],[.225,v*.84],[.21,v*.62]].map(E=>new ot(...E)),40);R.rotateZ(-Math.PI/2),y.add("rim",R);for(let E=0;E<6;E++){let U=E/6*Math.PI*2,j=$r([[-.045,.04],[-.03,.2],[-.052,.222],[.052,.222],[.03,.2],[.045,.04]]),nt=ao(j,.03,.008,1);nt.rotateZ(U),nt.rotateY(Math.PI/2),nt.translate(v*.36,0,0),y.add("rim",nt),y.add("chrome",tn(.011,.011,.03,"x",v*.36+.05,Math.sin(U+.52)*.058,Math.cos(U+.52)*.058,6))}y.add("rim",tn(.085,.09,.05,"x",v*.36+.012,0,0,24)),y.add("black",tn(.036,.042,.05,"x",v*.36+.05,0,0,16)),y.add("steel",tn(.165,.165,.018,"x",-.02,0,0,28));for(let E=0;E<20;E++)y.add("orange",new ye().copy(tn(.007,.007,.02,"x",v*.82,Math.cos(E/20*6.283)*.232,Math.sin(E/20*6.283)*.232,5)));n.orange2=e("#6d6f72",.4,.9),Xe(n.orange2,{key:"pl"});let I={...n,orange:n.orange2},F=new Ce;y.build(I,F);let D=[[Ee.x,Ee.f],[-Ee.x,Ee.f],[Ee.x,Ee.r],[-Ee.x,Ee.r]].map(([E,U])=>{let j=new Ce,nt=F.clone();if(E<0){let Et=new Ce;Et.rotation.y=Math.PI,Et.add(nt),j.add(Et)}else j.add(nt);return j.position.set(E,M,U),s.add(j),{hub:j,spin:nt,side:Math.sign(E)}}),B=F.clone();B.rotation.y=Math.PI/2,B.position.set(.3,1.13,-2.27),B.scale.setScalar(.97),t.add(B);let k=[Ee.f,Ee.r].map((E,U)=>{let j=new Ce,nt=new Kr;return nt.add("steel",tn(.045,.045,1.36,"x",0,0,0,14)),nt.add("steel",new as(.14,18,12).scale(1,.95,.85).translate(U?0:-.22,0,0)),nt.add("steel",tn(.085,.085,.02,"z",U?0:-.22,0,.115*(U?-1:1),16)),nt.both("steel",Et=>Ut(.05,.05,.75,Et*.5,-.02,U?.36:-.36,.015)),nt.add("steel",Pn([[-.62,.06,.1],[.5,.07,.1]],.018,4,8)),nt.build(n,j),j.position.set(0,M,E),s.add(j),j});class V extends En{getPoint(U,j=bs()){let nt=U*Math.PI*2*6.5;return j.set(Math.cos(nt)*.062,U,Math.sin(nt)*.062)}}let G=new Lr(new V,90,.009,5),$=Xe(e("#c9a21a",.4,.2),{key:"pl"}),q=[0,1,2,3].map(()=>{let E=new jt(G,$),U=new jt(tn(.028,.028,1,"y",0,.5,0,10),n.steel);return E.castShadow=!0,s.add(E,U),[E,U]}),tt=Xu(64,64,(E,U)=>{let j=E.createRadialGradient(U/2,U/2,0,U/2,U/2,U/2);j.addColorStop(0,"rgba(255,255,255,1)"),j.addColorStop(.18,"rgba(255,255,255,.5)"),j.addColorStop(.5,"rgba(255,255,255,.1)"),j.addColorStop(1,"rgba(255,255,255,0)"),E.fillStyle=j,E.fillRect(0,0,U,U)}),H=(E,U,j,nt,Et)=>{let Dt=new ya(new Rr({map:tt,color:nt,blending:ei,transparent:!0,depthWrite:!1,opacity:0}));return Dt.position.set(E,U,j),Dt.scale.setScalar(Et),t.add(Dt),Dt},lt={head:[H(.54,.965,2.08,"#ffe9c4",.9),H(-.54,.965,2.08,"#ffe9c4",.9)],tail:[H(.83,1.1,-2.17,"#ff1a08",.55),H(-.83,1.1,-2.17,"#ff1a08",.55)],bar:[H(0,2.17,.48,"#dfeaff",1.5)]},St=new Oa("#ffe6c0",0,95,.66,.75,1.35);St.position.set(0,1,2),St.target.position.set(0,.15,14),t.add(St,St.target);let Y=new We,pt=bs(),Q=new We,rt=0;return{root:s,body:t,wheels:D,M:n,lamp:St,parts:m,eye:bs(.38,1.585,-.1),pose(E,U){s.position.copy(E.pos).addScaledVector(pt.set(0,-E.comY,0).applyQuaternion(E.q),1),s.quaternion.copy(E.q);let j=E.wheels.map((nt,Et)=>{let Dt=D[Et];return Dt.hub.position.y=nt.vy,Dt.hub.rotation.set(0,Et<2?E.steer*(1+.05*Dt.side*Math.sign(E.steer)):0,0,"YXZ"),Dt.spin.rotation.x=nt.ang*Dt.side,nt.vy});k.forEach((nt,Et)=>{let Dt=j[Et*2],J=j[Et*2+1];nt.position.y=(Dt+J)/2,nt.rotation.z=Math.atan2(Dt-J,Ee.x*2)}),q.forEach(([nt,Et],Dt)=>{let J=Dt%2?-1:1,mt=Dt<2?Ee.f:Ee.r,ht=j[Dt]+.05,Rt=1.02;nt.position.set(J*.5,ht,mt),nt.scale.set(1,Rt-ht,1),Et.position.set(J*.6,ht-.03,mt-.1*(Dt<2?1:-1)),Et.scale.set(1,Rt-ht,1)}),_.rotation.z=-E.steer*7.5,(rt-=U)<0&&p.visible&&(rt=.1,My(g.g,E,St.intensity>0),g.needsUpdate=!0)},lights(E,U,j,nt,Et){let Dt=E?1:0,J=this._l=Ve(this._l??0,Dt,14,Et),mt=U?1:0;n.head.emissiveIntensity=J*16+.05,n.bar.emissiveIntensity=J*nt*9,n.tail.emissiveIntensity=J*2.2+mt*9,n.rev.emissiveIntensity=j?4:0,St.intensity=J*gt(60,420,nt),lt.head.forEach(ht=>{ht.material.opacity=J*gt(.1,.75,nt)}),lt.tail.forEach(ht=>{ht.material.opacity=(J*.35+mt*.65)*gt(.35,.9,nt)}),lt.bar[0].material.opacity=J*nt*.35,St.getWorldPosition(Wt.uHeadPos.value),St.target.getWorldPosition(Wt.uHeadDir.value).sub(Wt.uHeadPos.value).normalize(),Wt.uHead.value=J*nt*.55,n.dash.emissive.setRGB(.004,.0035,.002).multiplyScalar(nt*(E?1:.3))},paint(E){n.paint.color.set(E)},inside(E){p.visible=E,m.glass.material.opacity=E?.08:.55,lt.head.concat(lt.bar).forEach(U=>{U.visible=!E})}}}function My(s,t,e){s.fillStyle="#07090a",s.fillRect(0,0,512,224);let r=(a,o,l,c,h,d)=>{let f=Math.PI*.78,m=Math.PI*2.22;s.lineWidth=3,s.strokeStyle="#39423f",s.beginPath(),s.arc(a,116,92,f,m),s.stroke(),s.textAlign="center",s.textBaseline="middle",s.font='600 17px "Saira Condensed",sans-serif';for(let g=0;g<=l;g+=c){let p=f+(m-f)*g/l;s.strokeStyle="#e8e2d0",s.beginPath(),s.moveTo(a+Math.cos(p)*92,116+Math.sin(p)*92),s.lineTo(a+Math.cos(p)*81,116+Math.sin(p)*81),s.stroke(),s.fillStyle=e?"#ffc27a":"#e8e2d0",s.fillText(h?g/1e3:g,a+Math.cos(p)*65,116+Math.sin(p)*65)}let x=f+(m-f)*ct(o/l);s.strokeStyle="#ff6a1a",s.lineWidth=5,s.beginPath(),s.moveTo(a-Math.cos(x)*14,116-Math.sin(x)*14),s.lineTo(a+Math.cos(x)*78,116+Math.sin(x)*78),s.stroke(),s.fillStyle="#1c2221",s.beginPath(),s.arc(a,116,13,0,7),s.fill(),s.fillStyle="#9aa39d",s.fillText(d,a,172)};r(118,Math.abs(t.speed)*3.6,160,20,0,"km/h"),r(394,t.rpm,5e3,1e3,1,"x1000"),s.fillStyle="#ffb35c",s.font='700 46px "Saira Condensed",sans-serif',s.fillText(t.gearName,256,104)}var Zu=["Dirt","Grass","Mud","Rock","Gravel","Timber","Water"];function $u(s,t,e,n,i={}){if(Ji(s,t)>-1e9)return Object.assign(i,{kind:5,mu:gt(.8,.55,e),slide:.8,roll:.014,sink:0,rough:.004,mud:0,puddle:0,wet:e,mudWet:0});let r=Lu(s,t),a=no(s,t),o=Nu(s,t),l=qr(s,t),c=Ot(1,-.8,vs(s,t)-xs(s,t)),h=ct(.12+n*1.05),d=gt(.82,.6,e),u=gt(.018,.034,e),f=.8,m=.012*e,x=.012;d=gt(d,gt(.7,.48,e),o),u=gt(u,.045,o),c<.5&&(u+=.02,x+=.012),d=gt(d,gt(.92,.74,e),a),u=gt(u,.024,a),x+=.05*a,d=gt(d,.62,l),x+=.035*l,u=gt(u,.05,l),d=gt(d,gt(.54,.33,h),r),f=gt(f,.96,r),u=gt(u,gt(.07,.17,h),r),m=gt(m,gt(.05,.17,h),r),x*=1-r*.7;let g=Ot(0,.07,Du(s,t)-(1.02-n*.62));return u+=g*.025,d*=1-g*.08,i.kind=r>.4?2:l>.45?4:a>.42?3:o>.45?1:0,i.mu=d,i.slide=f,i.roll=u,i.sink=m,i.rough=x,i.mud=r,i.puddle=g,i.wet=e,i.mudWet=h,i}var Up=(s,t,e)=>e*(ge(s*1.35,t*1.35)+.5*ge(s*3.1+7,t*3.1)),kc=class{constructor(){this.v=.12}update(t,e,n){let i=0;for(let r of e.wheels)if(r.on){let a=r.surf,o=Math.min(12,Math.abs(e.speed)*.5+Math.abs(r.slip));i+=a.mud*o*.0018+a.puddle*o*4e-4+(a.kind===0?o*4e-5*(1-a.wet):0)}return this.v=ct(this.v+t*(i-n*.0035-ct(e.depth-.35)*.06),.04,.95),this.v}};var $e=(s=0,t=0,e=0)=>new L(s,t,e),ji=2100,Fp=9.81,Zn=$e(2900,3300,950),ho=.74,bn=.43,ws=.8,oo=1.38,lo=-1.34,Sy=33e3,by=3300,wy=4700,Ty=9500,Op=bn-.156,Ju=.31,co=2.4,Gc=[4.3,2.5,1.6,1.16,.87,.7],Bp=3.9,Ay=4.1,Ku=760,zp=4300,Ey=s=>400*(s<1700?gt(.5,1,(s-600)/1100):s<3e3?1:gt(1,.55,(s-3e3)/1500))*(s>zp?0:1),Ry=[[.75,.56,2.25],[-.75,.56,2.25],[.75,.52,-2.25],[-.75,.52,-2.25],[.85,.5,0],[-.85,.5,0],[0,.42,.1],[0,.4,1.38],[0,.4,-1.34],[.72,1.95,.5],[-.72,1.95,.5],[.7,2.2,-1.9],[-.7,2.2,-1.9],[.92,1.2,1.6],[-.92,1.2,1.6],[.9,1.2,-1.9],[-.9,1.2,-1.9]].map(s=>$e(s[0],s[1]-ho,s[2])),Vc=1/240,Hc=class{constructor(t){this.solids=t,this.comY=ho,this.pos=$e(),this.q=new We,this.v=$e(),this.w=$e(),this.steer=0,this.gear=1,this.shift=0,this.rpm=Ku,this.throttle=0,this.brake=0,this.condition=100,this.wheels=[[ws,oo],[-ws,oo],[ws,lo],[-ws,lo]].map(([e,n],i)=>({i,m:$e(e,Op-ho,n),front:i<2,c:.156,vy:bn,om:0,ang:0,load:0,slip:0,lat:0,on:!1,dig:0,p:$e(),n:$e(0,1,0),surf:$u(0,0,0,0),roughT:0})),this.env={wet:.1,water:.1,rise:0},this.speed=0,this.depth=0,this.impact=0,this.thump=0,this.hold=null,this.acc=0,this.near=[],this.riv={},this.airT=0,this.gearName="N",this.f=$e(),this.t=$e(),this.a=$e(),this.b=$e(),this.c=$e(),this.d=$e(),this.e=$e(),this.qi=new We,this.R=new re,this.X=$e(),this.Y=$e(),this.Z=$e()}place(t,e,n){this.pos.set(t,0,e);let i=Math.sin(n),r=Math.cos(n),a=(m,x)=>this.ground(t+i*x+r*m,e+r*x-i*m),o=a(0,oo),l=a(0,lo),c=(a(ws,oo)+a(ws,lo))/2,h=(a(-ws,oo)+a(-ws,lo))/2,d=$e(i*2.72,o-l,r*2.72).normalize(),u=$e(r*1.6,c-h,-i*1.6).normalize(),f=$e().crossVectors(d,u).normalize();u.crossVectors(f,d).normalize(),this.q.setFromRotationMatrix(this.R.makeBasis(u,f,d)),this.pos.y=Math.max((o+l)/2,(c+h)/2)+ho+.04,this.v.set(0,0,0),this.w.set(0,0,0),this.steer=0,this.gear=1,this.hold=null,this.reverse=!1,this.acc=0,this.speed=0,this.rpm=Ku;for(let m of this.wheels)m.om=0,m.dig=0,m.c=.156,m.slip=0;this.settle()}settle(){this.lastPos=this.pos.clone(),this.lastQ=this.q.clone()}ground(t,e){return Math.max(ue(t,e),this.pos.y>Ji(t,e)-.3?Ji(t,e):-1e9)}update(t,e){xi(this.pos.x,this.pos.z,this.riv),this.level=this.riv.level+this.env.rise,this.inRiver=this.riv.d<this.riv.w+9,this.near.length=0,this.solids(this.pos.x,this.pos.z,4.5,(n,i,r,a)=>this.near.push([n,i,r,a]));for(let n of this.wheels)$u(n.p.x,n.p.z,this.env.wet,this.env.water,n.surf);for(this.impact=0,this.thump=0,this.acc=Math.min(this.acc+t,.1);this.acc>=Vc;)this.acc-=Vc,this.lastPos.copy(this.pos),this.lastQ.copy(this.q),this.step(Vc,e)}shown(t,e){let n=this.acc/Vc;t.lerpVectors(this.lastPos,this.pos,n),e.slerpQuaternions(this.lastQ,this.q,n)}step(t,e){let{f:n,t:i,a:r,b:a,c:o,d:l,e:c,X:h,Y:d,Z:u,wheels:f}=this;this.R.makeRotationFromQuaternion(this.q).extractBasis(h,d,u),n.set(0,-ji*Fp,0),i.set(0,0,0);let m=this.v.dot(u),x=Math.abs(m);this.speed=m;let g=ct(e.throttle),p=ct(e.brake);this.reverse?g>.05&&m>-.6?this.reverse=!1:[g,p]=[p,g]:p>.1&&g<.05&&m<.5&&(this.reverse=!0,[g,p]=[p,0]),this.throttle=$i(this.throttle,g,t*(g>this.throttle?4.5:9)),this.brake=$i(this.brake,p,t*9);let _=gt(.63,.15,Ot(2,27,x));this.steer=$i(this.steer,ct(e.steer,-1,1)*_,t*gt(1.5,.62,Ot(0,25,x))*(Math.abs(e.steer)<.05||e.steer*this.steer<0?1.7:1));let b=(f[0].om+f[1].om+f[2].om+f[3].om)/4,S=(this.reverse?-Ay:Gc[this.gear-1])*Bp,y=Math.abs(b*S)*9.549,M=Ku+this.throttle*1250,v=Math.max(y,M);if(this.rpm+=(Math.min(v,zp+150)-this.rpm)*Math.min(1,t*(this.shift>0?6:14)),this.shift>0)this.shift-=t;else if(!this.reverse){let H=Math.max(x,Math.abs(b)*bn*.45)/bn*Gc[this.gear-1]*Bp*9.549,lt=gt(1900,3650,this.throttle),St=gt(1050,1750,this.throttle);H>lt&&this.gear<6?(this.gear++,this.shift=.22):H<St&&this.gear>1&&H*Gc[this.gear-2]/Gc[this.gear-1]<lt*.93&&(this.gear--,this.shift=.16)}this.gearName=this.reverse?"R":x<.3&&this.throttle<.02?"N":String(this.gear);let w=gt(.62,1,Ot(0,60,this.condition)),P=0;(this.shift<=0||this.reverse)&&(P=Ey(Math.max(y,M))*this.throttle*w*S*.9*Ot(36.5,33.5,x)*(this.reverse?Ot(9,7,x):1)),this.throttle<.06&&x>.8&&(P-=Math.sign(b)*Math.min(1,Math.abs(b)/3)*(28+y*.017)*Math.abs(S));let R=Math.cos(this.steer),I=Math.sin(this.steer),F=d.y>.25,D=0,B=0;for(let H of f){r.copy(H.m).applyQuaternion(this.q).add(this.pos),H.pc=H.c;let lt=-9,St=H.front?u.x*R+h.x*I:u.x,Y=H.front?u.z*R+h.z*I:u.z;for(let Q=-2;Q<=2;Q++){let rt=Q*.13,E=r.x+St*rt,U=r.z+Y*rt,j=this.ground(E,U)+Up(E,U,H.surf.rough)+Math.sqrt(bn*bn-rt*rt);j>lt&&(lt=j)}lt-=H.surf.sink*(1+H.dig*.7);let pt=F?(lt-r.y)/d.y:-1;H.on=pt>0,H.c=ct(pt,0,Ju+.03),H.on||(H.c=Math.max(0,H.pc-t*3)),H.over=pt-H.c}for(let H of f){H.vy=Op+Math.min(H.c,Ju),r.copy(H.m),r.y+=H.c,r.applyQuaternion(this.q),H.p.copy(r).add(this.pos);let lt=H.p.x,St=H.p.z,Y=H.surf,pt=this.brake*(H.front?3300:2100)*(x>2.5&&Math.abs(H.om*bn)<x*.78?.25:1)+(H.front?0:ct(e.hand)*4200),Q=ct((b-H.om)*95,-1100,1100),rt=P/4+Q;if(!H.on){H.load=0,H.slip=0,H.lat=0;let at=H.om+rt*t/co;at=$i(at,0,(pt+6)*t/co),H.om=ct(at,-110,110),H.ang+=H.om*t;continue}D++,B+=Y.mu;let E=.45,U=H.n;U.set(this.ground(lt-E,St)-this.ground(lt+E,St),2*E,this.ground(lt,St-E)-this.ground(lt,St+E)).normalize();let j=(H.c-H.pc)/t,nt=f[H.i^1],Et=Math.max(0,H.c-(Ju-.05))+Math.max(0,H.over),Dt=Sy*H.c+ct(j,-4,4)*(j>0?by:wy)+Ty*(H.c-nt.c)+Et*21e4;Et>.02&&j>.8&&(this.thump=Math.max(this.thump,j*.25)),Dt=ct(Dt,0,62e3),H.load=Dt,a.copy(U).multiplyScalar(Dt),n.add(a),o.copy(r).addScaledVector(U,-bn),i.add(c.crossVectors(o,a)),l.copy(u),H.front&&l.multiplyScalar(R).addScaledVector(h,I),l.addScaledVector(U,-l.dot(U)).normalize(),a.crossVectors(U,l),c.crossVectors(this.w,o).add(this.v);let J=c.dot(l),mt=c.dot(a),ht=Math.max(Math.abs(J),Math.abs(H.om*bn)*.6,1.6),Rt=H.om*bn-J,vt=Rt/ht/.11,qt=mt/ht/.15,Ft=Math.hypot(vt,qt),ie=Y.mu*gt(1,.88,ct((Dt-6e3)/16e3)),ce=Ft<1?Ft*(1.5-.5*Ft*Ft):gt(1,Y.slide,Ot(1,5,Ft)),me=ie*Dt*ce,O=Ft>1e-5?me/Ft:ie*Dt*1.5,ze=O/(ht*.11),ae=O/(ht*.15),Se=Y.roll*(1+H.dig*1.2)*Dt*bn*ct(Math.abs(H.om)*2),_t=t*ze*bn*bn/co,Ht=(H.om+t/co*(rt+ze*bn*J))/(1+_t),$t=t/co*(pt+Se)/(1+_t);Ht=Math.abs(Ht)<=$t?0:Ht-Math.sign(Ht)*$t,H.om=ct(Ht,-110,110),H.ang=(H.ang+H.om*t)%(Math.PI*200);let C=ze*(H.om*bn-J),T=-ae*mt,W=Math.hypot(C,T),ut=ie*Dt;W>ut&&(C*=ut/W,T*=ut/W),H.slip=H.om*bn-J,H.lat=mt,n.addScaledVector(l,C).addScaledVector(a,T),c.copy(l).multiplyScalar(C).addScaledVector(a,T),l.copy(o),l.addScaledVector(d,.12),i.add(a.crossVectors(l,c)),H.dig=ct(H.dig+t*(Y.mud*ct(Math.abs(H.slip)/6)*.5-(.12+x*.12)),0,1)}this.grounded=D,this.airT=D?0:this.airT+t,this.depth=this.inRiver?Math.max(0,this.level-(this.pos.y-ho)):0;let k=Math.min(this.depth,1.8);if(n.addScaledVector(this.v,-.72*this.v.length()),k>.02){let H=(.8+this.env.rise*1.6)*ct(1.15-this.riv.d/this.riv.w),lt=this.v.x-this.riv.fx*H,St=this.v.z-this.riv.fz*H,Y=Math.hypot(lt,St),pt=520*k*2.1;n.x-=lt*Y*pt+lt*k*500,n.z-=St*Y*pt+St*k*500,n.y+=Math.max(0,k-.42)*16500-this.v.y*k*2500,i.addScaledVector(this.w,-2400*k),k>1.05&&(this.condition=Math.max(0,this.condition-t*(k-1.05)*9))}for(let H of Ry){r.copy(H).applyQuaternion(this.q);let lt=r.x+this.pos.x,St=r.y+this.pos.y,Y=r.z+this.pos.z,pt=this.ground(lt,Y),Q=pt-St;if(Q<=0)continue;c.crossVectors(this.w,r).add(this.v);let rt=.5;o.set(ue(lt-rt,Y)-ue(lt+rt,Y),2*rt,ue(lt,Y-rt)-ue(lt,Y+rt)).normalize();let E=c.dot(o),U=ct(Math.min(Q,.35)*95e3-E*5200,0,7e4);E<-2.2&&(this.impact=Math.max(this.impact,-E*.55)),a.copy(c).addScaledVector(o,-E);let j=a.length();l.copy(o).multiplyScalar(U),j>.01&&l.addScaledVector(a,-Math.min(.5*U,j*3500)/j),n.add(l),i.add(a.crossVectors(r,l))}if((g<.03&&!this.reverse&&e.throttle<.03&&e.brake<.5||e.hand>.5&&g<.03)&&D>2&&this.v.length()<.28&&k<.5){this.hold??=this.pos.clone(),r.subVectors(this.pos,this.hold),r.y=0;let H=B/D*ji*Fp*.8;a.set(-r.x*9e4-this.v.x*14e3,0,-r.z*9e4-this.v.z*14e3),a.length()>H&&(a.setLength(H),r.length()>.15&&(this.hold=null)),n.add(a)}else this.hold=null;this.v.addScaledVector(n,t/ji),this.qi.copy(this.q).invert(),r.copy(i).applyQuaternion(this.qi),a.copy(this.w).applyQuaternion(this.qi),r.x-=(Zn.z-Zn.y)*a.y*a.z,r.y-=(Zn.x-Zn.z)*a.z*a.x,r.z-=(Zn.y-Zn.x)*a.x*a.y,a.x+=r.x/Zn.x*t,a.y+=r.y/Zn.y*t,a.z+=r.z/Zn.z*t,a.multiplyScalar(1-t*.25),a.length()>7&&a.setLength(7),this.w.copy(a).applyQuaternion(this.q),this.collide(h,u),this.pos.addScaledVector(this.v,t);let G=this.w,$=this.q,q=t*.5;$.set($.x+q*(G.x*$.w+G.y*$.z-G.z*$.y),$.y+q*(G.y*$.w+G.z*$.x-G.x*$.z),$.z+q*(G.z*$.w+G.x*$.y-G.y*$.x),$.w-q*(G.x*$.x+G.y*$.y+G.z*$.z)).normalize();for(let H of["x","z"])Math.abs(this.pos[H])>752&&(this.pos[H]=Math.sign(this.pos[H])*752,this.v[H]=0);let tt=this.ground(this.pos.x,this.pos.z)+.2;this.pos.y<tt&&(this.pos.y=tt,this.v.y=Math.max(0,this.v.y))}collide(t,e){let n=Math.hypot(t.x,t.z)||1,i=Math.hypot(e.x,e.z)||1,r=t.x/n,a=t.z/n,o=e.x/i,l=e.z/i,c=.94,h=2.2;for(let[d,u,f,m]of this.near){if(this.pos.y-.45>m)continue;let x=d-this.pos.x,g=u-this.pos.z,p=x*r+g*a,_=x*o+g*l,b=ct(p,-c,c),S=ct(_,-h,h),y=b-p,M=S-_,v=Math.hypot(y,M);if(v>=f)continue;v<1e-4?(c-Math.abs(p)<h-Math.abs(_)?(y=-Math.sign(p)||1,M=0):(M=-Math.sign(_)||1,y=0),v=0):(y/=v,M/=v);let w=y*r+M*o,P=y*a+M*l,R=b*r+S*o,I=b*a+S*l,F=this.v.x+this.w.y*I,D=this.v.z-this.w.y*R,B=F*w+D*P,k=I*w-R*P;if(this.pos.x+=w*(f-v)*.35,this.pos.z+=P*(f-v)*.35,B>=0)continue;let V=-B*(B<-2?1.12:1)/(1/ji+k*k/Zn.y);this.v.x+=w*V/ji,this.v.z+=P*V/ji,this.w.y+=k*V/Zn.y;let G=-P,$=w,q=F*G+D*$,tt=I*G-R*$,H=ct(-q/(1/ji+tt*tt/Zn.y),-.3*V,.3*V);this.v.x+=G*H/ji,this.v.z+=$*H/ji,this.w.y+=tt*H/Zn.y,this.impact=Math.max(this.impact,-B)}}wear(){return this.impact>2.5&&(this.condition=Math.max(0,this.condition-(this.impact-2.5)*1.9)),this.impact}get upside(){return this.Y.y<.2}};var kp=["uSunCol","uAmb","uCam","uRain","uWind","uCar"],Gp=()=>{let s=new Ci;return s.setAttribute("position",new te([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),s.setIndex([0,1,2,0,2,3]),s};function Cy(){let t=document.createElement("canvas");t.width=512,t.height=128;let e=t.getContext("2d");for(let r=0;r<70;r++){let a=r*2.4,o=36*Math.sqrt(r/70),l=64+Math.cos(a)*o,c=64+Math.sin(a)*o,h=12+r*37%17,d=e.createRadialGradient(l,c,0,l,c,h);d.addColorStop(0,`rgba(255,255,255,${.1+r*13%9/90})`),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.fillRect(0,0,128,128)}e.fillStyle="#fff",e.beginPath();for(let r=0;r<=14;r++){let a=r/14*6.283,o=38+13*Math.sin(r*5.3)+6*Math.cos(r*9.1);e[r?"lineTo":"moveTo"](128*1.5+Math.cos(a)*o,64+Math.sin(a)*o)}e.fill();let n=e.createRadialGradient(128*2.5,64,4,128*2.5,64,52);n.addColorStop(0,"rgba(255,255,255,.95)"),n.addColorStop(.6,"rgba(255,255,255,.5)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(256,0,128,128),e.fillStyle="#fff",e.beginPath(),e.ellipse(128*3.5,64,50,20,.5,0,7),e.fill();let i=new Xi(t);return i.generateMipmaps=!0,i.minFilter=Vn,i}var Wc=class{constructor(t){let e=this.max=1200,n=Gp();this.arr={};for(let[r,a]of[["aP",4],["aV",4],["aS",4],["aC",4]]){let o=new An(new Float32Array(e*a),a);o.setUsage(Ii),n.setAttribute(r,o),this.arr[r]=o}this.arr.aP.array.fill(-999),this.n=600,this.i=0,this.lo=1e9,this.hi=-1,n.instanceCount=600;let i=new Ue({uniforms:{...$s(kp),tS:{value:Cy()}},transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aP,aV,aS,aC;uniform float uTime,uWind;varying vec2 vU;varying vec4 vC;varying vec3 vWP;varying float vK;
void main(){float t=uTime-aP.w,k=t/aV.w;vK=aS.w;if(k<0.||k>1.){gl_Position=vec4(2.,2.,2.,1.);return;}
 float dr=aS.z<1.?2.2:.35;vec3 p=aP.xyz+aV.xyz*(1.-exp(-dr*t))/dr;p.y-=.5*aS.z*9.8*t*t;p.xz+=uWind*vec2(.8,.3)*t*t*(aS.z<1.?.4:0.);
 float s=mix(aS.x,aS.y,sqrt(k));vec3 vel=aV.xyz*exp(-dr*t);vel.y-=aS.z*9.8*t;vec4 mv=viewMatrix*vec4(p,1.);vec2 q=position.xy;
 if(aS.w==2.){vec2 d=(viewMatrix*vec4(vel,0.)).xy;float l=length(d);d=l>.01?d/l:vec2(0.,1.);q=vec2(-d.y,d.x)*q.x+d*q.y*(1.+min(l*.35,3.));}
 else{float a=aP.w*37.+t*(aS.w>0.?9.:.6)*(fract(aP.w*91.)-.5);q=mat2(cos(a),sin(a),-sin(a),cos(a))*q;}
 mv.xy+=q*s;vWP=p;vU=position.xy+.5;vC=aC;vC.a*=aS.w<1.?min(k*8.,1.)*(1.-k)*(1.-k):1.-smoothstep(.75,1.,k);gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform sampler2D tS;uniform vec3 uSunCol,uAmb;varying vec2 vU;varying vec4 vC;varying vec3 vWP;varying float vK;${_s}
void main(){vec4 t=texture2D(tS,vec2((vU.x*.96+.02+vK)*.25,vU.y));float a=clamp(t.a*vC.a,0.,1.);if(a<.01)discard;vec3 v=normalize(vWP-cameraPosition);float back=pow(max(dot(v,uSunDir),0.),4.);
 vec3 l=uAmb*.95+uSunCol*(.17+back*(vK==0.||vK==2.?.4:.05));vec3 hl=vWP-uHeadPos;float hd=length(hl);l+=uHead*vec3(1.,.9,.72)*smoothstep(.72,.96,dot(hl/hd,uHeadDir))*9./(1.+hd*hd*.12);gl_FragColor=vec4(fdFog(vC.rgb*l,vWP),a);}`});this.mesh=new jt(n,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,t.add(this.mesh)}add(t,e,n,i,r,a,o,l,c,h,d,u,f,m,x){let g=this.i,p=this.arr,_=g*4;this.i=(g+1)%this.n,p.aP.array.set([t,e,n,Wt.uTime.value],_),p.aV.array.set([i,r,a,o],_),p.aS.array.set([l,c,h,d],_),p.aC.array.set([u,f,m,x],_),this.lo=Math.min(this.lo,g),this.hi=Math.max(this.hi,g)}flush(){if(!(this.hi<0)){for(let t in this.arr){let e=this.arr[t];e.addUpdateRange(this.lo*4,(this.hi-this.lo+1)*4),e.needsUpdate=!0}this.lo=1e9,this.hi=-1}}setQuality(t){this.n=t,this.i%=t,this.mesh.geometry.instanceCount=t}wheels(t,e,n,i){let r=e.Z,a=e.X,o=Math.random;for(this.debt??=[0,0,0,0],e.wheels.forEach((l,c)=>{if(!l.on)return;let h=l.surf,d=Math.abs(e.speed),u=Math.abs(l.slip),f=Math.abs(l.om*Ee.R),m=-Math.sign(l.om||1),x=e.inRiver?e.level-(l.p.y-Ee.R):0,g=x>.04?1:h.puddle*(.5+.5*h.mudWet),p=0,_;g>.3&&f>1?(_="w",p=Math.min(70,f*5+u*5)):h.mud>.3&&f>.6?(_="m",p=Math.min(90,f*4.5+u*14)*h.mud):h.kind===1?(_="g",p=Math.min(26,f*.5+u*5)):h.wet<.42&&h.kind!==5?(_="d",p=Math.min(34,f*1.25+u*4)*(1-h.wet*1.7)*(h.kind===3?.4:1)):(_="s",p=d>6?Math.min(20,f*.8)*h.wet:u*2),this.debt[c]=Math.min(this.debt[c]+p*n*t,6);let b=l.p.x,S=l.p.y-Ee.R,y=l.p.z;for(;this.debt[c]>1;){this.debt[c]--;let M=o()*o(),v=(f*.35+u*.4)*(.5+o()*.7),w=(o()-.5)*1.6,P=r.x*m*v+a.x*w+e.v.x*.35,R=r.z*m*v+a.z*w+e.v.z*.35,I=b+a.x*(o()-.5)*.26+r.x*m*.22,F=y+a.z*(o()-.5)*.26+r.z*m*.22;if(_==="w"){let D=(c%2?-1:1)*(1+o()*2.2),B=x>.04?e.level:S+.04,k=x>.04?0:h.mud;this.add(I,B,F,P*.5+a.x*D,1.2+o()*Math.min(4.4,1+f*.33),R*.5+a.z*D,.7+o()*.5,.035+M*.1,.05+M*.12,.8,2,gt(.75,.2,k),gt(.8,.15,k),gt(.82,.09,k),.75),o()<.4&&this.add(I,B+.1,F,P*.3+a.x*D*.7,.9+f*.07,R*.3+a.z*D*.7,.8,.3,1.5+f*.06,.25,0,gt(.8,.3,k),gt(.85,.23,k),gt(.88,.15,k),.4)}else if(_==="m"){let D=.75+o()*.5,B=h.mudWet;this.add(I,S+.1,F,P*1.15,1+o()*(1.6+Math.min(5,u*.5+f*.16)),R*1.15,.9+o()*.5,.035+M*.15,.035+M*.13,1,1,.1*D,.066*D,.038*D,1),B>.5&&o()<.45&&this.add(I,S+.1,F,P,1.5+o()*2,R,.7,.03,.09,.9,2,.19,.13,.08,.8)}else _==="g"?this.add(I,S+.05,F,P,.8+o()*1.8,R,.8,.025+M*.05,.03+M*.05,.8,o()<.6?3:1,.1+o()*.08,.15+o()*.06,.035,1):_==="d"?(this.add(I,S+.08,F,P*.55,.35+o()*.8,R*.55,1.3+o()*1.5,.3,1.5+o()*1.8+d*.05,-.01,0,.56,.45,.32,.3*(1-h.wet*1.8)),o()<.3&&this.add(I,S+.03,F,P,.6+o()*2,R,.8,.015+M*.03,.015+M*.03,1,1,.3,.25,.19,1)):this.add(I,S+.08,F,P*.5,.7+o()*.8,R*.5,.7,.22,.9+d*.03,.1,0,.62,.64,.66,.2*h.wet)}}),this.ex=(this.ex??0)+t*(2+e.throttle*16)*n;this.ex>1;){this.ex--;let l=this.tmp??=new L;l.set(-.62,.5-e.comY,-2.3).applyQuaternion(e.q).add(e.pos),this.add(l.x,l.y,l.z,e.v.x*.5-r.x*.8,.25,e.v.z*.5-r.z*.8,.8,.06,.5,-.02,0,.3,.3,.31,.05+e.throttle*.12)}}splash(t,e,n,i){for(let r=0;r<i;r++){let a=Math.random()*6.283,o=1+Math.random()*3;this.add(t.x+Math.cos(a)*1.4,n,t.z+Math.sin(a)*1.8,e.x*.5+Math.cos(a)*o,1.5+Math.random()*3.4,e.z*.5+Math.sin(a)*o,1,.05,.2,.85,r%3?2:0,.8,.85,.88,r%3?.8:.4)}}},Xc=class{constructor(t){let e=this.n=520,n=new ye,i=[];this.p=new Float32Array(4*e*6),this.d=new Float32Array(4*e*8);for(let r=0;r<4;r++)for(let a=0;a<e-1;a++){let o=(r*e+a)*2;i.push(o,o+2,o+1,o+1,o+2,o+3)}this.gp=new De(this.p,3).setUsage(Ii),this.gd=new De(this.d,4).setUsage(Ii),n.setAttribute("position",this.gp),n.setAttribute("aD",this.gd),n.setIndex(i),this.m=new Ue({uniforms:{...$s(["uSunCol","uAmb","uWet"])},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,side:be,vertexShader:"attribute vec4 aD;varying vec4 vD;varying vec3 vWP;varying float vS;void main(){vD=aD;vS=float(gl_VertexID%2);vWP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec4 vD;varying vec3 vWP;varying float vS;uniform vec3 uSunCol,uAmb;uniform float uWet;${_s}
void main(){float d=distance(vWP,cameraPosition),e=abs(vS-.5)*2.;float tr=smoothstep(.35,.65,fract(vD.x*4.6+(vS>.5?.5:0.)+e*.35))*smoothstep(.97,.8,e);float ed=smoothstep(1.,.86,e);
 float a=vD.y*ed*(.5+.5*tr)*smoothstep(75.,50.,d);if(a<.01)discard;vec3 c=mix(vec3(.12,.095,.062),vec3(.032,.022,.013),vD.z);vec3 l=uAmb*.55+uSunCol*.1*max(uSunDir.y,.2);c*=l*(.8+.5*tr);
 float rim=smoothstep(.72,.9,e)*vD.z;c+=vec3(.05,.036,.02)*l*rim*1.5;vec3 v=normalize(cameraPosition-vWP);c+=uFogCol*pow(1.-max(v.y,0.),4.)*vD.w*.5*(1.-tr*.6);gl_FragColor=vec4(fdFog(c,vWP),a);}`}),this.mesh=new jt(n,this.m),this.mesh.frustumCulled=!1,this.mesh.renderOrder=0,t.add(this.mesh),this.w=[0,1,2,3].map(()=>({i:0,s:0,x:1e9,z:0,cut:!0})),this.on=!0}clear(){this.d.fill(0),this.gd.needsUpdate=!0,this.w.forEach(t=>{t.cut=!0,t.x=1e9})}update(t){t.wheels.forEach((e,n)=>{let i=this.w[n];if(!e.on||t.depth>.5||e.surf.kind===5){i.cut=!0;return}let r=e.p.x-i.x,a=e.p.z-i.z,o=Math.hypot(r,a);if(o<.22)return;o>3&&(i.cut=!0);let l=t.X.x,c=t.X.z;!i.cut&&o>.05&&(l=a/o,c=-r/o,l*t.X.x+c*t.X.z<0&&(l=-l,c=-c)),i.x=e.p.x,i.z=e.p.z,i.s+=Math.min(o,1);let h=e.surf,d=i.i,u=(n*this.n+d)*2,f=.135+h.mud*.03;for(let[b,S]of[[0,1],[1,-1]]){let y=i.x+l*f*S,M=i.z+c*f*S;this.p.set([y,ue(y,M)+.022,M],(u+b)*3)}let m=i.cut?0:ct([.3+Math.min(.35,Math.abs(e.slip)*.12+Math.abs(e.lat)*.15),.34,.92,.1,.16,0,0][h.kind]+h.wet*.2*(h.kind===0?1:0))*(1-.92*ct(h.puddle*1.6)),x=ct(h.mud*1.4+h.wet*.35);for(let b of[0,1])this.d.set([i.s,m,x,h.mud*h.mudWet+h.wet*.2],(u+b)*4);i.i=(d+1)%this.n;let g=(n*this.n+i.i)*2;this.d[g*4+1]=this.d[g*4+5]=0;for(let b=0;b<6;b++)this.p[g*3+b]=this.p[u*3+b];let p=(d+this.n-1)%this.n,_=(n*this.n+p)*2;i.cut&&(this.d[_*4+1]=this.d[_*4+5]=0),i.cut=i.i===0;for(let[b,S]of[[this.gp,6],[this.gd,8]])b.addUpdateRange((n*this.n+d)*S,S),b.addUpdateRange((n*this.n+i.i)*S,S),b.addUpdateRange((n*this.n+p)*S,S),b.needsUpdate=!0})}},qc=class{constructor(t){let e=(r,a,o,l,c)=>{let h=Gp(),d=new Float32Array(r);for(let f=0;f<r;f++)d[f]=f;h.setAttribute("aI",new An(d,1));let u=new jt(h,new Ue({uniforms:{...Qi,...$s(kp),...l},vertexShader:a,fragmentShader:o,transparent:!0,depthWrite:!1,side:be,blending:c?ei:us}));return u.frustumCulled=!1,u.renderOrder=6,t.add(u),u},n="attribute float aI;uniform float uTime,uRain,uWind;varying vec2 vU;varying float vA;varying vec3 vWP;float h(float n){return fract(sin(n*12.9898)*43758.5453);}";this.uV={value:new L};let i=this.uIn={value:0};this.rain=e(6500,`${n}uniform vec3 uVel;void main(){float nr=step(h(aI+.5),.07);vec3 B=mix(vec3(34.,17.,34.),vec3(7.,6.,7.),nr);vec3 v=vec3(uWind*2.2,-10.5-2.5*h(aI+3.),uWind*.8);
 vec3 p=vec3(h(aI),h(aI+1.),h(aI+2.))*B+v*uTime;p=mod(p-cameraPosition+B*.5,B)-B*.5+cameraPosition+vec3(0.,B.y*.12,0.);vec3 rel=normalize(v-uVel*.8);vec3 to=normalize(cameraPosition-p);vec3 sd=normalize(cross(rel,to));float L=mix(.85,.3,nr)*(.7+.6*h(aI+4.));
 float pd=distance(p,cameraPosition),w0=mix(.0085,.0042,nr)*(1.+pd*.05),w=max(w0,pd*.0021);vec3 q=p+rel*position.y*L+sd*position.x*w;vWP=q;vU=position.xy+.5;vA=smoothstep(.35,1.2,pd)*w0/w;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,`uniform vec3 uAmb,uSunCol;uniform float uRain,uIn;varying vec2 vU;varying float vA;varying vec3 vWP;${_s}void main(){float a=clamp(1.-abs(vU.x-.5)*2.,0.,1.)*smoothstep(0.,.3,vU.y)*(1.-smoothstep(.6,1.,vU.y));vec3 hl=vWP-uHeadPos;float hd=length(hl);vec3 l=uAmb*1.25+uFogCol*.35+uSunCol*.1+uHead*vec3(1.,.9,.75)*smoothstep(.7,.95,dot(hl/hd,uHeadDir))*22./(2.+hd*hd*.1);gl_FragColor=vec4(l,a*clamp(vA,0.,1.)*(.24+.2*uRain));}`,{uVel:this.uV,uIn:i}),this.drops=e(1500,`${n}${ys}void main(){float T=uTime*2.6+h(aI)*7.,c=floor(T),k=fract(T);vec2 p=(vec2(h(aI+c*1.31),h(aI+c*2.17+5.))-.5)*2.;p*=length(p)*13.+1.5;p+=cameraPosition.xz;float up=step(.5,h(aI+9.));vec3 b=vec3(p.x,groundH(p)+.03,p.y);
 vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);vec3 q=b+(up>.5?rt*position.x*.07*(1.+k)+vec3(0.,(position.y+.5)*.13*sin(k*3.14),0.):vec3(position.x,0.,position.y)*(.04+k*.22));vWP=q;vU=position.xy+.5;vA=(1.-k)*(up>.5?1.:-1.);gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,`uniform vec3 uAmb;varying vec2 vU;varying float vA;varying vec3 vWP;${_s}void main(){vec2 o=vU-.5;float r=length(o)*2.;float a=vA>0.?smoothstep(1.,.2,r)*.5:smoothstep(.25,.0,abs(r-.75))*.45;gl_FragColor=vec4(uAmb*1.5+uFogCol*.35,clamp(a*abs(vA),0.,1.));}`,{}),this.uCarM={value:new re},this.hits=e(90,`${n}uniform mat4 uCM;void main(){float T=uTime*4.5+h(aI)*7.,c=floor(T),k=fract(T);float hd=step(h(aI+.7),.4);vec2 r=vec2(h(aI+c*1.7),h(aI+c*2.9+3.));vec3 b=hd>.5?vec3((r.x-.5)*1.4,1.32,.9+r.y*1.05):vec3((r.x-.5)*1.4,2.03,.4-r.y*2.3);
 b=(uCM*vec4(b,1.)).xyz;vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);vec3 q=b+rt*position.x*(.05+k*.07)+vec3(0.,(position.y+.5)*.1*sin(k*3.14),0.);vWP=q;vU=position.xy+.5;vA=1.-k;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,"uniform vec3 uAmb,uFogCol;varying vec2 vU;varying float vA;varying vec3 vWP;void main(){float r=length(vU-.5)*2.;gl_FragColor=vec4(uAmb*1.6+uFogCol*.4,smoothstep(1.,.1,r)*.6*vA);}",{uCM:this.uCarM}),this.uNight={value:0},this.uDay={value:0},this.motes=e(170,`${n}${ys}uniform float uNight,uDay;varying float vN;void main(){vec3 B=vec3(44.,5.,44.);vec3 o=vec3(h(aI),h(aI+1.),h(aI+2.))*B+vec3(sin(uTime*.31+aI)*1.6+uTime*.25*uWind,sin(uTime*.5+aI*2.)*.5,cos(uTime*.27+aI*1.7)*1.6);o.xz=mod(o.xz-cameraPosition.xz+22.,44.)-22.+cameraPosition.xz;vec3 p=vec3(o.x,groundH(o.xz)+.3+mod(o.y,5.)*mix(1.,.45,uNight),o.z);
 float bl=pow(max(0.,sin(uTime*(.7+h(aI+5.))+aI*9.)),6.);vN=uNight;vA=uNight>.5?bl*uNight:uDay*.6;float s=uNight>.5?.13:.028;vec4 mv=viewMatrix*vec4(p,1.);float ds=-mv.z;vA*=smoothstep(.8,3.,ds)*smoothstep(24.,12.,ds);mv.xy+=position.xy*s;vWP=p;vU=position.xy+.5;gl_Position=projectionMatrix*mv;}`,"uniform vec3 uSunCol,uSunDir;varying vec2 vU;varying float vA,vN;varying vec3 vWP;void main(){float r=length(vU-.5)*2.;float a=smoothstep(1.,0.,r);vec3 v=normalize(vWP-cameraPosition);vec3 c=vN>.5?vec3(.85,1.,.22)*(a*a*3.):uSunCol*(.05+.5*pow(max(dot(v,uSunDir),0.),3.));gl_FragColor=vec4(c,a*vA);}",{uNight:this.uNight,uDay:this.uDay},!0),this.d=1}setQuality(t){this.d=t}update(t,e,n,i,r,a){let o=t>.015&&this.d>0;this.rain.visible=this.drops.visible=this.hits.visible=o,o&&(this.rain.geometry.instanceCount=6500*this.d*Math.pow(t,1.1)|0,this.drops.geometry.instanceCount=1500*this.d*t|0,this.hits.geometry.instanceCount=90*Math.min(1,this.d*1.5)*t|0,this.uCarM.value.copy(i),this.uV.value.copy(r)),this.uNight.value=ct(e*(1-t*3)),this.uDay.value=ct(n*(1-e)*(1-t*3)),this.motes.visible=this.uNight.value+this.uDay.value>.05}};function Vp(s){let t=new Ln(.09,2.7,15,28,1,!0);t.translate(0,-7.5,0),t.rotateX(-Math.PI/2);let e={uA:{value:0}},n=new Ue({uniforms:e,transparent:!0,depthWrite:!1,side:be,blending:ei,vertexShader:"varying float vZ;varying vec3 vN,vP;void main(){vZ=position.z/15.;vN=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform float uA;varying float vZ;varying vec3 vN,vP;void main(){float f=pow(abs(dot(normalize(vN),normalize(vP))),2.5);gl_FragColor=vec4(vec3(1.,.9,.72)*uA*f*pow(1.-clamp(vZ,0.,1.),2.2),1.);}"});for(let i of[-.54,.54]){let r=new jt(t,n);r.position.set(i,.965,2.08),r.rotation.x=.045,r.frustumCulled=!1,r.renderOrder=5,s.add(r)}return{u:e,set visible(i){s.children.forEach(r=>{r.material===n&&(r.visible=i)})}}}var Py="varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}",Yc={sunny:[1,1.05,1.09,.035,0,0,.24],cloudy:[1.02,.99,.93,-.02,0,.006,.24],rainy:[.98,1.07,.86,-.04,.004,.01,.32],foggy:[1.03,.93,.82,-.012,0,.006,.2],sunset:[1.04,1.03,1.06,.02,-.004,.008,.28],night:[1,1.03,.9,-.035,0,.012,.3]},Zc=class{constructor(t){this.r=t,this.quad=new jt(new je(2,2)),this.quad.frustumCulled=!1,this.s=new di,this.s.add(this.quad),this.c=new Yi(-1,1,1,-1,0,1),this.q={},this.look=[...Yc.sunny],this.mips=[];let e=(n,i)=>new Ue({uniforms:n,vertexShader:Py,fragmentShader:`varying vec2 vU;${i}`,depthTest:!1,depthWrite:!1});this.down=e({t:{value:null},px:{value:new ot},th:{value:0}},"uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=texture2D(t,vU).rgb*4.;c+=texture2D(t,vU+px).rgb+texture2D(t,vU-px).rgb+texture2D(t,vU+vec2(px.x,-px.y)).rgb+texture2D(t,vU+vec2(-px.x,px.y)).rgb;c*=.125;if(th>0.){c=min(c,vec3(40.));float l=max(c.r,max(c.g,c.b));c*=smoothstep(th,th*2.4,l)*min(1.,9./max(l,.01));}gl_FragColor=vec4(c,1.);}"),this.up=e({t:{value:null},px:{value:new ot},k:{value:1}},"uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 c=texture2D(t,vU+vec2(px.x,0.)).rgb+texture2D(t,vU-vec2(px.x,0.)).rgb+texture2D(t,vU+vec2(0.,px.y)).rgb+texture2D(t,vU-vec2(0.,px.y)).rgb+texture2D(t,vU+px*.7).rgb*2.+texture2D(t,vU-px*.7).rgb*2.+texture2D(t,vU+vec2(px.x,-px.y)*.7).rgb*2.+texture2D(t,vU+vec2(-px.x,px.y)*.7).rgb*2.;gl_FragColor=vec4(c/12.*k,1.);}"),this.up.blending=ei,this.up.transparent=!0,this.ray=e({t:{value:null},s:{value:new ot},k:{value:0}},"uniform sampler2D t;uniform vec2 s;uniform float k;float h(vec2 p){return fract(52.98*fract(dot(p,vec2(.0671,.00584))));}void main(){vec2 d=(s-vU)/26.;vec2 p=vU+d*h(gl_FragCoord.xy);vec3 c=vec3(0.);float w=1.;for(int i=0;i<26;i++){vec3 a=min(texture2D(t,p).rgb,vec3(3.));float l=dot(a,vec3(.33));c+=a*smoothstep(.75,1.9,l)*w;w*=.955;p+=d;}gl_FragColor=vec4(c/26.*k*smoothstep(1.3,.1,distance(s,vU)),1.);}"),this.fin=e({t:{value:null},tB:{value:null},tR:{value:null},bl:{value:0},rk:{value:0},L0:{value:new xe},L1:{value:new xe},gr:{value:1},grain:{value:0},tm:Wt.uTime,lens:{value:0},asp:{value:1.7},fade:{value:0}},`uniform sampler2D t,tB,tR;uniform vec4 L0,L1;uniform float bl,rk,gr,grain,tm,lens,asp,fade;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 aces(vec3 x){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081);return clamp(b*x,0.,1.);}
void main(){vec2 u=vU;
 if(lens>.01){for(int i=0;i<2;i++){float s=float(i)*4.+5.;vec2 g=vec2(u.x*asp,u.y)*s;g.y+=tm*.05*float(i);vec2 id=floor(g);float n=h(id+float(i)*17.);vec2 o=fract(g)-.5-(vec2(h(id+2.),h(id+5.))-.5)*.6;float life=fract(tm*.13+n*7.),r=.16*h(id+8.)*(1.-life*.6)+.03;float d=length(o*vec2(1.,.8));if(n<lens*.45&&d<r)u-=o/s*(1.-d/r)*1.9*vec2(1./asp,1.);}}
 vec3 c=texture2D(t,u).rgb;if(bl>0.)c+=texture2D(tB,u).rgb*bl;if(rk>0.)c+=texture2D(tR,u).rgb;
 c*=L0.x;if(gr>.5){c*=vec3(1.+L0.w*1.6,1.+L1.x-L0.w*.1,1.-L0.w*1.9);}
 c=aces(c*1.35);
 if(gr>.5){float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,L0.z);c=(c-.42)*L0.y+.42;c+=vec3(.0,.35,1.)*L1.y*(1.-l)*(1.-l);vec2 q=(vU-.5)*vec2(1.05,1.);c*=1.-L1.z*smoothstep(.12,.62,dot(q,q)*1.35);}
 c=max(c,0.);c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(L1.w))-.055,step(.0031308,c));c+=(h(gl_FragCoord.xy+fract(tm)*61.)-.5)*(grain*.045+.004);gl_FragColor=vec4(c*(1.-fade),1.);}`)}setQuality(t){this.q=t,this.w=0}resize(t,e){if(this.w===t&&this.h===e)return;this.w=t,this.h=e,this.dispose();let n={type:Rn,generateMipmaps:!1};if(this.main=new Ze(t,e,{...n,samples:this.q.aa}),this.q.bloom||this.q.rays)for(let i=0,r=t,a=e;i<5;i++)r=Math.max(2,r>>1),a=Math.max(2,a>>1),this.mips.push(new Ze(r,a,{...n,depthBuffer:!1}));this.q.rays&&(this.rays=new Ze(t>>2,e>>2,{...n,depthBuffer:!1}))}dispose(){this.main?.dispose(),this.rays?.dispose(),this.mips.forEach(t=>t.dispose()),this.mips=[],this.rays=this.main=null}blit(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.s,this.c)}grade(t,e,n){let i=n.hour,r=ct(1-Math.abs(i-18.7)/1.5)+ct(1-Math.abs(i-6.5)/1.2)*.6,a=Yc[e].map((o,l)=>gt(gt(o,Yc.sunset[l],ct(r)*(e==="sunny"?1:.45)),Yc.night[l],n.night*.85));this.look=this.look.map((o,l)=>Ve(o,a[l],1.1,t))}render(t,e,n){let i=this.r,r=this.q;i.setRenderTarget(this.main),i.clear(),i.render(t,e);let a=i.autoClear,o=i.shadowMap.autoUpdate;i.autoClear=!1,i.shadowMap.autoUpdate=!1;let l=this.fin.uniforms,c=r.rays&&n.sun&&n.rayK>.01;if(this.mips.length){let d=this.main;if(this.mips.forEach((u,f)=>{let m=this.down.uniforms;m.t.value=d.texture,m.px.value.set(1/d.width,1/d.height),m.th.value=f===0&&!c?1.15:0,f===1&&c&&(m.th.value=1.15),this.blit(this.down,u),d=u}),c){let u=this.ray.uniforms;u.t.value=this.mips[0].texture,u.s.value.copy(n.sun),u.k.value=n.rayK,this.blit(this.ray,this.rays)}if(r.bloom)for(let u=this.mips.length-1;u>1;u--){let f=this.up.uniforms,m=this.mips[u];f.t.value=m.texture,f.px.value.set(1/m.width,1/m.height),f.k.value=.85,this.blit(this.up,this.mips[u-1])}l.tB.value=this.mips[1].texture}let h=this.look;l.t.value=this.main.texture,l.bl.value=r.bloom?r.bloomAmount*.17:0,l.tR.value=this.rays?.texture??null,l.rk.value=c?1:0,l.L0.value.set(n.exposure*(r.grade?h[0]:1),h[1],h[2],h[3]),l.L1.value.set(h[4],h[5],h[6],.4167),l.gr.value=r.grade?1:0,l.grain.value=r.grain?1:0,l.lens.value=n.lens,l.asp.value=this.w/this.h,l.fade.value=n.fade,this.blit(this.fin,null),i.autoClear=a,i.shadowMap.autoUpdate=o}};var Iy=["Chase","Close","Dashboard"],$c=class{constructor(t){this.cam=new nn(58,t,.12,9e3),this.view=0,this.sens=1,this.yaw=0,this.dist=7,this.y=0,this.shake=0,this.lookX=this.lookY=0,this.t=0,this.p=new L,this.at=new L,this.v=new L,this.f=new L,this.q=new We,this.fov=58,this.menuA=2.4,this.blend=1,this.head=new L}next(){return this.view=(this.view+1)%3,this.snap=!0,Iy[this.view]}jump(){this.snap=!0}drag(t,e){this.lookX-=t*.005*this.sens,this.lookY=ct(this.lookY+e*.0035*this.sens,-.35,.9),this.held=1.4}kick(t){this.shake=Math.min(1,this.shake+t)}menu(t,e){this.menuA+=t*.035;let n=this.menuA,i=6.4+Math.sin(n*1.3)*.6,r=e.x+Math.sin(n)*i,a=e.z+Math.cos(n)*i,o=Math.max(ue(r,a)+.75,e.y+.35+.4*Math.sin(n*.7));this.cam.position.set(r,o,a),this.f.set(Math.cos(n),0,-Math.sin(n));let l=this.cam.aspect>1.25;this.at.copy(e).addScaledVector(this.f,l?-1.7:0),this.at.y+=l?.35:-.9,this.cam.lookAt(this.at),this.setFov(l?46:62),this.snap=!0}setFov(t){let e=this.cam.aspect;e<1.1&&(t=114.592*Math.atan(Math.tan(t/114.592)*Math.min(1.5,1.1/e))),Math.abs(this.cam.fov-t)>.02&&(this.cam.fov=t,this.cam.updateProjectionMatrix())}update(t,e,n,i,r){this.t+=t,this.shake=Ve(this.shake,0,5,t),this.held=Math.max(0,(this.held??0)-t),this.held||(this.lookX=Ve(this.lookX,0,2.6,t),this.lookY=Ve(this.lookY,0,2.6,t));let a=Math.abs(e.speed),o=e.grounded?e.wheels.reduce((M,v)=>M+v.surf.rough,0)*5*Ot(1,11,a):0,l=o*.02+this.shake*.13,c=(M,v)=>ge(this.t*v,M)*l;if(this.view===2){let M=this.v.set(-e.w.z*.012,0,0);this.head.lerp(M,1-Math.exp(-6*t)),this.cam.position.copy(r).add(this.v.set(this.head.x+c(1,9)*.5,c(2,11)-e.comY,0)).applyQuaternion(i).add(n),this.q.setFromEuler(new In(.07+this.lookY*.6+c(5,8)*.3,Math.PI+ct(this.lookX,-2.2,2.2)+e.steer*.28,c(3,7)*.3,"YXZ")),this.cam.quaternion.copy(i).multiply(this.q),this.fov=Ve(this.fov,68+a*.18,3,t),this.setFov(this.fov),this.snap=!1;return}let h=this.view===1;this.f.set(0,0,1).applyQuaternion(i);let d=Math.atan2(this.f.x,this.f.z);if(a>3&&e.speed>0){let M=Math.atan2(e.v.x,e.v.z);d+=ct(Math.atan2(Math.sin(M-d),Math.cos(M-d)),-.6,.6)*.45}let u=Math.atan2(Math.sin(d-this.yaw),Math.cos(d-this.yaw));this.yaw=this.snap?d:this.yaw+u*(1-Math.exp(-(2.1+a*.09)*gt(.6,1.4,ct(this.sens/2))*t));let f=this.yaw+this.lookX,m=(h?4.7:6.5)+a*(h?.03:.06),x=(h?1.15:1.75)+a*.012+this.lookY*4.5;this.at.copy(n),this.at.y+=h?.55:.7,this.y=this.snap?this.at.y:Ve(this.y,this.at.y,9,t),this.at.y=this.y;let g=-Math.sin(f),p=-Math.cos(f),_=m;for(let M=3;M<=10;M++){let v=m*M/10,w=this.at.x+g*v,P=this.at.z+p*v;if(Math.max(ue(w,P),Ji(w,P))>this.at.y+x*M/10+.5){_=Math.max(2.9,v-.8);break}}Pc(this.at.x+g*m*.6,this.at.z+p*m*.6,m*.5,(M,v,w,P)=>{if(w<.16||P<this.at.y+.6)return;let R=(M-this.at.x)*g+(v-this.at.z)*p,I=Math.abs((M-this.at.x)*p-(v-this.at.z)*g);R>2.6&&R<_+.3&&I<w+.16&&(_=Math.max(2.9,R-w-.35))}),this.dist=this.snap?_:Ve(this.dist,_,_<this.dist?9:1.6,t);let b=this.at.x+g*this.dist,S=this.at.z+p*this.dist,y=Math.max(this.at.y+x*gt(1,this.dist/m,.4),Math.max(ue(b,S),Ji(b,S))+.55);e.inRiver&&(y=Math.max(y,e.level+.35)),this.lift=this.snap?y:Ve(this.lift??y,y,8,t),this.cam.position.set(b+c(1,9),Math.max(this.lift,y-.4)+c(2,11),S+c(3,10)),this.p.copy(this.at).addScaledVector(this.v.set(-g,0,-p),2.6+a*.05),this.p.y+=.1-this.lookY*1.4,this.cam.up.set(0,1,0),this.cam.lookAt(this.p),this.cam.rotateZ(c(4,8)*.25),this.fov=this.snap?57:Ve(this.fov,57+a*.42,2.5,t),this.setFov(this.fov),this.snap=!1}};var Hp={KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"hand"},Jc=class{constructor(t){this.keys={},this.touch={},this.on=t,this.out={throttle:0,brake:0,steer:0,hand:0},this.active=!1,this.pad={},addEventListener("keydown",e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;let n=e.target.matches?.("input,select,button"),i=Hp[e.code];if(e.code==="Escape"){e.preventDefault(),e.repeat||t.pause();return}if(this.active){if(i){this.keys[i]=!0,e.preventDefault(),n&&e.target.blur();return}e.repeat||(e.code==="KeyC"?t.camera():e.code==="KeyR"?t.reset():e.code==="KeyH"?t.lights():e.code==="KeyM"?t.map():e.code==="KeyP"&&t.pause())}}),addEventListener("keyup",e=>{let n=Hp[e.code];n&&(this.keys[n]=!1)}),addEventListener("blur",()=>this.clear())}clear(){this.keys={},this.touch={},this.onclear?.()}gamepad(){let t=navigator.getGamepads?.().find?.(r=>r?.connected);if(!t)return null;let e=r=>t.buttons[r]?.value??0,n=(r,a)=>{let o=e(r)>.5;o&&!this.pad[r]&&a(),this.pad[r]=o};this.active&&(n(3,this.on.camera),n(1,this.on.reset),n(2,this.on.lights)),n(9,this.on.pause);let i=t.axes[0]??0;return{t:e(7),b:e(6),s:Math.abs(i)>.12?-Math.sign(i)*((Math.abs(i)-.12)/.88)**1.4:0,h:e(0)}}read(t){let e=this.keys,n=this.touch,i=this.out,r=null;try{r=this.gamepad()}catch{}if(!this.active)return i.throttle=i.brake=i.steer=0,i.hand=1,i;i.throttle=Math.max(e.up||n.up?1:0,r?.t??0),i.brake=Math.max(e.down||n.down?1:0,r?.b??0),i.hand=Math.max(e.hand||n.hand?1:0,r?.h??0);let a=(e.left||n.left?1:0)-(e.right||n.right?1:0);return this.s=$i(this.s??0,a,t*(a?5:8)),i.steer=ct(this.s+(r?.s??0),-1,1),i}};function Wp(s,t,e){let n=new Map,i=[...s.querySelectorAll("[data-hold]")],r=()=>{let o=new Set(n.values());i.forEach(l=>{let c=o.has(l);l.classList.toggle("down",c),t.touch[l.dataset.hold]=c})},a=o=>{let l=null,c=34;for(let h of i){let d=h.getBoundingClientRect(),u=Math.hypot(Math.max(d.left-o.clientX,0,o.clientX-d.right),Math.max(d.top-o.clientY,0,o.clientY-d.bottom));u<c&&(c=u,l=h)}return l};s.addEventListener("pointerdown",o=>{let l=o.target.closest("[data-hold]");if(l){o.preventDefault();try{l.setPointerCapture(o.pointerId)}catch{}n.set(o.pointerId,l),navigator.vibrate?.(8),r()}}),s.addEventListener("pointermove",o=>{let l=n.get(o.pointerId);if(!l)return;let c=a(o);c&&c!==l&&c.dataset.group&&c.dataset.group===l.dataset.group&&(n.set(o.pointerId,c),r())});for(let o of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(o,l=>{n.delete(l.pointerId)&&r()});s.querySelectorAll("[data-tap]").forEach(o=>o.addEventListener("pointerdown",l=>{l.preventDefault(),o.classList.add("down"),setTimeout(()=>o.classList.remove("down"),140),e[o.dataset.tap]()})),s.addEventListener("contextmenu",o=>o.preventDefault()),t.onclear=()=>{n.clear(),r()}}function Xp(s,t,e){let n=null,i=0,r=0;s.addEventListener("pointerdown",a=>{!e()||n!==null||(n=a.pointerId,i=a.clientX,r=a.clientY)}),addEventListener("pointermove",a=>{a.pointerId===n&&(t.drag(a.clientX-i,a.clientY-r),i=a.clientX,r=a.clientY)});for(let a of["pointerup","pointercancel"])addEventListener(a,o=>{o.pointerId===n&&(n=null)})}var Kc=class{constructor(){this.vol={master:.8,engine:.8,environment:.8,music:.5},this.ready=!1,this.birdT=1,this.musT=2,this.thud=0}async start(){if(this.ready){this.c.resume?.();return}let t=window.AudioContext??window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=h=>{let d=e.createGain();return d.gain.value=h,d};this.lim=e.createDynamicsCompressor(),this.lim.threshold.value=-12,this.lim.ratio.value=5,this.lim.connect(e.destination),this.master=n(0),this.master.connect(this.lim),this.bus={};for(let h of["engine","environment","music"])this.bus[h]=n(this.vol[h]),this.bus[h].connect(this.master);this.cabin=e.createBiquadFilter(),this.cabin.type="lowpass",this.cabin.frequency.value=18e3,this.cabin.connect(this.bus.environment),this.ground=n(1),this.ground.connect(this.cabin),this.verb=e.createConvolver();let i=e.sampleRate*2.2|0,r=e.createBuffer(2,i,e.sampleRate);for(let h=0;h<2;h++){let d=r.getChannelData(h);for(let u=0;u<i;u++)d[u]=(Math.random()*2-1)*Math.exp(-u/i*6)*(u<400?u/400:1)}this.verb.buffer=r;let a=n(.35);this.verb.connect(a),a.connect(this.bus.environment),this.mverb=e.createConvolver(),this.mverb.buffer=r;let o=n(.5);this.mverb.connect(o),o.connect(this.bus.music),this.noise=this.buf(3,(h,d)=>{for(let u=0;u<h.length;u++)h[u]=d()*2-1}),this.brown=this.buf(4,(h,d)=>{let u=0;for(let f=0;f<h.length;f++)u=u*.985+(d()*2-1)*.1,h[f]=u;Ly(h)}),this.grit=this.buf(3,(h,d,u)=>{for(let f=0;f<2600;f++){let m=d()*(h.length-700)|0,x=d()**3*.9,g=900+d()*4200,p=60+d()*260;for(let _=0;_<600;_++)h[m+_]+=x*Math.exp(-_/p)*Math.sin(_/u*g*6.283)*(d()*.8+.2)}}),this.squelch=this.buf(3,(h,d,u)=>{for(let f=0;f<90;f++){let m=d()*(h.length-9e3)|0,x=.25+d()*.5,g=130+d()*260,p=2500+d()*6e3,_=0;for(let b=0;b<p;b++){let S=b/p;_+=g*(1+S*1.8)/u*6.283,h[m+b]+=x*Math.sin(_)*Math.sin(S*3.14)*(.55+.45*d())}}}),this.cricket=this.buf(4,(h,d,u)=>{for(let[f,m,x,g]of[[4300,2.25,.5,0],[4750,1.75,.35,.3],[3900,2.5,.25,.6]])for(let p=0;p<h.length;p++){let _=p/u,b=(_*m+g)%1,S=b<.42?Math.max(0,Math.sin(b/.42*3*Math.PI*2))*Math.sin(b/.42*Math.PI):0;h[p]+=Math.sin(_*f*6.283)*S*x*.4}});let l=(h,d)=>this.buf(480/h,(u,f,m)=>{let x=30/h*m,g=[1,.9,1.06,.86];for(let _=0;_<16;_++){let b=Math.round(_*x+(f()-.5)*x*.012),S=g[_%4],y=0,M=m*.09|0;for(let v=0;v<M;v++){let w=v/m,P=Math.exp(-w*(d?46:38));y+=(f()*2-1-y)*(d?.4:.12),u[(b+v)%u.length]+=S*P*(Math.sin(w*6.283*62)*.9+Math.sin(w*6.283*118+.6)*.5+(d?Math.sin(w*6.283*240)*.32+y*.75:y*.5)+Math.exp(-w*420)*(f()-.5)*(d?1.4:.9))}}let p=0;for(let _ of u)p=Math.max(p,Math.abs(_));for(let _=0;_<u.length;_++)u[_]=Math.tanh(u[_]/p*1.7)*.8});this.L={};let c=(h,d,u,f,m,x)=>{let g=e.createBufferSource(),p=e.createBiquadFilter(),_=n(0);g.buffer=d,g.loop=!0,p.type=u,p.frequency.value=f,p.Q.value=m,g.connect(p),p.connect(_),_.connect(x),g.start(0,Math.random()*d.duration),this.L[h]={s:g,f:p,g:_}};this.engOut=e.createBiquadFilter(),this.engOut.type="lowpass",this.engOut.frequency.value=6e3,this.engOut.connect(this.bus.engine),c("idle",l(1100,0),"lowpass",900,.5,this.engOut),c("load",l(2100,1),"lowpass",1500,.6,this.engOut),c("intake",this.noise,"bandpass",500,1.2,this.engOut),c("turbo",this.noise,"bandpass",5200,24,this.engOut),c("grit",this.grit,"lowpass",5e3,.4,this.ground),c("rumble",this.brown,"lowpass",160,.6,this.ground),c("grass",this.noise,"bandpass",2600,.5,this.ground),c("mud",this.squelch,"lowpass",1300,.5,this.ground),c("wade",this.noise,"bandpass",900,.5,this.ground),c("skid",this.noise,"bandpass",1100,2.2,this.ground),c("wind",this.brown,"bandpass",420,.4,this.bus.environment),c("leaves",this.noise,"bandpass",3800,.5,this.cabin),c("air",this.noise,"lowpass",500,.3,this.bus.environment),c("rain",this.noise,"highpass",1500,.4,this.cabin),c("rain2",this.grit,"highpass",1800,.4,this.cabin),c("roof",this.grit,"bandpass",620,1.1,this.bus.environment),c("river",this.noise,"bandpass",640,.45,this.cabin),c("river2",this.squelch,"bandpass",1500,.8,this.cabin),c("cricket",this.cricket,"highpass",2e3,.3,this.cabin),c("squeak",this.brown,"bandpass",300,6,this.ground),this.ready=!0,this.setVol()}buf(t,e){let n=this.c.sampleRate,i=this.c.createBuffer(1,Math.max(1,Math.round(t*n)),n);return e(i.getChannelData(0),qs(t*1e3|7),n),i}setVol(t){if(Object.assign(this.vol,t),!this.ready)return;let e=this.c.currentTime;for(let n in this.bus)this.bus[n].gain.setTargetAtTime(this.vol[n]**1.6,e,.05);this.master.gain.setTargetAtTime(this.vol.master**1.6*(this.mute?0:1),e,.1)}silence(t){this.mute=t,this.setVol()}to(t,e,n,i){let r=this.L[t],a=this.c.currentTime;r.g.gain.setTargetAtTime(e,a,.06),n&&r.f.frequency.setTargetAtTime(n,a,.08),i&&r.s.playbackRate.setTargetAtTime(i,a,.04)}update(t,e){if(!this.ready)return;let{ph:n}=e,i=Math.abs(n.speed),r=n.throttle,a=e.driving?1:0,o=n.rpm,l=a*(e.inside?.75:1),c=a&&r<.05&&o>1500?1:0;this.to("idle",l*(.5-.22*Ot(1200,3200,o))*(.75+r*.3),650+o*.22,o/1100),this.to("load",l*(r*.55+c*.16)*Ot(600,1800,o),800+r*2200+o*.35,o/2100),this.to("intake",l*r*.08*Ot(1e3,3600,o),300+o*.18),this.to("turbo",l*r*.1*Ot(1700,3400,o),3200+o*1.1),this.engOut.frequency.setTargetAtTime(e.inside?1500:7e3,this.c.currentTime,.1);let h=0,d=0,u=0,f=0,m=0,x=0;for(let S of n.wheels)if(S.on){let y=S.surf,M=Math.min(1,Math.abs(S.om)*.43/16),v=ct(Math.hypot(S.slip,S.lat)/5-.12);y.kind===1?d+=M:y.kind===2?u+=M+v*.7:(h+=M*(y.kind===5?.3:1)+v*.5,y.kind>2&&(x+=M)),f+=M*(y.puddle*.5),m+=v*(y.kind===2?.2:1)}n.depth>.12&&(f+=Math.min(4,i*.5)*ct(n.depth*2.4));let g=a/4,p=n.env.wet;this.to("grit",g*h*.75*(1-p*.4),2600+i*160,.7+i*.022),this.to("rumble",g*(h+x*1.4+d*.6+u*.5)*1.4,90+i*7,.8+i*.02),this.to("grass",g*d*.16,1900+i*60),this.to("mud",g*u*1.05,900+i*50,.75+i*.04),this.to("wade",g*f*.34,620+i*55),this.to("skid",g*m*.16,800+i*14);let _=n.wheels.reduce((S,y)=>S+Math.abs(y.c-y.pc),0)*240;this.sq=Ve(this.sq??0,_,12,t),this.to("squeak",a*ct(this.sq*.05)*.5,240+this.sq*30);let b=e.inside?2600:17e3;if(this.cabin.frequency.setTargetAtTime(b,this.c.currentTime,.15),this.to("air",a*Ot(6,34,i)*.3,260+i*26),this.gust=Ve(this.gust??.5,.5+.5*Math.sin(this.c.currentTime*.23)*Math.sin(this.c.currentTime*.11+2),1,t),this.to("wind",e.wind*(.25+this.gust*.5)*(1+e.high*.8),260+this.gust*320),this.to("leaves",e.wind*(.02+this.gust*.045)*e.forest),this.to("rain",e.rain**1.2*.17,gt(2600,1100,e.rain)),this.to("rain2",e.rain*.34,0,.8+e.rain*.5),this.to("roof",e.inside?e.rain*.9:e.rain*.08),this.to("river",e.river**1.6*.34*(1+n.env.rise),520+n.env.rise*260),this.to("river2",e.river**2*.4),this.to("cricket",e.night*(1-e.rain)*.1),(this.birdT-=t)<0){let S=(1-e.night)*(1-e.rain)*(1-e.overcast*.5);this.birdT=gt(4.5,.7,S*(e.morning>.2?1:.6))*(.4+Math.random()*1.4),Math.random()<S*e.forest+.1*S?this.bird():e.night>.7&&e.rain<.1&&Math.random()<.12&&this.owl()}this.music(t,e.night)}tone(t,e,n,i,r,a,o,l=0){let c=this.c,h=c.createOscillator(),d=c.createGain(),u=c.createStereoPanner?.();h.type=a,h.frequency.setValueAtTime(t,n),h.frequency.exponentialRampToValueAtTime(Math.max(20,e),n+i),d.gain.setValueAtTime(0,n),d.gain.linearRampToValueAtTime(r,n+Math.min(.012,i*.3)),d.gain.exponentialRampToValueAtTime(1e-4,n+i),h.connect(d),u?(u.pan.value=l,d.connect(u),u.connect(o),o!==this.master&&u.connect(this.verb)):d.connect(o),h.start(n),h.stop(n+i+.02)}bird(){let t=this.c.currentTime+.02,e=Math.random()*5|0,n=Math.random()*1.8-.9,i=.012+Math.random()*.035,r=2300+Math.random()*2400,a=(o,l,c,h,d=1)=>this.tone(o,l,t+c,h,i*d,"sine",this.cabin,n);if(e===0)for(let o=0;o<4+Math.random()*4;o++)a(r*1.25,r*.82,o*.13,.075);else if(e===1)a(r,r*1.08,0,.28),a(r*.8,r*.79,.33,.42);else if(e===2)for(let o=0;o<13;o++)a(r*(1+o*.012),r*1.35,o*.052,.034,.7);else if(e===3)a(r*.7,r*1.2,0,.12),a(r*1.2,r*.9,.14,.1),a(r,r*1.4,.28,.08),a(r*1.4,r*1.1,.38,.18);else for(let o=0;o<3;o++)a(620,540,o*.42+(o===2?.12:0),.3,1.2)}owl(){let t=this.c.currentTime,e=Math.random()*1.6-.8;for(let[n,i]of[[0,.22],[.4,.16],[.62,.55]])this.tone(392,345,t+n,i,.035,"sine",this.cabin,e)}burst(t,e,n,i,r,a){if(!this.ready)return;let o=this.c,l=o.currentTime,c=o.createBufferSource(),h=o.createBiquadFilter(),d=o.createGain();return c.buffer=this.noise,h.type=r,h.frequency.setValueAtTime(e,l),h.frequency.exponentialRampToValueAtTime(Math.max(40,e*.3),l+t),h.Q.value=n,d.gain.setValueAtTime(i,l),d.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(h),h.connect(d),d.connect(a),c.start(l,Math.random()*2,t+.05),d}impact(t){if(!this.ready||this.c.currentTime<this.thud)return;this.thud=this.c.currentTime+.12;let e=ct(t/9);if(this.tone(95+40*e,38,this.c.currentTime,.16+e*.2,.5*e+.1,"sine",this.ground),this.burst(.12+e*.3,900+2400*e,.7,.12+.5*e,"lowpass",this.ground),e>.35)for(let n of[310,487,760])this.tone(n,n*.97,this.c.currentTime,.22*e+.05,.06*e,"triangle",this.ground)}splash(t){this.burst(.5+t*.7,2600,.4,.15+.35*t,"lowpass",this.ground)}thunder(t=1){if(!this.ready)return;this.burst(4.5,260,.3,.9*t,"lowpass",this.bus.environment)?.connect(this.verb)}ui(t=0){if(!this.ready)return;let e=this.c.currentTime;this.tone([520,660,380][t],[500,880,300][t],e,.07,.06,"triangle",this.master)}chime(t=1){if(!this.ready)return;let e=this.c.currentTime;[523.3,659.3,784,1046.5].slice(0,t+1).forEach((n,i)=>this.tone(n,n,e+i*.09,.5,.09,"triangle",this.master))}switch(){this.burst(.03,2400,2,.12,"bandpass",this.bus.engine)}music(t,e){if((this.musT-=t)>0||this.vol.music<.01)return;this.musT=9;let n=this.c,i=n.currentTime+.1,r=[[0,7,14,16],[-4,3,10,15],[5,12,16,19],[-2,5,9,14],[0,7,12,19],[-7,5,9,12]];this.ch=((this.ch??-1)+1)%r.length;let a=e>.5?110:130.8,o=r[this.ch];o.forEach((l,c)=>{for(let h of[-3,3]){let d=n.createOscillator(),u=n.createBiquadFilter(),f=n.createGain();d.type="sawtooth",d.frequency.value=a*2**(l/12),d.detune.value=h+c,u.type="lowpass",u.frequency.setValueAtTime(240,i),u.frequency.linearRampToValueAtTime(620,i+4),u.frequency.linearRampToValueAtTime(260,i+10.5),f.gain.setValueAtTime(0,i),f.gain.linearRampToValueAtTime(.028,i+3.2),f.gain.linearRampToValueAtTime(0,i+11),d.connect(u),u.connect(f),f.connect(this.bus.music),f.connect(this.mverb),d.start(i),d.stop(i+11.2)}});for(let l=0;l<5;l++)if(Math.random()<.7){let c=o[Math.random()*4|0]+12+(Math.random()<.3?12:0),h=i+l*1.6+Math.random()*.3,d=n.createOscillator(),u=n.createGain();d.type="triangle",d.frequency.value=a*2**(c/12),u.gain.setValueAtTime(0,h),u.gain.linearRampToValueAtTime(.05,h+.01),u.gain.exponentialRampToValueAtTime(2e-4,h+2.6),d.connect(u),u.connect(this.bus.music),u.connect(this.mverb),d.start(h),d.stop(h+2.7)}}};function Ly(s){for(let e=0;e<4e3;e++){let n=e/4e3;s[s.length-4e3+e]=s[s.length-4e3+e]*(1-n)+s[e]*n}}var Qs={low:{preset:0,scale:.7,shadows:1,textures:0,reflections:0,bloom:!1,bloomAmount:.8,fog:0,rain:.3,grade:!0,aa:0,vegetation:0,grain:!1,particles:250},medium:{preset:1,scale:.9,shadows:2,textures:1,reflections:1,bloom:!0,bloomAmount:.8,fog:1,rain:.6,grade:!0,aa:2,vegetation:1,grain:!1,particles:600},high:{preset:2,scale:1,shadows:3,textures:2,reflections:2,bloom:!0,bloomAmount:1,fog:2,rain:1,grade:!0,aa:4,vegetation:2,grain:!1,particles:1200}};function qp(s){let t=matchMedia("(pointer: coarse)").matches,e=s.getContext(),n=e.getExtension("WEBGL_debug_renderer_info"),i=String(e.getParameter(n?n.UNMASKED_RENDERER_WEBGL:e.RENDERER)).toLowerCase();return t||/mali|adreno|powervr|swiftshader|llvmpipe|software|basic render/.test(i)||(navigator.deviceMemory??8)<4||(navigator.hardwareConcurrency??8)<4?"low":/rtx|radeon rx|apple m[2-9]|geforce gtx 1[06]|arc\(tm\) a/.test(i)?"high":"medium"}var Qc=class{constructor(){this.k=1,this.ms=16,this.t=0,this.on=!0,this.fps=60}update(t,e){if(t>250)return this.k;if(this.ms+=(t-this.ms)*.05,this.fps=1e3/this.ms,!this.on)return this.k=1;let n=e?30:24;return(this.t+=t)>1400&&(this.t=0,this.ms>n*1.12&&this.k>.55?this.k=ct(this.k-.1,.55,1):this.ms<n*.72&&this.k<1&&(this.k=ct(this.k+.05,.55,1))),this.k}};var qe=s=>document.querySelector(s),Pe=(s,t,e)=>{let n=document.createElement(s);return t&&(n.className=t),e!==void 0&&(n.innerHTML=e),n},js=s=>`${Math.floor(s/60)}:${(s%60).toFixed(1).padStart(4,"0")}`,jc=s=>s<1e3?`${Math.round(s)} m`:`${(s/1e3).toFixed(1)} km`,Yp={graphics:"Graphics",audio:"Audio",weather:"Weather",time:"Time",controls:"Controls",map:"Map"},th=class{constructor(t){this.g=t,this.d={dial:qe("#dial canvas").getContext("2d"),map:qe("#map").getContext("2d"),comp:qe("#compass canvas").getContext("2d"),kmh:qe("#kmh"),gear:qe("#gear"),zone:qe("#zone"),odo:qe("#odo"),surf:qe("#surf"),lamp:qe("#lamp"),cond:qe("#cond"),condI:qe("#cond i"),trial:qe("#trial"),tt:qe("#trialTime"),ti:qe("#trialInfo"),toast:qe("#toast"),hint:qe("#hint")},this.last={},this.v=0,this.t=0,this.tq=[],document.addEventListener("click",e=>{let n=e.target.closest("[data-act]");if(!n)return;let[i,r]=n.dataset.act.split(":");t.audio.ui(i==="start"||i==="resume"?1:i==="close"?2:0),i==="tab"?this.open(r):i==="close"?this.close():i==="dismissRotate"?document.body.classList.add("upright"):t[i](),n.blur()})}mode(t){let e=document.body.classList;for(let i of["menu","paused","playing"])e.toggle(i,i===t);t==="playing"&&this.close();let n=this.g.save;t==="menu"&&(qe("#menuBest").textContent=n.best>50?`Longest drive ${jc(n.best)}. Places found ${n.places.length} of ${ii.length}.`:""),t==="paused"&&(qe("#pauseInfo").textContent=`This drive ${jc(this.g.dist)}. Longest ${jc(Math.max(n.best,this.g.dist))}.`)}loading(t,e){qe("#loadBar").style.width=`${t*100}%`,e&&(qe("#loadText").textContent=e)}text(t,e){this.last[t]!==e&&(this.last[t]=e,this.d[t].textContent=e)}toast(t,e="",n=2600){this.tq.push([t,e,n]),this.tq.length>3&&this.tq.shift(),this.tt||this.pump()}pump(){let t=this.tq.shift();if(!t){this.tt=0;return}let e=this.d.toast;e.replaceChildren(Pe("b","",""),Pe("span")),e.firstChild.textContent=t[0],e.lastChild.textContent=t[1],e.classList.add("on"),this.tt=setTimeout(()=>{e.classList.remove("on"),this.tt=setTimeout(()=>this.pump(),380)},t[2])}hint(t){this.h!==t&&(this.h=t,t&&(this.d.hint.textContent=t),this.d.hint.classList.toggle("on",!!t))}open(t){let e=document.body.classList.contains("paused");this.tab=t,document.body.classList.add("panel");let n=qe(".tabs");n.replaceChildren();for(let r of Object.keys(Yp)){if(r==="map"&&!e)continue;let a=Pe("button","",Yp[r]);a.setAttribute("role","tab"),a.setAttribute("aria-selected",r===t),a.onclick=()=>{this.g.audio.ui(),this.open(r)},n.append(a)}let i=qe("#panel .body");i.replaceChildren(),this[`_${t}`](i),i.scrollTop=0,document.querySelectorAll("nav [data-act^=tab]").forEach(r=>r.classList.toggle("on",r.dataset.act===`tab:${t}`))}close(){document.body.classList.remove("panel"),document.querySelectorAll("nav .on").forEach(t=>t.classList.remove("on"))}seg(t,e,n,i,r,a){let o=Pe("div","row"),l=Pe("div","seg");o.append(Pe("span","",e+(a?`<small>${a}</small>`:"")),l);for(let[c,h]of n){let d=Pe("button",c===i?"on":"",h);d.setAttribute("aria-pressed",c===i),d.onclick=()=>{l.querySelectorAll("button").forEach(u=>{u.classList.toggle("on",u===d),u.setAttribute("aria-pressed",u===d)}),this.g.audio.ui(),r(c)},l.append(d)}return t.append(o),o}slide(t,e,n,i,r=1){let a=Pe("label","row"),o=Pe("input");o.type="range",o.min=0,o.max=100,o.value=n/r*100,o.setAttribute("aria-label",e);let l=()=>o.style.setProperty("--v",`${o.value}%`);l(),o.oninput=()=>{l(),i(o.value/100*r)},a.append(Pe("span","",e),o),t.append(a)}_graphics(t){let e=this.g,n=e.save.gfx,i=[[!1,"Off"],[!0,"On"]],r=o=>l=>{n[o]=l,e.save.preset="custom",e.applyGraphics(),a.querySelectorAll("button").forEach(c=>c.classList.remove("on"))},a=this.seg(t,"Preset",[["low","Low"],["medium","Medium"],["high","High"]],e.save.preset,o=>{e.save.preset=o,e.save.gfx={...Qs[o]},e.applyGraphics(),this.open("graphics")});this.seg(t,"Render resolution",[[.5,"50%"],[.7,"70%"],[.9,"90%"],[1,"100%"]],n.scale,r("scale")),this.seg(t,"Adaptive resolution",i,e.save.adaptive,o=>{e.save.adaptive=o,e.applyGraphics()},"Drops resolution when frames run late"),this.seg(t,"Shadows",[[0,"Off"],[1,"Low"],[2,"Medium"],[3,"High"]],n.shadows,r("shadows")),this.seg(t,"Textures",[[0,"Low"],[1,"Medium"],[2,"High"]],n.textures,r("textures")),this.seg(t,"Vegetation",[[0,"Low"],[1,"Medium"],[2,"High"]],n.vegetation,r("vegetation")),this.seg(t,"Planar reflections",[[0,"Off"],[1,"Limited"],[2,"Enhanced"]],n.reflections,r("reflections")),this.seg(t,"Fog",[[0,"Basic"],[1,"Layered"],[2,"Volumetric"]],n.fog,r("fog")),this.seg(t,"Rain density",[[.3,"Low"],[.6,"Medium"],[1,"High"]],n.rain,r("rain")),this.seg(t,"Bloom",i,n.bloom,r("bloom")),this.slide(t,"Bloom intensity",n.bloomAmount,r("bloomAmount"),2),this.seg(t,"Color grading",i,n.grade,r("grade")),this.seg(t,"Film grain",i,n.grain,r("grain")),this.seg(t,"Anti-aliasing",[[0,"Off"],[2,"2x"],[4,"4x"]],n.aa,r("aa"))}_audio(t){let e=this.g;for(let[n,i]of[["master","Master"],["engine","Engine"],["environment","Environment"],["music","Music"]])this.slide(t,i,e.save.vol[n],r=>{e.save.vol[n]=r,e.audio.start().then(()=>e.audio.setVol(e.save.vol)),e.store()})}_weather(t){let e=this.g,n=e.weather;t.append(Pe("p","note","Rain soaks the trails, deepens the mud and raises the river. Sun dries them out again.")),this.seg(t,"Weather",[["auto","Automatic"],["sunny","Sunny"],["cloudy","Cloudy"],["rainy","Rainy"],["foggy","Foggy"]],n.mode,r=>{n.set(r),e.save.weather=r,e.store()}),this.seg(t,"Rain intensity",[["light","Light"],["moderate","Moderate"],["heavy","Heavy"]],e.save.intensity,r=>{n.intensity=r,e.save.intensity=r,e.store()});let i=Pe("div","list");i.append(Pe("b","","Ground now"),Pe("i","",n.water<.25?"Dry":n.water<.55?"Damp":n.water<.8?"Wet":"Soaked"),Pe("b","","River"),Pe("i","",`${n.rise<.02?"Normal":"+"+Math.round(n.rise*100)+" cm"}`)),t.append(i)}_time(t){let e=this.g,n=e.sky;this.seg(t,"Time of day",[["auto","Automatic cycle"],["pause","Pause time"],["sunrise","Sunrise"],["day","Daytime"],["sunset","Sunset"],["night","Nighttime"]],n.mode,i=>{n.setMode(i),e.save.time=i,e.store()}),t.append(Pe("p","note",`It is ${String(n.hour|0).padStart(2,"0")}:${String(n.hour%1*60|0).padStart(2,"0")} in the forest. The automatic cycle runs a full day in 18 minutes.`))}_controls(t){let e=this.g;this.slide(t,"Camera sensitivity",e.save.sens,r=>{e.save.sens=r,e.rig.sens=r,e.store()},2),this.seg(t,"Headlights",[["auto","Automatic"],["manual","Manual"]],e.save.lamps,r=>{e.save.lamps=r,e.store()},"Automatic switches them on in the dark"),this.seg(t,"Touch buttons",[[!0,"Show"],[!1,"Hide"]],document.body.classList.contains("touch"),r=>document.body.classList.toggle("touch",r));let n=[["W \u2191","Accelerate"],["S \u2193","Brake, then reverse"],["A \u2190","Steer left"],["D \u2192","Steer right"],["Space","Handbrake"],["C","Change camera"],["H","Headlights"],["R","Reset to the trail"],["M","Map"],["Esc","Pause"]],i=Pe("div","keys");for(let[r,a]of n)i.append(Pe("span","",r.split(" ").map(o=>`<kbd>${o}</kbd>`).join("")),Pe("span","",a));t.append(i,Pe("p","note","Drag the view to look around. Gamepads work too: triggers for pedals, left stick to steer."))}_map(t){let e=Pe("canvas","bigmap");e.width=e.height=900,t.append(e);let n=e.getContext("2d"),i=900/Cn,r=(d,u)=>[(d+pe)*i,(u+pe)*i],a=this.g;n.drawImage(this.base,0,0,900,900),n.font='700 24px "Saira Condensed",sans-serif',n.textAlign="center",n.lineWidth=5,n.strokeStyle="rgba(8,11,9,.85)",n.lineJoin="round";for(let d of ii){let[u,f]=r(d.x,d.z),m=a.save.places.includes(d.id);n.fillStyle=m?"#f1ead8":"rgba(241,234,216,.4)",n.beginPath(),n.arc(u,f,7,0,7),n.stroke(),n.fill();let x=m?d.name:"?";n.strokeText(x,u,f-14),n.fillText(x,u,f-14)}for(let d of a.trials){let[u,f]=r(...d.start);n.fillStyle="#f0a03c",n.fillRect(u-7,f-7,14,14),n.strokeText(d.name,u,f+32),n.fillText(d.name,u,f+32)}let[o,l]=r(a.ph.pos.x,a.ph.pos.z),c=a.ph.Z;n.save(),n.translate(o,l),n.rotate(Math.atan2(c.x,-c.z)),n.fillStyle="#ff6a35",n.beginPath(),n.moveTo(0,-17),n.lineTo(11,12),n.lineTo(0,6),n.lineTo(-11,12),n.fill(),n.restore();let h=Pe("div","list");for(let d of a.trials){let u=a.save.trials[d.id];h.append(Pe("b","",d.name),Pe("i","",u?`Best ${js(u)}, ${a.medal(d,u)}`:`Gold ${js(d.gold)}`))}t.append(h,Pe("p","note","Drive under a trail gate to start its optional time challenge. Stop at the Ranger Cabin or Meadow Camp to repair."))}makeMap(){let e=this.base=document.createElement("canvas");e.width=e.height=512;let n=e.getContext("2d"),i=n.createImageData(512,512),r=Lt/512;for(let l=0;l<512;l++)for(let c=0;c<512;c++){let h=(l*r|0)*Lt+(c*r|0),d=h*4,u=1+(Ni[d]-127)*.011+(Ni[d+1]-127)*.008,f=Fe[h]/130,m=[30+f*70,46+f*56,32+f*52],x=Sn[d+2]/255*(1-Sn[d]/255);m[0]+=x*34,m[1]+=x*38,qn[d+1]>110&&(m=[66,46,28]),Sn[d+1]>190&&(m=[58,92,104]);let g=(l*512+c)*4;i.data.set([m[0]*u,m[1]*u,m[2]*u,255],g)}n.putImageData(i,0,0);let a=512/Cn,o=(l,c,h,d)=>{n.strokeStyle=h,n.lineWidth=c,n.lineJoin=n.lineCap="round",n.beginPath(),l.forEach((u,f)=>n[f?"lineTo":"moveTo"]((u[0]+pe)*a,(u[1]+pe)*a)),d&&n.closePath(),n.stroke()};o(Mn,6,"#4f8794");for(let l of[...vi].reverse())o(l.path,l.id==="loop"?3.4:2.4,l.id==="loop"?"#e8d5ab":"#c4ae82",l.closed)}update(t,e){let{ph:n}=this.g,i=Math.abs(n.speed)*3.6;if(this.v=Ve(this.v,i,9,t),(this.t-=t)>0)return;this.t=1/30,this.text("kmh",String(Math.round(this.v))),this.text("gear",n.gearName),this.text("zone",e.zone),this.text("odo",`${jc(this.g.dist)}  ${e.clock}`),this.text("surf",e.surf),this.d.lamp.classList.toggle("on",e.lamps);let r=Math.round(n.condition);this.last.c!==r&&(this.last.c=r,this.d.condI.style.width=`${r}%`,this.d.cond.classList.toggle("low",r<35));let a=e.trial;this.d.trial.classList.toggle("on",!!a),a&&(this.text("tt",js(a.t)),this.text("ti",`Checkpoint ${a.i} of ${a.n}`));let o=this.d.dial,l=Math.PI*.75,c=Math.PI*2.25,h=y=>l+(c-l)*ct(y/140);o.clearRect(0,0,520,520),o.fillStyle="rgba(11,15,13,.5)",o.beginPath(),o.arc(260,260,236,0,7),o.fill(),o.lineCap="butt";for(let y=0;y<=140;y+=5){let M=h(y),v=y%20===0;o.strokeStyle=y<=this.v?"#f0a03c":"rgba(241,234,216,.55)",o.lineWidth=v?7:3,o.beginPath(),o.moveTo(260+Math.cos(M)*224,260+Math.sin(M)*224),o.lineTo(260+Math.cos(M)*(v?192:206),260+Math.sin(M)*(v?192:206)),o.stroke()}o.strokeStyle="rgba(241,234,216,.16)",o.lineWidth=7,o.beginPath(),o.arc(260,260,174,l,c),o.stroke();let d=ct((n.rpm-600)/3900);o.strokeStyle=d>.92?"#e2563a":"#f1ead8",o.beginPath(),o.arc(260,260,174,l,l+(c-l)*d),o.stroke();let u=h(this.v);o.strokeStyle="#ff6a35",o.lineWidth=9,o.beginPath(),o.moveTo(260+Math.cos(u)*168,260+Math.sin(u)*168),o.lineTo(260+Math.cos(u)*228,260+Math.sin(u)*228),o.stroke();let f=e.heading,m=this.d.map,x=160,g=1.05;m.clearRect(0,0,320,320),m.save(),m.beginPath(),m.arc(x,x,x-5,0,7),m.clip(),m.fillStyle="#1d2a1e",m.fillRect(0,0,320,320),m.translate(x,x+34),m.rotate(-f),m.scale(g*Cn/512*.62,g*Cn/512*.62);let p=512/Cn;m.drawImage(this.base,-(n.pos.x+pe)*p,-(n.pos.z+pe)*p);let _=(y,M,v,w,P)=>{let R=(y-n.pos.x)*p,I=(M-n.pos.z)*p;Math.hypot(R,I)>90||(m.fillStyle=v,m.strokeStyle="#0b0f0d",m.lineWidth=1.2,m.beginPath(),P?m.rect(R-w,I-w,w*2,w*2):m.arc(R,I,w,0,7),m.fill(),m.stroke())};for(let y of ii)_(y.x,y.z,this.g.save.places.includes(y.id)?"#f1ead8":"rgba(241,234,216,.45)",3.4);if(a)_(...a.next,"#ff6a35",4.4);else for(let y of this.g.trials)_(...y.start,"#f0a03c",3.2,!0);m.restore(),m.fillStyle="#ff6a35",m.strokeStyle="#0b0f0d",m.lineWidth=3,m.beginPath(),m.moveTo(x,x+14),m.lineTo(x+13,x+48),m.lineTo(x,x+40),m.lineTo(x-13,x+48),m.closePath(),m.stroke(),m.fill(),m.strokeStyle="rgba(241,234,216,.7)",m.lineWidth=4,m.beginPath(),m.arc(x,x,x-4,0,7),m.stroke();let b=this.d.comp,S=Xn(f*57.2958,360);b.clearRect(0,0,560,60),b.textAlign="center";for(let y=Math.ceil((S-62)/15)*15;y<=S+62;y+=15){let M=280+(y-S)*4.4,v=Xn(y,360),w={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"}[v];b.globalAlpha=ct(1.25-Math.abs(y-S)/62),b.fillStyle=v===0?"#ff6a35":"#f1ead8",w?(b.font=`700 ${w.length>1?24:34}px "Saira Condensed",sans-serif`,b.fillText(w,M,40)):b.fillRect(M-1.5,20,3,14)}b.globalAlpha=1,b.fillStyle="#f0a03c",b.beginPath(),b.moveTo(270,60),b.lineTo(290,60),b.lineTo(280,49),b.fill()}};var Zp="forest-drive-1",Dy=()=>{try{return JSON.parse(localStorage.getItem(Zp))??{}}catch{return{}}},eh=class{constructor(t){this.canvas=t,this.renderer=new gc({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1});let e=this.renderer;e.shadowMap.enabled=!0,e.shadowMap.type=ks,e.shadowMap.autoUpdate=!1,e.toneMapping=Nn,e.info.autoReset=!1,e.setClearColor(0,1);let n=Dy(),i=qp(e);this.save={preset:i,gfx:{...Qs[i]},adaptive:!0,vol:{master:.8,engine:.8,environment:.8,music:.45},weather:"auto",intensity:"moderate",time:"auto",sens:1,lamps:"auto",best:0,places:[],trials:{},...n},Qs[this.save.preset]?this.save.gfx={...Qs[this.save.preset]}:this.save.gfx={...Qs[i],...this.save.gfx},this.audio=new Kc,this.ui=new th(this),this.gov=new Qc,this.state="loading",this.dist=0,this.lamps=!1,this.trials=[],this.frame=0,this.fade=1,this.touch=matchMedia("(pointer: coarse)").matches,document.body.classList.toggle("touch",this.touch),addEventListener("touchstart",()=>{this.touch||(this.touch=!0,document.body.classList.add("touch"))},{passive:!0,once:!0})}store(){try{localStorage.setItem(Zp,JSON.stringify(this.save))}catch{}}async init(){let t=(i,r)=>this.ui.loading(i,r),e=this.scene=new di;await document.fonts?.load('700 40px "Saira Condensed"').catch(()=>{}),t(.02,"Unpacking the forest"),await wp(i=>t(.02+i*.23)),t(.25,"Raising the hills"),await Fu(i=>t(.25+i*.3)),t(.56,"Planting trees"),await Un(),await Rp(i=>t(.56+i*.2)),bp(),t(.78,"Laying trails"),await Un(),this.sky=new Lc(e,this.renderer),this.weather=new Uc,this.terrain=new Tc(e,ln),this.water=new Fc(e),this.reflect=new Oc(this.renderer),await Un(),this.built=new Ic(e),t(.84,"Growing undergrowth"),await Un(),this.forest=new Cc(e,this.renderer),t(.9,"Checking tyre pressures"),await Un(),this.car=Np(),e.add(this.car.root),this.beams=Vp(this.car.body),this.ph=new Hc(Pc),this.dirt=new kc,this.parts=new Wc(e),this.tracks=new Xc(e),this.air=new qc(e),this.post=new Zc(this.renderer),this.rig=new $c(innerWidth/innerHeight),this.rig.sens=this.save.sens,this.makeTrials(),this.ui.makeMap();let n={pause:()=>this.togglePause(),camera:()=>{let i=this.rig.next();this.ui.toast(i,"",700),this.audio.ui()},reset:()=>this.reset(),lights:()=>this.toggleLights(),map:()=>{this.state==="playing"&&(this.pause(),this.ui.open("map"))}};this.controls=new Jc(n),Wp(document.getElementById("touch"),this.controls,n),Xp(this.canvas,this.rig,()=>this.state==="playing"),this.pos=new L,this.quat=new We,this.sun2=new ot,this.tmp=new L,this.audio.vol={...this.save.vol},this.weather.intensity=this.save.intensity,this.weather.set(this.save.weather),this.save.weather!=="auto"&&this.weather.settle(this.save.weather,this.save.weather==="rainy"?.8:.12),this.sky.setMode(this.save.time),Dc[this.save.time]&&(this.sky.hour=Dc[this.save.time]),this.applyGraphics(),this.spawn(),addEventListener("resize",()=>this.size()),document.addEventListener("visibilitychange",()=>{document.hidden?(this.state==="playing"&&this.pause(),this.audio.silence(!0)):this.audio.silence(this.state==="paused")}),t(.95,"Letting the light in"),await Un(),this.state="menu",this.tick(1/60),this.renderer.compile(e,this.rig.cam),this.tick(1/60),t(1),document.body.classList.remove("loading"),this.ui.mode("menu"),this.renderer.info.reset()}applyGraphics(){let t=this.save.gfx;this.terrain.setQuality(t),this.forest.setQuality(t),this.sky.setQuality(t),this.reflect.setQuality(t.reflections),this.parts.setQuality(t.particles),this.air.setQuality(t.rain),Wt.uFogQ.value=t.fog,this.gov.on=this.save.adaptive,this.post.setQuality({bloom:t.bloom,bloomAmount:t.bloomAmount,rays:t.fog===2,aa:t.aa,grade:t.grade,grain:t.grain}),this.beamsOn=t.fog===1,this.shadowEvery=[1,2,2,1][t.shadows],this.w=0,this.size(),this.store(),this.forest.last.set(1e9,0,0),this.shadowDirty=!0}size(){let t=Math.min(devicePixelRatio||1,this.touch?1.5:2),e=this.save.gfx.scale*this.gov.k*t,n=innerWidth,i=innerHeight,r=Math.max(320,Math.round(n*e/8)*8),a=Math.max(180,Math.round(i*e/8)*8);r===this.w&&a===this.hh||(this.w=r,this.hh=a,this.renderer.setPixelRatio(1),this.renderer.setSize(r,a,!1),this.post.resize(r,a),this.rig.cam.aspect=n/i,this.rig.cam.updateProjectionMatrix())}spawn(){let t=vi[0].path,e=14,n=t[e],i=t[e+1];this.ph.place(n[0],n[1],Math.atan2(i[0]-n[0],i[1]-n[1])),this.ph.condition=100,this.dist=0,this.dirt.v=.12,this.tracks.clear(),this.trial=null,this.rig.jump(),this.car.lights(!1,!1,!1,0,1),this.lastSafe=null}start(){this.audio.start().then(()=>{this.audio.setVol(this.save.vol),this.audio.silence(!1)}),this.touch&&document.documentElement.requestFullscreen?.().then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{}),this.fade=1,this.spawn(),this.state="playing",this.controls.active=!0,this.controls.clear(),this.ui.mode("playing"),this.ui.toast("Free drive",this.touch?"Go anywhere. Trail gates start optional challenges.":"WASD or arrows to drive. Go anywhere.",3400)}pause(){this.state==="playing"&&(this.state="paused",this.controls.active=!1,this.controls.clear(),this.audio.silence(!0),this.bank(),this.ui.mode("paused"))}resume(){this.state==="paused"&&(this.state="playing",this.controls.active=!0,this.controls.clear(),this.audio.silence(!1),this.audio.start(),this.ui.mode("playing"))}togglePause(){this.state==="playing"?this.pause():this.state==="paused"?document.body.classList.contains("panel")?this.ui.close():this.resume():this.state==="menu"&&this.ui.close()}restart(){this.bank(),this.fade=1,this.spawn(),this.state="paused",this.resume(),this.ui.toast("New drive","",1500)}quit(){this.bank(),this.ui.close(),this.fade=1,this.spawn(),this.state="menu",this.controls.active=!1,this.audio.silence(!1),this.ui.mode("menu")}bank(){this.dist>this.save.best&&(this.save.best=Math.round(this.dist)),this.store()}toggleLights(){this.lamps=!this.lampsNow,this.manual=1,this.audio.switch(),this.lampHour=this.sky.night>.5}reset(){if(this.state!=="playing")return;let t=this.ph.pos,e=1e9,n=null,i=this.trial;if(i){let r=i.def.pts[Math.max(0,i.i-1)];n=[r.x,r.z,r.yaw]}else for(let r of vi)for(let a=0;a<r.path.length-1;a+=2){let o=r.path[a],l=(o[0]-t.x)**2+(o[1]-t.z)**2;if(l<e&&xi(o[0],o[1],this.rv??={}).d>this.rv.w+7){e=l;let c=r.path[a+1],h=Math.atan2(c[0]-o[0],c[1]-o[1]),d=this.ph.Z;n=[o[0],o[1],d.x*Math.sin(h)+d.z*Math.cos(h)<0?h+Math.PI:h]}}this.ph.place(...n),this.fade=.9,this.rig.jump(),this.flip=0,this.audio.ui(2)}makeTrials(){let t=[["ridge","Ridge Climb",14,-8,58],["bog","Mud Run",14,-12,66],["ford","River Loop",14,-14,74]];this.trials=t.map(([r,a,o,l,c])=>{let h=vi.find(g=>g.id===r),d=h.path.length,u=o,f=d-1+l,m=Math.round((f-u)/45),x=[];for(let g=0;g<=m;g++){let p=Math.round(u+(f-u)*g/m),_=h.path[p],b=h.path[p+1];x.push({x:_[0],z:_[1],yaw:Math.atan2(b[0]-_[0],b[1]-_[1])})}return this.built.gate(x[0].x,x[0].z,x[0].yaw,a,h.hw),this.built.gate(x[m].x,x[m].z,x[m].yaw,"Finish",h.hw),{id:r,name:a,gold:c,silver:c*1.35,bronze:c*1.9,pts:x,start:[x[0].x,x[0].z],hw:h.hw}});let e=new Ce,n=new jt(new pi(.62,.07,10,40),new rs({color:new Zt(2.6,1.15,.22)})),i=r=>{let a=new jt(new Ln(.05,.05,2.6,8),this.built.white);a.position.set(r,1.2,0),a.castShadow=!0;let o=new jt(new Ln(.054,.054,.5,8),this.built.red);return o.position.set(r,2,0),e.add(a,o),[a,o]};n.position.y=3.1,n.name="ring",e.add(n),this.poles=[i(3),i(-3)],e.visible=!1,this.marker=e,this.scene.add(e)}medal(t,e){return e<=t.gold?"gold":e<=t.silver?"silver":e<=t.bronze?"bronze":"finished"}challenge(t){let e=this.ph.pos,n=this.trial;if(!n){this.marker.visible=!1;for(let c of this.trials){let h=c.pts[0],d=e.x-h.x,u=e.z-h.z,f=d*Math.sin(h.yaw)+u*Math.cos(h.yaw),m=Math.abs(d*Math.cos(h.yaw)-u*Math.sin(h.yaw)),x=c.f??0;c.f=f,m<c.hw+1&&x<0&&f>=0&&f<3&&this.ph.speed>1&&(this.trial={def:c,i:1,t:0},this.ui.toast(c.name,`Gold ${js(c.gold)}. Follow the rings.`),this.audio.chime(1))}return}n.t+=t;let i=n.def.pts[n.i],r=e.x-i.x,a=e.z-i.z,o=Math.hypot(r,a),l=this.marker;if(l.visible=n.i<n.def.pts.length-1,n.i!==n.shown){n.shown=n.i,l.position.set(i.x,ue(i.x,i.z),i.z),l.rotation.y=i.yaw;let c=n.def.hw+.5;this.poles.forEach((h,d)=>{let u=(d?-1:1)*c,f=ue(i.x+Math.cos(i.yaw)*u,i.z-Math.sin(i.yaw)*u)-l.position.y;h[0].position.set(u,1.2+f,0),h[1].position.set(u,2+f,0)})}if(l.children[0].rotation.y+=t*1.6,l.children[0].position.y=3.1+Math.sin(Wt.uTime.value*2.2)*.12,o<n.def.hw+2.6){if(n.i++,n.i>=n.def.pts.length){let c=Math.round(n.t*10)/10,h=this.save.trials[n.def.id],d=!h||c<h;d&&(this.save.trials[n.def.id]=c),this.store();let u=this.medal(n.def,c);this.ui.toast(`${js(c)}${u==="finished"?"":`, ${u}`}`,d?`New best on ${n.def.name}`:`Best ${js(h)}`,4200),this.audio.chime(3),this.trial=null}else this.audio.chime(0);return}(o>110||n.t>600)&&(this.ui.toast("Challenge left","Back to free driving.",1800),this.trial=null)}explore(t){let e=this.ph.pos,n=ii.find(i=>Math.hypot(i.x-e.x,i.z-e.z)<(i.camp?21:17));n&&!this.save.places.includes(n.id)&&(this.save.places.push(n.id),this.store(),this.ui.toast(n.name,`Found ${this.save.places.length} of ${ii.length} places`),this.audio.chime(2)),n?.camp&&Math.abs(this.ph.speed)<1&&this.ph.condition<100?(this.ph.condition=Math.min(100,this.ph.condition+t*16),this.repairing=!0,this.ph.condition===100&&this.ui.toast("Repaired","",1400)):this.repairing=!1,n?.camp&&Math.abs(this.ph.speed)<1&&(this.dirt.v=Math.max(.05,this.dirt.v-t*.06))}tick(t){let{ph:e,sky:n,weather:i,rig:r,car:a,save:o}=this,l=this.state==="playing",c=this.state!=="paused";this.frame++,c&&(Wt.uTime.value+=t);let h=c?t:0;i.update(h,n.hour),e.env.wet=i.wet,e.env.water=i.water,e.env.rise=i.rise;let d=this.controls.read(t);if(c){e.update(t,d);let x=e.wear();x>1.6?(this.audio.impact(x),r.kick(ct(x/14))):e.thump>.3&&(this.audio.impact(e.thump*2.2),r.kick(e.thump*.12))}e.shown(this.pos,this.quat),a.pose({...e,pos:this.pos,q:this.quat,comY:e.comY,wheels:e.wheels,steer:e.steer,speed:e.speed,rpm:e.rpm,gearName:e.gearName},t),Wt.uCar.value.copy(this.pos),l&&(this.dist+=Math.abs(e.speed)*t*(e.grounded?1:0)),this.state==="menu"?r.menu(t,this.pos):c&&r.update(t,e,this.pos,this.quat,a.eye);let u=r.cam;u.updateMatrixWorld(),Wt.uCam.value.copy(u.position);let f=r.view===2&&this.state!=="menu";f!==this.wasIn&&(this.wasIn=f,a.inside(f)),n.update(h,i,this.pos,o.gfx.preset===0?6:2.5),this.water.u.uZenith.value.copy(n.u.uZen.value),this.water.u.uCarV.value=e.depth>.1?ct(Math.abs(e.speed)/6):0,Wt.uFogBase.value=Ve(Wt.uFogBase.value||this.pos.y,this.pos.y-1.5,.5,t);let m=Math.max(n.night,i.kind==="foggy"&&i.mist>.015?.4:0,i.rain*.3);if(this.manual&&n.night>.5!==this.lampHour&&(this.manual=0),this.lampsNow=this.state==="menu"||o.lamps==="auto"&&!this.manual?m>.28:this.lamps,a.lights(this.lampsNow,e.brake>.05&&!(e.reverse&&e.brake<.05)||d.hand>.5&&l,e.reverse,Math.max(n.night,m*.6),t),this.beams.u.uA.value=this.beamsOn&&this.lampsNow&&!f?Math.min(.2,.018+Wt.uMist.value*3.4)*n.night:0,this.beams.visible=this.beams.u.uA.value>.002,Yu.uMud.value=this.dirt.update(h,e,i.rain),this.built.update(n.night),this.terrain.update(u),this.forest.update(u,this.pos),c&&(this.parts.wheels(t,e,[.45,.8,1.25][o.gfx.preset],i.rain),this.tracks.update(e),e.depth>.22&&Math.abs(e.speed)>2.5&&!this.wasWet&&(this.parts.splash(this.pos,e.v,e.level,26*[.5,1,1.6][o.gfx.preset]|0),this.audio.splash(ct(Math.abs(e.speed)/14))),this.wasWet=e.depth>.16),this.parts.flush(),this.air.update(i.rain,n.night,1-i.overcast,a.root.matrixWorld,e.v),l){this.challenge(t),this.explore(t),this.flip=e.upside&&e.v.length()<2?(this.flip??0)+t:0;let x=this.touch?"Tap reset":"Press R";this.ui.hint(this.flip>1.2?`${x} to put the car back on its wheels`:this.repairing?"Repairing":this.stuck(t)?`Stuck? ${x} to return to the trail`:e.depth>1.05?"Too deep. The engine is taking on water":e.condition<20&&!this.trial?"Damaged. Repair at a camp shown on the map":""),this.dist>o.best&&this.dist-(this.banked??0)>250&&(this.banked=this.dist,this.bank())}if(this.audio.ready&&this.state!=="paused"){let x=e.riv,g=f;this.audio.update(t,{ph:e,driving:l,inside:g,rain:i.rain,wind:i.wind,night:n.night,morning:n.morning,river:ct(1-(x.d-x.w)/70),overcast:i.overcast,forest:.35+.65*io(this.pos.x,this.pos.z),high:ct((this.pos.y-50)/60)}),i.thunder&&setTimeout(()=>this.audio.thunder(.5+Math.random()*.5),i.thunder*1e3)}if(l){let x=e.Z,g=Uu(this.pos.x,this.pos.z),p=n.hour,_=e.wheels.find(b=>b.on);this.ui.update(t,{zone:Iu[g].name,clock:`${String(p|0).padStart(2,"0")}:${String(p%1*60|0).padStart(2,"0")}`,surf:e.depth>.15?"Water":_?_.surf.wet>.6&&_.surf.kind<3?`Wet ${Zu[_.surf.kind].toLowerCase()}`:Zu[_.surf.kind]:"Airborne",lamps:this.lampsNow,heading:Math.atan2(x.x,-x.z),trial:this.trial&&{t:this.trial.t,i:this.trial.i,n:this.trial.def.pts.length-1,next:[this.trial.def.pts[this.trial.i].x,this.trial.def.pts[this.trial.i].z]}})}this.draw(t,f)}stuck(t){let e=this.controls.out,n=Math.abs(this.ph.speed)<.7&&Math.max(e.throttle,e.brake)>.5;return this.sk=n?(this.sk??0)+t:0,this.sk>3.5}draw(t,e){let{renderer:n,scene:i,sky:r,weather:a,reflect:o,ph:l}=this,c=this.rig.cam,h=n.shadowMap;n.info.reset(),r.light.castShadow&&(this.shadowDirty||this.frame%this.shadowEvery===0)&&(h.needsUpdate=!0,this.shadowDirty=!1);let d=a.water>.3?1:0;o.pick(this.pos,c,l.riv,a.rise,d),this.hidden??=[this.water.mesh,this.tracks.mesh,this.parts.mesh,this.air.rain,this.air.drops,this.air.hits,this.air.motes,...this.forest.fields.map(x=>x.mesh)],o.v&&this.state!=="paused"&&(h.needsUpdate&&(h.needsUpdate=!1,this.wantShadow=!0),o.render(i,c,this.hidden,c.aspect),this.wantShadow&&(h.needsUpdate=!0,this.wantShadow=!1)),this.post.grade(t,a.kind,r);let u=this.tmp.copy(Wt.uSunDir.value).multiplyScalar(4e3).add(c.position).project(c),f=u.z<1&&Math.abs(u.x)<1.5&&Math.abs(u.y)<1.5;this.sun2.set(u.x*.5+.5,u.y*.5+.5);let m=r.s.sunI>.5?1:0;this.fade=Math.max(0,this.fade-t*1.9),this.lens=Ve(this.lens??0,e?0:a.rain*.55,.6,t),this.post.render(i,c,{exposure:r.exposure,sun:f?this.sun2:null,rayK:m*(1-a.overcast)*ct(.35+Wt.uMist.value*16)*.62,lens:this.save.gfx.preset?this.lens:0,fade:ct(this.fade)})}loop(t){let e=t-(this.prev??t);if(this.prev=t,e<=0)return;this.tick(ct(e/1e3,.001,.07));let n=this.gov.k;!document.hidden&&this.gov.update(e,this.touch)!==n&&this.size()}};var Qu=(s,t)=>{let e=document.getElementById("load");document.body.classList.add("loading"),e.querySelector(".bar").remove(),document.getElementById("loadText").textContent=s,console.error(t)},$p=document.getElementById("view"),Qr;try{Qr=new eh($p)}catch(s){Qu("This browser could not start WebGL 2. Try a current version of Chrome, Edge, Firefox or Safari.",s)}Qr&&($p.addEventListener("webglcontextlost",s=>{s.preventDefault(),Qu("The graphics driver stopped. Reload the page to carry on.","context lost")}),Qr.init().then(()=>{if(location.hash==="#test"){window.fd=Qr;return}Qr.renderer.setAnimationLoop(s=>Qr.loop(s))}).catch(s=>Qu("Something went wrong while loading. Reload the page to try again.",s)));})();
