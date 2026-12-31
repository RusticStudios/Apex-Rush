(()=>{var Ig=0,Gd=1,Pg=2;var Cr=1,Lg=2,Do=3,zi=0,Mn=1,Wt=2,Ir=0,No=1,bi=2,Vd=3,Wd=4,Dg=5;var Pr=100,Ng=101,Ug=102,Fg=103,Og=104,Bg=200,zg=201,kg=202,Hg=203,Xd=204,qd=205,Gg=206,Vg=207,Wg=208,Xg=209,qg=210,Yg=211,$g=212,Kg=213,Zg=214,wc=0,Ec=1,Tc=2,po=3,Ac=4,Rc=5,Cc=6,Ic=7,Yd=0,Jg=1,jg=2,ki=0,$d=1,Kd=2,Zd=3,Jd=4,jd=5,Qd=6,ef=7,Td="attached",Qg="detached",tf=300,_s=301,Ys=302,al=303,ll=304,Dn=1e3,si=1001,mo=1002,Ht=1003,Uo=1004;var cl=1005;var en=1006,th=1007;var Hi=1008;var Vn=1009,nf=1010,sf=1011,Fo=1012,nh=1013,Qn=1014,Cn=1015,dn=1016,ih=1017,sh=1018,Lr=1020,rf=35902,of=35899,af=1021,lf=1022,li=1023,Ni=1026,Gi=1027,rh=1028,oh=1029,$s=1030,ah=1031;var lh=1033,hl=33776,ul=33777,dl=33778,fl=33779,ch=35840,hh=35841,uh=35842,dh=35843,fh=36196,ph=37492,mh=37496,gh=37488,xh=37489,pl=37490,_h=37491,vh=37808,yh=37809,Mh=37810,Sh=37811,bh=37812,wh=37813,Eh=37814,Th=37815,Ah=37816,Rh=37817,Ch=37818,Ih=37819,Ph=37820,Lh=37821,Dh=36492,Nh=36494,Uh=36495,Fh=36283,Oh=36284,ml=36285,Bh=36286;var gr=2300,xr=2301,Sc=2302,Ad=2303,Rd=2400,Cd=2401,Id=2402,e0=2500;var cf=0,gl=1,Oo=2,t0=3200;var zh=0,n0=1,vs="",Yt="srgb",Nn="srgb-linear",Aa="linear",Ct="srgb";var bc=7680;var i0=519,s0=512,r0=513,o0=514,hf=515,a0=516,l0=517,uf=518,df=519,ff=35044,kh=35048;var pf="300 es",ri=2e3,go=2001;function gv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var xv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(xv.Float16Array=Float16Array);function _v(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function c0(){let i=xo("canvas");return i.style.display="block",i}var Dm={},_o=null;function Ra(...i){let e="THREE."+i.shift();_o?_o("log",e,...i):console.log(e,...i)}function h0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=h0(i);let e="THREE."+i.shift();if(_o)_o("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function qe(...i){i=h0(i);let e="THREE."+i.shift();if(_o)_o("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function oi(...i){let e=i.join(" ");e in Dm||(Dm[e]=!0,Be(...i))}function u0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var d0={[wc]:wc,[Tc]:Cc,[Ac]:Ac,[po]:Rc,[Ec]:Ec,[Cc]:Tc,[Ic]:Ic,[Rc]:po},Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nm=1234567,ba=Math.PI/180,_r=180/Math.PI;function wi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function mf(i,e){return(i%e+e)%e}function vv(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function yv(i,e,t){return i!==e?(t-i)/(e-i):0}function wa(i,e,t){return(1-t)*i+t*e}function Mv(i,e,t,n){return wa(i,e,1-Math.exp(-t*n))}function Sv(i,e=1){return e-Math.abs(mf(i,e*2)-e)}function bv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function wv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ev(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Tv(i,e){return i+Math.random()*(e-i)}function Av(i){return i*(.5-Math.random())}function Rv(i){i!==void 0&&(Nm=i);let e=Nm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cv(i){return i*ba}function Iv(i){return i*_r}function Pv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Lv(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function xl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Dv(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Hh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function xf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Hh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Sn={DEG2RAD:ba,RAD2DEG:_r,generateUUID:wi,clamp:st,euclideanModulo:mf,mapLinear:vv,inverseLerp:yv,lerp:wa,damp:Mv,pingpong:Sv,smoothstep:bv,smootherstep:wv,randInt:Ev,randFloat:Tv,randFloatSpread:Av,seededRandom:Rv,degToRad:Cv,radToDeg:Iv,isPowerOfTwo:Pv,ceilPowerOfTwo:Lv,floorPowerOfTwo:xl,setQuaternionFromProperEuler:Dv,normalize:xf,denormalize:gf},bf=class bf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bf.prototype.isVector2=!0;var ne=bf,yn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(u!==_||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*_;m<0&&(d=-d,f=-f,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),b=Math.sin(v);g=Math.sin(g*v)/b,a=Math.sin(a*v)/b,l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+_*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+_*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wf=class wf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Um.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Um.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zu.copy(this).projectOnVector(e),this.sub(Zu)}reflect(e){return this.sub(Zu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wf.prototype.isVector3=!0;var I=wf,Zu=new I,Um=new yn,Ef=class Ef{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=s[0],m=s[3],g=s[6],v=s[1],b=s[4],M=s[7],A=s[2],y=s[5],x=s[8];return r[0]=o*_+a*v+l*A,r[3]=o*m+a*b+l*y,r[6]=o*g+a*M+l*x,r[1]=c*_+h*v+u*A,r[4]=c*m+h*b+u*y,r[7]=c*g+h*M+u*x,r[2]=d*_+f*v+p*A,r[5]=d*m+f*b+p*y,r[8]=d*g+f*M+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ju.makeScale(e,t)),this}rotate(e){return oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ju.makeRotation(-e)),this}translate(e,t){return oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ju.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ef.prototype.isMatrix3=!0;var je=Ef,Ju=new je,Fm=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Om=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nv(){let i={enabled:!0,workingColorSpace:Nn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ct&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ct&&(s.r=fo(s.r),s.g=fo(s.g),s.b=fo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vs?Aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Nn]:{primaries:e,whitePoint:n,transfer:Aa,toXYZ:Fm,fromXYZ:Om,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:Ct,toXYZ:Fm,fromXYZ:Om,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),i}var lt=Nv();function hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $r,Pc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$r===void 0&&($r=xo("canvas")),$r.width=e.width,$r.height=e.height;let s=$r.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=$r}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hs(t[n]/255)*255):t[n]=hs(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Uv=0,vo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Uv++}),this.uuid=wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ju(s[o].image)):r.push(ju(s[o]))}else r=ju(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ju(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var Fv=0,Qu=new I,un=class i extends Ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=si,s=si,r=en,o=Hi,a=li,l=Vn,c=i.DEFAULT_ANISOTROPY,h=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fv++}),this.uuid=wi(),this.name="",this.source=new vo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qu).x}get height(){return this.source.getSize(Qu).y}get depth(){return this.source.getSize(Qu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dn:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dn:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=tf;un.DEFAULT_ANISOTROPY=1;var Tf=class Tf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(f+1)/2,A=(g+1)/2,y=(h+d)/4,x=(u+_)/4,S=(p+m)/4;return b>M&&b>A?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=y/n,r=x/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=y/s,r=S/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=S/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Tf.prototype.isVector4=!0;var ft=Tf,Lc=class extends Ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new vo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Lc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ca=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dc=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var eh=class eh{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,p,_,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new eh().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Kr.setFromMatrixColumn(e,0).length(),r=1/Kr.setFromMatrixColumn(e,1).length(),o=1/Kr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d+_*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,_=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ov,e,Bv)}lookAt(e,t,n){let s=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Us.crossVectors(n,Kn),Us.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Us.crossVectors(n,Kn)),Us.normalize(),Hl.crossVectors(Kn,Us),s[0]=Us.x,s[4]=Hl.x,s[8]=Kn.x,s[1]=Us.y,s[5]=Hl.y,s[9]=Kn.y,s[2]=Us.z,s[6]=Hl.z,s[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],b=n[7],M=n[11],A=n[15],y=s[0],x=s[4],S=s[8],C=s[12],T=s[1],P=s[5],L=s[9],N=s[13],O=s[2],k=s[6],X=s[10],H=s[14],ee=s[3],W=s[7],te=s[11],fe=s[15];return r[0]=o*y+a*T+l*O+c*ee,r[4]=o*x+a*P+l*k+c*W,r[8]=o*S+a*L+l*X+c*te,r[12]=o*C+a*N+l*H+c*fe,r[1]=h*y+u*T+d*O+f*ee,r[5]=h*x+u*P+d*k+f*W,r[9]=h*S+u*L+d*X+f*te,r[13]=h*C+u*N+d*H+f*fe,r[2]=p*y+_*T+m*O+g*ee,r[6]=p*x+_*P+m*k+g*W,r[10]=p*S+_*L+m*X+g*te,r[14]=p*C+_*N+m*H+g*fe,r[3]=v*y+b*T+M*O+A*ee,r[7]=v*x+b*P+M*k+A*W,r[11]=v*S+b*L+M*X+A*te,r[15]=v*C+b*N+M*H+A*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],m=e[11],g=e[15],v=l*f-c*d,b=a*f-c*u,M=a*d-l*u,A=o*f-c*h,y=o*d-l*h,x=o*u-a*h;return t*(_*v-m*b+g*M)-n*(p*v-m*A+g*y)+s*(p*b-_*A+g*x)-r*(p*M-_*y+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],m=e[14],g=e[15],v=t*a-n*o,b=t*l-s*o,M=t*c-r*o,A=n*l-s*a,y=n*c-r*a,x=s*c-r*l,S=h*_-u*p,C=h*m-d*p,T=h*g-f*p,P=u*m-d*_,L=u*g-f*_,N=d*g-f*m,O=v*N-b*L+M*P+A*T-y*C+x*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(a*N-l*L+c*P)*k,e[1]=(s*L-n*N-r*P)*k,e[2]=(_*x-m*y+g*A)*k,e[3]=(d*y-u*x-f*A)*k,e[4]=(l*T-o*N-c*C)*k,e[5]=(t*N-s*T+r*C)*k,e[6]=(m*M-p*x-g*b)*k,e[7]=(h*x-d*M+f*b)*k,e[8]=(o*L-a*T+c*S)*k,e[9]=(n*T-t*L-r*S)*k,e[10]=(p*y-_*M+g*v)*k,e[11]=(u*M-h*y-f*v)*k,e[12]=(a*C-o*P-l*S)*k,e[13]=(t*P-n*C+s*S)*k,e[14]=(_*b-p*A-m*v)*k,e[15]=(h*A-u*b+d*v)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,_=o*h,m=o*u,g=a*u,v=l*c,b=l*h,M=l*u,A=n.x,y=n.y,x=n.z;return s[0]=(1-(_+g))*A,s[1]=(f+M)*A,s[2]=(p-b)*A,s[3]=0,s[4]=(f-M)*y,s[5]=(1-(d+g))*y,s[6]=(m+v)*y,s[7]=0,s[8]=(p+b)*x,s[9]=(m-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Kr.set(s[0],s[1],s[2]).length(),a=Kr.set(s[4],s[5],s[6]).length(),l=Kr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),gi.copy(this);let c=1/o,h=1/a,u=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=u,gi.elements[9]*=u,gi.elements[10]*=u,t.setFromRotationMatrix(gi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ri,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===ri)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===go)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ri,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===ri)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===go)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};eh.prototype.isMatrix4=!0;var Ne=eh,Kr=new I,gi=new Ne,Ov=new I(0,0,0),Bv=new I(1,1,1),Us=new I,Hl=new I,Kn=new I,Bm=new Ne,zm=new yn,yi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zm.setFromEuler(this),this.setFromQuaternion(zm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var Ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zv=0,km=new I,Zr=new yn,ss=new Ne,Gl=new I,ca=new I,kv=new I,Hv=new yn,Hm=new I(1,0,0),Gm=new I(0,1,0),Vm=new I(0,0,1),Wm={type:"added"},Gv={type:"removed"},Jr={type:"childadded",child:null},ed={type:"childremoved",child:null},td=!0,nd=!0,yt=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zv++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new yi,n=new yn,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new je}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=td,this.matrixWorldAutoUpdate=nd,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(Hm,e)}rotateY(e){return this.rotateOnAxis(Gm,e)}rotateZ(e){return this.rotateOnAxis(Vm,e)}translateOnAxis(e,t){return km.copy(e).applyQuaternion(this.quaternion),this.position.add(km.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hm,e)}translateY(e){return this.translateOnAxis(Gm,e)}translateZ(e){return this.translateOnAxis(Vm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gl.copy(e):Gl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(ca,Gl,this.up):ss.lookAt(Gl,ca,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),Zr.setFromRotationMatrix(ss),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wm),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gv),ed.child=e,this.dispatchEvent(ed),ed.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wm),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,e,kv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,Hv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),td}static set DEFAULT_MATRIX_AUTO_UPDATE(e){oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),td=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nd=e}};yt.DEFAULT_UP=new I(0,1,0);var kt=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vv={type:"move"},yo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},f0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},hr={h:0,s:0,l:0};function id(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=mf(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=id(o,r,e+1/3),this.g=id(o,r,e),this.b=id(o,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Yt){function n(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let n=f0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=fo(e.r),this.g=fo(e.g),this.b=fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return lt.workingToColorSpace(An.copy(this),e),Math.round(st(An.r*255,0,255))*65536+Math.round(st(An.g*255,0,255))*256+Math.round(st(An.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(An.copy(this),t);let n=An.r,s=An.g,r=An.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Yt){lt.workingToColorSpace(An.copy(this),e);let t=An.r,n=An.g,s=An.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(hr),xi.s===0&&(xi.h=hr.h),hr.s===0&&(hr.h=xi.h);let n=wa(xi.h,hr.h,t),s=wa(xi.s,hr.s,t),r=wa(xi.l,hr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new ae;ae.NAMES=f0;var Pa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ae(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ks=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new I,rs=new I,sd=new I,os=new I,jr=new I,Qr=new I,Xm=new I,rd=new I,od=new I,ad=new I,ld=new ft,cd=new ft,hd=new ft,Mo=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_i.subVectors(e,t),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_i.subVectors(s,t),rs.subVectors(n,t),sd.subVectors(e,t);let o=_i.dot(_i),a=_i.dot(rs),l=_i.dot(sd),c=rs.dot(rs),h=rs.dot(sd),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,os.x),l.addScaledVector(o,os.y),l.addScaledVector(a,os.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return ld.setScalar(0),cd.setScalar(0),hd.setScalar(0),ld.fromBufferAttribute(e,t),cd.fromBufferAttribute(e,n),hd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ld,r.x),o.addScaledVector(cd,r.y),o.addScaledVector(hd,r.z),o}static isFrontFacing(e,t,n,s){return _i.subVectors(n,t),rs.subVectors(e,t),_i.cross(rs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),_i.cross(rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;jr.subVectors(s,n),Qr.subVectors(r,n),rd.subVectors(e,n);let l=jr.dot(rd),c=Qr.dot(rd);if(l<=0&&c<=0)return t.copy(n);od.subVectors(e,s);let h=jr.dot(od),u=Qr.dot(od);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(jr,o);ad.subVectors(e,r);let f=jr.dot(ad),p=Qr.dot(ad);if(p>=0&&f<=p)return t.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Qr,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Xm.subVectors(r,s),a=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Xm,a);let g=1/(m+_+d);return o=_*g,a=d*g,t.copy(n).addScaledVector(jr,o).addScaledVector(Qr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vi):vi.fromBufferAttribute(r,o),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vl.copy(n.boundingBox)),Vl.applyMatrix4(e.matrixWorld),this.union(Vl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ha),Wl.subVectors(this.max,ha),eo.subVectors(e.a,ha),to.subVectors(e.b,ha),no.subVectors(e.c,ha),!ud(Wv,eo,to,no,Wl)))return!1;Fs.subVectors(to,eo),Os.subVectors(no,to),ur.subVectors(eo,no);let t=[0,-Fs.z,Fs.y,0,-Os.z,Os.y,0,-ur.z,ur.y,Fs.z,0,-Fs.x,Os.z,0,-Os.x,ur.z,0,-ur.x,-Fs.y,Fs.x,0,-Os.y,Os.x,0,-ur.y,ur.x,0];return ud(t,eo,to,no,Wl)?(Xl.crossVectors(Fs,Os),t=[Xl.x,Xl.y,Xl.z],ud(t,eo,to,no,Wl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(as),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},as=[new I,new I,new I,new I,new I,new I,new I,new I],vi=new I,Vl=new gn,eo=new I,to=new I,no=new I,Fs=new I,Os=new I,ur=new I,ha=new I,Wl=new I,Xl=new I,dr=new I,Wv=[1,0,0,0,1,0,0,0,1];function ud(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){dr.fromArray(i,r);let a=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),l=e.dot(dr),c=t.dot(dr),h=n.dot(dr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var an=new I,ql=new ne,Xv=0,pt=class extends Ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ff,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=e!==void 0?Hh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ql.fromBufferAttribute(this,t),ql.applyMatrix3(e),this.setXY(t,ql.x,ql.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xf(e,this.array)}};var So=class extends pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var bo=class extends pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ve=class extends pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},qv=new gn,ua=new I,dd=new I,Hn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qv.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ua.subVectors(e,this.center);let t=ua.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ua,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ua.copy(e.center).add(dd)),this.expandByPoint(ua.copy(e.center).sub(dd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yv=0,ii=new Ne,fd=new yt,io=new I,Zn=new gn,da=new gn,Pi=new I,Yl=new I,$l=new I,ot=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yv++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gv(e)?bo:So)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return fd.lookAt(e),fd.updateMatrix(),this.applyMatrix4(fd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yl.addVectors(this.boundingBox.min,Zn.min),$l.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(Yl),this.boundingBox.expandByPoint($l)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];da.setFromBufferAttribute(a),this.morphTargetsRelative?(Yl.addVectors(Zn.min,da.min),$l.addVectors(Zn.max,da.max),Zn.expandByPoint(Yl),Zn.expandByPoint($l)):(Zn.expandByPoint(da.min),Zn.expandByPoint(da.max))}Zn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Pi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Pi.fromBufferAttribute(a,c),l&&(io.fromBufferAttribute(e,c),Pi.add(io)),s=Math.max(s,n.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new pt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new I,l[C]=new I;let h=new I,u=new I,d=new I,f=new ne,p=new ne,_=new ne,m=new I,g=new I;function v(C,T,P){c[C]=c[T]=c[P]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,P),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,T),_.fromBufferAttribute(r,P),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let L=1/(p.x*_.y-_.x*p.y);isFinite(L)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(L),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(L),a[C].add(m),a[T].add(m),a[P].add(m),l[C].add(g),l[T].add(g),l[P].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,T=b.length;C<T;++C){let P=b[C],L=P.start,N=P.count;for(let O=L,k=Math.min(e.count,L+N);O<k;O+=3)v(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let M=new I,A=new I,y=new I,x=new I;function S(C){y.fromBufferAttribute(s,C),x.copy(y);let T=a[C];M.copy(T),M.sub(y.multiplyScalar(y.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),A.crossVectors(x,T);let L=A.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,L)}for(let C=0,T=n.count;C<T;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pi.fromBufferAttribute(e,t),Pi.normalize(),e.setXYZ(t,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new pt(d,h,u)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},vr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ff,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function qm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=wi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ln=new I,Hs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Hh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xf(e,this.data.array)}},pd=new I,$v=new I,Kv=new je,Jn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=pd.subVectors(n,t).cross($v.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(pd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kv.getNormalMatrix(e),s=this.coplanarPoint(pd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Zv=0,Un=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zv++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=No,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xd,this.blendDst=qd,this.blendEquation=Pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=i0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bc,this.stencilZFail=bc,this.stencilZPass=bc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},wo=class extends Un{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},so,fa=new I,ro=new I,oo=new I,ao=new ne,pa=new ne,p0=new Ne,Kl=new I,ma=new I,Zl=new I,Ym=new ne,md=new ne,$m=new ne,La=class extends yt{constructor(e=new wo){if(super(),this.isSprite=!0,this.type="Sprite",so===void 0){so=new ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vr(t,5);so.setIndex([0,1,2,0,2,3]),so.setAttribute("position",new Hs(n,3,0,!1)),so.setAttribute("uv",new Hs(n,2,3,!1))}this.geometry=so,this.material=e,this.center=new ne(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ro.setFromMatrixScale(this.matrixWorld),p0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),oo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ro.multiplyScalar(-oo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Jl(Kl.set(-.5,-.5,0),oo,o,ro,s,r),Jl(ma.set(.5,-.5,0),oo,o,ro,s,r),Jl(Zl.set(.5,.5,0),oo,o,ro,s,r),Ym.set(0,0),md.set(1,0),$m.set(1,1);let a=e.ray.intersectTriangle(Kl,ma,Zl,!1,fa);if(a===null&&(Jl(ma.set(-.5,.5,0),oo,o,ro,s,r),md.set(0,1),a=e.ray.intersectTriangle(Kl,Zl,ma,!1,fa),a===null))return;let l=e.ray.origin.distanceTo(fa);l<e.near||l>e.far||t.push({distance:l,point:fa.clone(),uv:Mo.getInterpolation(fa,Kl,ma,Zl,Ym,md,$m,new ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Jl(i,e,t,n,s,r){ao.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(pa.x=r*ao.x-s*ao.y,pa.y=s*ao.x+r*ao.y):pa.copy(ao),i.copy(e),i.x+=pa.x,i.y+=pa.y,i.applyMatrix4(p0)}var ls=new I,gd=new I,jl=new I,Ql=new I,yr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ls.copy(this.origin).addScaledVector(this.direction,t),ls.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){gd.copy(e).add(t).multiplyScalar(.5),jl.copy(t).sub(e).normalize(),Ql.copy(this.origin).sub(gd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(jl),a=Ql.dot(this.direction),l=-Ql.dot(jl),c=Ql.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(gd).addScaledVector(jl,d),f}intersectSphere(e,t){if(e.radius<0)return null;ls.subVectors(e.center,this.origin);let n=ls.dot(this.direction),s=ls.dot(ls)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ls)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=n.x-o.x,v=n.y-o.y,b=n.z-o.z,M=Math.abs(l),A=Math.abs(c),y=Math.abs(h),x,S,C,T,P,L,N,O,k,X,H,ee;if(M>=A&&M>=y?(C=l,L=u,k=p,ee=g,l>=0?(x=c,S=h,T=d,P=f,N=_,O=m,X=v,H=b):(x=h,S=c,T=f,P=d,N=m,O=_,X=b,H=v)):A>=y?(C=c,L=d,k=_,ee=v,c>=0?(x=h,S=l,T=f,P=u,N=m,O=p,X=b,H=g):(x=l,S=h,T=u,P=f,N=p,O=m,X=g,H=b)):(C=h,L=f,k=m,ee=b,h>=0?(x=l,S=c,T=u,P=d,N=p,O=_,X=g,H=v):(x=c,S=l,T=d,P=u,N=_,O=p,X=v,H=g)),C===0)return null;let W=x/C,te=S/C,fe=1/C,Re=T-W*L,Qe=P-te*L,$=N-W*k,ve=O-te*k,Ie=X-W*ee,He=H-te*ee,ye=Ie*ve-He*$,Ge=Re*He-Qe*Ie,Gt=$*Qe-ve*Re;if(s){if(ye<0||Ge<0||Gt<0)return null}else if((ye<0||Ge<0||Gt<0)&&(ye>0||Ge>0||Gt>0))return null;let We=ye+Ge+Gt;if(We===0)return null;let at=fe*(ye*L+Ge*k+Gt*ee);return(We>0?at<0:at>0)?null:this.at(at/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class extends Un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Km=new Ne,fr=new yr,ec=new Hn,Zm=new I,tc=new I,nc=new I,ic=new I,Jm=new I,jm=new I,Qm=new I,sc=new ne,rc=new ne,oc=new ne,xd=new ft,ac=new ft,eg=new I,lc=new I,Ye=class extends yt{constructor(e=new ot,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){ac.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(xd.fromBufferAttribute(o[c],t),a?ac.addScaledVector(xd,u):ac.addScaledVector(xd.sub(n),u))}n.add(ac)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ec.copy(n.boundingSphere),ec.applyMatrix4(r),fr.copy(e.ray).recast(e.near),!(ec.containsPoint(fr.origin)===!1&&(fr.intersectSphere(ec,Zm)===null||fr.origin.distanceToSquared(Zm)>(e.far-e.near)**2))&&(Km.copy(r).invert(),fr.copy(e.ray).applyMatrix4(Km),!(n.boundingBox!==null&&fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,A=b;M<A;M+=3){let y=a.getX(M),x=a.getX(M+1),S=a.getX(M+2);s=cc(this,g,e,n,c,h,u,y,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);s=cc(this,o,e,n,c,h,u,v,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,A=b;M<A;M+=3){let y=M,x=M+1,S=M+2;s=cc(this,g,e,n,c,h,u,y,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=m,b=m+1,M=m+2;s=cc(this,o,e,n,c,h,u,v,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Jv(i,e,t,n,s,r,o,a){let l;if(e.side===Mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===zi,a),l===null)return null;lc.copy(a),lc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(lc);return c<t.near||c>t.far?null:{distance:c,point:lc.clone(),object:i}}function cc(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,tc),i.getVertexAttribute("position",l,nc),i.getVertexAttribute("position",c,ic);let h=Jv(i,e,t,n,tc,nc,ic,eg);if(h){let u=new I;Mo.getBarycoord(eg,tc,nc,ic,u),s&&(i.getVertexAttribute("uv",a,sc),i.getVertexAttribute("uv",l,rc),i.getVertexAttribute("uv",c,oc),h.uv=new ne().addScaledVector(sc,u.x).addScaledVector(rc,u.y).addScaledVector(oc,u.z)),r&&(i.getVertexAttribute("uv1",a,sc),i.getVertexAttribute("uv1",l,rc),i.getVertexAttribute("uv1",c,oc),h.uv1=new ne().addScaledVector(sc,u.x).addScaledVector(rc,u.y).addScaledVector(oc,u.z)),o&&(i.getVertexAttribute("normal",a,Jm),i.getVertexAttribute("normal",l,jm),i.getVertexAttribute("normal",c,Qm),h.normal=new I().addScaledVector(Jm,u.x).addScaledVector(jm,u.y).addScaledVector(Qm,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new I,materialIndex:0};Mo.getNormal(tc,nc,ic,d.normal),h.face=d,h.barycoord=u}return h}var ga=new ft,tg=new ft,ng=new ft,ig=new ft,xa=new ft,hc=new I,_d=new Hn,sg=new Ne,vd=new yr,Da=class extends Ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Td,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,hc),this.boundingBox.expandByPoint(hc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,hc),this.boundingSphere.expandByPoint(hc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_d.copy(this.boundingSphere),_d.applyMatrix4(s),e.ray.intersectsSphere(_d)!==!1&&(sg.copy(s).invert(),vd.copy(e.ray).applyMatrix4(sg),!(this.boundingBox!==null&&vd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vd)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(xa.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,xa),n.x=xa.x,n.y=xa.y,n.z=xa.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Td?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qg?this.bindMatrixInverse.copy(this.bindMatrix).invert():Be("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;tg.fromBufferAttribute(s.attributes.skinIndex,e),ng.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ga.copy(t),t.set(0,0,0,0)):(ga.set(t.x,t.y,t.z,1),t.set(0,0,0)),ga.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=ng.getComponent(r);if(o!==0){let a=tg.getComponent(r);ig.copy(ga).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(ig,o)}}return t.isVector4&&(t.w=ga.w),t.applyMatrix4(this.bindMatrixInverse)}},Eo=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},To=class extends un{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Ht,h=Ht,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rg=new Ne,jv=new Ne,Na=class i{constructor(e=[],t=[]){this.uuid=wi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Be("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ne;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:jv;rg.multiplyMatrices(a,t[r]),rg.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new To(t,e,e,li,Cn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Be("Skeleton: No bone found with UUID:",r),o=new Eo),this.bones.push(o),this.boneInverses.push(new Ne().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Fn=class extends pt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lo=new Ne,og=new Ne,uc=[],ag=new gn,Qv=new Ne,_a=new Ye,va=new Hn,Rn=class extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lo),ag.copy(e.boundingBox).applyMatrix4(lo),this.boundingBox.union(ag)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lo),va.copy(e.boundingSphere).applyMatrix4(lo),this.boundingSphere.union(va)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(_a.geometry=this.geometry,_a.material=this.material,_a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(n),e.ray.intersectsSphere(va)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lo),og.multiplyMatrices(n,lo),_a.matrixWorld=og,_a.raycast(e,uc);for(let o=0,a=uc.length;o<a;o++){let l=uc[o];l.instanceId=r,l.object=this,t.push(l)}uc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Fn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new To(new Float32Array(s*this.count),s,this.count,rh,Cn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},pr=new Hn,ey=new ne(.5,.5),dc=new I,Gs=class{constructor(e=new Jn,t=new Jn,n=new Jn,s=new Jn,r=new Jn,o=new Jn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],b=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-o,f-h,g-p,A-v).normalize(),s[1].setComponents(c+o,f+h,g+p,A+v).normalize(),s[2].setComponents(c+a,f+u,g+_,A+b).normalize(),s[3].setComponents(c-a,f-u,g-_,A-b).normalize(),n)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,f-d,g-m,A-M).normalize();else if(s[4].setComponents(c-l,f-d,g-m,A-M).normalize(),t===ri)s[5].setComponents(c+l,f+d,g+m,A+M).normalize();else if(t===go)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(e){pr.center.set(0,0,0);let t=ey.distanceTo(e.center);return pr.radius=.7071067811865476+t,pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(dc.x=s.normal.x>0?e.max.x:e.min.x,dc.y=s.normal.y>0?e.max.y:e.min.y,dc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(dc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lg=new Ne,Nc=class i{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];lg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gs),n[s].setFromProjectionMatrix(lg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Gs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Fi=class extends Un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Uc=new I,Fc=new I,cg=new Ne,ya=new yr,fc=new Hn,yd=new I,hg=new I,Mr=class extends yt{constructor(e=new ot,t=new Fi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Uc.fromBufferAttribute(t,s-1),Fc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Uc.distanceTo(Fc);e.setAttribute("lineDistance",new Ve(n,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fc.copy(n.boundingSphere),fc.applyMatrix4(s),fc.radius+=r,e.ray.intersectsSphere(fc)===!1)return;cg.copy(s).invert(),ya.copy(e.ray).applyMatrix4(cg);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=c){let g=h.getX(_),v=h.getX(_+1),b=pc(this,e,ya,l,g,v,_);b&&t.push(b)}if(this.isLineLoop){let _=h.getX(p-1),m=h.getX(f),g=pc(this,e,ya,l,_,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=f,m=p-1;_<m;_+=c){let g=pc(this,e,ya,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=pc(this,e,ya,l,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function pc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Uc.fromBufferAttribute(a,s),Fc.fromBufferAttribute(a,r),t.distanceSqToSegment(Uc,Fc,yd,hg)>n)return;yd.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(yd);if(!(c<e.near||c>e.far))return{distance:c,point:hg.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ug=new I,dg=new I,Mi=class extends Mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ug.fromBufferAttribute(t,s),dg.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ug.distanceTo(dg);e.setAttribute("lineDistance",new Ve(n,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ua=class extends Mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Vs=class extends Un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fg=new Ne,Pd=new yr,mc=new Hn,gc=new I,us=class extends yt{constructor(e=new ot,t=new Vs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mc.copy(n.boundingSphere),mc.applyMatrix4(s),mc.radius+=r,e.ray.intersectsSphere(mc)===!1)return;fg.copy(s).invert(),Pd.copy(e.ray).applyMatrix4(fg);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,_=f;p<_;p++){let m=c.getX(p);gc.fromBufferAttribute(u,m),pg(gc,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,_=f;p<_;p++)gc.fromBufferAttribute(u,p),pg(gc,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function pg(i,e,t,n,s,r,o){let a=Pd.distanceSqToPoint(i);if(a<t){let l=new I;Pd.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Fa=class extends un{constructor(e=[],t=_s,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oa=class extends un{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends un{constructor(e,t,n=Qn,s,r,o,a=Ht,l=Ht,c,h=Ni,u=1){if(h!==Ni&&h!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ba=class extends Si{constructor(e,t=Qn,n=_s,s,r,o=Ht,a=Ht,l,c=Ni){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},za=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xt=class i extends ot{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(u,2));function p(_,m,g,v,b,M,A,y,x,S,C){let T=M/x,P=A/S,L=M/2,N=A/2,O=y/2,k=x+1,X=S+1,H=0,ee=0,W=new I;for(let te=0;te<X;te++){let fe=te*P-N;for(let Re=0;Re<k;Re++){let Qe=Re*T-L;W[_]=Qe*v,W[m]=fe*b,W[g]=O,c.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[g]=y>0?1:-1,h.push(W.x,W.y,W.z),u.push(Re/x),u.push(1-te/S),H+=1}}for(let te=0;te<S;te++)for(let fe=0;fe<x;fe++){let Re=d+fe+k*te,Qe=d+fe+k*(te+1),$=d+(fe+1)+k*(te+1),ve=d+(fe+1)+k*te;l.push(Re,Qe,ve),l.push(Qe,$,ve),ee+=6}a.addGroup(f,ee,C),f+=ee,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Sr=class i extends ot{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+r,_=s+1,m=new I,g=new I;for(let v=0;v<=p;v++){let b=0,M=0,A=0,y=0;if(v<=n){let C=v/n,T=C*Math.PI/2;M=-h-e*Math.cos(T),A=e*Math.sin(T),y=-e*Math.cos(T),b=C*u}else if(v<=n+r){let C=(v-n)/r;M=-h+C*t,A=e,y=0,b=u+C*d}else{let C=(v-n-r)/n,T=C*Math.PI/2;M=h+e*Math.sin(T),A=e*Math.cos(T),y=e*Math.sin(T),b=u+d+C*u}let x=Math.max(0,Math.min(1,b/f)),S=0;v===0?S=-.5/s:v===p&&(S=.5/s);for(let C=0;C<=s;C++){let T=C/s,P=T*Math.PI*2,L=Math.sin(P),N=Math.cos(P);g.x=-A*N,g.y=M,g.z=A*L,a.push(g.x,g.y,g.z),m.set(-A*N,y,A*L),m.normalize(),l.push(m.x,m.y,m.z),c.push(T+S,x)}if(v>0){let C=(v-1)*_;for(let T=0;T<s;T++){let P=C+T,L=C+T+1,N=v*_+T,O=v*_+T+1;o.push(P,L,N),o.push(L,O,N)}}}this.setIndex(o),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ka=class i extends ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new I,h=new ne;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ai=class i extends ot{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],m=n/2,g=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(f,2));function v(){let M=new I,A=new I,y=0,x=(t-e)/n;for(let S=0;S<=r;S++){let C=[],T=S/r,P=T*(t-e)+e;for(let L=0;L<=s;L++){let N=L/s,O=N*l+a,k=Math.sin(O),X=Math.cos(O);A.x=P*k,A.y=-T*n+m,A.z=P*X,u.push(A.x,A.y,A.z),M.set(k,x,X).normalize(),d.push(M.x,M.y,M.z),f.push(N,1-T),C.push(p++)}_.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let T=_[C][S],P=_[C+1][S],L=_[C+1][S+1],N=_[C][S+1];(e>0||C!==0)&&(h.push(T,P,N),y+=3),(t>0||C!==r-1)&&(h.push(P,L,N),y+=3)}c.addGroup(g,y,0),g+=y}function b(M){let A=p,y=new ne,x=new I,S=0,C=M===!0?e:t,T=M===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*T,0),d.push(0,T,0),f.push(.5,.5),p++;let P=p;for(let L=0;L<=s;L++){let O=L/s*l+a,k=Math.cos(O),X=Math.sin(O);x.x=C*X,x.y=m*T,x.z=C*k,u.push(x.x,x.y,x.z),d.push(0,T,0),y.x=k*.5+.5,y.y=X*.5*T+.5,f.push(y.x,y.y),p++}for(let L=0;L<s;L++){let N=A+L,O=P+L;M===!0?h.push(O,O+1,N):h.push(O+1,O,N),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ha=class i extends ai{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Oc=class i extends ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(r.slice(),3)),this.setAttribute("uv",new Ve(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new I,M=new I,A=new I;for(let y=0;y<t.length;y+=3)f(t[y+0],b),f(t[y+1],M),f(t[y+2],A),l(b,M,A,v)}function l(v,b,M,A){let y=A+1,x=[];for(let S=0;S<=y;S++){x[S]=[];let C=v.clone().lerp(M,S/y),T=b.clone().lerp(M,S/y),P=y-S;for(let L=0;L<=P;L++)L===0&&S===y?x[S][L]=C:x[S][L]=C.clone().lerp(T,L/P)}for(let S=0;S<y;S++)for(let C=0;C<2*(y-S)-1;C++){let T=Math.floor(C/2);C%2===0?(d(x[S][T+1]),d(x[S+1][T]),d(x[S][T])):(d(x[S][T+1]),d(x[S+1][T+1]),d(x[S+1][T]))}}function c(v){let b=new I;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(v),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let v=new I;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let M=m(v)/2/Math.PI+.5,A=g(v)/Math.PI+.5;o.push(M,1-A)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){let b=o[v+0],M=o[v+2],A=o[v+4],y=Math.max(b,M,A),x=Math.min(b,M,A);y>.9&&x<.1&&(b<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,b){let M=v*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function p(){let v=new I,b=new I,M=new I,A=new I,y=new ne,x=new ne,S=new ne;for(let C=0,T=0;C<r.length;C+=9,T+=6){v.set(r[C+0],r[C+1],r[C+2]),b.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),y.set(o[T+0],o[T+1]),x.set(o[T+2],o[T+3]),S.set(o[T+4],o[T+5]),A.copy(v).add(b).add(M).divideScalar(3);let P=m(A);_(y,T+0,v,P),_(x,T+2,b,P),_(S,T+4,M,P)}}function _(v,b,M,A){A<0&&v.x===1&&(o[b]=v.x-1),M.x===0&&M.z===0&&(o[b]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ne:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],o=[],a=new I,l=new Ne;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(st(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(st(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ao=class extends jn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ne){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Bc=class extends Ao{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _f(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var mg=new I,gg=new I,Md=new _f,Sd=new _f,bd=new _f,br=class extends jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(gg.subVectors(s[0],s[1]).add(s[0]),c=gg);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(mg.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=mg),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Md.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,m),Sd.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,m),bd.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(Md.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Sd.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),bd.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Md.calc(l),Sd.calc(l),bd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xg(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function ty(i,e){let t=1-i;return t*t*e}function ny(i,e){return 2*(1-i)*i*e}function iy(i,e){return i*i*e}function Ea(i,e,t,n){return ty(i,e)+ny(i,t)+iy(i,n)}function sy(i,e){let t=1-i;return t*t*t*e}function ry(i,e){let t=1-i;return 3*t*t*i*e}function oy(i,e){return 3*(1-i)*i*i*e}function ay(i,e){return i*i*i*e}function Ta(i,e,t,n,s){return sy(i,e)+ry(i,t)+oy(i,n)+ay(i,s)}var Ga=class extends jn{constructor(e=new ne,t=new ne,n=new ne,s=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ne){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ta(e,s.x,r.x,o.x,a.x),Ta(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zc=class extends jn{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ta(e,s.x,r.x,o.x,a.x),Ta(e,s.y,r.y,o.y,a.y),Ta(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Va=class extends jn{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kc=class extends jn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends jn{constructor(e=new ne,t=new ne,n=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ne){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ea(e,s.x,r.x,o.x),Ea(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hc=class extends jn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ea(e,s.x,r.x,o.x),Ea(e,s.y,r.y,o.y),Ea(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(xg(a,l.x,c.x,h.x,u.x),xg(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ne().fromArray(s))}return this}},Ld=Object.freeze({__proto__:null,ArcCurve:Bc,CatmullRomCurve3:br,CubicBezierCurve:Ga,CubicBezierCurve3:zc,EllipseCurve:Ao,LineCurve:Va,LineCurve3:kc,QuadraticBezierCurve:Wa,QuadraticBezierCurve3:Hc,SplineCurve:Xa}),Gc=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ld[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ld[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},qa=class extends Gc{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Va(this.currentPoint.clone(),new ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Wa(this.currentPoint.clone(),new ne(e,t),new ne(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ga(this.currentPoint.clone(),new ne(e,t),new ne(n,s),new ne(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Xa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Ao(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ro=class extends qa{constructor(e){super(e),this.uuid=wi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new qa().fromJSON(s))}return this}};function ly(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=m0(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=fy(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ya(r,o,t,a,l,c,0),o}function m0(i,e,t,n,s){let r;if(s===wy(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=_g(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=_g(o/n|0,i[o],i[o+1],r);return r&&Co(r,r.next)&&(Ka(r),r=r.next),r}function wr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Co(t,t.next)||$t(t.prev,t,t.next)===0)){if(Ka(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ya(i,e,t,n,s,r,o){if(!i)return;!o&&r&&_y(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?hy(i,n,s,r):cy(i)){e.push(l.i,i.i,c.i),Ka(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=uy(wr(i),e),Ya(i,e,t,n,s,r,2)):o===2&&dy(i,e,t,n,s,r):Ya(wr(i),e,t,n,s,r,1);break}}}function cy(i){let e=i.prev,t=i,n=i.next;if($t(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Ma(s,a,r,l,o,c,p.x,p.y)&&$t(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function hy(i,e,t,n){let s=i.prev,r=i,o=i.next;if($t(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),_=Math.max(a,l,c),m=Math.max(h,u,d),g=Dd(f,p,e,t,n),v=Dd(_,m,e,t,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=g&&M&&M.z<=v;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&Ma(a,h,l,u,c,d,b.x,b.y)&&$t(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Ma(a,h,l,u,c,d,M.x,M.y)&&$t(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&Ma(a,h,l,u,c,d,b.x,b.y)&&$t(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Ma(a,h,l,u,c,d,M.x,M.y)&&$t(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function uy(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Co(n,s)&&x0(n,t,t.next,s)&&$a(n,s)&&$a(s,n)&&(e.push(n.i,t.i,s.i),Ka(t),Ka(t.next),t=i=s),t=t.next}while(t!==i);return wr(t)}function dy(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&My(o,a)){let l=_0(o,a);o=wr(o,o.next),l=wr(l,l.next),Ya(o,e,t,n,s,r,0),Ya(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function fy(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=m0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(yy(c))}s.sort(py);for(let r=0;r<s.length;r++)t=my(s[r],t);return t}function py(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function my(i,e){let t=gy(i,e);if(!t)return e;let n=_0(t,i);return wr(n,n.next),wr(t,t.next)}function gy(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Co(i,t))return t;do{if(Co(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&g0(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);$a(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&xy(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function xy(i,e){return $t(i.prev,i,e.prev)<0&&$t(e.next,i,i.next)<0}function _y(i,e,t,n){let s=i;do s.z===0&&(s.z=Dd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vy(s)}function vy(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Dd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function yy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function g0(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Ma(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&g0(i,e,t,n,s,r,o,a)}function My(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Sy(i,e)&&($a(i,e)&&$a(e,i)&&by(i,e)&&($t(i.prev,i,e.prev)||$t(i,e.prev,e))||Co(i,e)&&$t(i.prev,i,i.next)>0&&$t(e.prev,e,e.next)>0)}function $t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Co(i,e){return i.x===e.x&&i.y===e.y}function x0(i,e,t,n){let s=_c($t(i,e,t)),r=_c($t(i,e,n)),o=_c($t(t,n,i)),a=_c($t(t,n,e));return!!(s!==r&&o!==a||s===0&&xc(i,t,e)||r===0&&xc(i,n,e)||o===0&&xc(t,i,n)||a===0&&xc(t,e,n))}function xc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function _c(i){return i>0?1:i<0?-1:0}function Sy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&x0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function $a(i,e){return $t(i.prev,i,i.next)<0?$t(i,e,i.next)>=0&&$t(i,i.prev,e)>=0:$t(i,e,i.prev)<0||$t(i,i.next,e)<0}function by(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function _0(i,e){let t=Nd(i.i,i.x,i.y),n=Nd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _g(i,e,t,n){let s=Nd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ka(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wy(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ud=class{static triangulate(e,t,n=2){return ly(e,t,n)}},mr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];vg(e),yg(n,e);let o=e.length;t.forEach(vg);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,yg(n,t[l]);let a=Ud.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function vg(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function yg(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Za=class i extends ot{constructor(e=new Ro([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ve(s,3)),this.setAttribute("uv",new Ve(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Ey,b,M=!1,A,y,x,S;if(g){b=g.getSpacedPoints(h),M=!0,d=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,Q),y=new I,x=new I,S=new I}d||(m=0,f=0,p=0,_=0);let C=a.extractPoints(c),T=C.shape,P=C.holes;!mr.isClockWise(T)&&(T=T.reverse());for(let Q=0,ue=P.length;Q<ue;Q++){let le=P[Q];mr.isClockWise(le)&&(P[Q]=le.reverse())}function N(Q){let le=10000000000000001e-36,Ce=Q[0];for(let xe=1;xe<=Q.length;xe++){let tt=xe%Q.length,ze=Q[tt],ht=ze.x-Ce.x,mt=ze.y-Ce.y,Tt=ht*ht+mt*mt,F=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(Ce.x),Math.abs(Ce.y)),rn=le*F*F;if(Tt<=rn){Q.splice(tt,1),xe--;continue}Ce=ze}}N(T),P.forEach(N);let O=P.length,k=T;for(let Q=0;Q<O;Q++){let ue=P[Q];T=T.concat(ue)}function X(Q,ue,le){return ue||qe("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ue,le)}let H=T.length;function ee(Q,ue,le){let Ce,xe,tt,ze=Q.x-ue.x,ht=Q.y-ue.y,mt=le.x-Q.x,Tt=le.y-Q.y,F=ze*ze+ht*ht,rn=ze*Tt-ht*mt;if(Math.abs(rn)>Number.EPSILON){let ut=Math.sqrt(F),Dt=Math.sqrt(mt*mt+Tt*Tt),ce=ue.x-ht/ut,jt=ue.y+ze/ut,Xe=le.x-Tt/Dt,Je=le.y+mt/Dt,R=((Xe-ce)*Tt-(Je-jt)*mt)/(ze*Tt-ht*mt);Ce=ce+ze*R-Q.x,xe=jt+ht*R-Q.y;let w=Ce*Ce+xe*xe;if(w<=2)return new ne(Ce,xe);tt=Math.sqrt(w/2)}else{let ut=!1;ze>Number.EPSILON?mt>Number.EPSILON&&(ut=!0):ze<-Number.EPSILON?mt<-Number.EPSILON&&(ut=!0):Math.sign(ht)===Math.sign(Tt)&&(ut=!0),ut?(Ce=-ht,xe=ze,tt=Math.sqrt(F)):(Ce=ze,xe=ht,tt=Math.sqrt(F/2))}return new ne(Ce/tt,xe/tt)}let W=[];for(let Q=0,ue=k.length,le=ue-1,Ce=Q+1;Q<ue;Q++,le++,Ce++)le===ue&&(le=0),Ce===ue&&(Ce=0),W[Q]=ee(k[Q],k[le],k[Ce]);let te=[],fe,Re=W.concat();for(let Q=0,ue=O;Q<ue;Q++){let le=P[Q];fe=[];for(let Ce=0,xe=le.length,tt=xe-1,ze=Ce+1;Ce<xe;Ce++,tt++,ze++)tt===xe&&(tt=0),ze===xe&&(ze=0),fe[Ce]=ee(le[Ce],le[tt],le[ze]);te.push(fe),Re=Re.concat(fe)}let Qe;if(m===0)Qe=mr.triangulateShape(k,P);else{let Q=[],ue=[];for(let le=0;le<m;le++){let Ce=le/m,xe=f*Math.cos(Ce*Math.PI/2),tt=p*Math.sin(Ce*Math.PI/2)+_;for(let ze=0,ht=k.length;ze<ht;ze++){let mt=X(k[ze],W[ze],tt);Ge(mt.x,mt.y,-xe),Ce===0&&Q.push(mt)}for(let ze=0,ht=O;ze<ht;ze++){let mt=P[ze];fe=te[ze];let Tt=[];for(let F=0,rn=mt.length;F<rn;F++){let ut=X(mt[F],fe[F],tt);Ge(ut.x,ut.y,-xe),Ce===0&&Tt.push(ut)}Ce===0&&ue.push(Tt)}}Qe=mr.triangulateShape(Q,ue)}let $=Qe.length,ve=p+_;for(let Q=0;Q<H;Q++){let ue=d?X(T[Q],Re[Q],ve):T[Q];M?(x.copy(A.normals[0]).multiplyScalar(ue.x),y.copy(A.binormals[0]).multiplyScalar(ue.y),S.copy(b[0]).add(x).add(y),Ge(S.x,S.y,S.z)):Ge(ue.x,ue.y,0)}for(let Q=1;Q<=h;Q++)for(let ue=0;ue<H;ue++){let le=d?X(T[ue],Re[ue],ve):T[ue];M?(x.copy(A.normals[Q]).multiplyScalar(le.x),y.copy(A.binormals[Q]).multiplyScalar(le.y),S.copy(b[Q]).add(x).add(y),Ge(S.x,S.y,S.z)):Ge(le.x,le.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){let ue=Q/m,le=f*Math.cos(ue*Math.PI/2),Ce=p*Math.sin(ue*Math.PI/2)+_;for(let xe=0,tt=k.length;xe<tt;xe++){let ze=X(k[xe],W[xe],Ce);Ge(ze.x,ze.y,u+le)}for(let xe=0,tt=P.length;xe<tt;xe++){let ze=P[xe];fe=te[xe];for(let ht=0,mt=ze.length;ht<mt;ht++){let Tt=X(ze[ht],fe[ht],Ce);M?Ge(Tt.x,Tt.y+b[h-1].y,b[h-1].x+le):Ge(Tt.x,Tt.y,u+le)}}}Ie(),He();function Ie(){let Q=s.length/3;if(d){let ue=0,le=H*ue;for(let Ce=0;Ce<$;Ce++){let xe=Qe[Ce];Gt(xe[2]+le,xe[1]+le,xe[0]+le)}ue=h+m*2,le=H*ue;for(let Ce=0;Ce<$;Ce++){let xe=Qe[Ce];Gt(xe[0]+le,xe[1]+le,xe[2]+le)}}else{for(let ue=0;ue<$;ue++){let le=Qe[ue];Gt(le[2],le[1],le[0])}for(let ue=0;ue<$;ue++){let le=Qe[ue];Gt(le[0]+H*h,le[1]+H*h,le[2]+H*h)}}n.addGroup(Q,s.length/3-Q,0)}function He(){let Q=s.length/3,ue=0;ye(k,ue),ue+=k.length;for(let le=0,Ce=P.length;le<Ce;le++){let xe=P[le];ye(xe,ue),ue+=xe.length}n.addGroup(Q,s.length/3-Q,1)}function ye(Q,ue){let le=Q.length;for(;--le>=0;){let Ce=le,xe=le-1;xe<0&&(xe=Q.length-1);for(let tt=0,ze=h+m*2;tt<ze;tt++){let ht=H*tt,mt=H*(tt+1),Tt=ue+Ce+ht,F=ue+xe+ht,rn=ue+xe+mt,ut=ue+Ce+mt;We(Tt,F,rn,ut)}}}function Ge(Q,ue,le){l.push(Q),l.push(ue),l.push(le)}function Gt(Q,ue,le){at(Q),at(ue),at(le);let Ce=s.length/3,xe=v.generateTopUV(n,s,Ce-3,Ce-2,Ce-1);vt(xe[0]),vt(xe[1]),vt(xe[2])}function We(Q,ue,le,Ce){at(Q),at(ue),at(Ce),at(ue),at(le),at(Ce);let xe=s.length/3,tt=v.generateSideWallUV(n,s,xe-6,xe-3,xe-2,xe-1);vt(tt[0]),vt(tt[1]),vt(tt[3]),vt(tt[1]),vt(tt[2]),vt(tt[3])}function at(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function vt(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ty(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ld[s.type]().fromJSON(s)),new i(n,e.options)}},Ey={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ne(r,o),new ne(a,l),new ne(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ne(o,1-l),new ne(c,1-u),new ne(d,1-p),new ne(_,1-g)]:[new ne(a,1-l),new ne(h,1-u),new ne(f,1-p),new ne(m,1-g)]}};function Ty(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ja=class i extends Oc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ja=class i extends ot{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=st(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new I,d=new ne,f=new I,p=new I,_=new I,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let v=0;v<=t;v++){let b=n+v*h*s,M=Math.sin(b),A=Math.cos(b);for(let y=0;y<=e.length-1;y++){u.x=e[y].x*M,u.y=e[y].y,u.z=e[y].x*A,o.push(u.x,u.y,u.z),d.x=v/t,d.y=y/(e.length-1),a.push(d.x,d.y);let x=l[3*y+0]*M,S=l[3*y+1],C=l[3*y+0]*A;c.push(x,S,C)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let M=b+v*e.length,A=M,y=M+e.length,x=M+e.length+1,S=M+1;r.push(A,y,S),r.push(x,S,y)}this.setIndex(r),this.setAttribute("position",new Ve(o,3)),this.setAttribute("uv",new Ve(a,2)),this.setAttribute("normal",new Ve(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Lt=class i extends ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*d-o;for(let b=0;b<c;b++){let M=b*u-r;p.push(M,-v,0),_.push(0,0,1),m.push(b/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let b=v+c*g,M=v+c*(g+1),A=v+1+c*(g+1),y=v+1+c*g;f.push(b,M,y),f.push(M,A,y)}this.setIndex(f),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Qa=class i extends ot{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new I,p=new ne;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let _=0;_<s;_++){let m=_*(n+1);for(let g=0;g<n;g++){let v=g+m,b=v,M=v+n+1,A=v+n+2,y=v+1;a.push(b,M,y),a.push(M,A,y)}}this.setIndex(a),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ws=class i extends ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,d=new I,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let v=[],b=g/n,M=o+b*a,A=e*Math.cos(M),y=Math.sqrt(e*e-A*A),x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let C=S/t,T=s+C*r;u.x=-y*Math.cos(T),u.y=A,u.z=y*Math.sin(T),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(C+x,1-b),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let b=h[g][v+1],M=h[g][v],A=h[g+1][v],y=h[g+1][v+1];(g!==0||o>0)&&f.push(b,M,y),(g!==n-1||l<Math.PI)&&f.push(M,A,y)}this.setIndex(f),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Io=class i extends ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new I,f=new I,p=new I;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,b=(s+1)*(_-1)+m,M=(s+1)*_+m;l.push(g,v,M),l.push(v,b,M)}this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Dr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Mg(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Mg(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function In(i){let e={};for(let t=0;t<i.length;t++){let n=Dr(i[t]);for(let s in n)e[s]=n[s]}return e}function Mg(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ay(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Gh={clone:Dr,merge:In},Ry=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ft=class extends Un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ry,this.fragmentShader=Cy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Dr(e.uniforms),this.uniformsGroups=Ay(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ae().setHex(s.value);break;case"v2":this.uniforms[n].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ne().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Vc=class extends Ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},nt=class extends Un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zh,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xn=class extends nt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Wc=class extends Un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=t0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xc=class extends Un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Sa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Iy(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Sg(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Py(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Oi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qc=class extends Oi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rd,endingEnd:Rd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cd:r=e,a=2*t-n;break;case Id:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cd:o=e,l=2*n-t;break;case Id:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,b=(-1-f)*m+(1.5+f)*_+.5*p,M=f*m-f*_;for(let A=0;A!==a;++A)r[A]=g*o[h+A]+v*o[c+A]+b*o[l+A]+M*o[u+A];return r}},Yc=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},$c=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Kc=class extends Oi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=f*d+p*2,v=u[g],b=u[g+1],M=e*d+p*2,A=h[M],y=h[M+1],x=Dy(n,t,v,A,s);r[p]=v0(x,_,b,y,m)}return r}};function v0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Ly(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Dy(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=v0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Ly(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Gn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zs(t,this.TimeBufferType),this.values=zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zs(e.times,Array),values:zs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Sa(e.settings)&&(n.settings={inTangents:zs(e.settings.inTangents,Array),outTangents:zs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Kc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gr:t=this.InterpolantFactoryMethodDiscrete;break;case xr:t=this.InterpolantFactoryMethodLinear;break;case Sc:t=this.InterpolantFactoryMethodSmooth;break;case Ad:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return xr;case this.InterpolantFactoryMethodSmooth:return Sc;case this.InterpolantFactoryMethodBezier:return Ad}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Sa(this.settings)&&(bg(this.settings.inTangents,e),bg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Sa(this.settings)&&(wg(this.settings.inTangents,e),wg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){qe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&_v(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bg(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function wg(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=xr;var ds=class extends Gn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=gr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}};el.prototype.ValueTypeName="color";var fs=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}};fs.prototype.ValueTypeName="number";var Zc=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)yn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ps=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Zc(this.times,this.values,this.getValueSize(),e)}};ps.prototype.ValueTypeName="quaternion";ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Gn{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=gr;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}};Xs.prototype.ValueTypeName="vector";var tl=class{constructor(e="",t=-1,n=[],s=e0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=wi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Uy(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Gn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Iy(l);l=Sg(l,1,h),c=Sg(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new fs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ny(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fs;case"vector":case"vector2":case"vector3":case"vector4":return Xs;case"color":return el;case"quaternion":return ps;case"bool":case"boolean":return ds;case"string":return ms}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Uy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ny(i.type);if(i.times===void 0){let n=[],s=[];Py(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Sa(i.settings)&&(t.settings={inTangents:zs(i.settings.inTangents,Float32Array),outTangents:zs(i.settings.outTangents,Float32Array)}),t}var Di={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Eg(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Eg(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Eg(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Jc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},y0=new Jc,Bi=class{constructor(e){this.manager=e!==void 0?e:y0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Bi.DEFAULT_MATERIAL_NAME="__DEFAULT";var cs={},Fd=class extends Error{constructor(e,t){super(e),this.response=t}},Po=class extends Bi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Di.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(cs[e]!==void 0){cs[e].push({onLoad:t,onProgress:n,onError:s});return}cs[e]=[],cs[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Be("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=cs[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,_=0,m=new ReadableStream({start(g){v();function v(){u.read().then(({done:b,value:M})=>{if(b)g.close();else{_+=M.byteLength;let A=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let y=0,x=h.length;y<x;y++){let S=h[y];S.onProgress&&S.onProgress(A)}g.enqueue(M),v()}},b=>{g.error(b)})}}});return new Response(m)}else throw new Fd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Di.add(`file:${e}`,c);let h=cs[e];delete cs[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=cs[e];if(h===void 0)throw this.manager.itemError(e),c;delete cs[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var co=new WeakMap,jc=class extends Bi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Di.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=co.get(o);u===void 0&&(u=[],co.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=xo("img");function l(){h(),t&&t(this);let u=co.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}co.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Di.remove(`image:${e}`);let d=co.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}co.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Di.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Er=class extends Bi{constructor(e){super(e)}load(e,t,n,s){let r=new un,o=new jc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Tr=class extends yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},nl=class extends Tr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},wd=new Ne,Tg=new I,Ag=new I,Lo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gs,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tg),Ag.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ag),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){wd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===go||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(wd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vc=new I,yc=new yn,Li=new I,il=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vc,yc,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vc,yc,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(vc,yc,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vc,yc,Li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Bs=new I,Rg=new ne,Cg=new ne,hn=class extends il{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z)}getViewSize(e,t){return this.getViewBounds(e,Rg,Cg),t.subVectors(Cg,Rg)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ba*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Od=class extends Lo{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=_r*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},sl=class extends Tr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Od}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Bd=class extends Lo{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}},rl=class extends Tr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},gs=class extends il{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zd=class extends Lo{constructor(){super(new gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ar=class extends Tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new zd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var xs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Rr=class extends ot{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ed=new WeakMap,ol=class extends Bi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Be("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Be("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Di.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Ed.has(o)===!0?(s&&s(Ed.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Di.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ed.set(l,c),Di.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Di.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ho=-90,uo=1,qs=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(ho,uo,e,t);s.layers=this.layers,this.add(s);let r=new hn(ho,uo,e,t);r.layers=this.layers,this.add(r);let o=new hn(ho,uo,e,t);o.layers=this.layers,this.add(o);let a=new hn(ho,uo,e,t);a.layers=this.layers,this.add(a);let l=new hn(ho,uo,e,t);l.layers=this.layers,this.add(l);let c=new hn(ho,uo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===go)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Qc=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var yf="\\[\\]\\.:\\/",Fy=new RegExp("["+yf+"]","g"),Mf="[^"+yf+"]",Oy="[^"+yf.replace("\\.","")+"]",By=/((?:WC+[\/:])*)/.source.replace("WC",Mf),zy=/(WCOD+)?/.source.replace("WCOD",Oy),ky=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mf),Hy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mf),Gy=new RegExp("^"+By+zy+ky+Hy+"$"),Vy=["material","materials","bones","map"],Mc=["__proto__","constructor","prototype"],kd=class{constructor(e,t,n){let s=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fy,"")}static parseTrackName(e){let t=Gy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(Mc.includes(n)||Mc.includes(t.objectIndex)||Mc.includes(s)||Mc.includes(r)){qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=kd;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oT=new Float32Array(1);var Af=class Af{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Af.prototype.isMatrix2=!0;var Hd=Af;function Sf(i,e,t,n){let s=Wy(n);switch(t){case af:return i*e;case rh:return i*e/s.components*s.byteLength;case oh:return i*e/s.components*s.byteLength;case $s:return i*e*2/s.components*s.byteLength;case ah:return i*e*2/s.components*s.byteLength;case lf:return i*e*3/s.components*s.byteLength;case li:return i*e*4/s.components*s.byteLength;case lh:return i*e*4/s.components*s.byteLength;case hl:case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case dl:case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hh:case dh:return Math.max(i,16)*Math.max(e,8)/4;case ch:case uh:return Math.max(i,8)*Math.max(e,8)/2;case fh:case ph:case gh:case xh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mh:case pl:case _h:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Mh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case bh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Th:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ah:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Rh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ch:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ih:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ph:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Lh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Dh:case Nh:case Uh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Fh:case Oh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ml:case Bh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wy(i){switch(i){case Vn:case nf:return{byteLength:1,components:1};case Fo:case sf:case dn:return{byteLength:2,components:1};case ih:case sh:return{byteLength:2,components:4};case Qn:case nh:case Cn:return{byteLength:4,components:1};case rf:case of:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function G0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function qy(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let _=d[f],m=d[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let m=d[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Yy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$y=`#ifdef USE_ALPHAHASH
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
#endif`,Ky=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qy=`#ifdef USE_AOMAP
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
#endif`,eM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tM=`#ifdef USE_BATCHING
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
#endif`,nM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,oM=`#ifdef USE_IRIDESCENCE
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
#endif`,aM=`#ifdef USE_BUMPMAP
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
#endif`,lM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gM=`#define PI 3.141592653589793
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
} // validated`,xM=`vec3 transformedNormal = objectNormal;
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
#endif`,_M=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,MM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,SM="gl_FragColor = linearToOutputTexel( gl_FragColor );",bM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wM=`#ifdef USE_ENVMAP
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
#endif`,EM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,TM=`#ifdef USE_ENVMAP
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
#endif`,AM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,RM=`#ifdef USE_ENVMAP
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
#endif`,CM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,IM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,PM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,LM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,DM=`#ifdef USE_GRADIENTMAP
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
}`,NM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,UM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,FM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,OM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,BM=`#ifdef USE_ANISOTROPY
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
#endif`,zM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,HM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,GM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,VM=`PhysicalMaterial material;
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
#endif`,WM=`uniform sampler2D dfgLUT;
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
}`,XM=`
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
#endif`,qM=`#if defined( RE_IndirectDiffuse )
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
#endif`,YM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$M=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,KM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ZM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,JM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,QM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nS=`#if defined( USE_POINTS_UV )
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
#endif`,iS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,oS=`#if defined( USE_MORPHCOLORS )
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
#endif`,aS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lS=`#ifdef USE_MORPHTARGETS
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
#endif`,cS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mS=`#ifdef USE_NORMALMAP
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
#endif`,gS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_S=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,MS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,SS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ES=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,TS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,AS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,RS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,CS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,IS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,PS=`float getShadowMask() {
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
}`,LS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,DS=`#ifdef USE_SKINNING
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
#endif`,NS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,US=`#ifdef USE_SKINNING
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
#endif`,FS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,OS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,BS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kS=`#ifdef USE_TRANSMISSION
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
#endif`,HS=`#ifdef USE_TRANSMISSION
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
#endif`,GS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,YS=`uniform sampler2D t2D;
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
}`,$S=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KS=`uniform float backgroundBlurriness;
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
}`,ZS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jS=`#include <common>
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
}`,QS=`#if DEPTH_PACKING == 3200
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
}`,e1=`#define DISTANCE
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
}`,t1=`#define DISTANCE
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s1=`uniform float scale;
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
}`,r1=`uniform vec3 diffuse;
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
}`,o1=`#include <common>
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
}`,a1=`uniform vec3 diffuse;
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
}`,l1=`#define LAMBERT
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
}`,c1=`#define LAMBERT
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
}`,h1=`#define MATCAP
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
}`,u1=`#define MATCAP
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
}`,d1=`#define NORMAL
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
}`,f1=`#define NORMAL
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
}`,p1=`#define PHONG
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
}`,m1=`#define PHONG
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
}`,g1=`#define STANDARD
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
}`,x1=`#define STANDARD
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
}`,_1=`#define TOON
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
}`,v1=`#define TOON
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
}`,y1=`uniform float size;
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
}`,M1=`uniform vec3 diffuse;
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
}`,S1=`#include <common>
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
}`,b1=`uniform vec3 color;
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
}`,w1=`uniform float rotation;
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
}`,E1=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Yy,alphahash_pars_fragment:$y,alphamap_fragment:Ky,alphamap_pars_fragment:Zy,alphatest_fragment:Jy,alphatest_pars_fragment:jy,aomap_fragment:Qy,aomap_pars_fragment:eM,batching_pars_vertex:tM,batching_vertex:nM,begin_vertex:iM,beginnormal_vertex:sM,bsdfs:rM,iridescence_fragment:oM,bumpmap_pars_fragment:aM,clipping_planes_fragment:lM,clipping_planes_pars_fragment:cM,clipping_planes_pars_vertex:hM,clipping_planes_vertex:uM,color_fragment:dM,color_pars_fragment:fM,color_pars_vertex:pM,color_vertex:mM,common:gM,defaultnormal_vertex:xM,displacementmap_pars_vertex:_M,displacementmap_vertex:vM,emissivemap_fragment:yM,emissivemap_pars_fragment:MM,colorspace_fragment:SM,colorspace_pars_fragment:bM,envmap_fragment:wM,envmap_common_pars_fragment:EM,envmap_pars_fragment:TM,envmap_pars_vertex:AM,envmap_physical_pars_fragment:BM,envmap_vertex:RM,fog_vertex:CM,fog_pars_vertex:IM,fog_fragment:PM,fog_pars_fragment:LM,gradientmap_pars_fragment:DM,lightmap_pars_fragment:NM,lights_lambert_fragment:UM,lights_lambert_pars_fragment:FM,lights_pars_begin:OM,lights_toon_fragment:zM,lights_toon_pars_fragment:kM,lights_phong_fragment:HM,lights_phong_pars_fragment:GM,lights_physical_fragment:VM,lights_physical_pars_fragment:WM,lights_fragment_begin:XM,lights_fragment_maps:qM,lights_fragment_end:YM,lightprobes_pars_fragment:$M,logdepthbuf_fragment:KM,logdepthbuf_pars_fragment:ZM,logdepthbuf_pars_vertex:JM,logdepthbuf_vertex:jM,map_fragment:QM,map_pars_fragment:eS,map_particle_fragment:tS,map_particle_pars_fragment:nS,metalnessmap_fragment:iS,metalnessmap_pars_fragment:sS,morphinstance_vertex:rS,morphcolor_vertex:oS,morphnormal_vertex:aS,morphtarget_pars_vertex:lS,morphtarget_vertex:cS,normal_fragment_begin:hS,normal_fragment_maps:uS,normal_pars_fragment:dS,normal_pars_vertex:fS,normal_vertex:pS,normalmap_pars_fragment:mS,clearcoat_normal_fragment_begin:gS,clearcoat_normal_fragment_maps:xS,clearcoat_pars_fragment:_S,iridescence_pars_fragment:vS,opaque_fragment:yS,packing:MS,premultiplied_alpha_fragment:SS,project_vertex:bS,dithering_fragment:wS,dithering_pars_fragment:ES,roughnessmap_fragment:TS,roughnessmap_pars_fragment:AS,shadowmap_pars_fragment:RS,shadowmap_pars_vertex:CS,shadowmap_vertex:IS,shadowmask_pars_fragment:PS,skinbase_vertex:LS,skinning_pars_vertex:DS,skinning_vertex:NS,skinnormal_vertex:US,specularmap_fragment:FS,specularmap_pars_fragment:OS,tonemapping_fragment:BS,tonemapping_pars_fragment:zS,transmission_fragment:kS,transmission_pars_fragment:HS,uv_pars_fragment:GS,uv_pars_vertex:VS,uv_vertex:WS,worldpos_vertex:XS,background_vert:qS,background_frag:YS,backgroundCube_vert:$S,backgroundCube_frag:KS,cube_vert:ZS,cube_frag:JS,depth_vert:jS,depth_frag:QS,distance_vert:e1,distance_frag:t1,equirect_vert:n1,equirect_frag:i1,linedashed_vert:s1,linedashed_frag:r1,meshbasic_vert:o1,meshbasic_frag:a1,meshlambert_vert:l1,meshlambert_frag:c1,meshmatcap_vert:h1,meshmatcap_frag:u1,meshnormal_vert:d1,meshnormal_frag:f1,meshphong_vert:p1,meshphong_frag:m1,meshphysical_vert:g1,meshphysical_frag:x1,meshtoon_vert:_1,meshtoon_frag:v1,points_vert:y1,points_frag:M1,shadow_vert:S1,shadow_frag:b1,sprite_vert:w1,sprite_frag:E1},Nr=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Fa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xt(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:Dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Ir});r.uniforms.tEquirect.value=t;let o=new Ye(s,r),a=t.minFilter;return t.minFilter===Hi&&(t.minFilter=en),new qs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Xh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new qs(1,10,null),this._boxMesh=new Ye(new Xt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===_s||e.mapping===Ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=S0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=M0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=S0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=M0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function qh(i,e,t){return new Nr(i,{minFilter:Hi,generateMipmaps:e,type:dn,colorSpace:Nn,depthBuffer:t})}function ko(i,e,t){return new Ft({name:i,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:Mn,blending:Ir,depthTest:!1,depthWrite:!1})}function M0(i){return ko(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function S0(i){return ko(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var T1=256,b0=256,A1=512,If=class{constructor(e){this._cubeMapGenerator=new Xh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(xl(6/r),16),T1),a=Math.min(2*o,b0),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=qh(o,!1,!1),n.texture.minFilter=en);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=R1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===_s||e.mapping===Ys?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(xl(s),b0),A1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=qh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function R1(){return ko("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var be={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Wi={basic:{uniforms:In([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:In([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:In([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:In([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:In([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new ae(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:In([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:In([be.points,be.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:In([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:In([be.common,be.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:In([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:In([be.sprite,be.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:In([be.common,be.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:In([be.lights,be.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Wi.physical={uniforms:In([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Vh={r:0,b:0,g:0},C1=new Ne,V0=new je;V0.set(-1,0,0,0,1,0,0,0,1);function I1(i,e,t,n,s,r){let o=new ae(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function _(A){let y=A.isScene===!0?A.background:null;if(y&&y.isTexture){let x=y.mapping;(x===_s||x===Ys||x===al||x===ll)&&A.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(A):y=e.get(y)}return y}function m(A){let y=A.background,x=f.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(A,x));let S=A.backgroundBlurriness;if(x.texture!==y||x.version!==y.pmremVersion||x.blurriness!==S){let C=y.image;if(!(C&&(y.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new If(i)),x.renderTarget=p.fromTexture(y,S,x.renderTarget),x.texture!==y&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),y.addEventListener("dispose",x.onTextureDispose),x.texture=y),x.version=y.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(A){let y=!1,x=_(A);x===null?b(o,a):x&&x.isColor&&(b(x,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,y){let x=_(y);x&&x.isCubeTexture?(c===void 0&&(c=new Ye(new Xt(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:Dr(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(C1.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(V0),c.material.toneMapped=lt.getTransfer(x.colorSpace)!==Ct,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ye(new Lt(2,2),new Ft({name:"BackgroundMaterial",uniforms:Dr(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=lt.getTransfer(x.colorSpace)!==Ct,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function b(A,y){A.getRGB(Vh,vf(i)),t.buffers.color.setClear(Vh.r,Vh.g,Vh.b,y,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(A,y=1){o.set(A),a=y,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,b(o,a)},render:g,addToRenderList:v,dispose:M}}function P1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(P,L,N,O,k){let X=!1,H=u(P,O,N,L);r!==H&&(r=H,c(r.object)),X=f(P,O,N,k),X&&p(P,O,N,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,M(P,L,N,O),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,L,N,O){let k=O.wireframe===!0,X=n[L.id];X===void 0&&(X={},n[L.id]=X);let H=P.isInstancedMesh===!0?P.id:0,ee=X[H];ee===void 0&&(ee={},X[H]=ee);let W=ee[N.id];W===void 0&&(W={},ee[N.id]=W);let te=W[k];return te===void 0&&(te=d(l()),W[k]=te),te}function d(P){let L=[],N=[],O=[];for(let k=0;k<t;k++)L[k]=0,N[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:O,object:P,attributes:{},index:null}}function f(P,L,N,O){let k=r.attributes,X=L.attributes,H=0,ee=N.getAttributes();for(let W in ee)if(ee[W].location>=0){let fe=k[W],Re=X[W];if(Re===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(Re=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(Re=P.instanceColor)),fe===void 0||fe.attribute!==Re||Re&&fe.data!==Re.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function p(P,L,N,O){let k={},X=L.attributes,H=0,ee=N.getAttributes();for(let W in ee)if(ee[W].location>=0){let fe=X[W];fe===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(fe=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(fe=P.instanceColor));let Re={};Re.attribute=fe,fe&&fe.data&&(Re.data=fe.data),k[W]=Re,H++}r.attributes=k,r.attributesNum=H,r.index=O}function _(){let P=r.newAttributes;for(let L=0,N=P.length;L<N;L++)P[L]=0}function m(P){g(P,0)}function g(P,L){let N=r.newAttributes,O=r.enabledAttributes,k=r.attributeDivisors;N[P]=1,O[P]===0&&(i.enableVertexAttribArray(P),O[P]=1),k[P]!==L&&(i.vertexAttribDivisor(P,L),k[P]=L)}function v(){let P=r.newAttributes,L=r.enabledAttributes;for(let N=0,O=L.length;N<O;N++)L[N]!==P[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function b(P,L,N,O,k,X,H){H===!0?i.vertexAttribIPointer(P,L,N,k,X):i.vertexAttribPointer(P,L,N,O,k,X)}function M(P,L,N,O){_();let k=O.attributes,X=N.getAttributes(),H=L.defaultAttributeValues;for(let ee in X){let W=X[ee];if(W.location>=0){let te=k[ee];if(te===void 0&&(ee==="instanceMatrix"&&P.instanceMatrix&&(te=P.instanceMatrix),ee==="instanceColor"&&P.instanceColor&&(te=P.instanceColor)),te!==void 0){let fe=te.normalized,Re=te.itemSize,Qe=e.get(te);if(Qe===void 0)continue;let $=Qe.buffer,ve=Qe.type,Ie=Qe.bytesPerElement,He=ve===i.INT||ve===i.UNSIGNED_INT||te.gpuType===nh;if(te.isInterleavedBufferAttribute){let ye=te.data,Ge=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,Gt=te.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let We=0;We<W.locationSize;We++)g(W.location+We,ye.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let We=0;We<W.locationSize;We++)m(W.location+We);i.bindBuffer(i.ARRAY_BUFFER,$);for(let We=0;We<W.locationSize;We++)b(W.location+We,Re/W.locationSize,ve,fe,Ge*Ie,(Gt+Re/W.locationSize*We)*Ie,He)}else{if(te.isInstancedBufferAttribute){for(let ye=0;ye<W.locationSize;ye++)g(W.location+ye,te.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ye=0;ye<W.locationSize;ye++)m(W.location+ye);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ye=0;ye<W.locationSize;ye++)b(W.location+ye,Re/W.locationSize,ve,fe,Re*Ie,Re/W.locationSize*ye*Ie,He)}}else if(H!==void 0){let fe=H[ee];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(W.location,fe);break;case 3:i.vertexAttrib3fv(W.location,fe);break;case 4:i.vertexAttrib4fv(W.location,fe);break;default:i.vertexAttrib1fv(W.location,fe)}}}}v()}function A(){C();for(let P in n){let L=n[P];for(let N in L){let O=L[N];for(let k in O){let X=O[k];for(let H in X)h(X[H].object),delete X[H];delete O[k]}}delete n[P]}}function y(P){if(n[P.id]===void 0)return;let L=n[P.id];for(let N in L){let O=L[N];for(let k in O){let X=O[k];for(let H in X)h(X[H].object),delete X[H];delete O[k]}}delete n[P.id]}function x(P){for(let L in n){let N=n[L];for(let O in N){let k=N[O];if(k[P.id]===void 0)continue;let X=k[P.id];for(let H in X)h(X[H].object),delete X[H];delete k[P.id]}}}function S(P){for(let L in n){let N=n[L],O=P.isInstancedMesh===!0?P.id:0,k=N[O];if(k!==void 0){for(let X in k){let H=k[X];for(let ee in H)h(H[ee].object),delete H[ee];delete k[X]}delete N[O],Object.keys(N).length===0&&delete n[L]}}}function C(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function L1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function D1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==li&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Vn&&x!==Cn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:M,maxSamples:A,samples:y}}function N1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Jn,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,b=v*4,M=g.clippingState||null;l.value=M,M=h(p,d,b,f);for(let A=0;A!==b;++A)M[A]=t[A];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,M=f;b!==_;++b,M+=4)o.copy(u[b]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var w0=256,U1=3,F1=20,W0=256,X0=16,O1=3,B1=new I,z1=new ae,zo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=B1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(z1));let m=new qs(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(w0,xl(e))}_fromTexture(e,t){e.mapping===_s||e.mapping===Ys?this._setSize(e.image.length===0?w0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=qh(e,!1,!1),n=Math.log2(e)-U1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=k1(),this._integrationMaterial=H1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/X0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-O1)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(W0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=G1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function k1(){return ko("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${W0}u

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
	`)}function H1(){return ko("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:X0}},`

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
	`)}function G1(){return ko("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${F1}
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
	`)}function V1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===al||f===ll)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Nr(p.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===al||f===ll,_=f===_s||f===Ys;if(p||_){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new zo(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new zo(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===al?d.mapping=_s:f===ll&&(d.mapping=Ys),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function W1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&oi("WebGLRenderer: "+n+" extension not supported."),s}}}function X1(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,b=m.count>=65535?bo:So,M=new b(Math.ceil(v/3)*6,1),A=M.array;if(_!==null){let x=_.array;g=_.version;for(let S=0,C=0;S<v;S+=3){let T=x[S+0],P=x[S+1],L=x[S+2];A[C++]=T,A[C++]=P,A[C++]=P,A[C++]=L,A[C++]=L,A[C++]=T}}else{g=m.version;for(let x=0,S=0;x<v;x+=3){let C=x+0,T=x+1,P=x+2;A[S++]=C,A[S++]=T,A[S++]=T,A[S++]=P,A[S++]=P,A[S++]=C}}M.version=g;let y=r.get(p);y&&e.remove(y),r.set(p,M)}function d(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function q1(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Y1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function $1(i,e,t){let n=new WeakMap,s=new ft;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let C=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let M=a.attributes.position.count*b,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let y=new Float32Array(M*A*4*u),x=new Ca(y,M,A,u);x.type=Cn,x.needsUpdate=!0;let S=b*4;for(let T=0;T<u;T++){let P=m[T],L=g[T],N=v[T],O=M*A*4*T;for(let k=0;k<P.count;k++){let X=k*S;f===!0&&(s.fromBufferAttribute(P,k),y[O+X+0]=s.x,y[O+X+1]=s.y,y[O+X+2]=s.z,y[O+X+3]=0),p===!0&&(s.fromBufferAttribute(L,k),y[O+X+4]=s.x,y[O+X+5]=s.y,y[O+X+6]=s.z,y[O+X+7]=0),_===!0&&(s.fromBufferAttribute(N,k),y[O+X+8]=s.x,y[O+X+9]=s.y,y[O+X+10]=s.z,y[O+X+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new ne(M,A)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function K1(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Z1={[$d]:"LINEAR_TONE_MAPPING",[Kd]:"REINHARD_TONE_MAPPING",[Zd]:"CINEON_TONE_MAPPING",[Jd]:"ACES_FILMIC_TONE_MAPPING",[Qd]:"AGX_TONE_MAPPING",[ef]:"NEUTRAL_TONE_MAPPING",[jd]:"CUSTOM_TONE_MAPPING"};function J1(i,e,t,n,s,r){let o=new ln(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ot;h.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let u=new Vc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ye(h,u),f=new gs(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,b=[],M=!1,A=performance.now();this.setSize=function(y,x){o.setSize(y,x),a!==null&&a.setSize(y,x),l!==null&&l.setSize(y,x);for(let S=0;S<b.length;S++){let C=b[S];C.setSize&&C.setSize(y,x)}},this.setEffects=function(y){b=y,M=b.length>0&&b[0].isRenderPass===!0;let x=o.width,S=o.height;b.length>0&&a===null&&(a=new ln(x,S,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new ln(x,S,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&b.some(T=>T.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new Si(x,S),r===!0&&(c.format=Gi,c.type=Lr)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let T=0;T<b.length;T++){let P=b[T];P.setSize&&P.setSize(x,S),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(y,x){if(m||y.toneMapping===ki&&b.length===0)return!1;if(v=x,x!==null){let S=x.width,C=x.height;(o.width!==S||o.height!==C)&&this.setSize(S,C)}return M===!1&&y.setRenderTarget(o),g=y.toneMapping,y.toneMapping=ki,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=g,m=!0;let x=performance.now(),S=(x-A)/1e3;A=x;let C=o,T=a;for(let P=0;P<b.length;P++){let L=b[P];L.enabled!==!1&&(L.render(y,T,C,S),L.needsSwap!==!1&&(C=T,T=T===a?l:a))}if(p!==y.outputColorSpace||_!==y.toneMapping){p=y.outputColorSpace,_=y.toneMapping,u.defines={},lt.getTransfer(p)===Ct&&(u.defines.SRGB_TRANSFER="");let P=Z1[_];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,y.setRenderTarget(v),y.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var q0=new un,Y0=new Si(1,1),$0=new Ba(1),K0=new Ca,Z0=new Dc,J0=new Fa,E0=[],T0=[],A0=new Float32Array(16),R0=new Float32Array(9),C0=new Float32Array(4);function Ho(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=E0[s];if(r===void 0&&(r=new Float32Array(s),E0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function fn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $h(i,e){let t=T0[e];t===void 0&&(t=new Int32Array(e),T0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function j1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2fv(this.addr,e),pn(t,e)}}function eb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;i.uniform3fv(this.addr,e),pn(t,e)}}function tb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4fv(this.addr,e),pn(t,e)}}function nb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;C0.set(n),i.uniformMatrix2fv(this.addr,!1,C0),pn(t,n)}}function ib(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;R0.set(n),i.uniformMatrix3fv(this.addr,!1,R0),pn(t,n)}}function sb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;A0.set(n),i.uniformMatrix4fv(this.addr,!1,A0),pn(t,n)}}function rb(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2iv(this.addr,e),pn(t,e)}}function ab(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3iv(this.addr,e),pn(t,e)}}function lb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4iv(this.addr,e),pn(t,e)}}function cb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2uiv(this.addr,e),pn(t,e)}}function ub(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3uiv(this.addr,e),pn(t,e)}}function db(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4uiv(this.addr,e),pn(t,e)}}function Kh(i){return i.version===0&&(i.compareFunction=df,i.needsUpdate=!0),i}function fb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Kh(Y0):r=q0,t.setTexture2D(e||r,s)}function pb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Z0,s)}function mb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Kh($0):r=J0,t.setTextureCube(e||r,s)}function gb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||K0,s)}function xb(i){switch(i){case 5126:return j1;case 35664:return Q1;case 35665:return eb;case 35666:return tb;case 35674:return nb;case 35675:return ib;case 35676:return sb;case 5124:case 35670:return rb;case 35667:case 35671:return ob;case 35668:case 35672:return ab;case 35669:case 35673:return lb;case 5125:return cb;case 36294:return hb;case 36295:return ub;case 36296:return db;case 35678:case 36198:case 36298:case 36306:case 35682:return fb;case 35679:case 36299:case 36307:return pb;case 35680:case 36300:case 36308:case 36293:return mb;case 36289:case 36303:case 36311:case 36292:return gb}}function _b(i,e){i.uniform1fv(this.addr,e)}function vb(i,e){let t=Ho(e,this.size,2);i.uniform2fv(this.addr,t)}function yb(i,e){let t=Ho(e,this.size,3);i.uniform3fv(this.addr,t)}function Mb(i,e){let t=Ho(e,this.size,4);i.uniform4fv(this.addr,t)}function Sb(i,e){let t=Ho(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function bb(i,e){let t=Ho(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wb(i,e){let t=Ho(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Eb(i,e){i.uniform1iv(this.addr,e)}function Tb(i,e){i.uniform2iv(this.addr,e)}function Ab(i,e){i.uniform3iv(this.addr,e)}function Rb(i,e){i.uniform4iv(this.addr,e)}function Cb(i,e){i.uniform1uiv(this.addr,e)}function Ib(i,e){i.uniform2uiv(this.addr,e)}function Pb(i,e){i.uniform3uiv(this.addr,e)}function Lb(i,e){i.uniform4uiv(this.addr,e)}function Db(i,e,t){let n=this.cache,s=e.length,r=$h(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Kh(Y0):o=q0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Nb(i,e,t){let n=this.cache,s=e.length,r=$h(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Z0,r[o])}function Ub(i,e,t){let n=this.cache,s=e.length,r=$h(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Kh($0):o=J0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Fb(i,e,t){let n=this.cache,s=e.length,r=$h(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||K0,r[o])}function Ob(i){switch(i){case 5126:return _b;case 35664:return vb;case 35665:return yb;case 35666:return Mb;case 35674:return Sb;case 35675:return bb;case 35676:return wb;case 5124:case 35670:return Eb;case 35667:case 35671:return Tb;case 35668:case 35672:return Ab;case 35669:case 35673:return Rb;case 5125:return Cb;case 36294:return Ib;case 36295:return Pb;case 36296:return Lb;case 35678:case 36198:case 36298:case 36306:case 35682:return Db;case 35679:case 36299:case 36307:return Nb;case 35680:case 36300:case 36308:case 36293:return Ub;case 36289:case 36303:case 36311:case 36292:return Fb}}var Pf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xb(t.type)}},Lf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ob(t.type)}},Df=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Rf=/(\w+)(\])?(\[|\.)?/g;function I0(i,e){i.seq.push(e),i.map[e.id]=e}function Bb(i,e,t){let n=i.name,s=n.length;for(Rf.lastIndex=0;;){let r=Rf.exec(n),o=Rf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){I0(t,c===void 0?new Pf(a,i,e):new Lf(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Df(a),I0(t,u)),t=u}}}var Bo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Bb(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function P0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var zb=37297,kb=0;function Hb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var L0=new je;function Gb(i){lt._getMatrix(L0,lt.workingColorSpace,i);let e=`mat3( ${L0.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case Aa:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function D0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Hb(i.getShaderSource(e),a)}else return r}function Vb(i,e){let t=Gb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Wb={[$d]:"Linear",[Kd]:"Reinhard",[Zd]:"Cineon",[Jd]:"ACESFilmic",[Qd]:"AgX",[ef]:"Neutral",[jd]:"Custom"};function Xb(i,e){let t=Wb[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wh=new I;function qb(){lt.getLuminanceCoefficients(Wh);let i=Wh.x.toFixed(4),e=Wh.y.toFixed(4),t=Wh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vl).join(`
`)}function $b(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Kb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function vl(i){return i!==""}function N0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function U0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Zb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nf(i){return i.replace(Zb,Jb)}function Jb(i,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Nf(t)}var jb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function F0(i){return i.replace(jb,Qb)}function Qb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function O0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var ew={[Cr]:"SHADOWMAP_TYPE_PCF",[Do]:"SHADOWMAP_TYPE_VSM"};function tw(i){return ew[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nw={[Ys]:"ENVMAP_MODE_REFRACTION"};function iw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":nw[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sw={[Yd]:"ENVMAP_BLENDING_MULTIPLY",[Jg]:"ENVMAP_BLENDING_MIX",[jg]:"ENVMAP_BLENDING_ADD"};function rw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":sw[i.combine]||"ENVMAP_BLENDING_NONE"}function ow(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=tw(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=iw(t),u=rw(t),d=Yb(t),f=$b(r),p=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(vl).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(vl).join(`
`),m.length>0&&(m+=`
`)):(_=[O0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vl).join(`
`),m=[O0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?et.tonemapping_pars_fragment:"",t.toneMapping!==ki?Xb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Vb("linearToOutputTexel",t.outputColorSpace),qb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vl).join(`
`)),o=Nf(o),o=N0(o,t),o=U0(o,t),a=Nf(a),a=N0(a,t),a=U0(a,t),o=F0(o),a=F0(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===pf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+o,b=g+m+a,M=P0(s,s.VERTEX_SHADER,v),A=P0(s,s.FRAGMENT_SHADER,b);s.attachShader(p,M),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(T){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(A)||"",O=P.trim(),k=L.trim(),X=N.trim(),H=!0,ee=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,A);else{let W=D0(s,M,"vertex"),te=D0(s,A,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+O+`
`+W+`
`+te)}else O!==""?Be("WebGLProgram: Program Info Log:",O):(k===""||X==="")&&(ee=!1);ee&&(T.diagnostics={runnable:H,programLog:O,vertexShader:{log:k,prefix:_},fragmentShader:{log:X,prefix:m}})}s.deleteShader(M),s.deleteShader(A),x=new Bo(s,p),S=Kb(s,p)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,zb)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kb++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=A,this}var aw=0,Uf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ff(e),t.set(e,n)),n}},Ff=class{constructor(e){this.id=aw++,this.code=e,this.usedTimes=0}};function lw(i){return i===$s||i===pl||i===ml}function cw(i,e,t,n,s,r){let o=new Ia,a=new Uf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,C,T,P,L){let N=T.fog,O=P.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||k,X),ee=d[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Be("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let te=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,fe=te!==void 0?te.length:0,Re=0;O.morphAttributes.position!==void 0&&(Re=1),O.morphAttributes.normal!==void 0&&(Re=2),O.morphAttributes.color!==void 0&&(Re=3);let Qe,$,ve,Ie;if(ee){let Se=Wi[ee];Qe=Se.vertexShader,$=Se.fragmentShader}else{Qe=x.vertexShader,$=x.fragmentShader;let Se=a.getVertexShaderStage(x),rt=a.getFragmentShaderStage(x);a.update(x,Se,rt),ve=Se.id,Ie=rt.id}let He=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),Ge=P.isInstancedMesh===!0,Gt=P.isBatchedMesh===!0,We=!!x.map,at=!!x.matcap,vt=!!H,Q=vt&&H.isPMREMTexture===!0,ue=!!x.aoMap,le=!!x.lightMap,Ce=!!x.bumpMap&&x.wireframe===!1,xe=!!x.normalMap,tt=!!x.displacementMap,ze=!!x.emissiveMap,ht=!!x.metalnessMap,mt=!!x.roughnessMap,Tt=x.anisotropy>0,F=x.clearcoat>0,rn=x.diffuseRoughness>0,ut=x.dispersion>0,Dt=x.retroreflectivity>0,ce=x.iridescence>0,jt=x.sheen>0,Xe=x.transmission>0,Je=Tt&&!!x.anisotropyMap,R=F&&!!x.clearcoatMap,w=F&&!!x.clearcoatNormalMap,B=F&&!!x.clearcoatRoughnessMap,ie=rn&&!!x.diffuseRoughnessMap,j=ce&&!!x.iridescenceMap,he=ce&&!!x.iridescenceThicknessMap,pe=jt&&!!x.sheenColorMap,K=jt&&!!x.sheenRoughnessMap,Z=!!x.specularMap,de=!!x.specularColorMap,Pe=!!x.specularIntensityMap,D=Xe&&!!x.transmissionMap,Y=Xe&&!!x.thicknessMap,se=!!x.gradientMap,oe=!!x.alphaMap,_e=x.alphaTest>0,Me=!!x.alphaHash,$e=!!x.extensions,re=ki;x.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(re=i.toneMapping);let it=Q?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Fe={shaderID:ee,shaderType:x.type,shaderName:x.name,vertexShader:Qe,fragmentShader:$,defines:x.defines,customVertexShaderID:ve,customFragmentShaderID:Ie,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Gt,batchingColor:Gt&&P._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&P.instanceColor!==null,instancingMorph:Ge&&P.morphTexture!==null,outputColorSpace:He===null?i.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:We,matcap:at,envMap:vt,envMapMode:vt&&H.mapping,envMapPMREM:Q,envMapMaxLod:Q?it.length-1:null,envMapSize:Q?it[0].width:null,aoMap:ue,lightMap:le,bumpMap:Ce,normalMap:xe,displacementMap:tt,emissiveMap:ze,normalMapObjectSpace:xe&&x.normalMapType===n0,normalMapTangentSpace:xe&&x.normalMapType===zh,packedNormalMap:xe&&x.normalMapType===zh&&lw(x.normalMap.format),metalnessMap:ht,roughnessMap:mt,anisotropy:Tt,anisotropyMap:Je,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:B,diffuseRoughness:rn,diffuseRoughnessMap:ie,dispersion:ut,retroreflection:Dt,iridescence:ce,iridescenceMap:j,iridescenceThicknessMap:he,sheen:jt,sheenColorMap:pe,sheenRoughnessMap:K,specularMap:Z,specularColorMap:de,specularIntensityMap:Pe,transmission:Xe,transmissionMap:D,thicknessMap:Y,gradientMap:se,opaque:x.transparent===!1&&x.blending===No&&x.alphaToCoverage===!1,alphaMap:oe,alphaTest:_e,alphaHash:Me,combine:x.combine,mapUv:We&&f(x.map.channel),aoMapUv:ue&&f(x.aoMap.channel),lightMapUv:le&&f(x.lightMap.channel),bumpMapUv:Ce&&f(x.bumpMap.channel),normalMapUv:xe&&f(x.normalMap.channel),displacementMapUv:tt&&f(x.displacementMap.channel),emissiveMapUv:ze&&f(x.emissiveMap.channel),metalnessMapUv:ht&&f(x.metalnessMap.channel),roughnessMapUv:mt&&f(x.roughnessMap.channel),anisotropyMapUv:Je&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(x.sheenRoughnessMap.channel),specularMapUv:Z&&f(x.specularMap.channel),specularColorMapUv:de&&f(x.specularColorMap.channel),specularIntensityMapUv:Pe&&f(x.specularIntensityMap.channel),transmissionMapUv:D&&f(x.transmissionMap.channel),thicknessMapUv:Y&&f(x.thicknessMap.channel),alphaMapUv:oe&&f(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(xe||Tt),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(We||oe),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&xe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ye,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Re,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:We&&x.map.isVideoTexture===!0&&lt.getTransfer(x.map.colorSpace)===Ct,decodeVideoTextureEmissive:ze&&x.emissiveMap.isVideoTexture===!0&&lt.getTransfer(x.emissiveMap.colorSpace)===Ct,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Wt,flipSided:x.side===Mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$e&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&x.extensions.multiDraw===!0||Gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)S.push(C),S.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let S=d[x.type],C;if(S){let T=Wi[S];C=Gh.clone(T.uniforms)}else C=x.uniforms;return C}function b(x,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new ow(i,S,x,s),c.push(C),h.set(S,C)),C}function M(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function y(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:y}}function hw(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function uw(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function B0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function z0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,_,m,g){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=o(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=m,v.group=g),e++,v}function l(d,f,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let b=a(d,f,p,_,m,g);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):t.push(b)}function c(d,f,p,_,m,g){let v=a(d,f,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||uw),n.length>1&&n.sort(f||B0),s.length>1&&s.sort(f||B0)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function dw(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new z0,i.set(n,[o])):s>=r.length?(o=new z0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function fw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new ae};break;case"SpotLight":t={position:new I,direction:new I,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":t={color:new ae,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function pw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var mw=0;function gw(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function xw(i){let e=new fw,t=pw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new Ne,o=new Ne;function a(c){let h=0,u=0,d=0,f=0,p=0,_=0,m=0,g=0,v=0,b=0,M=0,A=0,y=0,x=0,S=0,C=0;c.sort(gw);for(let P=0,L=c.length;P<L;P++){let N=c[P],O=N.color,k=N.intensity,X=N.distance,H=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===$s?H=N.shadow.map.texture:H=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=O.r*k,u+=O.g*k,d+=O.b*k;else if(N.isSunLight){let ee=e.get(N);if(ee.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,te=t.get(N);te.shadowIntensity=W.intensity,te.shadowBias=W.bias,te.shadowNormalBias=W.normalBias,te.shadowRadius=W.radius,te.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=te,n.sunShadowMap[p]=H;let fe=W.getViewportCount();for(let Re=0;Re<fe;Re++)n.sunShadowMatrix[_+Re]=W.getMatrix(Re),n.sunShadowCascade[_+Re]=W._cascadeData[Re];_+=fe,p++}n.sun[f]=ee,f++}else if(N.isDirectionalLight){let ee=e.get(N);if(ee.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,te=t.get(N);te.shadowIntensity=W.intensity,te.shadowBias=W.bias,te.shadowNormalBias=W.normalBias,te.shadowRadius=W.radius,te.shadowMapSize=W.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=N.shadow.matrix,A++}n.directional[m]=ee,m++}else if(N.isSpotLight){let ee=e.get(N);ee.position.setFromMatrixPosition(N.matrixWorld),ee.color.copy(O).multiplyScalar(k),ee.distance=X,ee.coneCos=Math.cos(N.angle),ee.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ee.decay=N.decay,n.spot[v]=ee;let W=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,W.updateMatrices(N),N.castShadow&&C++),n.spotLightMatrix[v]=W.matrix,N.castShadow){let te=t.get(N);te.shadowIntensity=W.intensity,te.shadowBias=W.bias,te.shadowNormalBias=W.normalBias,te.shadowRadius=W.radius,te.shadowMapSize=W.mapSize,n.spotShadow[v]=te,n.spotShadowMap[v]=H,x++}v++}else if(N.isRectAreaLight){let ee=e.get(N);ee.color.copy(O).multiplyScalar(k),ee.halfWidth.set(N.width*.5,0,0),ee.halfHeight.set(0,N.height*.5,0),n.rectArea[b]=ee,b++}else if(N.isPointLight){let ee=e.get(N);if(ee.color.copy(N.color).multiplyScalar(N.intensity),ee.distance=N.distance,ee.decay=N.decay,N.castShadow){let W=N.shadow,te=t.get(N);te.shadowIntensity=W.intensity,te.shadowBias=W.bias,te.shadowNormalBias=W.normalBias,te.shadowRadius=W.radius,te.shadowMapSize=W.mapSize,te.shadowCameraNear=W.camera.near,te.shadowCameraFar=W.camera.far,n.pointShadow[g]=te,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=N.shadow.matrix,y++}n.point[g]=ee,g++}else if(N.isHemisphereLight){let ee=e.get(N);ee.skyColor.copy(N.color).multiplyScalar(k),ee.groundColor.copy(N.groundColor).multiplyScalar(k),n.hemi[M]=ee,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.sunLength!==f||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==b||T.hemiLength!==M||T.numSunShadows!==p||T.numDirectionalShadows!==A||T.numPointShadows!==y||T.numSpotShadows!==x||T.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=b,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,T.sunLength=f,T.directionalLength=m,T.pointLength=g,T.spotLength=v,T.rectAreaLength=b,T.hemiLength=M,T.numSunShadows=p,T.numDirectionalShadows=A,T.numPointShadows=y,T.numSpotShadows=x,T.numSpotMaps=S,n.version=mw++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let M=c[v];if(M.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(M.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function k0(i){let e=new xw(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function _w(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new k0(i),e.set(s,[a])):r>=o.length?(a=new k0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var vw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yw=`uniform sampler2D shadow_pass;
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
}`,Mw=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Sw=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],H0=new Ne,_l=new I,Cf=new I;function bw(i,e,t){let n=new Gs,s=new ne,r=new ne,o=new ft,a=new Wc,l=new Xc,c={},h=t.maxTextureSize,u={[zi]:Mn,[Mn]:zi,[Wt]:Wt},d=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:vw,fragmentShader:yw}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ot;p.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ye(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cr;let g=this.type;this.render=function(y,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Lg&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cr);let C=i.getRenderTarget(),T=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ir),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=g!==this.type;N&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(k=>k.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,k=y.length;O<k;O++){let X=y[O],H=X.shadow;if(H===void 0){Be("WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ee=H.getFrameExtents();s.multiply(ee),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,H.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=W,H.map===null||N===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Do){if(X.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new ln(s.x,s.y,{format:$s,type:dn,minFilter:en,magFilter:en,generateMipmaps:!1}),H.map.texture.name=X.name+".shadowMap",H.map.depthTexture=new Si(s.x,s.y,Cn),H.map.depthTexture.name=X.name+".shadowMapDepth",H.map.depthTexture.format=Ni,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ht,H.map.depthTexture.magFilter=Ht}else X.isPointLight?(H.map=new Nr(s.x),H.map.depthTexture=new Ba(s.x,Qn)):(H.map=new ln(s.x,s.y),H.map.depthTexture=new Si(s.x,s.y,Qn)),H.map.depthTexture.name=X.name+".shadowMap",H.map.depthTexture.format=Ni,this.type===Cr?(H.map.depthTexture.compareFunction=W?uf:hf,H.map.depthTexture.minFilter=en,H.map.depthTexture.magFilter=en):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ht,H.map.depthTexture.magFilter=Ht);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let te=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();X.isPointLight!==!0&&H.updateMatrices(X,S);let fe=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let Re=0;Re<te;Re++){let Qe=H.getCamera(Re);if(X.isPointLight){let $=H.camera,ve=H.matrix,Ie=X.distance||$.far;Ie!==$.far&&($.far=Ie,$.updateProjectionMatrix()),_l.setFromMatrixPosition(X.matrixWorld),$.position.copy(_l),Cf.copy($.position),Cf.add(Mw[Re]),$.up.copy(Sw[Re]),$.lookAt(Cf),$.updateMatrixWorld(),ve.makeTranslation(-_l.x,-_l.y,-_l.z),H0.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),H._frustum.setFromProjectionMatrix(H0,$.coordinateSystem,$.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Re),i.clear();else{Re===0&&(i.setRenderTarget(H.map),i.clear());let $=H.getViewport(Re);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),L.viewport(o)}n=H.getFrustum(Re),M(x,S,Qe,X,fe,this.type)}H.isPointLightShadow!==!0&&this.type===Do&&v(H,S),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,T,P)};function v(y,x){let S=e.update(_);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new ln(s.x,s.y,{format:$s,type:dn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(x,null,S,d,_,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(x,null,S,f,_,null)}function b(y,x,S,C){let T=null,P=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(P!==void 0)T=P;else if(T=S.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=T.uuid,N=x.uuid,O=c[L];O===void 0&&(O={},c[L]=O);let k=O[N];k===void 0&&(k=T.clone(),O[N]=k,x.addEventListener("dispose",A)),T=k}if(T.visible=x.visible,T.wireframe=x.wireframe,C===Do?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:u[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=i.properties.get(T);L.light=S}return T}function M(y,x,S,C,T,P){if(y.visible===!1)return;if(y.layers.test(T)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&P===Do)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let O=e.update(y),k=y.material;if(Array.isArray(k)){let X=O.groups;for(let H=0,ee=X.length;H<ee;H++){let W=X[H],te=k[W.materialIndex];if(te&&te.visible){let fe=b(y,te,C,P);y.onBeforeShadow(i,y,x,S,O,fe,W),i.renderBufferDirect(S,null,O,fe,y,W),y.onAfterShadow(i,y,x,S,O,fe,W)}}}else if(k.visible){let X=b(y,k,C,P);y.onBeforeShadow(i,y,x,S,O,X,null),i.renderBufferDirect(S,null,O,X,y,null),y.onAfterShadow(i,y,x,S,O,X,null)}}let N=y.children;for(let O=0,k=N.length;O<k;O++)M(N[O],x,S,C,T,P)}function A(y){y.target.removeEventListener("dispose",A);for(let S in c){let C=c[S],T=y.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function ww(i,e){function t(){let D=!1,Y=new ft,se=null,oe=new ft(0,0,0,0);return{setMask:function(_e){se!==_e&&!D&&(i.colorMask(_e,_e,_e,_e),se=_e)},setLocked:function(_e){D=_e},setClear:function(_e,Me,$e,re,it){it===!0&&(_e*=re,Me*=re,$e*=re),Y.set(_e,Me,$e,re),oe.equals(Y)===!1&&(i.clearColor(_e,Me,$e,re),oe.copy(Y))},reset:function(){D=!1,se=null,oe.set(-1,0,0,0)}}}function n(){let D=!1,Y=!1,se=null,oe=null,_e=null;return{setReversed:function(Me){if(Y!==Me){let $e=e.get("EXT_clip_control");Me?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),Y=Me;let re=_e;_e=null,this.setClear(re)}},getReversed:function(){return Y},setTest:function(Me){Me?ye(i.DEPTH_TEST):Ge(i.DEPTH_TEST)},setMask:function(Me){se!==Me&&!D&&(i.depthMask(Me),se=Me)},setFunc:function(Me){if(Y&&(Me=d0[Me]),oe!==Me){switch(Me){case wc:i.depthFunc(i.NEVER);break;case Ec:i.depthFunc(i.ALWAYS);break;case Tc:i.depthFunc(i.LESS);break;case po:i.depthFunc(i.LEQUAL);break;case Ac:i.depthFunc(i.EQUAL);break;case Rc:i.depthFunc(i.GEQUAL);break;case Cc:i.depthFunc(i.GREATER);break;case Ic:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=Me}},setLocked:function(Me){D=Me},setClear:function(Me){_e!==Me&&(_e=Me,Y&&(Me=1-Me),i.clearDepth(Me))},reset:function(){D=!1,se=null,oe=null,_e=null,Y=!1}}}function s(){let D=!1,Y=null,se=null,oe=null,_e=null,Me=null,$e=null,re=null,it=null;return{setTest:function(Fe){D||(Fe?ye(i.STENCIL_TEST):Ge(i.STENCIL_TEST))},setMask:function(Fe){Y!==Fe&&!D&&(i.stencilMask(Fe),Y=Fe)},setFunc:function(Fe,Se,rt){(se!==Fe||oe!==Se||_e!==rt)&&(i.stencilFunc(Fe,Se,rt),se=Fe,oe=Se,_e=rt)},setOp:function(Fe,Se,rt){(Me!==Fe||$e!==Se||re!==rt)&&(i.stencilOp(Fe,Se,rt),Me=Fe,$e=Se,re=rt)},setLocked:function(Fe){D=Fe},setClear:function(Fe){it!==Fe&&(i.clearStencil(Fe),it=Fe)},reset:function(){D=!1,Y=null,se=null,oe=null,_e=null,Me=null,$e=null,re=null,it=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,b=null,M=null,A=null,y=null,x=null,S=new ae(0,0,0),C=0,T=!1,P=null,L=null,N=null,O=null,k=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ee=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=ee>=1):W.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=ee>=2);let te=null,fe={},Re=i.getParameter(i.SCISSOR_BOX),Qe=i.getParameter(i.VIEWPORT),$=new ft().fromArray(Re),ve=new ft().fromArray(Qe);function Ie(D,Y,se,oe){let _e=new Uint8Array(4),Me=i.createTexture();i.bindTexture(D,Me),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<se;$e++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(Y+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return Me}let He={};He[i.TEXTURE_2D]=Ie(i.TEXTURE_2D,i.TEXTURE_2D,1),He[i.TEXTURE_CUBE_MAP]=Ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[i.TEXTURE_2D_ARRAY]=Ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),He[i.TEXTURE_3D]=Ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ye(i.DEPTH_TEST),o.setFunc(po),xe(!1),tt(Gd),ye(i.CULL_FACE),le(Ir);function ye(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Ge(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Gt(D,Y){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Y&&d[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),d[i.DRAW_FRAMEBUFFER]=Y,d[i.READ_FRAMEBUFFER]=Y,!0):d[D]===Y?!1:(i.bindFramebuffer(D,Y),d[D]=Y,!0)}function We(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function at(D,Y){let se=p,oe=!1;if(D){se=f.get(Y),se===void 0&&(se=[],f.set(Y,se));let _e=D.textures;if(se.length!==_e.length||se[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,$e=_e.length;Me<$e;Me++)se[Me]=i.COLOR_ATTACHMENT0+Me;se.length=_e.length,oe=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,oe=!0);oe&&i.drawBuffers(se)}function vt(D){return _!==D?(i.useProgram(D),_=D,!0):!1}let Q={[Pr]:i.FUNC_ADD,[Ng]:i.FUNC_SUBTRACT,[Ug]:i.FUNC_REVERSE_SUBTRACT};Q[Fg]=i.MIN,Q[Og]=i.MAX;let ue={[Bg]:i.ZERO,[zg]:i.ONE,[kg]:i.SRC_COLOR,[Xd]:i.SRC_ALPHA,[qg]:i.SRC_ALPHA_SATURATE,[Wg]:i.DST_COLOR,[Gg]:i.DST_ALPHA,[Hg]:i.ONE_MINUS_SRC_COLOR,[qd]:i.ONE_MINUS_SRC_ALPHA,[Xg]:i.ONE_MINUS_DST_COLOR,[Vg]:i.ONE_MINUS_DST_ALPHA,[Yg]:i.CONSTANT_COLOR,[$g]:i.ONE_MINUS_CONSTANT_COLOR,[Kg]:i.CONSTANT_ALPHA,[Zg]:i.ONE_MINUS_CONSTANT_ALPHA};function le(D,Y,se,oe,_e,Me,$e,re,it,Fe){if(D===Ir){m===!0&&(Ge(i.BLEND),m=!1);return}if(m===!1&&(ye(i.BLEND),m=!0),D!==Dg){if(D!==g||Fe!==T){if((v!==Pr||A!==Pr)&&(i.blendEquation(i.FUNC_ADD),v=Pr,A=Pr),Fe)switch(D){case No:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bi:i.blendFunc(i.ONE,i.ONE);break;case Vd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qe("WebGLState: Invalid blending: ",D);break}else switch(D){case No:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vd:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wd:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",D);break}b=null,M=null,y=null,x=null,S.set(0,0,0),C=0,g=D,T=Fe}return}_e=_e||Y,Me=Me||se,$e=$e||oe,(Y!==v||_e!==A)&&(i.blendEquationSeparate(Q[Y],Q[_e]),v=Y,A=_e),(se!==b||oe!==M||Me!==y||$e!==x)&&(i.blendFuncSeparate(ue[se],ue[oe],ue[Me],ue[$e]),b=se,M=oe,y=Me,x=$e),(re.equals(S)===!1||it!==C)&&(i.blendColor(re.r,re.g,re.b,it),S.copy(re),C=it),g=D,T=!1}function Ce(D,Y){D.side===Wt?Ge(i.CULL_FACE):ye(i.CULL_FACE);let se=D.side===Mn;Y&&(se=!se),xe(se),D.blending===No&&D.transparent===!1?le(Ir):le(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let oe=D.stencilWrite;a.setTest(oe),oe&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ht(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ye(i.SAMPLE_ALPHA_TO_COVERAGE):Ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(D){P!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),P=D)}function tt(D){D!==Ig?(ye(i.CULL_FACE),D!==L&&(D===Gd?i.cullFace(i.BACK):D===Pg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ge(i.CULL_FACE),L=D}function ze(D){D!==N&&(H&&i.lineWidth(D),N=D)}function ht(D,Y,se){D?(ye(i.POLYGON_OFFSET_FILL),(O!==Y||k!==se)&&(O=Y,k=se,o.getReversed()&&(Y=-Y,se=-se),i.polygonOffset(Y,se))):Ge(i.POLYGON_OFFSET_FILL)}function mt(D){D?ye(i.SCISSOR_TEST):Ge(i.SCISSOR_TEST)}function Tt(D){D===void 0&&(D=i.TEXTURE0+X-1),te!==D&&(i.activeTexture(D),te=D)}function F(D,Y,se){se===void 0&&(te===null?se=i.TEXTURE0+X-1:se=te);let oe=fe[se];oe===void 0&&(oe={type:void 0,texture:void 0},fe[se]=oe),(oe.type!==D||oe.texture!==Y)&&(te!==se&&(i.activeTexture(se),te=se),i.bindTexture(D,Y||He[D]),oe.type=D,oe.texture=Y)}function rn(){let D=fe[te];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ut(){try{i.compressedTexImage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function Dt(){try{i.compressedTexImage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function ce(){try{i.texSubImage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function jt(){try{i.texSubImage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function Xe(){try{i.compressedTexSubImage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function Je(){try{i.compressedTexSubImage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function R(){try{i.texStorage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function w(){try{i.texStorage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function B(){try{i.texImage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function ie(){try{i.texImage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function j(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function he(D,Y){u[D]!==Y&&(i.pixelStorei(D,Y),u[D]=Y)}function pe(D){$.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),$.copy(D))}function K(D){ve.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ve.copy(D))}function Z(D,Y){let se=c.get(Y);se===void 0&&(se=new WeakMap,c.set(Y,se));let oe=se.get(D);oe===void 0&&(oe=i.getUniformBlockIndex(Y,D.name),i.uniformBlockBinding(Y,oe,oe),se.set(D,oe))}function de(D,Y,se){let _e=c.get(Y).get(D);l[_e]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,_e,se),l[_e]=se)}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},te=null,fe={},d={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,b=null,M=null,A=null,y=null,x=null,S=new ae(0,0,0),C=0,T=!1,P=null,L=null,N=null,O=null,k=null,$.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ye,disable:Ge,bindFramebuffer:Gt,getBoundFramebuffer:We,drawBuffers:at,useProgram:vt,setBlending:le,setMaterial:Ce,setFlipSided:xe,setCullFace:tt,setLineWidth:ze,setPolygonOffset:ht,setScissorTest:mt,activeTexture:Tt,bindTexture:F,unbindTexture:rn,compressedTexImage2D:ut,compressedTexImage3D:Dt,texImage2D:B,texImage3D:ie,pixelStorei:he,getParameter:j,updateUBOMapping:Z,uniformBlockBinding:de,texStorage2D:R,texStorage3D:w,texSubImage2D:ce,texSubImage3D:jt,compressedTexSubImage2D:Xe,compressedTexSubImage3D:Je,scissor:pe,viewport:K,reset:Pe}}function Ew(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return m?new OffscreenCanvas(R,w):xo("canvas")}function v(R,w,B){let ie=1,j=Je(R);if((j.width>B||j.height>B)&&(ie=B/Math.max(j.width,j.height)),ie<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let he=Math.floor(ie*j.width),pe=Math.floor(ie*j.height);d===void 0&&(d=g(he,pe));let K=w?g(he,pe):d;return K.width=he,K.height=pe,K.getContext("2d").drawImage(R,0,0,he,pe),Be("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+he+"x"+pe+")."),K}else return"data"in R&&Be("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function b(R){return R.type===Cn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,w,B,ie,j,he=!1){if(R!==null){if(i[R]!==void 0)return i[R];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pe;ie&&(pe=e.get("EXT_texture_norm16"),pe||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=w;if(w===i.RED&&(B===i.FLOAT&&(K=i.R32F),B===i.HALF_FLOAT&&(K=i.R16F),B===i.UNSIGNED_BYTE&&(K=i.R8),B===i.UNSIGNED_SHORT&&pe&&(K=pe.R16_EXT),B===i.SHORT&&pe&&(K=pe.R16_SNORM_EXT)),w===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.R8UI),B===i.UNSIGNED_SHORT&&(K=i.R16UI),B===i.UNSIGNED_INT&&(K=i.R32UI),B===i.BYTE&&(K=i.R8I),B===i.SHORT&&(K=i.R16I),B===i.INT&&(K=i.R32I)),w===i.RG&&(B===i.FLOAT&&(K=i.RG32F),B===i.HALF_FLOAT&&(K=i.RG16F),B===i.UNSIGNED_BYTE&&(K=i.RG8),B===i.UNSIGNED_SHORT&&pe&&(K=pe.RG16_EXT),B===i.SHORT&&pe&&(K=pe.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RG8UI),B===i.UNSIGNED_SHORT&&(K=i.RG16UI),B===i.UNSIGNED_INT&&(K=i.RG32UI),B===i.BYTE&&(K=i.RG8I),B===i.SHORT&&(K=i.RG16I),B===i.INT&&(K=i.RG32I)),w===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGB8UI),B===i.UNSIGNED_SHORT&&(K=i.RGB16UI),B===i.UNSIGNED_INT&&(K=i.RGB32UI),B===i.BYTE&&(K=i.RGB8I),B===i.SHORT&&(K=i.RGB16I),B===i.INT&&(K=i.RGB32I)),w===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),B===i.UNSIGNED_INT&&(K=i.RGBA32UI),B===i.BYTE&&(K=i.RGBA8I),B===i.SHORT&&(K=i.RGBA16I),B===i.INT&&(K=i.RGBA32I)),w===i.RGB&&(B===i.UNSIGNED_SHORT&&pe&&(K=pe.RGB16_EXT),B===i.SHORT&&pe&&(K=pe.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),w===i.RGBA){let Z=he?Aa:lt.getTransfer(j);B===i.FLOAT&&(K=i.RGBA32F),B===i.HALF_FLOAT&&(K=i.RGBA16F),B===i.UNSIGNED_BYTE&&(K=Z===Ct?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&pe&&(K=pe.RGBA16_EXT),B===i.SHORT&&pe&&(K=pe.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(R,w){let B;return R?w===null||w===Qn||w===Lr?B=i.DEPTH24_STENCIL8:w===Cn?B=i.DEPTH32F_STENCIL8:w===Fo&&(B=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Qn||w===Lr?B=i.DEPTH_COMPONENT24:w===Cn?B=i.DEPTH_COMPONENT32F:w===Fo&&(B=i.DEPTH_COMPONENT16),B}function S(R,w){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ht&&R.minFilter!==en?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){let w=new WeakRef(R);n.get(R).__ref=w,p.add(w),_.register(R,w,w)}function T(R){let w=n.get(R).__ref;w!==void 0&&(p.delete(w),_.unregister(w))}function P(R){N(R.target)}function L(R){O(R.target)}function N(R){R.removeEventListener("dispose",P),T(R),X(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function O(R){R.removeEventListener("dispose",L),T(R),ee(R)}function k(){for(let R of p){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?O(w):N(w))}p.clear(),u.clear()}function X(R){let w=n.get(R);if(w.__webglInit===void 0)return;let B=R.source,ie=f.get(B);if(ie){let j=ie[w.__cacheKey];j.usedTimes--,j.usedTimes===0&&H(R),Object.keys(ie).length===0&&f.delete(B)}n.remove(R)}function H(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let B=R.source,ie=f.get(B);delete ie[w.__cacheKey],o.memory.textures--}function ee(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let B=R.depthTexture;if(B&&B.renderTarget===R&&N(B),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let he=0;he<w.__webglFramebuffer[j].length;he++)i.deleteFramebuffer(w.__webglFramebuffer[j][he]);else i.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)i.deleteFramebuffer(w.__webglFramebuffer[j]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ie=R.textures;for(let j=0,he=ie.length;j<he;j++){let pe=n.get(ie[j]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),o.memory.textures--),n.remove(ie[j])}n.remove(R)}let W=0;function te(){W=0}function fe(){return W}function Re(R){W=R}function Qe(){let R=W;return R>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,R}function $(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function ve(R,w){let B=n.get(R);if(R.isVideoTexture&&jt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let ie=R.image;if(ie===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{le(B,R,w);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+w)}function Ie(R,w){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){le(B,R,w);return}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+w)}function He(R,w){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){le(B,R,w);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+w)}function ye(R,w){let B=n.get(R);if(R.version>0&&B.__version!==R.version){Ce(B,R,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+w)}let Ge={[Dn]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[mo]:i.MIRRORED_REPEAT},Gt={[Ht]:i.NEAREST,[Uo]:i.NEAREST_MIPMAP_NEAREST,[cl]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[th]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},We={[s0]:i.NEVER,[df]:i.ALWAYS,[r0]:i.LESS,[hf]:i.LEQUAL,[o0]:i.EQUAL,[uf]:i.GEQUAL,[a0]:i.GREATER,[l0]:i.NOTEQUAL};function at(R,w){let B=w.magFilter,ie=w.minFilter;if(w.type===Cn&&w.format!==Ni&&w.format!==Gi&&e.has("OES_texture_float_linear")===!1&&((B!==Ht||ie!==Ht&&ie!==Uo)&&oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Ht,ie=ie!==Ht&&ie!==en&&w.mipmaps.length>0?Uo:Ht),i.texParameteri(R,i.TEXTURE_WRAP_S,Ge[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ge[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ge[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Gt[B]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Gt[ie]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,We[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ht||w.minFilter!==cl&&w.minFilter!==Hi||w.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function vt(R,w){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",P),C(w));let ie=w.source,j=f.get(ie);j===void 0&&(j={},f.set(ie,j));let he=$(w);if(he!==R.__cacheKey){j[he]===void 0&&(j[he]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),j[he].usedTimes++;let pe=j[R.__cacheKey];pe!==void 0&&(j[R.__cacheKey].usedTimes--,pe.usedTimes===0&&H(w)),R.__cacheKey=he,R.__webglTexture=j[he].texture}return B}function Q(R,w,B){return Math.floor(Math.floor(R/B)/w)}function ue(R,w,B,ie){let he=R.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,B,ie,w.data);else{he.sort((Pe,D)=>Pe.start-D.start);let pe=0;for(let Pe=1;Pe<he.length;Pe++){let D=he[pe],Y=he[Pe],se=D.start+D.count,oe=Q(Y.start,w.width,4),_e=Q(D.start,w.width,4);Y.start<=se+1&&oe===_e&&Q(Y.start+Y.count-1,w.width,4)===oe?D.count=Math.max(D.count,Y.start+Y.count-D.start):(++pe,he[pe]=Y)}he.length=pe+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),de=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Pe=0,D=he.length;Pe<D;Pe++){let Y=he[Pe],se=Math.floor(Y.start/4),oe=Math.ceil(Y.count/4),_e=se%w.width,Me=Math.floor(se/w.width),$e=oe,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(i.TEXTURE_2D,0,_e,Me,$e,re,B,ie,w.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,de)}}function le(R,w,B){let ie=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ie=i.TEXTURE_3D);let j=vt(R,w),he=w.source;t.bindTexture(ie,R.__webglTexture,i.TEXTURE0+B);let pe=n.get(he);if(he.version!==pe.__version||j===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let re=lt.getPrimaries(lt.workingColorSpace),it=w.colorSpace===vs?null:lt.getPrimaries(w.colorSpace),Fe=w.colorSpace===vs||re===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let Z=v(w.image,!1,s.maxTextureSize);Z=Xe(w,Z);let de=r.convert(w.format,w.colorSpace),Pe=r.convert(w.type),D=y(w.internalFormat,de,Pe,w.normalized,w.colorSpace,w.isVideoTexture);at(ie,w);let Y,se=w.mipmaps,oe=w.isVideoTexture!==!0,_e=pe.__version===void 0||j===!0,Me=he.dataReady,$e=S(w,Z);if(w.isDepthTexture)D=x(w.format===Gi,w.type),_e&&(oe?t.texStorage2D(i.TEXTURE_2D,1,D,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,D,Z.width,Z.height,0,de,Pe,null));else if(w.isDataTexture)if(se.length>0){oe&&_e&&t.texStorage2D(i.TEXTURE_2D,$e,D,se[0].width,se[0].height);for(let re=0,it=se.length;re<it;re++)Y=se[re],oe?Me&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Y.width,Y.height,de,Pe,Y.data):t.texImage2D(i.TEXTURE_2D,re,D,Y.width,Y.height,0,de,Pe,Y.data);w.generateMipmaps=!1}else oe?(_e&&t.texStorage2D(i.TEXTURE_2D,$e,D,Z.width,Z.height),Me&&ue(w,Z,de,Pe)):t.texImage2D(i.TEXTURE_2D,0,D,Z.width,Z.height,0,de,Pe,Z.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){oe&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,D,se[0].width,se[0].height,Z.depth);for(let re=0,it=se.length;re<it;re++)if(Y=se[re],w.format!==li)if(de!==null)if(oe){if(Me)if(w.layerUpdates.size>0){let Fe=Sf(Y.width,Y.height,w.format,w.type);for(let Se of w.layerUpdates){let rt=Y.data.subarray(Se*Fe/Y.data.BYTES_PER_ELEMENT,(Se+1)*Fe/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,Se,Y.width,Y.height,1,de,rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Y.width,Y.height,Z.depth,de,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,D,Y.width,Y.height,Z.depth,0,Y.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Y.width,Y.height,Z.depth,de,Pe,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,D,Y.width,Y.height,Z.depth,0,de,Pe,Y.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{oe&&_e&&t.texStorage2D(i.TEXTURE_2D,$e,D,se[0].width,se[0].height);for(let re=0,it=se.length;re<it;re++)Y=se[re],w.format!==li?de!==null?oe?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,Y.width,Y.height,de,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,re,D,Y.width,Y.height,0,Y.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Me&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Y.width,Y.height,de,Pe,Y.data):t.texImage2D(i.TEXTURE_2D,re,D,Y.width,Y.height,0,de,Pe,Y.data)}else if(w.isDataArrayTexture)if(oe){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,D,Z.width,Z.height,Z.depth),Me)if(w.layerUpdates.size>0){let re=Sf(Z.width,Z.height,w.format,w.type);for(let it of w.layerUpdates){let Fe=Z.data.subarray(it*re/Z.data.BYTES_PER_ELEMENT,(it+1)*re/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,Z.width,Z.height,1,de,Pe,Fe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,de,Pe,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,Z.width,Z.height,Z.depth,0,de,Pe,Z.data);else if(w.isData3DTexture)oe?(_e&&t.texStorage3D(i.TEXTURE_3D,$e,D,Z.width,Z.height,Z.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,de,Pe,Z.data)):t.texImage3D(i.TEXTURE_3D,0,D,Z.width,Z.height,Z.depth,0,de,Pe,Z.data);else if(w.isFramebufferTexture){if(_e)if(oe)t.texStorage2D(i.TEXTURE_2D,$e,D,Z.width,Z.height);else{let re=Z.width,it=Z.height;for(let Fe=0;Fe<$e;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,D,re,it,0,de,Pe,null),re>>=1,it>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let re=i.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==re){re.appendChild(Z),u.add(w),re.onpaint=rt=>{let on=rt.changedElements;for(let pi of u)on.includes(pi.image)&&(pi.needsUpdate=!0)},re.requestPaint();return}let it;try{it=re.getElementImageDefaultSize(Z)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;re.requestPaint();return}let Fe=Math.ceil(it.width),Se=Math.ceil(it.height);if(Fe===0||Se===0)return;(_e||R.__width!==Fe||R.__height!==Se)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Fe,Se,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Fe,R.__height=Se),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Fe,height:Se}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(se.length>0){if(oe&&_e){let re=Je(se[0]);t.texStorage2D(i.TEXTURE_2D,$e,D,re.width,re.height)}for(let re=0,it=se.length;re<it;re++)Y=se[re],oe?Me&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,de,Pe,Y):t.texImage2D(i.TEXTURE_2D,re,D,de,Pe,Y);w.generateMipmaps=!1}else if(oe){if(_e){let re=Je(Z);t.texStorage2D(i.TEXTURE_2D,$e,D,re.width,re.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,Pe,Z)}else t.texImage2D(i.TEXTURE_2D,0,D,de,Pe,Z);b(w)&&w.mipmapsAutoUpdate===!0&&M(ie),pe.__version=he.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Ce(R,w,B){if(w.image.length!==6)return;let ie=vt(R,w),j=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+B);let he=n.get(j);if(j.version!==he.__version||ie===!0){t.activeTexture(i.TEXTURE0+B);let pe=lt.getPrimaries(lt.workingColorSpace),K=w.colorSpace===vs?null:lt.getPrimaries(w.colorSpace),Z=w.colorSpace===vs||pe===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let de=w.isCompressedTexture||w.image[0].isCompressedTexture,Pe=w.image[0]&&w.image[0].isDataTexture,D=[];for(let Se=0;Se<6;Se++)!de&&!Pe?D[Se]=v(w.image[Se],!0,s.maxCubemapSize):D[Se]=Pe?w.image[Se].image:w.image[Se],D[Se]=Xe(w,D[Se]);let Y=D[0],se=r.convert(w.format,w.colorSpace),oe=r.convert(w.type),_e=y(w.internalFormat,se,oe,w.normalized,w.colorSpace),Me=w.isVideoTexture!==!0,$e=he.__version===void 0||ie===!0,re=j.dataReady,it=S(w,Y);at(i.TEXTURE_CUBE_MAP,w);let Fe;if(w.isDepthTexture){if(_e=x(w.format===Gi,w.type),$e)if(Me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,Y.width,Y.height);else for(let Se=0;Se<6;Se++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,Y.width,Y.height,0,se,oe,null)}else if(de){Me&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,it,_e,Y.width,Y.height);for(let Se=0;Se<6;Se++){Fe=D[Se].mipmaps;for(let rt=0;rt<Fe.length;rt++){let on=Fe[rt];w.format!==li?se!==null?Me?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,rt,0,0,on.width,on.height,se,on.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,rt,_e,on.width,on.height,0,on.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,rt,0,0,on.width,on.height,se,oe,on.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,rt,_e,on.width,on.height,0,se,oe,on.data)}}}else{if(Fe=w.mipmaps,Me&&$e){Fe.length>0&&it++;let Se=Je(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,it,_e,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Pe){Me?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,D[Se].width,D[Se].height,se,oe,D[Se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,D[Se].width,D[Se].height,0,se,oe,D[Se].data);for(let rt=0;rt<Fe.length;rt++){let pi=Fe[rt].image[Se].image;Me?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,rt+1,0,0,pi.width,pi.height,se,oe,pi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,rt+1,_e,pi.width,pi.height,0,se,oe,pi.data)}}else{Me?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,se,oe,D[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,se,oe,D[Se]);for(let rt=0;rt<Fe.length;rt++){let on=Fe[rt];Me?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,rt+1,0,0,se,oe,on.image[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,rt+1,_e,se,oe,on.image[Se])}}}b(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),he.__version=j.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function xe(R,w,B,ie,j,he){let pe=r.convert(B.format,B.colorSpace),K=r.convert(B.type),Z=y(B.internalFormat,pe,K,B.normalized,B.colorSpace),de=n.get(w),Pe=n.get(B);if(Pe.__renderTarget=w,!de.__hasExternalTextures){let D=Math.max(1,w.width>>he),Y=Math.max(1,w.height>>he);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,he,Z,D,Y,w.depth,0,pe,K,null):t.texImage2D(j,he,Z,D,Y,0,pe,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ce(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,j,Pe.__webglTexture,0,Dt(w)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,j,Pe.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(R,w,B){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let ie=w.depthTexture,j=ie&&ie.isDepthTexture?ie.type:null,he=x(w.stencilBuffer,j),pe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ce(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(w),he,w.width,w.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(w),he,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,he,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,R)}else{let ie=w.textures;for(let j=0;j<ie.length;j++){let he=ie[j],pe=r.convert(he.format,he.colorSpace),K=r.convert(he.type),Z=y(he.internalFormat,pe,K,he.normalized,he.colorSpace);ce(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(w),Z,w.width,w.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(w),Z,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Z,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(R,w,B){let ie=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(w.depthTexture);j.__renderTarget=w;let he=ie?w.depthTexture.image[0]:w.depthTexture.image;(!j.__webglTexture||he.width!==w.width||he.height!==w.height)&&(he.width=w.width,he.height=w.height,w.depthTexture.needsUpdate=!0),ie?ye(w.depthTexture,0):ve(w.depthTexture,0);let pe=j.__webglTexture,K=Dt(w),Z=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,de=w.depthTexture.format===Gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ni)ce(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,Z,pe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,de,Z,pe,0);else if(w.depthTexture.format===Gi)ce(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,Z,pe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,de,Z,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(R){let w=n.get(R),B=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let ie=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ie){let j=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ie.removeEventListener("dispose",j)};ie.addEventListener("dispose",j),w.__depthDisposeCallback=j}w.__boundDepthTexture=ie}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(B)for(let ie=0;ie<6;ie++)ze(w.__webglFramebuffer[ie],R,ie);else R.texture.mipmaps.length>0?ze(w.__webglFramebuffer[0],R,0):ze(w.__webglFramebuffer,R,0);else if(B){w.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ie]),w.__webglDepthbuffer[ie]===void 0)w.__webglDepthbuffer[ie]=i.createRenderbuffer(),tt(w.__webglDepthbuffer[ie],R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=w.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,he)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),tt(w.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(R,w,B){let ie=n.get(R);w!==void 0&&xe(ie.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&ht(R)}function Tt(R){let w=R.texture,B=n.get(R),ie=n.get(w);R.addEventListener("dispose",L),C(R);let j=R.textures,he=R.isWebGLCubeRenderTarget===!0,pe=j.length>1;if(pe||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=w.version,o.memory.textures++),he){B.__webglFramebuffer=[];for(let K=0;K<6;K++)if(w.mipmaps.length>0){B.__webglFramebuffer[K]=[];for(let Z=0;Z<w.mipmaps.length;Z++)B.__webglFramebuffer[K][Z]=i.createFramebuffer()}else B.__webglFramebuffer[K]=i.createFramebuffer()}else{if(w.mipmaps.length>0){B.__webglFramebuffer=[];for(let K=0;K<w.mipmaps.length;K++)B.__webglFramebuffer[K]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(pe)for(let K=0,Z=j.length;K<Z;K++){let de=n.get(j[K]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ce(R)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let Z=j[K];B.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[K]);let de=r.convert(Z.format,Z.colorSpace),Pe=r.convert(Z.type),D=y(Z.internalFormat,de,Pe,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),Y=Dt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,D,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,B.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(B.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),at(i.TEXTURE_CUBE_MAP,w);for(let K=0;K<6;K++)if(w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)xe(B.__webglFramebuffer[K][Z],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else xe(B.__webglFramebuffer[K],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);b(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let K=0,Z=j.length;K<Z;K++){let de=j[K],Pe=n.get(de),D=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Pe.__webglTexture),at(D,de),xe(B.__webglFramebuffer,R,de,i.COLOR_ATTACHMENT0+K,D,0),b(de)&&M(D)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,ie.__webglTexture),at(K,w),w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)xe(B.__webglFramebuffer[Z],R,w,i.COLOR_ATTACHMENT0,K,Z);else xe(B.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,K,0);b(w)?M(K):w.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&ht(R)}function F(R){let w=R.textures;for(let B=0,ie=w.length;B<ie;B++){let j=w[B];if(b(j)&&j.mipmapsAutoUpdate===!0){let he=A(R),pe=n.get(j).__webglTexture;t.bindTexture(he,pe),M(he),t.unbindTexture()}}}let rn=[];function ut(R){if(R.samples>0){if(ce(R)===!1){let w=R.textures,B=R.width,ie=R.height,j=i.COLOR_BUFFER_BIT,he=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(R),K=w.length>1;if(K)for(let de=0;de<w.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let de=0;de<w.length;de++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);let Pe=n.get(w[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pe,0)}i.blitFramebuffer(0,0,B,ie,0,0,B,ie,j,i.NEAREST),l===!0&&(rn.length=0,rn.push(i.COLOR_ATTACHMENT0+de),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&rn.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let de=0;de<w.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);let Pe=n.get(w[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,Pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Dt(R){return Math.min(s.maxSamples,R.samples)}function ce(R){let w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function jt(R){let w=o.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Xe(R,w){let B=R.colorSpace,ie=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==Nn&&B!==vs&&(lt.getTransfer(B)===Ct?(ie!==li||j!==Vn)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",B)),w}function Je(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Qe,this.resetTextureUnits=te,this.getTextureUnits=fe,this.setTextureUnits=Re,this.setTexture2D=ve,this.setTexture2DArray=Ie,this.setTexture3D=He,this.setTextureCube=ye,this.rebindTextures=mt,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ce,this.dispose=k}function Tw(i,e){function t(n,s=vs){let r,o=lt.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===ih)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===of)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nf)return i.BYTE;if(n===sf)return i.SHORT;if(n===Fo)return i.UNSIGNED_SHORT;if(n===nh)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===dn)return i.HALF_FLOAT;if(n===af)return i.ALPHA;if(n===lf)return i.RGB;if(n===li)return i.RGBA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===Gi)return i.DEPTH_STENCIL;if(n===rh)return i.RED;if(n===oh)return i.RED_INTEGER;if(n===$s)return i.RG;if(n===ah)return i.RG_INTEGER;if(n===lh)return i.RGBA_INTEGER;if(n===hl||n===ul||n===dl||n===fl)if(o===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ch||n===hh||n===uh||n===dh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ch)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fh||n===ph||n===mh||n===gh||n===xh||n===pl||n===_h)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fh||n===ph)return o===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gh)return r.COMPRESSED_R11_EAC;if(n===xh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pl)return r.COMPRESSED_RG11_EAC;if(n===_h)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vh||n===yh||n===Mh||n===Sh||n===bh||n===wh||n===Eh||n===Th||n===Ah||n===Rh||n===Ch||n===Ih||n===Ph||n===Lh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Eh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Th)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ah)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ch)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ih)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ph)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dh||n===Nh||n===Uh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Dh)return o===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fh||n===Oh||n===ml||n===Bh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Aw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rw=`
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

}`,Of=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new za(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ft({vertexShader:Aw,fragmentShader:Rw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new Lt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bf=class extends Ui{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new Of,g={},v=t.getContextAttributes(),b=null,M=null,A=[],y=[],x=new ne,S=null,C=null,T=new hn;T.viewport=new ft;let P=new hn;P.viewport=new ft;let L=[T,P],N=new Qc,O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ve=A[$];return ve===void 0&&(ve=new yo,A[$]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function($){let ve=A[$];return ve===void 0&&(ve=new yo,A[$]=ve),ve.getGripSpace()},this.getHand=function($){let ve=A[$];return ve===void 0&&(ve=new yo,A[$]=ve),ve.getHandSpace()};function X($){let ve=y.indexOf($.inputSource);if(ve===-1)return;let Ie=A[ve];Ie!==void 0&&(Ie.update($.inputSource,$.frame,c||o),Ie.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",ee);for(let $=0;$<A.length;$++){let ve=y[$];ve!==null&&(y[$]=null,A[$].disconnect(ve))}O=null,k=null,m.reset();for(let $ in g)delete g[$];if(e.setRenderTarget(b),f=null,d=null,u=null,s=null,M=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),C!==null){let $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",H),s.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,He=null,ye=null;v.depth&&(ye=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=v.stencil?Gi:Ni,He=v.stencil?Lr:Qn);let Ge={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ge),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new ln(d.textureWidth,d.textureHeight,{format:li,type:Vn,depthTexture:new Si(d.textureWidth,d.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ie={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ln(f.framebufferWidth,f.framebufferHeight,{format:li,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Qe.setContext(s),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee($){for(let ve=0;ve<$.removed.length;ve++){let Ie=$.removed[ve],He=y.indexOf(Ie);He>=0&&(y[He]=null,A[He].disconnect(Ie))}for(let ve=0;ve<$.added.length;ve++){let Ie=$.added[ve],He=y.indexOf(Ie);if(He===-1){for(let Ge=0;Ge<A.length;Ge++)if(Ge>=y.length){y.push(Ie),He=Ge;break}else if(y[Ge]===null){y[Ge]=Ie,He=Ge;break}if(He===-1)break}let ye=A[He];ye&&ye.connect(Ie)}}function W($,ve){ve===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ve.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ve=$.near,Ie=$.far;m.texture!==null&&(m.depthNear>0&&(ve=m.depthNear),m.depthFar>0&&(Ie=m.depthFar)),N.near=P.near=T.near=ve,N.far=P.far=T.far=Ie,(O!==N.near||k!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,k=N.far),N.layers.mask=$.layers.mask|6,T.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;let He=$.parent,ye=N.cameras;W(N,He);for(let Ge=0;Ge<ye.length;Ge++)W(ye[Ge],He);N.projectionMatrix.copy(T.projectionMatrix),N.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),te($,N,He)};function te($,ve,Ie){Ie===null?$.matrix.copy(ve.matrixWorld):($.matrix.copy(Ie.matrixWorld),$.matrix.invert(),$.matrix.multiply(ve.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ve.projectionMatrix),$.projectionMatrixInverse.copy(ve.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=_r*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function($){return g[$]};let fe=null;function Re($,ve){if(h=ve.getViewerPose(c||o),p=ve,h!==null){let Ie=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let He=!1;Ie.length!==N.cameras.length&&(N.cameras.length=0,He=!0);for(let We=0;We<Ie.length;We++){let at=Ie[We],vt=null;if(f!==null)vt=f.getViewport(at);else{let ue=u.getViewSubImage(d,at);vt=ue.viewport,We===0&&(e.setRenderTargetTextures(M,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(M))}let Q=L[We];Q===void 0&&(Q=new hn,Q.layers.enable(We),Q.viewport=new ft,L[We]=Q),Q.matrix.fromArray(at.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(at.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(vt.x,vt.y,vt.width,vt.height),We===0&&(N.matrix.copy(Q.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),He===!0&&N.cameras.push(Q)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let We=u.getDepthInformation(Ie[0]);We&&We.isValid&&We.texture&&m.init(We,s.renderState)}if(ye&&ye.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let We=0;We<Ie.length;We++){let at=Ie[We].camera;if(at){let vt=g[at];vt||(vt=new za,g[at]=vt);let Q=u.getCameraImage(at);vt.sourceTexture=Q}}}}for(let Ie=0;Ie<A.length;Ie++){let He=y[Ie],ye=A[Ie];He!==null&&ye!==void 0&&ye.update(He,ve,c||o)}fe&&fe($,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),p=null}let Qe=new G0;Qe.setAnimationLoop(Re),this.setAnimationLoop=function($){fe=$},this.dispose=function(){}}},Cw=new Ne,j0=new je;j0.set(-1,0,0,0,1,0,0,0,1);function Iw(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,vf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),b=v.envMap,M=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Cw.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(j0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Pw(i,e,t,n){let s={},r={};function o(v,b){let M=b.program;n.uniformBlockBinding(v,M,s[v.id])}function a(v,b){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let A=b.program;n.updateUBOMapping(v,A);let y=e.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let b=i.createBuffer(),M=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],M=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let y=0,x=M.length;y<x;y++){let S=M[y];if(Array.isArray(S))for(let C=0,T=S.length;C<T;C++)h(S[C],y,C,A);else h(S,y,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,b,M,A){if(d(v,b,M,A)===!0){let y=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let C=0;C<x.length;C++){let T=x[C],P=_(T,!0);u(T,v.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,v.__data)}}function u(v,b,M){typeof v=="number"||typeof v=="boolean"?b[M]=v:v.isMatrix3?(b[M]=v.elements[0],b[M+1]=v.elements[1],b[M+2]=v.elements[2],b[M+3]=0,b[M+4]=v.elements[3],b[M+5]=v.elements[4],b[M+6]=v.elements[5],b[M+7]=0,b[M+8]=v.elements[6],b[M+9]=v.elements[7],b[M+10]=v.elements[8],b[M+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-M),M):v.toArray(b,M)}function d(v,b,M,A){let y=v.value,x=b+"_"+M;if(Array.isArray(y)){A[x]===void 0&&(A[x]=[]);let S=A[x],C=!1;for(let T=0;T<y.length;T++)f(y[T],S,T)===!0&&(C=!0);return C}return f(y,A,x)}function f(v,b,M){if(b[M]===void 0)return typeof v=="number"||typeof v=="boolean"?b[M]=v:ArrayBuffer.isView(v)?b[M]=v.slice():b[M]=v.clone(),!0;{let A=b[M];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return b[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function p(v){let b=v.uniforms,M=0,A=16;for(let x=0,S=b.length;x<S;x++){let C=Array.isArray(b[x])?b[x]:[b[x]];for(let T=0,P=C.length;T<P;T++){let L=C[T],N=Array.isArray(L.value)?L.value:[L.value],O=Array.isArray(b[x])||Array.isArray(L.value),k=M;for(let H=0,ee=N.length;H<ee;H++){let W=N[H],te=_(W,O),fe=M%A,Re=fe%te.boundary,Qe=fe+Re;M+=Re,Qe!==0&&A-Qe<te.storage&&(M+=A-Qe),H===0&&(k=M),M+=te.storage}let X=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new X((M-k)/Float32Array.BYTES_PER_ELEMENT),L.__offset=k}}let y=M%A;return y>0&&(M+=A-y),v.__size=M,v.__cache={},this}function _(v,b){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let b=v.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var Lw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function Dw(){return Vi===null&&(Vi=new To(Lw,16,16,$s,dn),Vi.name="DFG_LUT",Vi.minFilter=en,Vi.magFilter=en,Vi.wrapS=si,Vi.wrapT=si,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var Yh=class{constructor(e={}){let{canvas:t=c0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Vn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=f,m=new Set([lh,ah,oh]),g=new Set([Vn,Qn,Fo,Lr,ih,sh]),v=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,y=null,x=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,P=!1,L=null,N=null,O=null,k=null;this._outputColorSpace=Yt;let X=0,H=0,ee=null,W=-1,te=null,fe=new ft,Re=new ft,Qe=null,$=new ae(0),ve=0,Ie=t.width,He=t.height,ye=1,Ge=null,Gt=null,We=new ft(0,0,Ie,He),at=new ft(0,0,Ie,He),vt=!1,Q=new Gs,ue=new Nc,le=!1,Ce=!1,xe=new Ne,tt=new I,ze=new ft,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function Tt(){return ee===null?ye:1}let F=n;function rn(E,U){return t.getContext(E,U)}let ut,Dt,ce,jt,Xe,Je,R,w,B,ie,j,he,pe,K,Z,de,Pe,D,Y,se,oe,_e,Me;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",Se,!1),F===null){let U="webgl2";if(F=rn(U,E),F===null)throw rn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(E){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),qe("WebGLRenderer: "+E.message),E}function $e(){ut=new W1(F),ut.init(),oe=new Tw(F,ut),Dt=new D1(F,ut,e,oe),ce=new ww(F,ut),Dt.reversedDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),N=F.createFramebuffer(),O=F.createFramebuffer(),k=F.createFramebuffer(),jt=new Y1(F),Xe=new hw,Je=new Ew(F,ut,ce,Xe,Dt,oe,jt),R=new V1(T),w=new qy(F),_e=new P1(F,w),B=new X1(F,w,jt,_e),ie=new K1(F,B,w,_e,jt),D=new $1(F,Dt,Je),Z=new N1(Xe),j=new cw(T,R,ut,Dt,_e,Z),he=new Iw(T,Xe),pe=new dw,K=new _w(ut),Pe=new I1(T,R,ce,ie,p,l),de=new bw(T,ie,Dt),Me=new Pw(F,jt,Dt,ce),Y=new L1(F,ut,jt),se=new q1(F,ut,jt),jt.programs=j.programs,T.capabilities=Dt,T.extensions=ut,T.properties=Xe,T.renderLists=pe,T.shadowMap=de,T.state=ce,T.info=jt}_!==Vn&&(C=new J1(_,t.width,t.height,a,s,r));let re=new Bf(T,F);this.xr=re,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=ut.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ut.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(E){E===void 0||E===ye||(ye=E,this.setSize(Ie,He,!1))},this.getSize=function(E){return E.set(Ie,He)},this.setSize=function(E,U,V=!0){if(re.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=E,He=U,t.width=Math.floor(E*ye),t.height=Math.floor(U*ye),V===!0&&(t.style.width=E+"px",t.style.height=U+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(Ie*ye,He*ye).floor()},this.setDrawingBufferSize=function(E,U,V){Ie=E,He=U,ye=V,t.width=Math.floor(E*V),t.height=Math.floor(U*V),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(_===Vn){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(fe)},this.getViewport=function(E){return E.copy(We)},this.setViewport=function(E,U,V,z){E.isVector4?We.set(E.x,E.y,E.z,E.w):We.set(E,U,V,z),ce.viewport(fe.copy(We).multiplyScalar(Tt()).round())},this.getScissor=function(E){return E.copy(at)},this.setScissor=function(E,U,V,z){E.isVector4?at.set(E.x,E.y,E.z,E.w):at.set(E,U,V,z),ce.scissor(Re.copy(at).multiplyScalar(Tt()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(E){ce.setScissorTest(vt=E)},this.setOpaqueSort=function(E){Ge=E},this.setTransparentSort=function(E){Gt=E},this.getClearColor=function(E){return E.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,V=!0){let z=0;if(E){let G=!1;if(ee!==null){let me=ee.texture.format;G=m.has(me)}if(G){let me=ee.texture.type,Le=g.has(me),ge=Pe.getClearColor(),we=Pe.getClearAlpha(),ke=ge.r,Ke=ge.g,gt=ge.b;Le?(v[0]=ke,v[1]=Ke,v[2]=gt,v[3]=we,F.clearBufferuiv(F.COLOR,0,v)):(b[0]=ke,b[1]=Ke,b[2]=gt,b[3]=we,F.clearBufferiv(F.COLOR,0,b))}else z|=F.COLOR_BUFFER_BIT}U&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),L=E},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),C!==null&&C.dispose(),Pe.dispose(),pe.dispose(),K.dispose(),Je.dispose(),Xe.dispose(),R.dispose(),ie.dispose(),B.dispose(),_e.dispose(),Me.dispose(),j.dispose(),re.dispose(),re.removeEventListener("sessionstart",bm),re.removeEventListener("sessionend",wm),ar.stop()};function it(E){E.preventDefault(),Ra("WebGLRenderer: Context Lost."),P=!0}function Fe(){Ra("WebGLRenderer: Context Restored."),P=!1;let E=jt.autoReset,U=de.enabled,V=de.autoUpdate,z=de.needsUpdate,G=de.type;$e(),jt.autoReset=E,de.enabled=U,de.autoUpdate=V,de.needsUpdate=z,de.type=G}function Se(E){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function rt(E){let U=E.target;U.removeEventListener("dispose",rt),on(U)}function on(E){pi(E),Xe.remove(E)}function pi(E){let U=Xe.get(E).programs;U!==void 0&&(U.forEach(function(V){j.releaseProgram(V)}),(E.isShaderMaterial||E.isNodeMaterial)&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,V,z,G,me){U===null&&(U=ht);let Le=G.isMesh&&G.matrixWorld.determinantAffine()<0,ge=fv(E,U,V,z,G);ce.setMaterial(z,Le);let we=V.index,ke=1;if(z.wireframe===!0){if(we=B.getWireframeAttribute(V),we===void 0)return;ke=2}let Ke=V.drawRange,gt=V.attributes.position,Ue=Ke.start*ke,dt=(Ke.start+Ke.count)*ke;me!==null&&(Ue=Math.max(Ue,me.start*ke),dt=Math.min(dt,(me.start+me.count)*ke)),we!==null?(Ue=Math.max(Ue,0),dt=Math.min(dt,we.count)):gt!=null&&(Ue=Math.max(Ue,0),dt=Math.min(dt,gt.count));let Qt=dt-Ue;if(Qt<0||Qt===1/0)return;_e.setup(G,z,ge,V,we);let zt,Nt=Y;if(we!==null&&(zt=w.get(we),Nt=se,Nt.setIndex(zt)),G.isMesh)z.wireframe===!0?(ce.setLineWidth(z.wireframeLinewidth*Tt()),Nt.setMode(F.LINES)):Nt.setMode(F.TRIANGLES);else if(G.isLine){let wn=z.linewidth;wn===void 0&&(wn=1),ce.setLineWidth(wn*Tt()),G.isLineSegments?Nt.setMode(F.LINES):G.isLineLoop?Nt.setMode(F.LINE_LOOP):Nt.setMode(F.LINE_STRIP)}else G.isPoints?Nt.setMode(F.POINTS):G.isSprite&&Nt.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))Nt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let wn=G._multiDrawStarts,De=G._multiDrawCounts,Pn=G._multiDrawCount,Rt=we?w.get(we).bytesPerElement:1,lr=Xe.get(z).currentProgram.getUniforms();for(let En=0;En<Pn;En++)lr.setValue(F,"_gl_DrawID",En),Nt.render(wn[En]/Rt,De[En])}else if(G.isInstancedMesh)Nt.renderInstances(Ue,Qt,G.count);else if(V.isInstancedBufferGeometry){let wn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,De=Math.min(V.instanceCount,wn);Nt.renderInstances(Ue,Qt,De)}else Nt.render(Ue,Qt)};function Sm(E,U,V,z){L!==null&&E.isNodeMaterial&&L.setObject(z,E),le===!0&&Z.setState(E,V,!1),E.transparent===!0&&E.side===Wt&&E.forceSinglePass===!1?(E.side=Mn,E.needsUpdate=!0,la(E,U,z),E.side=zi,E.needsUpdate=!0,la(E,U,z),E.side=Wt):la(E,U,z)}this.compile=function(E,U,V=null){V===null&&(V=E),L!==null&&L.renderStart(E,U,V),y=K.get(V),y.init(U),S.push(y),V.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(y.pushLight(G),G.castShadow&&y.pushShadow(G))}),E!==V&&E.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(y.pushLight(G),G.castShadow&&y.pushShadow(G))}),y.setupLights(),L!==null&&L.updateLights(y.state.lightsArray),Ce=this.localClippingEnabled,le=Z.init(this.clippingPlanes,Ce),le===!0&&Z.setGlobalState(this.clippingPlanes,U),L!==null&&de.render(y.state.shadowsArray,V,U);let z=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let me=G.material;if(me)if(Array.isArray(me))for(let Le=0;Le<me.length;Le++){let ge=me[Le];Sm(ge,V,U,G),z.add(ge)}else Sm(me,V,U,G),z.add(me)}),y=S.pop(),L!==null&&L.renderEnd(),z},this.compileAsync=function(E,U,V=null){let z=this.compile(E,U,V);return new Promise(G=>{function me(){if(z.forEach(function(Le){let we=Xe.get(Le).currentProgram;(we===void 0||we.isReady())&&z.delete(Le)}),z.size===0){G(E);return}setTimeout(me,10)}ut.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let $u=null;function uv(E){$u&&$u(E)}function bm(){ar.stop()}function wm(){ar.start()}let ar=new G0;ar.setAnimationLoop(uv),typeof self<"u"&&ar.setContext(self),this.setAnimationLoop=function(E){$u=E,re.setAnimationLoop(E),E===null?ar.stop():ar.start()},re.addEventListener("sessionstart",bm),re.addEventListener("sessionend",wm),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(E,U);let V=re.enabled===!0&&re.isPresenting===!0,z=C!==null&&(ee===null||V)&&C.begin(T,ee);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(U),U=re.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,U,ee),y=K.get(E,S.length),y.init(U),y.state.textureUnits=Je.getTextureUnits(),S.push(y),xe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ue.setFromArrayCamera(U):Q.setFromProjectionMatrix(xe,ri,U.reversedDepth),Ce=this.localClippingEnabled,le=Z.init(this.clippingPlanes,Ce),A=pe.get(E,x.length),A.init(),x.push(A),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Le=T.xr.getDepthSensingMesh();Le!==null&&Ku(Le,U,-1/0,T.sortObjects)}Ku(E,U,0,T.sortObjects),A.finish(),L!==null&&L.updateLights(y.state.lightsArray),T.sortObjects===!0&&A.sort(Ge,Gt),mt=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,mt&&Pe.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),le===!0&&Z.beginShadows();let G=y.state.shadowsArray;if(de.render(G,E,U),le===!0&&Z.endShadows(),(z&&C.hasRenderPass())===!1){let Le=A.opaque,ge=A.transmissive;if(y.setupLights(),U.isArrayCamera){let we=U.cameras;if(ge.length>0)for(let ke=0,Ke=we.length;ke<Ke;ke++){let gt=we[ke];Tm(Le,ge,E,gt)}mt&&Pe.render(E);for(let ke=0,Ke=we.length;ke<Ke;ke++){let gt=we[ke];Em(A,E,gt,gt.viewport)}}else ge.length>0&&Tm(Le,ge,E,U),mt&&Pe.render(E),Em(A,E,U)}ee!==null&&H===0&&(Je.updateMultisampleRenderTarget(ee),Je.updateRenderTargetMipmap(ee)),z&&C.end(T),E.isScene===!0&&E.onAfterRender(T,E,U),_e.resetDefaultState(),W=-1,te=null,S.pop(),S.length>0?(y=S[S.length-1],Je.setTextureUnits(y.state.textureUnits),le===!0&&Z.setGlobalState(T.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,L!==null&&L.renderEnd()};function Ku(E,U,V,z){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){let Le=U.isArrayCamera?ue:Q;if(!E.frustumCulled||E.intersectsFrustum(Le)){z&&ze.setFromMatrixPosition(E.matrixWorld).applyMatrix4(xe);let ge=ie.update(E),we=E.material;we.visible&&A.push(E,ge,we,V,ze.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){let Le=U.isArrayCamera?ue:Q;if(!E.frustumCulled||E.intersectsFrustum(Le)){let ge=ie.update(E),we=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ze.copy(E.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),ze.copy(ge.boundingSphere.center)),ze.applyMatrix4(E.matrixWorld).applyMatrix4(xe)),Array.isArray(we)){let ke=ge.groups;for(let Ke=0,gt=ke.length;Ke<gt;Ke++){let Ue=ke[Ke],dt=we[Ue.materialIndex];dt&&dt.visible&&A.push(E,ge,dt,V,ze.z,Ue,U)}}else we.visible&&A.push(E,ge,we,V,ze.z,null,U)}}}let me=E.children;for(let Le=0,ge=me.length;Le<ge;Le++)Ku(me[Le],U,V,z)}function Em(E,U,V,z){let{opaque:G,transmissive:me,transparent:Le}=E;y.setupLightsView(V),le===!0&&Z.setGlobalState(T.clippingPlanes,V),z&&ce.viewport(fe.copy(z)),G.length>0&&zl(G,U,V),me.length>0&&zl(me,U,V),Le.length>0&&zl(Le,U,V),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Tm(E,U,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[z.id]===void 0){let Ue=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[z.id]=new ln(1,1,{generateMipmaps:!0,type:Ue?dn:Vn,minFilter:Hi,samples:Math.max(4,Dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let me=y.state.transmissionRenderTarget[z.id],Le=z.viewport||fe;me.setSize(Le.z*T.transmissionResolutionScale,Le.w*T.transmissionResolutionScale);let ge=T.getRenderTarget(),we=T.getActiveCubeFace(),ke=T.getActiveMipmapLevel();T.setRenderTarget(me),T.getClearColor($),ve=T.getClearAlpha(),ve<1&&T.setClearColor(16777215,.5),T.clear(),mt&&Pe.render(V);let Ke=T.toneMapping;T.toneMapping=ki;let gt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),y.setupLightsView(z),le===!0&&Z.setGlobalState(T.clippingPlanes,z),zl(E,V,z),Je.updateMultisampleRenderTarget(me),Je.updateRenderTargetMipmap(me),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let dt=0,Qt=U.length;dt<Qt;dt++){let zt=U[dt],{object:Nt,geometry:wn,material:De,group:Pn}=zt;if(De.side===Wt&&Nt.layers.test(z.layers)){let Rt=De.side;De.side=Mn,De.needsUpdate=!0,Am(Nt,V,z,wn,De,Pn),De.side=Rt,De.needsUpdate=!0,Ue=!0}}Ue===!0&&(Je.updateMultisampleRenderTarget(me),Je.updateRenderTargetMipmap(me))}T.setRenderTarget(ge,we,ke),T.setClearColor($,ve),gt!==void 0&&(z.viewport=gt),T.toneMapping=Ke}function zl(E,U,V){let z=U.isScene===!0?U.overrideMaterial:null;for(let G=0,me=E.length;G<me;G++){let Le=E[G],{object:ge,geometry:we,group:ke}=Le,Ke=Le.material;Ke.allowOverride===!0&&z!==null&&(Ke=z),ge.layers.test(V.layers)&&Am(ge,U,V,we,Ke,ke)}}function Am(E,U,V,z,G,me){L!==null&&G.isNodeMaterial&&L.setObject(E,G),E.onBeforeRender(T,U,V,z,G,me),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(T,U,V,z,E,me),G.transparent===!0&&G.side===Wt&&G.forceSinglePass===!1?(G.side=Mn,G.needsUpdate=!0,T.renderBufferDirect(V,U,z,G,E,me),G.side=zi,G.needsUpdate=!0,T.renderBufferDirect(V,U,z,G,E,me),G.side=Wt):T.renderBufferDirect(V,U,z,G,E,me),E.onAfterRender(T,U,V,z,G,me)}function Rm(E){let U=0;for(let V of E)V.texture!==null&&U++;return U}function la(E,U,V){U.isScene!==!0&&(U=ht);let z=Xe.get(E),G=y.state.lights,me=y.state.shadowsArray,Le=G.state.version,ge=j.getParameters(E,G.state,me,U,V,y.state.lightProbeGridArray),we=j.getProgramCacheKey(ge),ke=z.programs;z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;let Ke=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;z.envMap=R.get(E.envMap||z.environment,Ke),z.envMapRotation=z.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,ke===void 0&&(E.addEventListener("dispose",rt),ke=new Map,z.programs=ke,z.programVariants=new Map);let gt=ke.get(we);if(gt!==void 0){if(z.currentProgram===gt&&z.lightsStateVersion===Le)return Im(E,ge),gt}else ge.uniforms=j.getUniforms(E),L!==null&&E.isNodeMaterial&&L.build(E,V,ge),E.onBeforeCompile(ge,T),gt=j.acquireProgram(ge,we),ke.set(we,gt),z.uniforms=ge.uniforms;let Ue=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ue.clippingPlanes=Z.uniform),Im(E,ge),z.needsLights=mv(E),z.lightsStateVersion=Le,z.needsLights&&(Ue.ambientLightColor.value=G.state.ambient,Ue.sunLights.value=G.state.sun,Ue.sunLightShadows.value=G.state.sunShadow,Ue.directionalLights.value=G.state.directional,Ue.directionalLightShadows.value=G.state.directionalShadow,Ue.spotLights.value=G.state.spot,Ue.spotLightShadows.value=G.state.spotShadow,Ue.rectAreaLights.value=G.state.rectArea,Ue.ltc_1.value=G.state.rectAreaLTC1,Ue.ltc_2.value=G.state.rectAreaLTC2,Ue.pointLights.value=G.state.point,Ue.pointLightShadows.value=G.state.pointShadow,Ue.hemisphereLights.value=G.state.hemi,Ue.sunShadowMatrix.value=G.state.sunShadowMatrix,Ue.sunShadowCascade.value=G.state.sunShadowCascade,Ue.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ue.spotLightMatrix.value=G.state.spotLightMatrix,Ue.spotLightMap.value=G.state.spotLightMap,Ue.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=Rm(y.state.lightProbeGridArray),z.currentProgram=gt,z.uniformsList=null,gt}function dv(E,U,V,z,G){let me=Xe.get(E),Le=me.currentProgram.id+","+z+","+G,ge=me.programVariants.get(Le);return ge===void 0?(ge=la(E,U,V),me.programVariants.set(Le,ge)):(me.currentProgram=ge,me.uniformsList=null,me.outputColorSpace=z,me.toneMapping=G),ge}function Cm(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=Bo.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Im(E,U){let V=Xe.get(E);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function fv(E,U,V,z,G){U.isScene!==!0&&(U=ht),Je.resetTextureUnits();let me=U.fog,Le=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,ge=ee===null?T.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:lt.workingColorSpace,we=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,ke=R.get(z.envMap||Le,we),Ke=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,gt=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ue=!!V.morphAttributes.position,dt=!!V.morphAttributes.normal,Qt=!!V.morphAttributes.color,zt=ki;z.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(zt=T.toneMapping);let Nt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,wn=Nt!==void 0?Nt.length:0,De=Xe.get(z),Pn=y.state.lights;if(le===!0&&(Ce===!0||E!==te)){let Vt=E===te&&z.id===W;Z.setState(z,E,Vt)}let Rt=!1,lr=!1;z.version===De.__version?De.needsLights&&De.lightsStateVersion!==Pn.state.version||G.isBatchedMesh&&De.batching===!1||!G.isBatchedMesh&&De.batching===!0||G.isBatchedMesh&&De.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&De.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&De.instancing===!1||!G.isInstancedMesh&&De.instancing===!0||G.isSkinnedMesh&&De.skinning===!1||!G.isSkinnedMesh&&De.skinning===!0||G.isInstancedMesh&&De.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&De.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&De.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&De.instancingMorph===!1&&G.morphTexture!==null||De.envMap!==ke||z.fog===!0&&De.fog!==me||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Z.numPlanes||De.numIntersection!==Z.numIntersection)||De.vertexAlphas!==Ke||De.vertexTangents!==gt||De.morphTargets!==Ue||De.morphNormals!==dt||De.morphColors!==Qt||De.morphTargetsCount!==wn||De.numLightProbeGrids!==Rm(y.state.lightProbeGridArray)?Rt=!0:(De.outputColorSpace!==ge||De.toneMapping!==zt)&&(lr=!0):(Rt=!0,De.__version=z.version);let En=De.currentProgram;(Rt===!0||lr===!0)&&(En=lr===!0?dv(z,U,G,ge,zt):la(z,U,G),L&&z.isNodeMaterial&&L.onUpdateProgram(z,En,De));let kl=!1,Ns=!1,cr=!1,bt=En.getUniforms(),mn=De.uniforms;if(ce.useProgram(En.program)&&(kl=!0,Ns=!0,cr=!0),z.id!==W&&(W=z.id,Ns=!0),kl||te!==E){ce.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),bt.setValue(F,"projectionMatrix",E.projectionMatrix),bt.setValue(F,"viewMatrix",E.matrixWorldInverse);let cn=bt.map.cameraPosition;cn!==void 0&&cn.setValue(F,tt.setFromMatrixPosition(E.matrixWorld)),Dt.logarithmicDepthBuffer&&bt.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&bt.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),te!==E&&(te=E,Ns=!0,cr=!0)}if(De.needsLights&&(Pn.state.sunShadowMap.length>0&&bt.setValue(F,"sunShadowMap",Pn.state.sunShadowMap,Je),Pn.state.directionalShadowMap.length>0&&bt.setValue(F,"directionalShadowMap",Pn.state.directionalShadowMap,Je),Pn.state.spotShadowMap.length>0&&bt.setValue(F,"spotShadowMap",Pn.state.spotShadowMap,Je),Pn.state.pointShadowMap.length>0&&bt.setValue(F,"pointShadowMap",Pn.state.pointShadowMap,Je)),G.isSkinnedMesh){bt.setOptional(F,G,"bindMatrix"),bt.setOptional(F,G,"bindMatrixInverse");let Vt=G.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),bt.setValue(F,"boneTexture",Vt.boneTexture,Je))}G.isBatchedMesh&&(bt.setOptional(F,G,"batchingTexture"),bt.setValue(F,"batchingTexture",G._matricesTexture,Je),bt.setOptional(F,G,"batchingIdTexture"),bt.setValue(F,"batchingIdTexture",G._indirectTexture,Je),bt.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&bt.setValue(F,"batchingColorTexture",G._colorsTexture,Je));let mi=V.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&D.update(G,V,En),(Ns||De.receiveShadow!==G.receiveShadow)&&(De.receiveShadow=G.receiveShadow,bt.setValue(F,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(mn.envMapIntensity.value=U.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=Dw()),Ns){if(bt.setValue(F,"toneMappingExposure",T.toneMappingExposure),De.needsLights&&pv(mn,cr),me&&z.fog===!0&&he.refreshFogUniforms(mn,me),he.refreshMaterialUniforms(mn,z,ye,He,y.state.transmissionRenderTarget[E.id]),De.needsLights&&De.numLightProbeGrids>0){let Vt=M,cn=0;for(let Ii of y.state.lightProbeGridArray)Ii.texture!==null&&(Vt.textures[cn]=Ii.texture,Vt.min[cn]=Ii.boundingBox.min,Vt.max[cn]=Ii.boundingBox.max,Vt.resolution[cn]=Ii.resolution,Vt.intensity[cn]=Ii.intensity,cn++);for(let Ii in Vt)Vt[Ii].length=cn;mn.probesSH.value=Vt.textures,mn.probesMin.value=Vt.min,mn.probesMax.value=Vt.max,mn.probesResolution.value=Vt.resolution,mn.probesIntensity.value=Vt.intensity}Bo.upload(F,Cm(De),mn,Je)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Bo.upload(F,Cm(De),mn,Je),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&bt.setValue(F,"center",G.center),bt.setValue(F,"modelViewMatrix",G.modelViewMatrix),bt.setValue(F,"normalMatrix",G.normalMatrix),bt.setValue(F,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let Vt=z.uniformsGroups;for(let cn=0,Ii=Vt.length;cn<Ii;cn++){let Lm=Vt[cn];Me.update(Lm,En),Me.bind(Lm,En)}}return En}function pv(E,U){E.ambientLightColor.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function mv(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(E,U,V){let z=Xe.get(E);z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Xe.get(E.texture).__webglTexture=U,Xe.get(E.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let V=Xe.get(E);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,V=0){ee=E,X=U,H=V;let z=null,G=!1,me=!1;if(E){let ge=Xe.get(E);if(ge.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(F.FRAMEBUFFER,ge.__webglFramebuffer),fe.copy(E.viewport),Re.copy(E.scissor),Qe=E.scissorTest,ce.viewport(fe),ce.scissor(Re),ce.setScissorTest(Qe),W=-1;return}else if(ge.__webglFramebuffer===void 0)Je.setupRenderTarget(E);else if(ge.__hasExternalTextures)Je.rebindTextures(E,Xe.get(E.texture).__webglTexture,Xe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ke=E.depthTexture;if(ge.__boundDepthTexture!==Ke){if(Ke!==null&&Xe.has(Ke)&&(E.width!==Ke.image.width||E.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(E)}}let we=E.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(me=!0);let ke=Xe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ke[U])?z=ke[U][V]:z=ke[U],G=!0):E.samples>0&&Je.useMultisampledRTT(E)===!1?z=Xe.get(E).__webglMultisampledFramebuffer:Array.isArray(ke)?z=ke[V]:z=ke,fe.copy(E.viewport),Re.copy(E.scissor),Qe=E.scissorTest}else fe.copy(We).multiplyScalar(ye).round(),Re.copy(at).multiplyScalar(ye).round(),Qe=vt;if(V!==0&&(z=N),ce.bindFramebuffer(F.FRAMEBUFFER,z)&&ce.drawBuffers(E,z),ce.viewport(fe),ce.scissor(Re),ce.setScissorTest(Qe),G){let ge=Xe.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,ge.__webglTexture,V)}else if(me){let ge=U;for(let we=0;we<E.textures.length;we++){let ke=Xe.get(E.textures[we]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+we,ke.__webglTexture,V,ge)}}else if(E!==null&&V!==0){let ge=Xe.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ge.__webglTexture,V)}W=-1};function Pm(E){let U=Xe.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=Dt.textureFormatReadable(E.format),U.__typeReadable=Dt.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,V,z,G,me,Le,ge=0){if(!(E&&E.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Le!==void 0&&(we=we[Le]),Array.isArray(we)&&(we=we[0]),we){let ke=ce.getBoundFramebuffer(F.READ_FRAMEBUFFER);ce.bindFramebuffer(F.READ_FRAMEBUFFER,we);try{let Ke=E.textures[ge],gt=Ke.format,Ue=Ke.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ge);let dt=Pm(Ke);if(dt.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-z&&V>=0&&V<=E.height-G&&F.readPixels(U,V,z,G,oe.convert(gt),oe.convert(Ue),me)}finally{ce.bindFramebuffer(F.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(E,U,V,z,G,me,Le,ge=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Le!==void 0&&(we=we[Le]),Array.isArray(we)&&(we=we[0]),we)if(U>=0&&U<=E.width-z&&V>=0&&V<=E.height-G){let ke=ce.getBoundFramebuffer(F.READ_FRAMEBUFFER);ce.bindFramebuffer(F.READ_FRAMEBUFFER,we);let Ke=E.textures[ge],gt=Ke.format,Ue=Ke.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ge);let dt=Pm(Ke);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Qt),F.bufferData(F.PIXEL_PACK_BUFFER,me.byteLength,F.STREAM_READ),F.readPixels(U,V,z,G,oe.convert(gt),oe.convert(Ue),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(F.READ_FRAMEBUFFER,ke);let zt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await u0(F,zt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Qt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,me),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Qt),F.deleteSync(zt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,V=0){let z=Math.pow(2,-V),G=Math.floor(E.image.width*z),me=Math.floor(E.image.height*z),Le=U!==null?U.x:0,ge=U!==null?U.y:0;Je.setTexture2D(E,0),ce.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,V,0,0,Le,ge,G,me),ce.unbindTexture()},this.copyTextureToTexture=function(E,U,V=null,z=null,G=0,me=0){let Le,ge,we,ke,Ke,gt,Ue,dt,Qt,zt=E.isCompressedTexture?E.mipmaps[me]:E.image;if(V!==null)Le=V.max.x-V.min.x,ge=V.max.y-V.min.y,we=V.isBox3?V.max.z-V.min.z:1,ke=V.min.x,Ke=V.min.y,gt=V.isBox3?V.min.z:0;else{let bt=Math.pow(2,-G);Le=Math.floor(E.width*bt),ge=Math.floor(E.height*bt),E.isDataArrayTexture?we=zt.depth:E.isData3DTexture?we=Math.floor(zt.depth*bt):we=1,ke=0,Ke=0,gt=0}z!==null?(Ue=z.x,dt=z.y,Qt=z.z):(Ue=0,dt=0,Qt=0);let Nt=oe.convert(U.format),wn=oe.convert(U.type),De;U.isData3DTexture?(Je.setTexture3D(U,0),De=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Je.setTexture2DArray(U,0),De=F.TEXTURE_2D_ARRAY):(Je.setTexture2D(U,0),De=F.TEXTURE_2D),ce.activeTexture(F.TEXTURE0),ce.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),ce.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ce.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let Pn=ce.getParameter(F.UNPACK_ROW_LENGTH),Rt=ce.getParameter(F.UNPACK_IMAGE_HEIGHT),lr=ce.getParameter(F.UNPACK_SKIP_PIXELS),En=ce.getParameter(F.UNPACK_SKIP_ROWS),kl=ce.getParameter(F.UNPACK_SKIP_IMAGES);ce.pixelStorei(F.UNPACK_ROW_LENGTH,zt.width),ce.pixelStorei(F.UNPACK_IMAGE_HEIGHT,zt.height),ce.pixelStorei(F.UNPACK_SKIP_PIXELS,ke),ce.pixelStorei(F.UNPACK_SKIP_ROWS,Ke),ce.pixelStorei(F.UNPACK_SKIP_IMAGES,gt);let Ns=E.isDataArrayTexture||E.isData3DTexture,cr=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let bt=Xe.get(E),mn=Xe.get(U),mi=Xe.get(bt.__renderTarget),Vt=Xe.get(mn.__renderTarget);ce.bindFramebuffer(F.READ_FRAMEBUFFER,mi.__webglFramebuffer),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let cn=0;cn<we;cn++)Ns&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xe.get(E).__webglTexture,G,gt+cn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xe.get(U).__webglTexture,me,Qt+cn)),F.blitFramebuffer(ke,Ke,ke+Le,Ke+ge,Ue,dt,Ue+Le,dt+ge,F.DEPTH_BUFFER_BIT,F.NEAREST);ce.bindFramebuffer(F.READ_FRAMEBUFFER,null),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||Xe.has(E)){let bt=Xe.get(E),mn=Xe.get(U);ce.bindFramebuffer(F.READ_FRAMEBUFFER,O),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,k);for(let mi=0;mi<we;mi++)Ns?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.__webglTexture,G,gt+mi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,bt.__webglTexture,G),cr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,mn.__webglTexture,me,Qt+mi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,mn.__webglTexture,me),G!==0?F.blitFramebuffer(ke,Ke,ke+Le,Ke+ge,Ue,dt,Ue+Le,dt+ge,F.COLOR_BUFFER_BIT,F.NEAREST):cr?F.copyTexSubImage3D(De,me,Ue,dt,Qt+mi,ke,Ke,Le,ge):F.copyTexSubImage2D(De,me,Ue,dt,ke,Ke,Le,ge);ce.bindFramebuffer(F.READ_FRAMEBUFFER,null),ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else cr?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(De,me,Ue,dt,Qt,Le,ge,we,Nt,wn,zt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(De,me,Ue,dt,Qt,zt.width,zt.height,we,Nt,zt.data):F.texSubImage3D(De,me,Ue,dt,Qt,Le,ge,we,Nt,wn,zt):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,me,Ue,dt,Le,ge,Nt,wn,zt.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,me,Ue,dt,zt.width,zt.height,Nt,zt.data):F.texSubImage2D(F.TEXTURE_2D,me,Ue,dt,Le,ge,Nt,wn,zt);ce.pixelStorei(F.UNPACK_ROW_LENGTH,Pn),ce.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Rt),ce.pixelStorei(F.UNPACK_SKIP_PIXELS,lr),ce.pixelStorei(F.UNPACK_SKIP_ROWS,En),ce.pixelStorei(F.UNPACK_SKIP_IMAGES,kl),me===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(De),ce.unbindTexture()},this.initRenderTarget=function(E){Xe.get(E).__webglFramebuffer===void 0&&Je.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Je.setTextureCube(E,0):E.isData3DTexture?Je.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Je.setTexture2DArray(E,0):Je.setTexture2D(E,0),ce.unbindTexture()},this.resetState=function(){X=0,H=0,ee=null,ce.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var zf=new Ne,yl=class i{constructor(e){e=e||{},this.zNear=e.webGL===!0?-1:0,this.zFar=1,this.vertices={near:[new I,new I,new I,new I],far:[new I,new I,new I,new I]},e.projectionMatrix!==void 0&&this.setFromProjectionMatrix(e.projectionMatrix,e.maxFar||1e4),e.reversedDepth===!0&&(this.zNear=1,this.zFar=0)}setFromProjectionMatrix(e,t){let n=this.zNear,s=this.zFar,r=e.elements[11]===0;return zf.copy(e).invert(),this.vertices.near[0].set(1,1,n),this.vertices.near[1].set(1,-1,n),this.vertices.near[2].set(-1,-1,n),this.vertices.near[3].set(-1,1,n),this.vertices.near.forEach(function(o){o.applyMatrix4(zf)}),this.vertices.far[0].set(1,1,s),this.vertices.far[1].set(1,-1,s),this.vertices.far[2].set(-1,-1,s),this.vertices.far[3].set(-1,1,s),this.vertices.far.forEach(function(o){o.applyMatrix4(zf);let a=Math.abs(o.z);r?o.z*=Math.min(t/a,1):o.multiplyScalar(Math.min(t/a,1))}),this.vertices}split(e,t){for(;e.length>t.length;)t.push(new i);t.length=e.length;let n=this.vertices.near[0].z,s=this.vertices.far[0].z;for(let r=0;r<e.length;r++){let o=t[r];if(r===0)for(let a=0;a<4;a++)o.vertices.near[a].copy(this.vertices.near[a]);else{let a=(e[r-1]*s-n)/(s-n);for(let l=0;l<4;l++)o.vertices.near[l].lerpVectors(this.vertices.near[l],this.vertices.far[l],a)}if(r===e.length-1)for(let a=0;a<4;a++)o.vertices.far[a].copy(this.vertices.far[a]);else{let a=(e[r]*s-n)/(s-n);for(let l=0;l<4;l++)o.vertices.far[l].lerpVectors(this.vertices.near[l],this.vertices.far[l],a)}}}toSpace(e,t){for(let n=0;n<4;n++)t.vertices.near[n].copy(this.vertices.near[n]).applyMatrix4(e),t.vertices.far[n].copy(this.vertices.far[n]).applyMatrix4(e)}};var kf={lights_fragment_begin:`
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

		// Iridescence F0 approximation
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );

	}

#endif

#ifdef STANDARD

	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );

	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;

	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )

		// Multi-scattering energy compensation for direct lighting
		// Based on "Practical Multiple Scattering Compensation for Microfacet Models"
		// https://blog.selfshadow.com/publications/turquin/ms_comp_final.pdf

		// Energy of the single-scattering lobe in a white furnace ( F0 = F90 = 1 )
		float EssMs = material.dfg.x + material.dfg.y;

		// Compensate for the energy lost to multiple scattering, tinting the added term by F0 ( equation 16 )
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

  		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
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

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct ) && defined( USE_CSM ) && defined( CSM_CASCADES )

	DirectionalLight directionalLight;
	float linearDepth = (vViewPosition.z) / (shadowFar - cameraNear);
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif

	#if defined( USE_SHADOWMAP ) && defined( CSM_FADE )
		vec2 cascade;
		float cascadeCenter;
		float closestEdge;
		float margin;
		float csmx;
		float csmy;

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];
			getDirectionalLightInfo( directionalLight, directLight );

			#if ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
				// NOTE: Depth gets larger away from the camera.
				// cascade.x is closer, cascade.y is further
				cascade = CSM_cascades[ i ];
				cascadeCenter = ( cascade.x + cascade.y ) / 2.0;
				closestEdge = linearDepth < cascadeCenter ? cascade.x : cascade.y;
				margin = 0.25 * pow( closestEdge, 2.0 );
				csmx = cascade.x - margin / 2.0;
				csmy = cascade.y + margin / 2.0;
				if( linearDepth >= csmx && ( linearDepth < csmy || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 ) ) {

					float dist = min( linearDepth - csmx, csmy - linearDepth );
					float ratio = clamp( dist / margin, 0.0, 1.0 );

					vec3 prevColor = directLight.color;
					directionalLightShadow = directionalLightShadows[ i ];
					directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

					bool shouldFadeLastCascade = UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 && linearDepth > cascadeCenter;
					directLight.color = mix( prevColor, directLight.color, shouldFadeLastCascade ? ratio : 1.0 );

					ReflectedLight prevLight = reflectedLight;
					RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

					bool shouldBlend = UNROLLED_LOOP_INDEX != CSM_CASCADES - 1 || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 && linearDepth < cascadeCenter;
					float blendRatio = shouldBlend ? ratio : 1.0;

					reflectedLight.directDiffuse = mix( prevLight.directDiffuse, reflectedLight.directDiffuse, blendRatio );
					reflectedLight.directSpecular = mix( prevLight.directSpecular, reflectedLight.directSpecular, blendRatio );
					reflectedLight.indirectDiffuse = mix( prevLight.indirectDiffuse, reflectedLight.indirectDiffuse, blendRatio );
					reflectedLight.indirectSpecular = mix( prevLight.indirectSpecular, reflectedLight.indirectSpecular, blendRatio );

				}
			#endif

		}
		#pragma unroll_loop_end
	#elif defined (USE_SHADOWMAP)

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];
			getDirectionalLightInfo( directionalLight, directLight );

			#if ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )

				directionalLightShadow = directionalLightShadows[ i ];
				if(linearDepth >= CSM_cascades[UNROLLED_LOOP_INDEX].x && linearDepth < CSM_cascades[UNROLLED_LOOP_INDEX].y) directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

				if(linearDepth >= CSM_cascades[UNROLLED_LOOP_INDEX].x && (linearDepth < CSM_cascades[UNROLLED_LOOP_INDEX].y || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1)) RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

			#endif

		}
		#pragma unroll_loop_end

	#elif ( NUM_DIR_LIGHT_SHADOWS > 0 )
		// note: no loop here - all CSM lights are in fact one light only
		getDirectionalLightInfo( directionalLights[0], directLight );
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	#endif

	#if ( NUM_DIR_LIGHTS > NUM_DIR_LIGHT_SHADOWS)
		// compute the lights not casting shadows (if any)

		#pragma unroll_loop_start
		for ( int i = NUM_DIR_LIGHT_SHADOWS; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];

			getDirectionalLightInfo( directionalLight, directLight );

			RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

		}
		#pragma unroll_loop_end

	#endif

#endif


#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct ) && !defined( USE_CSM ) && !defined( CSM_CASCADES )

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

	#ifdef USE_LIGHT_PROBES_GRID

		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );

	#endif

#endif

#if defined( RE_IndirectSpecular )

	// Same lookups as the environment map in lights_fragment_maps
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

#endif
`,lights_pars_begin:`
#if defined( USE_CSM ) && defined( CSM_CASCADES )
uniform vec2 CSM_cascades[CSM_CASCADES];
uniform float cameraNear;
uniform float shadowFar;
#endif
	`+et.lights_pars_begin};var Q0=new Ne,Hf=new yl({webGL:!0}),ys=new I,Nw=new I,Ml=new gn,Gf=[],Vf=[],Wf=new Ne,ex=new Ne,Uw=new I(0,1,0),Zh=class{constructor(e){this.camera=e.camera,this.parent=e.parent,this.cascades=e.cascades||3,this.maxFar=e.maxFar||1e5,this.mode=e.mode||"practical",this.shadowMapSize=e.shadowMapSize||2048,this.shadowBias=e.shadowBias||1e-6,this.lightDirection=e.lightDirection||new I(1,-1,1).normalize(),this.lightIntensity=e.lightIntensity||3,this.lightNear=e.lightNear||1,this.lightFar=e.lightFar||2e3,this.lightMargin=e.lightMargin||200,this.customSplitsCallback=e.customSplitsCallback,this.fade=!1,this.mainFrustum=new yl({webGL:!0}),this.frustums=[],this.breaks=[],this.lights=[],this.shaders=new Map,this._createLights(),this.updateFrustums(),this._injectInclude()}_createLights(){for(let e=0;e<this.cascades;e++){let t=new Ar(16777215,this.lightIntensity);t.castShadow=!0,t.shadow.mapSize.width=this.shadowMapSize,t.shadow.mapSize.height=this.shadowMapSize,t.shadow.camera.near=this.lightNear,t.shadow.camera.far=this.lightFar,t.shadow.bias=this.shadowBias,this.parent.add(t),this.parent.add(t.target),this.lights.push(t)}}_initCascades(){let e=this.camera;e.updateProjectionMatrix(),this.mainFrustum.setFromProjectionMatrix(e.projectionMatrix,this.maxFar),this.mainFrustum.split(this.breaks,this.frustums)}_updateShadowBounds(){let e=this.frustums;for(let t=0;t<e.length;t++){let s=this.lights[t].shadow.camera,r=this.frustums[t],o=r.vertices.near,a=r.vertices.far,l=a[0],c;l.distanceTo(a[2])>l.distanceTo(o[2])?c=a[2]:c=o[2];let h=l.distanceTo(c);if(this.fade){let u=this.camera,d=Math.min(u.far,this.maxFar),f=r.vertices.far[0].z/(d-u.near),p=.25*Math.pow(f,2)*(d-u.near);h+=p}s.left=-h/2,s.right=h/2,s.top=h/2,s.bottom=-h/2,s.updateProjectionMatrix()}}_getBreaks(){let e=this.camera,t=Math.min(e.far,this.maxFar);switch(this.breaks.length=0,this.mode){case"uniform":n(this.cascades,e.near,t,this.breaks);break;case"logarithmic":s(this.cascades,e.near,t,this.breaks);break;case"practical":r(this.cascades,e.near,t,.5,this.breaks);break;case"custom":this.customSplitsCallback===void 0&&console.error("CSM: Custom split scheme callback not defined."),this.customSplitsCallback(this.cascades,e.near,t,this.breaks);break}function n(o,a,l,c){for(let h=1;h<o;h++)c.push((a+(l-a)*h/o)/l);c.push(1)}function s(o,a,l,c){for(let h=1;h<o;h++)c.push(a*(l/a)**(h/o)/l);c.push(1)}function r(o,a,l,c,h){Gf.length=0,Vf.length=0,s(o,a,l,Vf),n(o,a,l,Gf);for(let u=1;u<o;u++)h.push(Sn.lerp(Gf[u-1],Vf[u-1],c));h.push(1)}}update(){let e=this.camera,t=this.frustums;Wf.lookAt(Nw,this.lightDirection,Uw),ex.copy(Wf).invert();for(let n=0;n<t.length;n++){let s=this.lights[n],r=s.shadow.camera,o=(r.right-r.left)/this.shadowMapSize,a=(r.top-r.bottom)/this.shadowMapSize;Q0.multiplyMatrices(ex,e.matrixWorld),t[n].toSpace(Q0,Hf);let l=Hf.vertices.near,c=Hf.vertices.far;Ml.makeEmpty();for(let h=0;h<4;h++)Ml.expandByPoint(l[h]),Ml.expandByPoint(c[h]);Ml.getCenter(ys),ys.z=Ml.max.z+this.lightMargin,ys.x=Math.floor(ys.x/o)*o,ys.y=Math.floor(ys.y/a)*a,ys.applyMatrix4(Wf),s.position.copy(ys),s.target.position.copy(ys),s.target.position.x+=this.lightDirection.x,s.target.position.y+=this.lightDirection.y,s.target.position.z+=this.lightDirection.z}}_injectInclude(){et.lights_fragment_begin=kf.lights_fragment_begin,et.lights_pars_begin=kf.lights_pars_begin}setupMaterial(e){e.defines=e.defines||{},e.defines.USE_CSM=1,e.defines.CSM_CASCADES=this.cascades,this.fade&&(e.defines.CSM_FADE="");let t=[],n=this,s=this.shaders;e.onBeforeCompile=function(r){let o=Math.min(n.camera.far,n.maxFar);n._getExtendedBreaks(t),r.uniforms.CSM_cascades={value:t},r.uniforms.cameraNear={value:n.camera.near},r.uniforms.shadowFar={value:o},s.set(e,r)},s.set(e,null)}_updateUniforms(){let e=Math.min(this.camera.far,this.maxFar);this.shaders.forEach(function(n,s){if(n!==null){let r=n.uniforms;this._getExtendedBreaks(r.CSM_cascades.value),r.cameraNear.value=this.camera.near,r.shadowFar.value=e}!this.fade&&"CSM_FADE"in s.defines?(delete s.defines.CSM_FADE,s.needsUpdate=!0):this.fade&&!("CSM_FADE"in s.defines)&&(s.defines.CSM_FADE="",s.needsUpdate=!0)},this)}_getExtendedBreaks(e){for(;e.length<this.breaks.length;)e.push(new ne);e.length=this.breaks.length;for(let t=0;t<this.cascades;t++){let n=this.breaks[t],s=this.breaks[t-1]||0;e[t].x=s,e[t].y=n}}updateFrustums(){this._getBreaks(),this._initCascades(),this._updateShadowBounds(),this._updateUniforms()}remove(){for(let e=0;e<this.lights.length;e++)this.parent.remove(this.lights[e].target),this.parent.remove(this.lights[e])}dispose(){let e=this.shaders;e.forEach(function(t,n){delete n.onBeforeCompile,delete n.defines.USE_CSM,delete n.defines.CSM_CASCADES,delete n.defines.CSM_FADE,t!==null&&(delete t.uniforms.CSM_cascades,delete t.uniforms.cameraNear,delete t.uniforms.shadowFar),n.needsUpdate=!0}),e.clear()}};function Wn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ot;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=tx(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let p=tx(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function tx(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Cn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new pt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let _=h.getComponent(d,p);a.setComponent(d+u,p,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Fw=new Float64Array(1),qR=new Int32Array(Fw.buffer);function Xf(i,e){if(e===cf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Oo||e===gl){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Oo)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Ss=new I(-.3,.31,-.9).normalize(),Mt={time:{value:0},sunView:{value:new I},sunW:{value:Ss},flake:{value:1},wet:{value:0},pom:{value:1},pomSteps:{value:16},trans:{value:1},skyTop:{value:new ae},skyLow:{value:new ae},sunCol:{value:new ae}},_n=(i,e,t)=>[i,e,t],Ow=["#4f6e46","#5f7c55","#4a6650"],Sl={fog:{sun:[-.3,.4,-.86],sunColor:16050904,power:2.6,top:_n(.22,.3,.42),low:_n(.62,.68,.74),glow:_n(.8,.75,.65),fog:11187903,haze:.0058,hemi:1.5,env:.7,exposure:.9,rays:.3},rain:{sun:[-.3,.46,-.83],sunColor:12569568,power:1.9,top:_n(.075,.095,.13),low:_n(.27,.31,.37),glow:_n(.25,.28,.34),fog:6713983,haze:.0042,hemi:1.5,env:.95,exposure:.98,rays:0,wet:1,rain:!0,city:!0},desert:{sun:[-.34,.45,-.82],sunColor:16769192,power:4.6,top:_n(.09,.24,.55),low:_n(.85,.68,.45),glow:_n(1,.7,.35),fog:14072204,haze:.0022,hemi:1,env:.5,exposure:.8,rays:.35,ground:16760184,desert:!0,hills:["#a86d42","#b98050","#955c3a"]},day:{sun:[-.55,.48,-.68],sunColor:16769716,power:4.6,top:_n(.025,.16,.58),low:_n(.46,.67,.9),glow:_n(1,.76,.46),fog:11124180,haze:.0013,hemi:1,env:.45,exposure:.82,rays:.4},sunset:{sun:[-.34,.17,-.92],sunColor:16753500,power:4.6,top:_n(.07,.07,.3),low:_n(.95,.42,.22),glow:_n(1,.45,.15),fog:13208184,hemi:.75,env:.5,exposure:.9,rays:.55},night:{sun:[-.3,.42,-.86],sunColor:9678079,power:1.35,top:_n(.003,.006,.03),low:_n(.03,.06,.17),glow:_n(.3,.42,.8),fog:1055546,hemi:.7,env:.9,exposure:1.15,rays:.18,night:!0,city:!0}},Ms=null;Object.values(Sl).forEach(i=>i.hills||=Ow);function nx(i,e,t){return Ms=new Zh({camera:e,parent:i,cascades:3,maxFar:260,mode:"practical",shadowMapSize:t,lightDirection:Ss.clone().negate(),lightIntensity:4,lightMargin:90,lightFar:600,shadowBias:-12e-5}),Ms.fade=!0,Ms.lights.forEach((n,s)=>{n.shadow.autoUpdate=!1,n.shadow.radius=[1.2,2.6,4.5][s],n.shadow.normalBias=[.02,.06,.18][s]}),Ms.updateFrustums(),Ms}function ix(i){Ss.set(...i.sun).normalize(),Ms.lightDirection.copy(Ss).negate(),Ms.lights.forEach(e=>{e.color.set(i.sunColor),e.intensity=i.power}),Mt.skyTop.value.setRGB(...i.top),Mt.skyLow.value.setRGB(...i.low),Mt.sunCol.value.setRGB(...i.glow)}function sx(i){i.traverse(e=>{var t;if(!(!e.isMesh||e.userData.keep)){e.geometry.userData.shared||e.geometry.dispose();for(let n of[].concat(e.material))Ms.shaders.delete(n),(t=n.map)!=null&&t.isCanvasTexture&&n.map.dispose(),n.dispose();e.isInstancedMesh&&e.dispose()}})}function xt(i,e,t){if(Ms.setupMaterial(i),t){let n=i.onBeforeCompile;i.onBeforeCompile=(s,r)=>{n(s,r),t(s)},i.customProgramCacheKey=()=>e}return i}var qf=7,Ae=(i=1,e)=>{qf=qf*16807%2147483647;let t=(qf-1)/2147483646;return e===void 0?t*i:i+t*(e-i)},rx=i=>i[Math.floor(Ae()*i.length)];function On(i,e,t,{srgb:n=!0,repeat:s=!1}={}){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let o=new Oa(r);return n&&(o.colorSpace=Yt),s&&(o.wrapS=o.wrapT=Dn),o.anisotropy=4,o}var qi=class{constructor(){this.cells=new Map}add(e,t,n=0,s=0,r=0,o=0,a=0,l=0,c=null){let h=e.index?e.toNonIndexed():e.clone();h.deleteAttribute("uv");let u=new Ne().compose(new I(n,s,r),new yn().setFromEuler(new yi(a,o,l,"YXZ")),new I(1,1,1));c&&u.premultiply(c),h.applyMatrix4(u);let d=new ae(t),f=h.attributes.position.count,p=new Float32Array(f*3);for(let g=0;g<f;g++)p[g*3]=d.r,p[g*3+1]=d.g,p[g*3+2]=d.b;h.setAttribute("color",new pt(p,3));let _=h.attributes.position,m=Math.floor(_.getX(0)/130)+","+Math.floor(_.getZ(0)/130);this.cells.has(m)||this.cells.set(m,[]),this.cells.get(m).push(h)}build(e,t,n=!0){for(let s of this.cells.values()){let r=new Ye(Wn(s),t);r.castShadow=n,r.receiveShadow=!0,r.matrixAutoUpdate=!1,e.add(r)}this.cells.clear()}};function ox(i){let e=new Map,t=new Map,n=i.clone();return ax(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function ax(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)ax(i.children[n],e.children[n],t)}var Jh=class extends Bi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Qf(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new hp(t)}),this.register(function(t){return new up(t)}),this.register(function(t){return new dp(t)}),this.register(function(t){return new ip(t)}),this.register(function(t){return new sp(t)}),this.register(function(t){return new rp(t)}),this.register(function(t){return new op(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new ap(t)}),this.register(function(t){return new np(t)}),this.register(function(t){return new cp(t)}),this.register(function(t){return new lp(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new jh(t,ct.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new jh(t,ct.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new fp(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=xs.extractUrlBase(e);o=xs.resolveURL(c,this.path)}else o=xs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Po(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===dx){try{o[ct.KHR_BINARY_GLTF]=new pp(e)}catch(u){s&&s(u);return}r=JSON.parse(o[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Mp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ct.KHR_MATERIALS_UNLIT:o[u]=new Jf;break;case ct.KHR_DRACO_MESH_COMPRESSION:o[u]=new mp(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:o[u]=new gp;break;case ct.KHR_MESH_QUANTIZATION:o[u]=new xp;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Bw(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Zt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Zf=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ae(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Nn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ar(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new rl(h),c.distance=u;break;case"spot":c=new sl(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Yi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Jf=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Kt}extendParams(e,t,n){let s=[];e.color=new ae(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Nn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Yt))}return Promise.all(s)}},jf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Qf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ne(r,r)}return Promise.all(s)}},ep=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},tp=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},np=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},ip=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new ae(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Nn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Yt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},sp=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},rp=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ae().setRGB(r[0],r[1],r[2],Nn),Promise.all(s)}},op=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},ap=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ae().setRGB(r[0],r[1],r[2],Nn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Yt)),Promise.all(s)}},lp=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},cp=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?xn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},hp=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},up=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},dp=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},jh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},fp=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ci.TRIANGLES&&c.mode!==ci.TRIANGLE_STRIP&&c.mode!==ci.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let _=new Ne,m=new I,g=new yn,v=new I(1,1,1),b=new Rn(p.geometry,p.material,d);for(let A=0;A<d;A++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,A),l.SCALE&&v.fromBufferAttribute(l.SCALE,A),b.setMatrixAt(A,_.compose(m,g,v));let M=null;for(let A in l)if(A==="_COLOR_0"){let y=l[A];b.instanceColor=new Fn(y.array,y.itemSize,y.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(M===null){let x=b.geometry;M=new ot,M.name=x.name;for(let S in x.attributes)M.setAttribute(S,x.attributes[S]);for(let S in x.morphAttributes)M.morphAttributes[S]=x.morphAttributes[S];x.index!==null&&M.setIndex(x.index),M.morphTargetsRelative=x.morphTargetsRelative;for(let S of x.groups)M.addGroup(S.start,S.count,S.materialIndex);x.boundingBox!==null&&(M.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(M.boundingSphere=x.boundingSphere.clone()),M.drawRange.start=x.drawRange.start,M.drawRange.count=x.drawRange.count,M.userData=Object.assign({},x.userData),b.geometry=M}let y=l[A];M.setAttribute(A,new Fn(y.array,y.itemSize,y.normalized))}yt.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),f.push(b)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},dx="glTF",bl=12,lx={JSON:1313821514,BIN:5130562},pp=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,bl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==dx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-bl,r=new DataView(e,bl),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===lx.JSON){let c=new Uint8Array(e,bl+o,a);this.content=n.decode(c)}else if(l===lx.BIN){let c=bl+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},mp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=vp[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=vp[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Go[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let _=f.attributes[p],m=l[p];m!==void 0&&(_.normalized=m)}u(f)},a,c,Nn,d)})})}},gp=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},xp=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},Qh=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,_=p-c,m=-2*f+3*d,g=f-d,v=1-m,b=g-d+u;for(let M=0;M!==a;M++){let A=o[_+M+a],y=o[_+M+l]*h,x=o[p+M+a],S=o[p+M]*h;r[M]=v*A+b*y+m*x+g*S}return r}},zw=new yn,_p=class extends Qh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return zw.fromArray(r).normalize().toArray(r),r}},ci={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Go={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},cx={9728:Ht,9729:en,9984:Uo,9985:th,9986:cl,9987:Hi},hx={33071:si,33648:mo,10497:Dn},Yf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},vp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ks={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},kw={CUBICSPLINE:void 0,LINEAR:xr,STEP:gr},$f={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Hw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new nt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zi})),i.DefaultMaterial}function Ur(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Yi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Gw(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Vw(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ww(i){let e,t=i.extensions&&i.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Kf(t.attributes):e=i.indices+":"+Kf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Kf(i.targets[n]);return e}function Kf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function yp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Xw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var qw=new Ne,Mp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Bw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Er(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ol(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Po(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ur(r,a,s),Yi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(xs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Yf[s.type],a=Go[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new pt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Yf[s.type],c=Go[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,_,m;if(f&&f!==u){let g=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,b=t.cache.get(v);b||(_=new c(a,g*f,s.count*f/h),b=new vr(_,f/h),t.cache.add(v,b)),m=new Hs(b,l,d%f/h,p)}else a===null?_=new c(s.count*l):_=new c(a,d,s.count*l),m=new pt(_,l,p);if(s.sparse!==void 0){let g=Yf.SCALAR,v=Go[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,A=new v(o[1],b,s.sparse.count*g),y=new c(o[2],M,s.sparse.count*l);a!==null&&(m=new pt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,S=A.length;x<S;x++){let C=A[x];if(m.setX(C,y[x*l]),l>=2&&m.setY(C,y[x*l+1]),l>=3&&m.setZ(C,y[x*l+2]),l>=4&&m.setW(C,y[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=cx[d.magFilter]||en,h.minFilter=cx[d.minFilter]||Hi,h.wrapS=hx[d.wrapS]||Dn,h.wrapT=hx[d.wrapT]||Dn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ht&&h.minFilter!==en,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let _=f;t.isImageBitmapLoader===!0&&(_=function(m){let g=new un(m);g.needsUpdate=!0,f(g)}),t.load(xs.resolveURL(d,r.path),_,void 0,p)})})}let u=h.then(function(d){return c===!0&&a.revokeObjectURL(l),Yi(d,o),d.userData.mimeType=o.mimeType||Xw(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Vs,Un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Fi,Un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return nt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ct.KHR_MATERIALS_UNLIT]){let u=s[ct.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ae(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Nn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Yt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Wt);let h=r.alphaMode||$f.OPAQUE;if(h===$f.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===$f.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Kt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ne(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Kt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Kt){let u=r.emissiveFactor;a.emissive=new ae().setRGB(u[0],u[1],u[2],Nn)}return r.emissiveTexture!==void 0&&o!==Kt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Yt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Yi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ur(s,u,r),u})}createUniqueName(e){let t=Ut.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return ux(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=Ww(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=ux(new ot,c,t),c.mode===ci.TRIANGLE_STRIP?d=d.then(f=>Xf(f,gl)):c.mode===ci.TRIANGLE_FAN&&(d=d.then(f=>Xf(f,Oo))),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Hw(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let _=h[f],m=o[f],g,v=c[f];if(m.mode===ci.TRIANGLES||m.mode===ci.TRIANGLE_STRIP||m.mode===ci.TRIANGLE_FAN||m.mode===void 0){let b=r.isSkinnedMesh===!0,M=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");b&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=b&&M?new Da(_,v):new Ye(_,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===ci.LINES)g=new Mi(_,v);else if(m.mode===ci.LINE_STRIP)g=new Mr(_,v);else if(m.mode===ci.LINE_LOOP)g=new Ua(_,v);else if(m.mode===ci.POINTS)g=new us(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&Vw(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Yi(g,r),m.extensions&&Ur(s,g,m),t.assignFinalMaterial(g),u.push(g)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ur(s,u[0],r),u[0];let d=new kt;r.extensions&&Ur(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new hn(Sn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new gs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Yi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new Ne;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Na(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],p=s.samplers[f.sampler],_=f.target,m=_.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],_=u[3],m=u[4],g=[];for(let b=0,M=d.length;b<M;b++){let A=d[b],y=f[b],x=p[b],S=_[b],C=m[b];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let T=n._createAnimationTracks(A,y,x,S,C);if(T)for(let P=0;P<T.length;P++)g.push(T[P])}let v=new tl(r,void 0,g);return Yi(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,qw)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new I().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Eo:c.length>1?h=new kt:c.length===1?h=c[0]:h=new yt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Yi(h,r),r.extensions&&Ur(n,h,r),r.matrix!==void 0){let u=new Ne;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new kt;n.name&&(r.name=s.createUniqueName(n.name)),Yi(r,n),n.extensions&&Ur(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(ox(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Un||d instanceof un)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Ks[r.path]===Ks.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Ks[r.path]){case Ks.weights:h=fs;break;case Ks.rotation:h=ps;break;case Ks.translation:case Ks.scale:h=Xs;break;default:n.itemSize===1?h=fs:h=Xs;break}let u=s.interpolation!==void 0?kw[s.interpolation]:xr,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let _=new h(l[f]+"."+Ks[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=yp(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ps?_p:Qh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Yw(i,e,t){let n=e.attributes,s=new gn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),a.normalized){let h=yp(Go[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new I,l=new I;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let _=yp(Go[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Hn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function ux(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=vp[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return lt.workingColorSpace!==Nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),Yi(i,e),Yw(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Gw(i,e.targets,t):i})}var Xn=[{id:"comet",name:"Comet GT",price:0,power:1,grip:1,wing:"gt",rims:13094099,calipers:13112348},{id:"pebble",name:"Vesper S",price:500,power:.95,grip:1.06,size:[.96,1.02,.95],rims:14212064,calipers:3356220},{id:"brawler",name:"Brawler V8",price:900,power:1.12,grip:.94,size:[1.03,1.03,1.05],wing:"duck",stripes:!0,rims:2303274,calipers:14197248},{id:"regent",name:"Regent Grand",price:1100,power:1.02,grip:1.03,size:[1,1.04,1.06],wing:"duck",two:1053206,rims:15265010,calipers:3356220},{id:"dumpling",name:"Kestrel R",price:1300,power:.93,grip:1.12,size:[.95,.96,.97],wing:"gt",two:15330802,rims:15790314,calipers:1213408},{id:"breeze",name:"Breeze Coupe",price:1600,power:1.04,grip:1.08,two:14014686,rims:10133930,calipers:1213408},{id:"fox",name:"Gravel Fox",price:1900,power:1.07,grip:1.12,size:[1.01,1.08,.98],lift:.05,wing:"gt",stripes:!0,scoop:!0,rims:14198858,calipers:13112348},{id:"ridge",name:"Highway Patrol",price:2200,power:1.08,grip:1.04,police:!0,wing:"duck",rims:5659234,calipers:3356220},{id:"mule",name:"Bison GTR",price:2500,power:1.14,grip:.98,size:[1.08,1.03,1.03],wing:"big",two:789519,rims:3816772,calipers:13112348},{id:"hopper",name:"Dune Hopper",price:2900,power:1.09,grip:1.14,size:[1.02,1.1,.97],lift:.1,scoop:!0,two:12610066,rims:1908516,calipers:15773696},{id:"phantom",name:"Phantom X",price:3500,power:1.18,grip:1.08,size:[1.06,.93,1.03],wing:"gt",rims:2763825,calipers:3789055},{id:"needle",name:"Needle RS",price:4500,power:1.24,grip:1.18,size:[1.09,.92,1.05],wing:"big",stripes:!0,rims:14198858,calipers:13112348}];var wl=Sn.clamp,yx=4.55,Sp=i=>new ae(i),fx={"Paint 1 Carmine":["paint"],"Paint 2 Carmine":["paint2"],Glass:["glass"],Headlight:["head"],Brakelight:["tail"],Signallight:["metal",12737040],Mirror:["metal",14542574],Rim1:["metal","rim"],Rim2:["metal",3422013],Disc:["metal",9080984],Hardware:["metal",8422796],Brake:["matte","caliper"],Tireside:["matte",921104],Tiretread:["matte",1381655],Trim:["matte",657932],Mechanical:["matte",1513499],"Interior 1":["matte",1315863],"Interior 2":["matte",1908002],"Interior 3 Carmine":["matte",3475466],"Panel Sides":["matte",1118484]};function Mx(i){i.updateMatrixWorld(!0);let e=[];i.traverse(a=>{if(!a.isMesh)return;let l=a;for(;l&&!/^Wheel(Front|Rear)[LR]$/.test(l.name);)l=l.parent;let c=new ot;for(let h of["position","normal"]){let u=a.geometry.attributes[h],d=new Float32Array(u.count*3);for(let f=0;f<u.count;f++)d.set([u.getX(f),u.getY(f),u.getZ(f)],f*3);c.setAttribute(h,new pt(d,3))}c.setIndex(a.geometry.index.clone()),c.applyMatrix4(a.matrixWorld),e.push({wheel:(l==null?void 0:l.name)||"",mat:a.material.name||"Trim",g:c})});let t=e.find(a=>a.wheel.startsWith("WheelFront")).g;t.computeBoundingBox();let n=t.boundingBox.getCenter(new I).z<0,s=new gn;for(let a of e)n&&a.g.rotateY(Math.PI),a.g.computeBoundingBox(),s.union(a.g.boundingBox);let r=yx/(s.max.z-s.min.z),o=s.getCenter(new I);for(let a of e)a.g.translate(-o.x,-s.min.y,-o.z),a.g.scale(r,r,r);return{parts:e,height:(s.max.y-s.min.y)*r,half:(s.max.x-s.min.x)*r/2}}var px=new Map;function Sx(i,e){let t=i.id+e,n=px.get(t);if(n)return n;let s=e?eu.lo:eu.hi,[r,o,a]=i.size||[1,1,1],l=i.lift||0,c={},h={};for(let d of s.parts){let[f,p]=fx[d.mat]||fx.Trim;p==="rim"&&(p=i.rims),p==="caliper"&&(p=i.calipers);let _=d.g.clone().scale(a,o,r),m=Sp(p??16777215),g=new Float32Array(_.attributes.position.count*3);for(let v=0;v<g.length;v+=3)g.set([m.r,m.g,m.b],v);_.setAttribute("color",new pt(g,3)),d.wheel&&d.mat!=="Brake"?((h[d.wheel]||={})[f==="matte"?"matte":"metal"]||=[]).push(_):(c[f]||=[]).push(l?_.translate(0,l,0):_)}let u=d=>{let f=Wn(d);return f.userData.shared=!0,f};n={body:Object.fromEntries(Object.entries(c).map(([d,f])=>[d,u(f)])),wheels:[]};for(let d of["WheelFrontL","WheelFrontR","WheelRearL","WheelRearR"]){let f=h[d],p=new gn;for(let m of Object.values(f))for(let g of m)g.computeBoundingBox(),p.union(g.boundingBox);let _=p.getCenter(new I);for(let m of Object.values(f))for(let g of m)g.translate(-_.x,-_.y,-_.z);n.wheels.push({at:_,radius:(p.max.y-p.min.y)/2,front:d.includes("Front"),parts:Object.fromEntries(Object.entries(f).map(([m,g])=>[m,u(g)]))})}return n.height=s.height*o+l,n.half=s.half*a,n.length=yx*r,px.set(t,n),n}function $w(i,e,t,n){let s=new xn({color:t.police?724242:i,metalness:.58,roughness:.3,clearcoat:1,clearcoatRoughness:.035,vertexColors:!0,envMap:n,envMapIntensity:1.25});return xt(s,"hero-paint",r=>{r.uniforms.uStripe={value:t.stripes?1:0},r.uniforms.uDoor={value:t.police?1:0},r.uniforms.uSecond={value:Sp(e)},r.uniforms.uFlake=Mt.flake,r.vertexShader=`varying vec3 vCar;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vCar=position;`),r.fragmentShader=`uniform float uStripe, uDoor, uFlake; uniform vec3 uSecond; varying vec3 vCar;
vec3 flakeHash(vec3 p){ p=fract(p*vec3(.1031,.103,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx)-.5; }
`+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float ax = abs(vCar.x), fw = fwidth(vCar.x) + .002;
        float stripe = uStripe * smoothstep(.07-fw, .07+fw, ax) * (1.0 - smoothstep(.25-fw, .25+fw, ax));
        float door = uDoor * step(-.75, vCar.z) * step(vCar.z, .75) * step(.3, vCar.y) * step(.6, ax);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.78,.8,.83) * vColor.rgb, max(stripe, door));`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        float px = length(fwidth(vCar));
        normal = normalize(normal + flakeHash(floor(vCar*260.0)) * .34 * uFlake * (1.0 - smoothstep(.002, .012, px)));`)})}var Kw;function bx(){return Kw||={matte:xt(new nt({vertexColors:!0,roughness:.72,metalness:.15})),head:xt(new nt({color:16777215,emissive:14674687,emissiveIntensity:1.8,roughness:.2})),tail:xt(new nt({color:4194304,emissive:16717320,emissiveIntensity:2.4,roughness:.2})),carbon:xt(new nt({color:723725,roughness:.3,metalness:.5})),pipe:xt(new nt({color:10133672,metalness:1,roughness:.25,side:Wt})),red:new Kt({color:new ae(5,.12,.1)}),blue:new Kt({color:new ae(.15,.5,6)})}}var Zw=()=>new Ft({transparent:!0,depthWrite:!1,blending:bi,side:Wt,uniforms:{time:Mt.time},vertexShader:`varying float vT; varying vec3 vN, vV; uniform float time;
    void main(){ vT = -position.z/1.7; vec3 p = position;
      p.xy *= 1.0 + .22*sin(time*47.0+position.z*9.0); p.x += sin(time*31.0+position.z*7.0)*.03*vT;
      vec4 mv = modelViewMatrix*vec4(p,1.0); vN = normalMatrix*normal; vV = -mv.xyz; gl_Position = projectionMatrix*mv; }`,fragmentShader:`varying float vT; varying vec3 vN, vV;
    void main(){ float core = pow(abs(dot(normalize(vN), normalize(vV))), 2.0);
      vec3 c = mix(vec3(1.4,2.6,5.0), vec3(.05,.35,3.0), smoothstep(0.0,.35,vT));
      c = mix(c, vec3(.35,.05,1.6), smoothstep(.55,1.0,vT));
      gl_FragColor = vec4(c, core*(1.0-vT)); }`}),mx,gx,xx;function Jw(i,e){mx||=new Kt({map:On(128,128,n=>{n.filter="blur(12px)",n.fillStyle="rgba(0,0,0,.96)",n.beginPath(),n.roundRect(30,20,68,88,24),n.fill()}),transparent:!0,depthWrite:!1,opacity:.8,toneMapped:!1}),gx||=new Lt(1,1).rotateX(-Math.PI/2);let t=new Ye(gx,mx);return t.scale.set(i,1,e),t.position.y=.03,t.userData.noMask=t.userData.keep=!0,t.renderOrder=-1,t}var _x=new Map;function jw(i){let e=_x.get(i);return e||(e=xt(new nt({map:On(256,80,t=>{t.fillStyle="#f4f4f0",t.fillRect(0,0,256,80),t.fillStyle="#101018",t.textAlign="center",t.font="900 46px system-ui,sans-serif",t.fillText(i.slice(0,9),128,56)}),color:10066329,roughness:.7})),_x.set(i,e)),e}function Qw(i,e,t,n){let s=bx(),r=-t.length/2,o=t.height,a=t.half,l=o/1,c=new Map,h=(f,p)=>{c.has(p)||c.set(p,[]),c.get(p).push(f.index?f.toNonIndexed():f)},u=(f,p,_,m)=>{let g=new Ro;g.moveTo(p/2,0),g.quadraticCurveTo(p*.2,.06,-p/2,.045),g.lineTo(-p/2,.022),g.quadraticCurveTo(0,.01,p/2,0),h(new Za(g,{depth:f,bevelEnabled:!1}).rotateY(-Math.PI/2).translate(f/2,_,m),s.carbon)};if(e.wing==="duck"&&u(a*1.55,.26,o*.66,r+.2),e.wing==="gt"||e.wing==="big"){let f=e.wing==="big",p=a*(f?2.02:1.86),_=o*(f?1.01:.94),m=r+.24;u(p,f?.52:.42,_,m);for(let g of[-1,1])h(new Xt(.035,f?.28:.19,.52).translate(g*p/2,_,m-.02),s.carbon),h(new Xt(.045,o*.34,.12).rotateX(-.3).translate(g*a*.46,_-o*.17,m+.12),s.carbon)}h(new Xt(a*1.75,.035,.34).translate(0,.13*l+(e.lift||0),-r-.12),s.carbon);for(let f of[-.45,-.15,.15,.45])h(new Xt(.022,.12,.3).translate(f,.2*l+(e.lift||0),r+.2),s.carbon);for(let f of[-1,1])h(new Xt(.06,.06,t.length*.46).translate(f*a*.9,.16*l+(e.lift||0),0),s.carbon);e.scoop&&h(new Xt(.5,.1,.55).translate(0,o*1,-.25),s.carbon),e.police&&(h(new Xt(1,.06,.3).translate(0,o+.01,-.2),s.carbon),h(new Xt(.42,.1,.24).translate(-.26,o+.08,-.2),s.red),h(new Xt(.42,.1,.24).translate(.26,o+.08,-.2),s.blue)),h(new Lt(.46,.145).rotateY(Math.PI).translate(0,o*.42,r-.006),jw(n));let d=[];for(let f of[-1,1]){let p=f*.4,_=o*.23;h(new ai(.075,.088,.22,14,1,!0).rotateX(Math.PI/2).translate(p,_,r+.04),s.pipe),h(new Xt(a*.52,.035,.03).translate(f*a*.5,o*.585,r+.02),s.tail),d.push(new I(p,_,r-.06))}for(let[f,p]of c){let _=Wn(p);_.userData.own=!0;let m=new Ye(_,f);m.castShadow=f===s.carbon,m.receiveShadow=!0,i.add(m),f===s.red&&(m.onBeforeRender=()=>{let g=Math.sin(Mt.time.value*14)>0;s.red.color.setRGB(g?6:.3,.05,.05),s.blue.color.setRGB(.05,.1,g?.5:7)})}return d}var vx=(i,e,t)=>{let n=Math.sin(i*37.1+e*91.7+t*53.3)*4375.85;return n-Math.floor(n)-.5};function eE(i,e,t){let n=i.attributes.position.array,s=i.userData.rest,r=i.attributes.color.array,o=.5+t*.6,a=.1+t*.26,l=-e.x,c=-e.z*.65,h=Math.hypot(l,c)||1,u=!1;for(let d=0;d<n.length;d+=3){let f=s[d]-e.x,p=(s[d+1]-e.y)*.7,_=s[d+2]-e.z;if(f>o||f<-o||_>o||_<-o)continue;let m=Math.hypot(f,p,_);if(m>=o)continue;let g=(1-m/o)**1.6*a,v=vx(s[d]*3|0,s[d+1]*4|0,s[d+2]*3|0);if(n[d]=wl(n[d]+l/h*g*(1+v),s[d]-.34,s[d]+.34),n[d+1]=wl(n[d+1]+vx(s[d]*5|0,1,s[d+2]*5|0)*g*.7,s[d+1]-.16,s[d+1]+.16),n[d+2]=wl(n[d+2]+c/h*g*(1+v),s[d+2]-.42,s[d+2]+.42),g>.06){let b=Math.max(.35,1-g*(2+v));r[d]*=b,r[d+1]*=b,r[d+2]*=b}u=!0}u&&(i.attributes.position.needsUpdate=i.attributes.color.needsUpdate=!0,i.computeVertexNormals(),i.computeBoundingSphere())}function wx(i,e){e=e?1:0;let t=Sx(i.design,e),n=t.body;if(i.dents.length){let s=i.own[e];if(!s){s=i.own[e]={done:0,body:{}};for(let[r,o]of Object.entries(t.body)){let a=o.clone();a.userData={own:!0,rest:o.attributes.position.array.slice()},s.body[r]=a}}for(;s.done<i.dents.length;s.done++)for(let r of Object.values(s.body))eE(r,...i.dents[s.done]);n=s.body}i.lod=e;for(let[s,r]of Object.entries(i.meshes))r.geometry!==n[s]&&(r.geometry=n[s]);i.wheelMeshes.forEach((s,r)=>{for(let[o,a]of Object.entries(s))a.geometry=t.wheels[r].parts[o]})}var Ex=(i,e)=>{i.userData.lod!==(e?1:0)&&wx(i.userData,e)};function tu(i,e,t,n){let s=i.userData,r=s.body.worldToLocal(new I(e,.6,t));if(r.z=wl(r.z,s.back,s.front),r.x=wl(r.x,-s.half,s.half),s.dents.push([r,n]),s.dents.length>10&&(s.dents.splice(0,1),s.own.forEach(o=>o&&(o.done=Math.max(0,o.done-1)))),wx(s,s.lod),s.hurt=Math.min(1,(s.hurt||0)+n*.5),s.paint.clearcoatRoughness=.035+s.hurt*.25,n>.45){let o=null,a=1.3;for(let l of s.pivots){let c=Math.hypot(l.position.x-r.x,l.position.z-r.z);c<a&&(a=c,o=l)}o&&(o.rotation.z=(Math.random()-.5)*.2)}}function Tx(i){var e,t,n,s;i.traverse(r=>{r.isMesh&&r.geometry.userData.own&&r.geometry.dispose()}),(e=i.userData.paint)==null||e.dispose(),(t=i.userData.chrome)==null||t.dispose(),(n=i.userData.glass)==null||n.dispose(),(s=i.userData.second)==null||s.dispose()}function Ax(i,e,t,n=0){let s=Xn[n],r=Sx(s,1),o=bx(),a=new kt,l=new kt;a.add(l);let c=$w(i,s.two??789519,s,e),h=xt(new xn({color:s.police?14278114:s.two??855312,metalness:.5,roughness:.3,clearcoat:1,clearcoatRoughness:.06,vertexColors:!0,envMap:e})),u=xt(new nt({vertexColors:!0,metalness:1,roughness:.26,envMap:e})),d=xt(new nt({color:329741,metalness:.4,roughness:.04,transparent:!0,opacity:.86,envMap:e,envMapIntensity:.9,vertexColors:!0})),f={paint:c,paint2:h,glass:d,matte:o.matte,metal:u,head:o.head,tail:o.tail},p=(T,P,L,N)=>{let O=new Ye(T,P);return O.castShadow=N,O.receiveShadow=!0,L.add(O),O},_={};for(let[T,P]of Object.entries(r.body))_[T]=p(P,f[T],l,T==="paint"||T==="paint2"||T==="matte");let m=[],g=[],v=[],b=[];for(let T of r.wheels){let P=new kt;P.position.copy(T.at),a.add(P),v.push(P);let L=new kt;P.add(L),m.push(L),T.front&&g.push(P),b.push(Object.fromEntries(Object.entries(T.parts).map(([N,O])=>[N,p(O,N==="matte"?o.matte:u,L,N==="matte")])))}let M=Qw(l,s,r,t||"APEX");a.add(Jw(r.half*2+.5,r.length+.45));let A=new kt;l.add(A);let y=Zw();xx||=On(64,64,T=>{let P=T.createRadialGradient(32,32,0,32,32,32);P.addColorStop(0,"#fff"),P.addColorStop(.3,"rgba(255,255,255,.45)"),P.addColorStop(1,"rgba(255,255,255,0)"),T.fillStyle=P,T.fillRect(0,0,64,64)});let x=new wo({map:xx,color:3111935,blending:bi,depthWrite:!1});for(let T of M){let P=new Ye(new Ha(.13,1.7,14,6,!0).rotateX(-Math.PI/2).translate(0,0,-.85),y);P.geometry.userData.own=!0,P.position.copy(T),A.add(P);let L=new La(x);L.scale.setScalar(.7),L.position.copy(T),A.add(L)}A.visible=!1;let S=new Ft({transparent:!0,depthWrite:!1,blending:bi,uniforms:{color:{value:Sp(i)},amt:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"uniform vec3 color; uniform float amt; varying vec2 vUv; void main(){ float d=length((vUv-.5)*2.0); gl_FragColor=vec4(color+.1, max(0.0,1.0-d)*amt); }"}),C=new Ye(new Lt(3.4,5.6).rotateX(-Math.PI/2),S);return C.position.y=.05,C.visible=!1,a.add(C),a.traverse(T=>{T.userData.noMask||T.layers.enable(1)}),C.layers.set(2),a.userData={body:l,wheels:m,steer:g,pivots:v,flames:A,paint:c,second:h,glass:d,chrome:u,glow:C,radius:r.wheels[0].radius,tail:-r.length/2,front:r.length/2,back:-r.length/2,half:r.half,design:s,meshes:_,wheelMeshes:b,dents:[],own:[],lod:1,dentable:!0},a}var Zs={},nu={},bp=i=>{var e;return((e=window.__ASSETS__)==null?void 0:e[i])||i};function Rx(i,e){return e.startsWith("data:")?i.parseAsync(Uint8Array.from(atob(e.split(",")[1]),t=>t.charCodeAt(0)).buffer,""):i.loadAsync(e)}var eu={hi:null,lo:null};async function Cx(i){let e={asphaltC:["textures/asphalt_color.jpg",1],asphaltH:["textures/asphalt_height.png",0],grass:["textures/grass.jpg",1],plaster:["textures/plaster.jpg",0],rock:["textures/rock.jpg",0],bark:["textures/bark.jpg",1],leaves:["textures/leaves.png",1],rocky:["textures/rocky.jpg",1],rockn:["textures/rockn.jpg",0],sand:["textures/sand.jpg",1]},t=new Er,n=new Jh,s=0,r=Object.keys(e).length+3,o=()=>i(++s/r);await Promise.all([...Object.entries(e).map(([a,[l,c]])=>t.loadAsync(bp(l)).then(h=>{h.wrapS=h.wrapT=Dn,h.anisotropy=8,c&&(h.colorSpace=Yt),Zs[a]=h,o()})),...["props"].map(a=>Rx(n,bp(`models/${a}.glb`)).then(l=>{l.scene.traverse(c=>{c.isMesh&&(nu[c.name]=c.geometry)}),o()})),...[["hi","hero"],["lo","hero_lo"]].map(([a,l])=>Rx(n,bp(`models/${l}.glb`)).then(c=>{eu[a]=Mx(c.scene),o()}))])}var $i=[[0,120],[0,0],[0,-120]],tE={coast:{name:"Castle Coast",pts:[...$i,[20,-205],[95,-240],[175,-215],[200,-140],[160,-70],[185,10],[250,60],[255,160],[195,230],[100,225],[60,190],[15,185]],castle:[268,-150],tunnel:!0},pines:{name:"Pine Hills",pts:[...$i,[15,-200],[75,-255],[160,-265],[235,-220],[245,-140],[190,-95],[125,-75],[105,-15],[140,45],[220,50],[265,110],[245,185],[170,200],[120,160],[75,185],[25,200]],castle:[330,-60],tunnel:!0},speed:{name:"Sun Ring",pts:[...$i,[25,-215],[110,-265],[215,-245],[275,-165],[285,-40],[285,80],[265,185],[185,245],[80,245],[20,195]],castle:[145,-30],tunnel:!1},ridge:{name:"Eagle Ridge",pts:[...$i,[18,-223],[139,-249],[174,-190],[230,-176],[263,-113],[234,-1],[271,97],[198,247],[162,239],[114,227],[28,191]],castle:[168,0],tunnel:!1},dune:{name:"Dune Sweep",pts:[...$i,[13,-203],[122,-239],[176,-224],[217,-214],[272,-150],[295,-27],[211,133],[227,188],[176,228],[95,196],[20,200]],castle:[130,0],tunnel:!1},valley:{name:"Green Valley",pts:[...$i,[30,-204],[106,-238],[167,-237],[240,-189],[220,-138],[226,9],[264,118],[227,207],[157,201],[112,242],[17,205]],castle:[120,-30],tunnel:!0},mesa:{name:"Red Mesa",pts:[...$i,[29,-198],[106,-245],[163,-224],[234,-197],[232,-98],[274,27],[250,120],[212,211],[175,241],[105,229],[23,196]],castle:[130,10],tunnel:!0},harbour:{name:"Harbour Loop",pts:[...$i,[11,-199],[129,-238],[178,-251],[255,-156],[298,-107],[235,-15],[296,86],[239,156],[170,192],[131,178],[32,190]],castle:[140,-20],tunnel:!1},loop:{name:"Neon Loop",pts:[...$i,[9,-209],[125,-258],[177,-259],[214,-225],[308,-91],[249,-8],[292,116],[265,152],[175,195],[127,222],[26,201]],castle:[150,20],tunnel:!1},summit:{name:"Summit Pass",pts:[...$i,[26,-197],[93,-240],[152,-266],[205,-206],[264,-80],[290,6],[274,84],[211,214],[145,260],[86,177],[21,182]],castle:[130,-40],tunnel:!0}},Et=8.5,qt=900,It=[],wt=1,vn=100,wp=262,nE=[-999,-999],iE=[268,-150],Ep="",sE=1,Ix=i=>{let[e,t]=i.split("~");return{def:tE[e],side:t?-1:1}};function Px(i){let{def:e,side:t}=Ix(i),n=new br(e.pts.map(([u,d])=>new I(u*t,0,d)),!0,"centripetal").getPoints(90),s=n.map(u=>u.x),r=n.map(u=>u.z),o=Math.min(...s),a=Math.min(...r),l=Math.max(...s)-o,c=Math.max(...r)-a,h=90/Math.max(l,c);return"M"+n.map(u=>`${(5+(90-l*h)/2+(u.x-o)*h).toFixed(1)} ${(5+(90-c*h)/2+(u.z-a)*h).toFixed(1)}`).join("L")+"Z"}function Lx(i){let{def:e,side:t}=Ix(i),n=new br(e.pts.map(([s,r])=>new I(s*t,0,r)),!0,"centripetal");Ep=i,wt=n.getLength(),iE=[e.castle[0]*t,e.castle[1]],sE=t,nE=e.tunnel?[wt*.6,wt*.6+55]:[-999,-999],It.length=0;for(let s=0;s<qt;s++){let r=s/qt,o=n.getPointAt(r),a=n.getTangentAt(r).setY(0).normalize();It.push({p:o,t:a,r:new I(-a.z,0,a.x),s:r*wt,curv:0})}for(let s=0;s<qt;s++){let r=It[(s-4+qt)%qt].t,o=It[(s+4)%qt].t;It[s].curv=Math.acos(Sn.clamp(r.dot(o),-1,1))/(8*wt/qt)}}var Fr=i=>(i%wt+wt)%wt;function ei(i,e=0,t=new I){let n=Fr(i)/wt*qt,s=Math.floor(n)%qt,r=(s+1)%qt,o=n-Math.floor(n),a=It[s],l=It[r];return t.copy(a.p).lerp(l.p,o),t.x+=(a.r.x+(l.r.x-a.r.x)*o)*e,t.z+=(a.r.z+(l.r.z-a.r.z)*o)*e,t}var nn=i=>It[Math.round(Fr(i)/wt*qt)%qt];function iu(i,e=-1){let t=0,n=1e12,s=e<0?0:e-30,r=e<0?qt:e+31;for(let o=s;o<r;o++){let a=(o+qt)%qt,l=It[a].p,c=(i.x-l.x)**2+(i.z-l.z)**2;c<n&&(n=c,t=a)}return t}function Vo(i,e){let t=1e12;for(let n=0;n<qt;n+=3){let s=It[n].p,r=(i-s.x)**2+(e-s.z)**2;r<t&&(t=r)}return Math.sqrt(t)}function su(i,e){let t=i.attributes.position.count;return i.deleteAttribute("uv"),i.index||i.setIndex([...Array(t).keys()]),i.setAttribute("color",new pt(new Float32Array(t*3).fill(e),3)),i}var rE=new I(0,1,0);function El(i,e,t,n,s,r){let o=new I(...i),a=new I(...e).sub(o),l=a.length(),c=new ai(n,t,l,s,1,!0).translate(0,l/2,0);return c.applyQuaternion(new yn().setFromUnitVectors(rE,a.normalize())).translate(o.x,o.y,o.z),su(c,r)}var Or=(i,e,t,n,s,r,o,a=1,l=1,c=1)=>su(new Ws(i,s,r).scale(a,l,c).translate(e,t,n),o);function Dx(i,e){let t=e?3:5,n=[],s=[[0,.9],[.15,.91],[.142,1],[.128,1.1],[.16,1.27],[.19,1.4],[.175,1.47],[.07,1.52],[0,1.53]],r=new ja((e?[s[0],s[1],s[5],s[8]]:s).map(([o,a])=>new ne(o,a)),e?5:8).scale(1,1,.66);if(n.push(su(r,1)),e||n.push(El([0,1.5,0],[0,1.59,0],.048,.044,t,2)),n.push(Or(.105,0,1.68,0,e?5:9,e?4:7,2,.92,1.12,.98)),n.push(su(new Ws(.112,e?5:9,e?2:4,0,Math.PI*2,0,1.55).scale(.95,1.12,1.02).rotateX(-.28).translate(0,1.695,-.008),3)),!e){n.push(Or(.016,0,1.67,.103,4,3,2,1,1.3,1));for(let o of[-.035,.035])n.push(Or(.011,o,1.7,.096,4,3,3))}for(let o of[-1,1]){n.push(El([o*.082,.95,0],[o*.098,.5,.012],.08,.056,t,4),El([o*.098,.5,.012],[o*.108,.08,0],.056,.038,t,4)),n.push(e?Or(.06,o*.11,.045,.035,3,2,5,.9,.6,1.7):Or(.058,o*.11,.045,.04,5,4,5,.9,.7,1.85));let a=i===2||i===1&&o>0,l=[o*.19,1.43,0],c=a?[o*.36,1.57,.03]:[o*.245,1.15,-.01],h=a?[o*.33,1.87,.07]:[o*.25,.88,.05];n.push(El(l,c,.055,.042,t,1),El(c,h,.038,.027,t,2)),e||n.push(Or(.035,...h,4,3,2,.8,1.25,.6),Or(.056,...l,5,4,1))}return Wn(n)}var Nx,Ux;function oE(){return xt(new nt({vertexColors:!0,roughness:.82}),"people2",i=>{i.uniforms.time=Mt.time,i.vertexShader=`uniform float time;
`+i.vertexShader.replace("#include <color_vertex>",`
        float id = float(gl_InstanceID) + floor(instanceMatrix[3].x * 7.0);
        vColor = vec4(1.0);
        if (color.r < 1.5) vColor.rgb = instanceColor;
        else if (color.r < 2.5) vColor.rgb = mix(vec3(.16,.075,.038), vec3(.72,.44,.29), fract(id*.371));
        else if (color.r < 3.5) vColor.rgb = mix(vec3(.012,.009,.007), vec3(.19,.09,.03), step(.72, fract(id*.53)));
        else if (color.r < 4.5) vColor.rgb = fract(id*.73) < .5 ? vec3(.028,.05,.11) : (fract(id*.29) < .5 ? vec3(.035,.035,.04) : vec3(.22,.17,.1));
        else vColor.rgb = vec3(.02);`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float ph = float(gl_InstanceID)*2.39, up = smoothstep(.9, 1.9, position.y);
        transformed.x += sin(time*(1.6+fract(ph))+ph)*.035*up;
        transformed.y += max(0.0, sin(time*(3.5+fract(ph)*3.0)+ph))*.035;`)})}function Fx(i,e){Nx||=[0,1,2].map(o=>[Dx(o,!1),Dx(o,!0)]),Ux=oE();let t=new Map;for(let o of e){let a=Ae()<.55?0:Ae()<.6?1:2,l=`${Math.floor(o[0]/55)},${Math.floor(o[2]/55)},${a}`;t.has(l)||t.set(l,{pose:a,list:[]}),t.get(l).list.push(o)}let n=new yt,s=new ae,r=[];for(let{pose:o,list:a}of t.values()){let l=a.map(()=>[Ae(),Ae(.12,.62),Ae(.16,.7)]),c=a.map(()=>Ae(.9,1.07)),h=[0,1].map(u=>{let d=new Rn(Nx[o][u].clone(),Ux,a.length);return a.forEach(([f,p,_,m],g)=>{n.position.set(f,p,_),n.rotation.y=m+(c[g]-.985)*4,n.scale.setScalar(c[g]),n.updateMatrix(),d.setMatrixAt(g,n.matrix),d.setColorAt(g,s.setHSL(...l[g]))}),d.computeBoundingSphere(),d.receiveShadow=!0,d.castShadow=u===0,i.add(d),d});r.push({near:h[0],far:h[1],center:h[0].boundingSphere.center.clone()})}return r}function Ox(i,e,t,n){for(let s of i){let r=Math.hypot(s.center.x-e.x,s.center.z-e.z);s.near.visible=r<t,s.far.visible=r>=t&&r<n}}var ti=(i,e,t)=>new Xt(i,e,t),Br=(i,e,t,n=10)=>new ai(i,e,t,n),ru=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},Ap=(i,e)=>{let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return(ru(t,n)*(1-o)+ru(t+1,n)*o)*(1-a)+(ru(t,n+1)*(1-o)+ru(t+1,n+1)*o)*a},bs=(i,e,t=5)=>{let n=0,s=.5;for(let r=0;r<t;r++)n+=s*Ap(i,e),i*=2.03,e*=2.03,s*=.5;return n},Tp=Sn.smoothstep,Ki=(i,e)=>{let t=nn(i);return{p:ei(i,e),ry:Math.atan2(t.t.x,t.t.z)}};function aE(i){let e=nn(i-6).t,t=nn(i+6).t;return Math.sign(e.x*t.z-e.z*t.x)||1}function Rp(){let i=It.map(t=>t.p.x),e=It.map(t=>t.p.z);return{x0:Math.min(...i),x1:Math.max(...i),z0:Math.min(...e),z1:Math.max(...e)}}function kx(){let i=new Ft({side:Mn,depthWrite:!1,uniforms:{sun:{value:Ss},time:Mt.time,top:Mt.skyTop,low:Mt.skyLow,glow:Mt.sunCol},vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.0); gl_Position=p.xyww; }",fragmentShader:`varying vec3 vD; uniform vec3 sun, top, low, glow; uniform float time;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+1.0),f.x), f.y); }
      float fbm(vec2 p){ float a=.5,s=0.0; for(int i=0;i<5;i++){ s+=a*n(p); p=p*2.03+17.0; a*=.5; } return s; }
      void main(){ vec3 d=normalize(vD); float y=max(d.y,0.0);
        vec3 c=mix(low, top, pow(y,.45));
        float s=max(dot(d,sun),0.0);
        c+=glow*(pow(s,8.0)*.18+pow(s,200.0)*1.1)+(glow+.25)*smoothstep(.9993,.9996,s)*14.0;
        vec2 q=d.xz/(y+.12)*1.4+time*.004;
        float m=fbm(q); float cl=smoothstep(.5,.76,m)*smoothstep(.02,.14,d.y);
        float lit=clamp((m-fbm(q+sun.xz*.13))*5.0+.55,0.0,1.0);
        c=mix(c, mix(low*.85+top*.15, low*1.2+glow*.55, lit)*(1.0+.35*pow(s,4.0)), cl*.92);
        if(dot(top,vec3(1.0))<.1) c+=vec3(step(.9975,h(floor(d.xz/(y+.25)*260.0))))*(1.0-cl)*smoothstep(.05,.3,d.y)*1.6;
        gl_FragColor=vec4(c,1.0); }`}),e=new Ye(new Ws(1,32,20),i);return e.frustumCulled=!1,e.renderOrder=-10,e}function Hx(i,e){let t=[],n=[],s=[],r=[],o=[];for(let u=0;u<=qt;u++){let d=It[u%qt],f=u/qt*wt;for(let p of[-Et,Et])t.push(d.p.x+d.r.x*p,.012,d.p.z+d.r.z*p),n.push(0,1,0),s.push(p,f),r.push(d.r.x,0,d.r.z);if(u<qt){let p=u*2;o.push(p,p+1,p+2,p+1,p+3,p+2)}}let a=new ot;a.setAttribute("position",new Ve(t,3)),a.setAttribute("normal",new Ve(n,3)),a.setAttribute("uv",new Ve(s,2)),a.setAttribute("aSide",new Ve(r,3)),a.setIndex(o);let l=Zs.asphaltH,c=xt(new nt({color:16777215,roughness:.86}),"road",u=>{u.uniforms.uWet=Mt.wet,u.uniforms.uCity={value:e.city?1:0},u.uniforms.hMap={value:l},u.uniforms.cMap={value:Zs.asphaltC},u.uniforms.uPom=Mt.pom,u.uniforms.uSteps=Mt.pomSteps,u.uniforms.uSun=Mt.sunW,u.vertexShader=`attribute vec3 aSide; varying vec3 vSide, vWP; varying vec2 vRd;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSide=aSide; vWP=(modelMatrix*vec4(transformed,1.0)).xyz; vRd=uv;`),u.fragmentShader=`uniform float uWet, uCity; uniform sampler2D hMap, cMap; uniform float uSteps, uPom; uniform vec3 uSun; varying vec3 vSide, vWP; varying vec2 vRd;
      float hsh(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5); }
      float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hsh(i),hsh(i+vec2(1,0)),f.x), mix(hsh(i+vec2(0,1)),hsh(i+1.0),f.x), f.y); }
`+u.fragmentShader.replace("#include <map_fragment>",`
      const float TILE = 13.0, DEPTH = .006;
      vec3 T = normalize(vSide), B = vec3(T.z, 0.0, -T.x), Nw = vec3(0.0,1.0,0.0);
      vec2 base = vRd / TILE; vec2 gx = dFdx(base), gy = dFdy(base);
      vec3 V = normalize(cameraPosition - vWP);
      vec3 vt = vec3(dot(V,T), dot(V,B), dot(V,Nw));
      float dist = length(cameraPosition - vWP);
      float near = (1.0 - smoothstep(28.0, 48.0, dist)) * uPom;
      vec2 puv = base;
      if (near > 0.0) {
        float steps = floor(mix(uSteps, uSteps*.4, clamp(vt.z, 0.0, 1.0)));
        vec2 dUv = vt.xy / max(vt.z, .22) * DEPTH * near / steps;
        float layer = 0.0, d = 1.0 - textureGrad(hMap, puv, gx, gy).r, prev = d;
        for (int i = 0; i < 28; i++) {
          if (layer >= d) break;
          puv -= dUv; prev = d; d = 1.0 - textureGrad(hMap, puv, gx, gy).r; layer += 1.0/steps;
        }
        float after = d - layer, before = prev - layer + 1.0/steps;
        puv += dUv * clamp(after / (after - before - 1e-5), 0.0, 1.0);
      }
      float height = textureGrad(hMap, puv, gx, gy).r;
      vec2 e = vec2(1.0/1024.0, 0.0);
      float dhx = textureGrad(hMap, puv+e.xy, gx, gy).r - textureGrad(hMap, puv-e.xy, gx, gy).r;
      float dhy = textureGrad(hMap, puv+e.yx, gx, gy).r - textureGrad(hMap, puv-e.yx, gx, gy).r;
      float selfSh = 1.0;
      if (near > 0.0) {
        vec3 lt = vec3(dot(uSun,T), dot(uSun,B), uSun.y);
        vec2 lStep = lt.xy / lt.z * DEPTH / 8.0; float hh = height; vec2 q = puv;
        for (int i = 1; i <= 8; i++) { q += lStep; hh += 1.0/8.0; selfSh = min(selfSh, 1.0 - clamp((textureGrad(hMap, q, gx, gy).r - hh)*3.0, 0.0, 1.0)*.75*near); }
      }
      vec2 wp = puv * TILE;
      float grain = vn(wp*26.0), patchy = vn(wp*.23)*.6 + vn(wp*.91)*.4;
      vec3 asphalt = textureGrad(cMap, puv*2.6, gx*2.6, gy*2.6).rgb * (.7 + .55*patchy);
      asphalt *= mix(.72, 1.0, smoothstep(0.0, .85, height)) * selfSh;
      float lat = wp.x, aa = fwidth(lat) + .01;
      float edge = 1.0 - smoothstep(.11-aa, .11+aa, abs(abs(lat) - 7.55));
      edge = max(edge, (1.0 - smoothstep(.09-aa, .09+aa, abs(abs(lat) - 4.1))) * step(.6, fract(wp.y/11.0)));
      float centre = 1.0 - smoothstep(.09-aa, .09+aa, abs(abs(lat) - .2));
      // rubbered racing grooves and a warmer, dusty shoulder
      asphalt *= 1.0 - .2*exp(-pow(abs(abs(lat)-2.2)-.85, 2.0)*5.0);
      float curb = smoothstep(7.8, 8.5, abs(lat) + (patchy-.5)*.7);
      asphalt = mix(asphalt, vec3(.36,.22,.13)*(.55+.8*grain), curb*(1.0-uCity));
      asphalt = mix(asphalt, vec3(.74,.73,.69)*(.75+.25*grain)*selfSh, edge * smoothstep(.3,.7,height));
      asphalt = mix(asphalt, vec3(.86,.55,.05)*(.75+.25*grain)*selfSh, centre * smoothstep(.3,.7,height));
      diffuseColor.rgb *= asphalt * (1.0 - .55*uWet);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor = mix(roughnessFactor, .24 + .5*smoothstep(.35,.65, vn(wp*.35)), uWet);`).replace("#include <normal_fragment_maps>",`
      vec3 nW = normalize(Nw - (T*dhx + B*dhy) * 1.6 * uPom * (1.0-curb) * (1.0-smoothstep(40.0,90.0,dist)));
      normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz);`)}),h=new Ye(a,c);h.receiveShadow=!0,i.add(h)}function Gx(i){let e=[];for(let t=0;t<7;t++)for(let n=vn-21;n<vn+31;n+=.78)if(Ae()<.62){let{p:s,ry:r}=Ki(n+Ae(.3),Et+4+t*1.15);e.push([s.x,.55+t*.65,s.z,r-Math.PI/2])}for(let t=0;t<190;t+=1.5)for(let n of[-1,1]){if(Ae()<.62||n>0&&t>vn-26&&t<vn+36)continue;let{p:s,ry:r}=Ki(t,n*(Et+2+Ae(3.4)));e.push([s.x,0,s.z,r-n*Math.PI/2])}return Fx(i,e)}function lE(i){return xt(new nt({vertexColors:!0,roughness:1,envMapIntensity:.3}),i?"land-city":"land",e=>{e.uniforms.rMap={value:Zs.rocky},e.uniforms.rNrm={value:Zs.rockn},e.uniforms.sMap={value:Zs.sand},e.vertexShader=`varying vec3 vLP, vLN;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLP=position; vLN=normal;`),e.fragmentShader=`uniform sampler2D rMap, rNrm, sMap; varying vec3 vLP, vLN;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 an = abs(normalize(vLN)); float steep = smoothstep(.93, .7, an.y);
        vec2 side = an.x > an.z ? vLP.zy : vLP.xy;
        vec3 rk = texture2D(rMap, side*.075).rgb * (.55 + .9*texture2D(rMap, side*.017).g);
        vec3 sd = texture2D(sMap, vLP.xz*.16).rgb * (.6 + .8*texture2D(sMap, vLP.xz*.021).g);
        float strata = .8 + .2*sin(vLP.y*1.7 + sin(vLP.x*.07+vLP.z*.05)*2.0) + .12*sin(vLP.y*5.3);
        diffuseColor.rgb *= mix(sd*1.5, rk*2.1*strata, steep);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        vec3 tn = texture2D(rNrm, side*.075).xyz*2.0-1.0;
        normal = normalize(normal + (viewMatrix*vec4(an.x > an.z ? vec3(0.0,tn.y,tn.x) : vec3(tn.x,tn.y,0.0), 0.0)).xyz * steep * .9);`)})}function cE(i,e){let t=Rp(),n=190,s=e.city?14:4.6,r=26,o=Math.ceil((t.x1-t.x0+n*2)/s),a=Math.ceil((t.z1-t.z0+n*2)/s),l=new Float32Array((o+1)*(a+1)),c=new Float32Array(l.length*3),h=new ae,u=[9387810,11888186,7286558,13669212].map(v=>new ae(v)),d=new ae(12946012),f=new ae(6711354),p=new ae(3816772);for(let v=0;v<=a;v++)for(let b=0;b<=o;b++){let M=t.x0-n+b*s,A=t.z0-n+v*s,y=v*(o+1)+b,x=-.06;if(e.city)h.copy(p).multiplyScalar(.6+.5*Ap(M*.08,A*.08));else{let S=Vo(M,A),C=Tp(S,Et+9,Et+40),T=Tp(bs(M*.009+3,A*.009),.28,.62),P=1-Math.abs(bs(M*.035,A*.035,4)*2-1),L=C**1.4*(4+42*T*T+14*P*P*T),N=L/5.5;L=(Math.floor(N)+Math.min(1,N%1*2.6))*5.5*.75+L*.25,x+=L+(Ap(M*.22,A*.22)-.5)*2.4*C;let O=bs(L*.16,M*.004,3);h.copy(u[Math.min(3,O*4.6|0)]).lerp(u[1],.2),h.lerp(d,1-Tp(L,.5,4)),bs(M*.06,A*.06)>.56&&L<9&&h.lerp(f,.55),h.multiplyScalar(.75+.55*bs(M*.11,A*.11))}l[y]=x,c.set([h.r,h.g,h.b],y*3)}let _=lE(e.city),m=(v,b)=>l[Math.max(0,Math.min(a,b))*(o+1)+Math.max(0,Math.min(o,v))];for(let v=0;v<a;v+=r)for(let b=0;b<o;b+=r){let M=Math.min(r,o-b),A=Math.min(r,a-v),y=[],x=[],S=[],C=[];for(let L=v;L<=v+A;L++)for(let N=b;N<=b+M;N++){let O=L*(o+1)+N,k=m(N-1,L)-m(N+1,L),X=m(N,L-1)-m(N,L+1),H=Math.hypot(k,2*s,X);y.push(t.x0-n+N*s,l[O],t.z0-n+L*s),x.push(k/H,2*s/H,X/H),S.push(c[O*3],c[O*3+1],c[O*3+2])}for(let L=0;L<A;L++)for(let N=0;N<M;N++){let O=L*(M+1)+N,k=O+M+1;C.push(O,k,O+1,O+1,k,k+1)}let T=new ot;T.setAttribute("position",new Ve(y,3)),T.setAttribute("normal",new Ve(x,3)),T.setAttribute("color",new Ve(S,3)),T.setIndex(C);let P=new Ye(T,_);P.receiveShadow=!0,P.castShadow=!e.city,i.add(P)}let g=new Ye(new Lt(3e3,3e3).rotateX(-Math.PI/2),xt(new nt({color:e.city?1842724:9067066,roughness:1})));g.position.set((t.x0+t.x1)/2,-.35,0),i.add(g)}function hE(i,e){let t=Rp(),n=(t.x0+t.x1)/2,s=(t.z0+t.z1)/2;for(let[r,o,a,l]of[[520,110,1.7,e.city?1514288:10116166],[820,190,8.3,e.city?2304584:8224668]]){let u=[],d=[];for(let p=0;p<=10;p++)for(let _=0;_<=200;_++){let m=_/200*Math.PI*2,g=p/10,v=o*(.2+1.5*bs(Math.cos(m)*5+a,Math.sin(m)*5)**2+.2*bs(m*22,a)),b=r+(1-g)*0+g*110+(bs(m*40,g*5+a)-.5)*55;u.push(n+Math.cos(m)*b,g*v-4,s+Math.sin(m)*b)}for(let p=0;p<10;p++)for(let _=0;_<200;_++){let m=p*201+_,g=m+200+1;d.push(m,m+1,g,m+1,g+1,g)}let f=new ot;f.setAttribute("position",new Ve(u,3)),f.setIndex(d),f.computeVertexNormals(),i.add(new Ye(f,new nt({color:l,roughness:1,flatShading:!0,side:Wt,envMapIntensity:.25})))}}function uE(i){let e=xt(new nt({color:11844290,metalness:.85,roughness:.34,side:Wt})),t=[[0,.42],[.07,.5],[0,.58],[.07,.66],[0,.74]],n=5,s=ti(.1,.82,.14).translate(0,.41,0),r=new yt;for(let o of[-1,1])for(let a=0;a<qt;a+=100){let l=[],c=[],h=Math.min(qt,a+100),u=t.length;for(let _=a;_<=h;_+=n){let m=It[_%qt];for(let[g,v]of t){let b=o*(Et+.9-g);l.push(m.p.x+m.r.x*b,v,m.p.z+m.r.z*b)}}for(let _=0;_<l.length/3/u-1;_++)for(let m=0;m<u-1;m++){let g=_*u+m,v=g+u;c.push(g,v,g+1,g+1,v,v+1)}let d=new ot;d.setAttribute("position",new Ve(l,3)),d.setIndex(c),d.computeVertexNormals();let f=new Ye(d,e);f.receiveShadow=!0,f.castShadow=!0,i.add(f);let p=new Rn(s,e,Math.ceil((h-a)/3));for(let _=a,m=0;_<h;_+=3,m++){let g=It[_],v=o*(Et+.98);r.position.set(g.p.x+g.r.x*v,0,g.p.z+g.r.z*v),r.rotation.set(0,Math.atan2(g.t.x,g.t.z),0),r.updateMatrix(),p.setMatrixAt(m,r.matrix)}p.computeBoundingSphere(),p.castShadow=!0,i.add(p)}}function dE(i,e){let t=On(128,128,o=>{o.fillStyle="#f2b400",o.fillRect(0,0,128,128),o.fillStyle="#111",o.beginPath();for(let[a,l]of[[34,14],[70,14],[108,64],[70,114],[34,114],[72,64]])o.lineTo(a,l);o.fill()}),n=[1,-1].map(o=>{let a=t.clone();return o<0&&(a.repeat.x=-1,a.offset.x=1),a.needsUpdate=!0,xt(new nt({map:a,emissive:16777215,emissiveMap:a,emissiveIntensity:e.night?.7:.12,roughness:.5}))}),s=[[],[]],r=new qi;for(let o=0;o<wt;o+=9){if(nn(o).curv<.0135)continue;let a=aE(o),{p:l,ry:c}=Ki(o,-a*(Et+1.9)),h=new Lt(1.5,1.5).rotateY(Math.PI).rotateY(c).translate(l.x,1.75,l.z);s[a>0?0:1].push(h),r.add(Br(.06,.06,1.1,6),"#8a9098",l.x,.55,l.z)}s.forEach((o,a)=>{if(o.length){let l=new Ye(Wn(o),n[a]);l.material.side=Wt,i.add(l)}}),r.build(i,xt(new nt({vertexColors:!0,metalness:.7,roughness:.4})))}var fE=[["APEX RUSH","NITRO FUEL","#0d1033","#5a1ea8"],["VOLTARA","ELECTRIC TYRES","#061d2a","#0b7f86"],["KAIZEN","RACE OILS","#2a0710","#c01f3c"],["SUNPEAK","DRINK THE HEAT","#2b1600","#e07a08"]],pE=()=>fE.map(([i,e,t,n])=>On(512,256,(s,r,o)=>{let a=s.createLinearGradient(0,0,r,o);a.addColorStop(0,t),a.addColorStop(1,n),s.fillStyle=a,s.fillRect(0,0,r,o),s.textAlign="center",s.fillStyle="#fff",s.font="italic 900 86px system-ui,sans-serif",s.fillText(i,r/2,135,r-40),s.fillStyle="#ffd23f",s.font="800 36px system-ui,sans-serif",s.fillText(e,r/2,200,r-40)}));function mE(i,e){let t=pE().map(s=>new Kt({map:s,color:e.night?new ae(1.7,1.7,1.7):new ae(.82,.82,.82)})),n=new qi;for(let s=vn+160,r=0;s<wt;s+=e.city?120:270,r++){let o=r%2?1:-1,{p:a,ry:l}=Ki(s,o*(Et+5.5));if(Vo(a.x,a.z)<Et+4)continue;let c=new kt;c.position.set(a.x,0,a.z),c.rotation.y=l+Math.PI+o*.45,i.add(c);let h=new Ye(new Lt(8,4),t[r%t.length]);h.position.set(0,5.6,.14),c.add(h),n.add(ti(8.3,4.3,.2),"#2a2d34",a.x,5.6,a.z,c.rotation.y),n.add(Br(.22,.26,3.6,8),"#777d86",a.x,1.8,a.z)}n.build(i,xt(new nt({vertexColors:!0,metalness:.7,roughness:.45})))}function Bx(i,e,t){let{p:n,ry:s}=Ki(e,0),r=new kt;r.position.copy(n),r.rotation.y=s;let o=xt(new nt({color:3817293,metalness:.7,roughness:.4})),a=(h,u,d,f,p)=>{let _=new Ye(h,u);return _.position.set(d,f,p),_.castShadow=!0,r.add(_),_};for(let h of[-1,1])a(ti(.5,8,.5),o,h*(Et+1.4),4,0);a(ti(Et*2+3.3,1.9,.4),o,0,7.6,0);let l=On(1024,96,(h,u,d)=>{h.fillStyle="#12141f",h.fillRect(0,0,u,d),h.fillStyle="#ffb300",h.fillRect(0,d-10,u,10);for(let f=0;f<4;f++)for(let p=0;p<4;p++)h.fillStyle=(f+p)%2?"#fff":"#111",h.fillRect(f*22,p*22,22,22),h.fillRect(u-88+f*22,p*22,22,22);h.fillStyle="#fff",h.font="italic 900 58px system-ui,sans-serif",h.textAlign="center",h.textBaseline="middle",h.fillText(t,u/2,d/2,u-220)}),c=new Kt({map:l});a(new Lt(Et*2+3,1.7).rotateY(Math.PI),c,0,7.6,-.22),a(new Lt(Et*2+3,1.7),c,0,7.6,.22),i.add(r)}function zx(i,e){let{p:t,ry:n}=Ki(e,0),s=new qi,r=new Ne().makeRotationY(n).setPosition(t.x,0,t.z),o=(a,l,c,h,u)=>s.add(a,l,c,h,u,0,0,0,r);o(ti(64,1.4,9),"#8c8f96",0,8.4,0);for(let a of[-4.4,4.4])o(ti(64,1,.3),"#a4a7ae",0,9.6,a),o(ti(64,.18,.34),"#4a4d55",0,7.75,a);for(let a of[-Et-2.6,Et+2.6,-27,27])o(Br(.8,.9,7.8,14),"#7e8188",a,3.9,0);s.build(i,xt(new nt({vertexColors:!0,roughness:.9})))}function gE(i){let e=new qi,t=[],n=null;for(let r=30;r<wt-20;r+=46){let{p:o,ry:a}=Ki(r,-(Et+7));if(Vo(o.x,o.z)<Et+5){n=null;continue}e.add(Br(.15,.24,12,7),"#4a3526",o.x,6,o.z),e.add(ti(2.4,.13,.13),"#4a3526",o.x,11.4,o.z,a);let l=[-1,1].map(c=>new I(o.x+Math.cos(a)*c,11.5,o.z-Math.sin(a)*c));n&&l.forEach((c,h)=>{for(let u=0;u<8;u++)for(let d of[u/8,(u+1)/8]){let f=n[h].clone().lerp(c,d);t.push(f.x,f.y-Math.sin(d*Math.PI)*.8,f.z)}}),n=l}e.build(i,xt(new nt({vertexColors:!0,roughness:1})));let s=new Mi(new ot().setAttribute("position",new Ve(t,3)),new Fi({color:1841688}));i.add(s)}function xE(i,e){let t=Rp(),n=[];for(let h=t.x0-110;h<t.x1+110;h+=27)for(let u=t.z0-110;u<t.z1+110;u+=27){let d=h+Ae(-6,6),f=u+Ae(-6,6),p=Vo(d,f);p>Et+16&&p<130&&n.push([d,f,Ae(9,17),Ae(10,26)+(Ae()<.12?Ae(25,45):0),Ae(9,17)])}let s=xt(new nt({color:16777215,roughness:.35,metalness:.5}),"tower",h=>{h.uniforms.uNight={value:e.night?1:.45},h.vertexShader=`varying vec3 vBP, vBN;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vBP=(instanceMatrix*vec4(position,1.0)).xyz; vBN=normal;`),h.fragmentShader=`uniform float uNight; varying vec3 vBP, vBN;
`+h.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      vec2 w = vec2(abs(vBN.x) > .5 ? vBP.z : vBP.x, vBP.y) / vec2(2.3, 3.1), cell = floor(w), f = fract(w);
      float far = smoothstep(.25, .9, max(fwidth(w.x), fwidth(w.y)));
      float pane = mix(step(.14, f.x)*step(f.x, .86)*step(.2, f.y)*step(f.y, .82), .44, far)*step(abs(vBN.y), .5);
      float h = fract(sin(dot(cell + floor(vBP.xz*.04), vec2(41.3, 289.1)))*45758.5);
      totalEmissiveRadiance += pane*mix(step(.56, h), .3, far)*mix(vec3(1.0,.72,.38), vec3(.45,.75,1.0), step(.84, h))*uNight*(.5+h);
      diffuseColor.rgb *= 1.0 - .55*pane;`)}),r=new Rn(ti(1,1,1).translate(0,.5,0),s,n.length),o=new yt,a=new ae;n.forEach(([h,u,d,f,p],_)=>{o.position.set(h,0,u),o.scale.set(d,f,p),o.updateMatrix(),r.setMatrixAt(_,o.matrix),r.setColorAt(_,a.setHSL(rx([.6,.63,.08,.75]),.18,Ae(.1,.26)))}),r.computeBoundingSphere(),r.receiveShadow=!0,i.add(r);let l=new qi,c=new qi;for(let h=0,u=0;h<wt;h+=27,u++){let d=u%2?1:-1,{p:f,ry:p}=Ki(h,d*(Et+1.8)),_=ei(h,d*(Et-.2));l.add(Br(.09,.13,6.4,6),"#2c2f38",f.x,3.2,f.z),l.add(ti(2.1,.1,.14),"#2c2f38",(f.x+_.x)/2,6.4,(f.z+_.z)/2,p),c.add(ti(.5,.14,.3),"#ffd9a0",_.x,6.3,_.z,p)}l.build(i,xt(new nt({vertexColors:!0,metalness:.6,roughness:.5}))),c.build(i,new Kt({vertexColors:!0,color:new ae(5,5,5)}),!1)}function Vx(i,e){cE(i,e),hE(i,e),uE(i),dE(i,e),mE(i,e),e.city?(xE(i,e),zx(i,wt*.36),zx(i,wt*.72)):(gE(i),Bx(i,wt*.36,"DRIFT \xB7 BOOST \xB7 WIN")),Bx(i,vn,"APEX RUSH GRAND PRIX");let t=new qi;for(let n=0;n<7;n++)for(let s=vn-22;s<vn+32;s+=3){let{p:r,ry:o}=Ki(s,Et+4+n*1.15);t.add(ti(1.15,.55+n*.65,3.05),n%2?"#6c7384":"#8c93a6",r.x,(.55+n*.65)/2,r.z,o)}for(let n=vn-22;n<=vn+32;n+=9){let s=ei(n,Et+12.4);t.add(Br(.15,.15,9),"#e8e8ee",s.x,4.5,s.z);let{p:r,ry:o}=Ki(n,Et+8.6);t.add(ti(8.4,.2,9.2),(n/9|0)%2?"#1c2a55":"#e9ebf0",r.x,9.1,r.z,o)}t.build(i,xt(new nt({vertexColors:!0,roughness:.8})))}function ou(i,e,t,n,s=!0){let r=new Map,o=[],a=new yt;for(let l of n){let c=Math.floor(l[0]/120)+","+Math.floor(l[2]/120);r.has(c)||r.set(c,[]),r.get(c).push(l)}for(let l of r.values()){let c=new Rn(e,t,l.length);l.forEach(([h,u,d,f,p],_)=>{a.position.set(h,u,d),a.rotation.set(0,p,0),a.scale.setScalar(f),a.updateMatrix(),c.setMatrixAt(_,a.matrix)}),c.computeBoundingSphere(),c.castShadow=s,c.receiveShadow=!0,c.userData.full=c.count,i.add(c),o.push(c)}return o}function au(i,e,t,n,s=e-.2){let r=[];for(let o=0;o<i;o++){let a=Ae(wt),l=ei(a,(Ae()<.5?-1:1)*(Et+e+Ae()**1.7*(t-e)));Vo(l.x,l.z)>Et+s&&!(a>vn-26&&a<vn+36)&&r.push([l.x,-.05,l.z,n(),Ae(7)])}return r}function Wx(i,e){let t=[];if(e.city){let l=[Br(.13,.22,5.4,7).translate(0,2.7,0).toNonIndexed()],c=[[.19,.11,.06]];for(let u=0;u<9;u++){let d=new Lt(.75,2.8,1,8),f=d.attributes.position;for(let p=0;p<f.count;p++){let _=(f.getY(p)+1.4)/2.8,m=f.getX(p)*(1-_)*(p%4<2?1:.8);f.setXYZ(p,m,Math.sin(_*2.4)*.9-_*_*.8,_*2.7)}d.computeVertexNormals(),l.push(d.rotateY(u*.72).translate(0,5.3,0).toNonIndexed()),c.push([.05,.17+u%3*.03,.06])}l.forEach((u,d)=>{u.deleteAttribute("uv");let f=new Float32Array(u.attributes.position.count*3);for(let p=0;p<f.length;p+=3)f.set(c[d],p);u.setAttribute("color",new pt(f,3))});let h=Wn(l);return t.push(...ou(i,h,xt(new nt({vertexColors:!0,roughness:.8,side:Wt})),au(220,3.2,9,()=>Ae(.85,1.25)))),t}let n=On(256,256,l=>{for(let c=0;c<1100;c++){let h=Ae(6.28),u=Math.sqrt(Ae())*105,d=128+Math.cos(h)*u,f=160+Math.sin(h)*u*.65;l.fillStyle=`hsl(${Ae(45,80)},${Ae(20,36)}%,${22+(160-f)*.17+Ae(14)}%)`,l.save(),l.translate(d,f),l.rotate(Ae(3)),l.beginPath(),l.ellipse(0,0,Ae(3,9),Ae(1.4,3),0,0,7),l.fill(),l.restore()}}),s=new Lt(1.5,1.5).translate(0,.52,0),r=Wn([0,1,2].map(l=>s.clone().rotateY(l*1.047)));t.push(...ou(i,r,xt(new nt({map:n,alphaTest:.42,side:Wt,roughness:1})),au(1100,2.1,22,()=>Ae(.45,1.45))));let o=new Ja(1,2);{let l=o.attributes.position,c=new I;for(let h=0;h<l.count;h++)c.fromBufferAttribute(l,h),c.multiplyScalar(.6+.8*bs(c.x*2+c.z,c.y*2)),l.setXYZ(h,c.x,c.y*.65,c.z);o.computeVertexNormals()}t.push(...ou(i,o,xt(new nt({map:Zs.rocky,color:13142630,roughness:1,flatShading:!0,envMapIntensity:.3})),au(650,1.9,20,()=>Ae()**3*1.7+.1)));let a=[new Sr(.28,3,4,10).translate(0,1.7,0)];for(let[l,c,h]of[[-1,1.5,1.2],[1,2.1,.9]])a.push(new Sr(.18,.55,3,8).rotateZ(Math.PI/2).translate(l*.48,c,0),new Sr(.18,h,3,8).translate(l*.82,c+h/2,0));return ou(i,Wn(a),xt(new nt({color:5073720,roughness:.95})),au(70,3.5,12,()=>Ae(.7,1.35))),t}var Xx=()=>[];var Tl=class i extends Ye{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new ae(t.color):new ae(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new Jn,u=new I,d=new I,f=new I,p=new Ne,_=new I(0,0,-1),m=new ft,g=new I,v=new I,b=new ft,M=new Ne,A=new ln(r,o,{samples:c,type:dn}),y=new Ft({name:l.name!==void 0?l.name:"unspecified",uniforms:Gh.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});y.uniforms.tDiffuse.value=A.texture,y.uniforms.color.value=s,y.uniforms.textureMatrix.value=M,this.material=y,this.onBeforeRender=function(x,S,C){let T=this.getReflectionCamera(C);if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(C.matrixWorld),p.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),g.subVectors(d,f),g.dot(u)>0===!0&&this.forceUpdate===!1)return;g.reflect(u).negate(),g.add(d),p.extractRotation(C.matrixWorld),_.set(0,0,-1),_.applyMatrix4(p),_.add(f),v.subVectors(d,_),v.reflect(u).negate(),v.add(d),T.position.copy(g),T.up.set(0,1,0),T.up.applyMatrix4(p),T.up.reflect(u),T.lookAt(v),T.far=C.far,T.updateMatrixWorld(),T.projectionMatrix.copy(C.projectionMatrix),T.projectionMatrix.elements[8]*=-1,T.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(T.projectionMatrix),M.multiply(T.matrixWorldInverse),M.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(T.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let L=T.projectionMatrix;T.isOrthographicCamera?(b.x=(Math.sign(m.x)+L.elements[8])/L.elements[0],b.y=(Math.sign(m.y)+L.elements[9])/L.elements[5],b.z=-C.far,b.w=1):(b.x=(Math.sign(m.x)+L.elements[8])/L.elements[0],b.y=(Math.sign(m.y)+L.elements[9])/L.elements[5],b.z=-1,b.w=(1+L.elements[10])/L.elements[14]),m.multiplyScalar(2/m.dot(b)),L.elements[2]=m.x,L.elements[6]=m.y,T.isOrthographicCamera?(L.elements[10]=m.z-a,L.elements[14]=m.w-1):(L.elements[10]=m.z+1-a,L.elements[14]=m.w),n.visible=!1;let N=x.getRenderTarget(),O=x.xr.enabled,k=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(A),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(S,T),x.xr.enabled=O,x.shadowMap.autoUpdate=k,x.setRenderTarget(N);let X=C.viewport;X!==void 0&&x.state.viewport(X),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=()=>{super.dispose(),A.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let S=this._reflectionCameras.get(x);return S===void 0&&(S=x.clone(),this._reflectionCameras.set(x,S)),S}}};Tl.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var _E=new gs(-1,1,1,-1,0,1),Cp=new Ye(new Lt(2,2));Cp.frustumCulled=!1;var Ip="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.0,1.0); }",Pp=(i,e,t)=>{Cp.material=e,i.setRenderTarget(t),i.render(Cp,_E)},lu=class{constructor(e,t,n,s,r,o){this.renderer=e,this.w=r,this.l=o,this.center=n.clone(),this.ry=s;let a={type:dn,depthBuffer:!1,minFilter:en,magFilter:en};this.a=new ln(128,256,a),this.b=this.a.clone(),this.sim=new Ft({uniforms:{tex:{value:null},drops:{value:Array.from({length:16},()=>new I)},size:{value:new ne(r,o)}},vertexShader:Ip,fragmentShader:`uniform sampler2D tex; uniform vec3 drops[16]; uniform vec2 size; varying vec2 vUv;
        void main(){ vec2 e=vec2(1.0/128.0,1.0/256.0); vec2 c=texture2D(tex,vUv).rg;
          float n=texture2D(tex,vUv+vec2(e.x,0)).r+texture2D(tex,vUv-vec2(e.x,0)).r+texture2D(tex,vUv+vec2(0,e.y)).r+texture2D(tex,vUv-vec2(0,e.y)).r;
          float nx=(n*.5-c.g)*.986;
          for(int i=0;i<16;i++){ if(drops[i].z!=0.0){ float d=length((vUv-drops[i].xy)*size); nx+=drops[i].z*max(0.0,1.0-d*d/.2); } }
          gl_FragColor=vec4(clamp(nx,-2.0,2.0), c.r, 0.0, 1.0); }`}),this.queue=[];let l=new Tl(new Lt(r,o),{textureWidth:384,textureHeight:640,clipBias:.003,shader:{name:"puddle",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},ripple:{value:null},sun:{value:Mt.sunW.value},on:{value:1}},vertexShader:`uniform mat4 textureMatrix; varying vec4 vP; varying vec2 vUv; varying vec3 vW;
          void main(){ vUv=uv; vP=textureMatrix*vec4(position,1.0); vW=(modelMatrix*vec4(position,1.0)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.0); }`,fragmentShader:`uniform vec3 color, sun; uniform sampler2D tDiffuse, ripple; uniform float on; varying vec4 vP; varying vec2 vUv; varying vec3 vW;
          float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); }
          float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+1.0),f.x), f.y); }
          void main(){ vec2 e=vec2(1.0/128.0,1.0/256.0);
            float dx=texture2D(ripple,vUv+vec2(e.x,0)).r-texture2D(ripple,vUv-vec2(e.x,0)).r;
            float dy=texture2D(ripple,vUv+vec2(0,e.y)).r-texture2D(ripple,vUv-vec2(0,e.y)).r;
            vec3 T=normalize(dFdx(vW)*dFdy(vUv).y-dFdy(vW)*dFdx(vUv).y), B=normalize(dFdy(vW)*dFdx(vUv).x-dFdx(vW)*dFdy(vUv).x);
            vec3 N=normalize(vec3(0,1,0)-(T*dx+B*dy)*1.5*on);
            vec3 V=normalize(cameraPosition-vW);
            float fr=.16+.84*pow(1.0-max(dot(N,V),0.0),3.0);
            vec4 p=vP; p.xy+=N.xz*p.w*.16;
            vec3 refl=texture2DProj(tDiffuse,p).rgb;
            vec3 col=mix(vec3(.012,.022,.028), refl, clamp(fr+.1,0.0,1.0));
            col+=vec3(1.0,.9,.65)*pow(max(dot(reflect(-V,N),sun),0.0),160.0)*1.4;
            col+=vec3(.5,.65,.8)*clamp(length(vec2(dx,dy))*1.6,0.0,.5);
            vec2 q=(vUv-.5)*2.0; float edge=length(q*q*q)+ (n(vUv*vec2(6,13))-.5)*.55+(n(vUv*vec2(19,41))-.5)*.2;
            float a=smoothstep(.95,.72,edge);
            if(a<.01) discard;
            gl_FragColor=vec4(col, a*.96); }`}});l.material.transparent=!0,l.material.depthWrite=!1,l.rotation.set(-Math.PI/2,0,s,"YXZ"),l.rotation.order="YXZ",l.rotation.set(-Math.PI/2,s,0),l.position.copy(n).setY(.045),l.layers.set(2),t.add(l),l.updateMatrixWorld(),this.mesh=l,this.scene=t,this.inv=l.matrixWorld.clone().invert()}dispose(){this.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.dispose(),this.a.dispose(),this.b.dispose(),this.sim.dispose()}uvAt(e){let t=e.clone().setY(this.mesh.position.y).applyMatrix4(this.inv),n=t.x/this.w+.5,s=t.y/this.l+.5,r=n*2-1,o=s*2-1;return Math.hypot(r**3,o**3)<.9?[n,s]:null}drop(e,t){this.queue.length<40&&this.queue.push([e[0],e[1],t])}step(e){e&&Ae()<.12&&this.drop([Ae(.2,.8),Ae(.1,.9)],.1);let t=this.sim.uniforms.drops.value;for(let n=0;n<16;n++){let s=this.queue.shift();s?t[n].set(...s):t[n].set(0,0,0)}this.sim.uniforms.tex.value=this.a.texture,Pp(this.renderer,this.sim,this.b),[this.a,this.b]=[this.b,this.a],this.mesh.material.uniforms.ripple.value=this.a.texture,this.mesh.material.uniforms.on.value=e?1:0}},cu=class{constructor(e,t=260){this.max=t,this.list=[];let n=On(128,128,(r,o)=>{r.fillStyle="#808080",r.fillRect(0,0,o,o);for(let a=0;a<260;a++){let l=Ae(o),c=Ae(o),h=Ae(6,24),u=Ae()<.5?0:255;for(let d of[-o,0,o])for(let f of[-o,0,o]){let p=r.createRadialGradient(l+d,c+f,0,l+d,c+f,h);p.addColorStop(0,`rgba(${u},${u},${u},.34)`),p.addColorStop(1,`rgba(${u},${u},${u},0)`),r.fillStyle=p,r.fillRect(l+d-h,c+f-h,h*2,h*2)}}},{srgb:!1,repeat:!0}),s=new Rr;s.index=new Lt(1,1).index,s.setAttribute("position",new Lt(1,1).attributes.position),this.aPos=new Fn(new Float32Array(t*4),4),this.aDat=new Fn(new Float32Array(t*3),3),s.setAttribute("iPos",this.aPos),s.setAttribute("iDat",this.aDat),s.instanceCount=0,this.mesh=new Ye(s,new Ft({transparent:!0,depthWrite:!1,uniforms:{noise:{value:n},sunView:Mt.sunView,time:Mt.time},vertexShader:`attribute vec4 iPos; attribute vec3 iDat; varying vec2 vQ; varying vec3 vDat; varying float vY, vZ; varying vec3 vDir;
        void main(){ vQ=position.xy*2.0; vDat=iDat; vec4 mv=viewMatrix*vec4(iPos.xyz,1.0); mv.xy+=position.xy*iPos.w;
          vY=iPos.y+position.y*iPos.w; vDir=normalize(mv.xyz); vZ=-mv.z; gl_Position=projectionMatrix*mv; }`,fragmentShader:`uniform sampler2D noise; uniform vec3 sunView; uniform float time; varying vec2 vQ; varying vec3 vDat, vDir; varying float vY, vZ;
        float dens(vec2 q){ float c=cos(vDat.y), s=sin(vDat.y); vec2 r=mat2(c,-s,s,c)*q;
          float n=texture2D(noise,r*.33+vDat.y).r*.65+texture2D(noise,r*.83-vDat.y+time*.03).r*.35;
          return clamp((1.0-length(q))*1.7+(n-.5)*2.4,0.0,1.0)*smoothstep(1.0,.6,length(q)); }
        void main(){ float d=dens(vQ); if(d<.01) discard;
          // march toward the sun to shade the puff's far side
          float shade=0.0; vec2 dir=sunView.xy*.16; for(int i=1;i<=3;i++) shade+=dens(vQ+dir*float(i));
          vec3 N=normalize(vec3(vQ, sqrt(max(0.0,1.0-dot(vQ,vQ)))));
          float lit=clamp(dot(N,sunView)*.5+.6,0.0,1.0)*exp(-shade*.6);
          float fwd=pow(max(dot(vDir,sunView),0.0),5.0);
          vec3 col=mix(vec3(.20,.23,.30), vec3(1.12,1.05,.95), lit)+vec3(1.0,.75,.4)*fwd*(1.0-d*.6)*1.2;
          col*=vDat.z;
          float a=d*vDat.x*smoothstep(-.05,.55,vY)*smoothstep(1.0,4.0,vZ);
          gl_FragColor=vec4(col,a); }`})),this.mesh.frustumCulled=!1,this.mesh.layers.set(2),this.mesh.renderOrder=5,e.add(this.mesh)}emit(e,t,n,s,r=1,o=1){this.list.length>=this.max&&this.list.shift(),this.list.push({x:e.x+Ae(-.3,.3),y:e.y+Ae(.15),z:e.z+Ae(-.3,.3),vx:t+Ae(-.8,.8),vy:n+Ae(.3,1.3),vz:s+Ae(-.8,.8),t:0,life:Ae(1.3,2.4),s:r*Ae(.8,1.2),r:Ae(6.28),w:Ae(-.6,.6),tint:o})}update(e,t){let n=Math.exp(-1.8*e);this.list=this.list.filter(a=>(a.t+=e)<a.life);for(let a of this.list)a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e,a.vx*=n,a.vz*=n,a.vy=a.vy*n+.25*e,a.r+=a.w*e,a.d=(a.x-t.x)**2+(a.y-t.y)**2+(a.z-t.z)**2;let s=this.list.slice().sort((a,l)=>l.d-a.d),r=this.aPos.array,o=this.aDat.array;s.forEach((a,l)=>{let c=a.t/a.life;r.set([a.x,a.y,a.z,a.s*(.6+c*2.2)],l*4),o.set([Math.min(a.t*9,1)*(1-c)*(1-c)*.6,a.r,a.tint],l*3)}),this.aPos.needsUpdate=this.aDat.needsUpdate=!0,this.mesh.geometry.instanceCount=s.length}},hu=class{constructor(e,t=500){this.max=t,this.n=0,this.p=new Float32Array(t*3),this.v=new Float32Array(t*3),this.t=new Float32Array(t);let n=new ot;n.setAttribute("position",new pt(this.p,3));let s=On(32,32,r=>{let o=r.createRadialGradient(16,16,0,16,16,15);o.addColorStop(0,"#fff"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,32,32)});this.pts=new us(n,new Vs({map:s,color:14019839,size:.2,transparent:!0,depthWrite:!1,opacity:.85})),this.pts.frustumCulled=!1,this.pts.layers.set(2),this.p.fill(-99),e.add(this.pts)}emit(e,t,n,s,r,o){let a=this.n++%this.max;this.p.set([e,t,n],a*3),this.v.set([s,r,o],a*3),this.t[a]=1.1}update(e){for(let t=0;t<this.max;t++)if(!(this.t[t]<=0)){this.t[t]-=e,this.v[t*3+1]-=14*e;for(let n=0;n<3;n++)this.p[t*3+n]+=this.v[t*3+n]*e;(this.t[t]<=0||this.p[t*3+1]<0)&&(this.p[t*3+1]=-99,this.t[t]=0)}this.pts.geometry.attributes.position.needsUpdate=!0}},uu=class{constructor(e){this.r=e,this.on={rays:!0,blur:!0,haze:!0},this.rayScale=.4,this.prevVP=new Ne,this.maskMat=new Ft({uniforms:{depth:{value:null},res:{value:new ne},near:{value:.3},far:{value:1500}},vertexShader:"void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform sampler2D depth; uniform vec2 res; uniform float near, far;
        float lin(float d){ return near*far/(far-d*(far-near)); }
        void main(){ float d=texture2D(depth, gl_FragCoord.xy/res).r; if(lin(gl_FragCoord.z)>lin(d)+.25) discard; gl_FragColor=vec4(1.0); }`,side:Wt}),this.rayMat=new Ft({uniforms:{depth:{value:null},color:{value:null},sunUv:{value:new ne},aspect:{value:1}},vertexShader:Ip,fragmentShader:`uniform sampler2D depth, color; uniform vec2 sunUv; uniform float aspect; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); }
        void main(){ vec2 d=(sunUv-vUv); float len=length(d); d*=min(1.0,.9/max(len,.001))/40.0;
          vec2 uv=vUv+d*h(vUv); float acc=0.0, w=1.0;
          for(int i=0;i<40;i++){
            vec2 c=clamp(uv,0.001,.999);
            if(texture2D(depth,c).r>.99999){ vec2 q=(c-sunUv)*vec2(aspect,1.0); acc+=w*(exp(-dot(q,q)*40.0)+.004); }
            uv+=d; w*=.965; }
          gl_FragColor=vec4(vec3(acc/17.0),1.0); }`}),this.final=new Ft({uniforms:{color:{value:null},depth:{value:null},mask:{value:null},rays:{value:null},rayAmt:{value:0},dof:{value:1},sharpen:{value:.22},exposure:{value:.82},flash:{value:0},texel:{value:new ne},invVP:{value:new Ne},prevVP:{value:new Ne},blur:{value:0},time:Mt.time,aspect:{value:1},haze:{value:Array.from({length:6},()=>new ft)},hazeZ:{value:new Float32Array(6)},near:{value:.3},far:{value:1500}},vertexShader:Ip,fragmentShader:`uniform float sharpen, exposure, flash, dof; uniform vec2 texel; uniform sampler2D color, depth, mask, rays; uniform float rayAmt, blur, time, aspect, near, far; uniform mat4 invVP, prevVP;
        uniform vec4 haze[6]; uniform float hazeZ[6]; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); }
        float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+1.0),f.x), f.y); }
        vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.0,1.0); }
        void main(){
          vec2 uv=vUv;
          float z0=texture2D(depth,uv).r; float lz=near*far/(far-z0*(far-near));
          for(int i=0;i<6;i++){
            if(haze[i].w<=0.0 || lz<hazeZ[i]) continue;
            vec2 q=(vUv-haze[i].xy)*vec2(aspect,1.0); float f=1.0-smoothstep(0.0,haze[i].z,length(q*vec2(1.0,.8)));
            if(f<=0.0) continue;
            vec2 p=q/haze[i].z*4.0;
            uv+=(vec2(n(p*1.6+vec2(0.0,-time*9.0)), n(p*1.6+vec2(5.2,-time*11.0)))-.5)*f*haze[i].w;
          }
          vec3 col=texture2D(color,uv).rgb;
          if(sharpen>0.0){   // restores the crispness lost when rendering below screen resolution
            vec3 a=texture2D(color,uv+vec2(texel.x,0.0)).rgb, b=texture2D(color,uv-vec2(texel.x,0.0)).rgb, c=texture2D(color,uv+vec2(0.0,texel.y)).rgb, d=texture2D(color,uv-vec2(0.0,texel.y)).rgb;
            vec3 lo=min(col,min(min(a,b),min(c,d))), hi=max(col,max(max(a,b),max(c,d)));
            col=clamp(col+(col*4.0-a-b-c-d)*sharpen, lo, hi);
          }
          // soft focus on the distance and on whatever stands at the sides
          if(dof>0.0){
            float far1=smoothstep(45.0,150.0,lz), sides=smoothstep(.5,.98,abs(vUv.x-.5)*2.0)*smoothstep(7.0,16.0,lz);
            float soft=max(far1*.6, sides)*dof;
            if(soft>.04){
              vec2 o=texel*(1.0+2.6*soft);
              vec3 sum=texture2D(color,uv+o*vec2(1.0,.4)).rgb+texture2D(color,uv+o*vec2(-.4,1.0)).rgb+texture2D(color,uv+o*vec2(-1.0,-.4)).rgb+texture2D(color,uv+o*vec2(.4,-1.0)).rgb
                +texture2D(color,uv+o*vec2(1.7,-1.1)).rgb+texture2D(color,uv+o*vec2(-1.7,1.1)).rgb;
              col=mix(col,(sum+col)/7.0,min(1.0,soft*1.5));
            }
          }
          float car=texture2D(mask,uv).r;
          if(blur>0.0 && car<.5){
            float z=texture2D(depth,uv).r;
            vec4 wp=invVP*vec4(uv*2.0-1.0, z*2.0-1.0, 1.0); wp/=wp.w;
            vec4 pp=prevVP*wp;
            vec2 vel=(uv-(pp.xy/pp.w*.5+.5))*blur;
            float l=length(vel); if(l>.07) vel*=.07/l;
            float j=h(vUv+fract(time))-.5, tot=1.0;
            for(int i=0;i<10;i++){
              vec2 s=clamp(uv+vel*((float(i)+j)/10.0-.5),0.001,.999);
              float w=1.0-texture2D(mask,s).r;           // never smear a car into the world
              col+=texture2D(color,s).rgb*w; tot+=w;
            }
            col/=tot;
          }
          if(blur>0.0){ vec2 rd=vUv-vec2(.5,.55); float e=smoothstep(.24,.6,length(rd*vec2(1.0,1.2))); if(e>0.0){ vec3 acc=vec3(0.0); for(int i=1;i<=5;i++) acc+=texture2D(color,vUv-rd*e*blur*.075*float(i)/5.0).rgb; col=mix(col,acc/5.0,e*min(1.0,blur*1.6)); } }
          col+=texture2D(rays,vUv).r*rayAmt*vec3(1.0,.80,.52);
          col=aces(col*exposure)+vec3(1.0,.62,.25)*flash;
          float lum=dot(col,vec3(.299,.587,.114)); col=mix(vec3(lum),col,1.02);
          col=mix(col, col*col*(3.0-2.0*col), .18);
          // film grade: teal shadows, warm highlights, rich colour
          float l2=dot(col,vec3(.299,.587,.114));
          col*=mix(vec3(.95,1.01,1.07), vec3(1.04,1.0,.94), smoothstep(.08,.7,l2));
          col=mix(vec3(l2),col,1.02);
          col*=1.0-.28*pow(length(vUv-.5)*1.25,3.0);
          col=pow(max(col,0.0),vec3(1.0/2.2));
          gl_FragColor=vec4(col+(h(vUv*731.0)-.5)/255.0,1.0); }`})}resize(e,t,n){for(let s of[this.scene,this.mask,this.rays])s==null||s.dispose();this.scene=new ln(e,t,{type:dn,samples:n,depthTexture:new Si(e,t,Qn)}),this.mask=new ln(e>>1,t>>1,{depthBuffer:!0}),this.rays=new ln(e>>2,t>>2,{type:dn,depthBuffer:!1}),this.maskMat.uniforms.res.value.set(e>>1,t>>1),this.final.uniforms.texel.value.set(1/e,1/t),this.maskDirty=!0,this.final.uniforms.aspect.value=this.rayMat.uniforms.aspect.value=e/t}render(e,t,n,s,r){let o=this.r,a=this.final.uniforms;t.layers.enableAll(),o.setRenderTarget(this.scene),o.render(e,t),o.shadowMap.needsUpdate=!1,(this.on.blur&&s>0||this.maskDirty)&&(this.maskDirty=!1,this.maskMat.uniforms.depth.value=this.scene.depthTexture,t.layers.set(1),e.overrideMaterial=this.maskMat,o.setRenderTarget(this.mask),o.setClearColor(0,1),o.clear(),o.render(e,t),e.overrideMaterial=null,t.layers.enableAll());let l=t.getWorldDirection(new I),c=l.dot(n),h=0;if(this.on.rays&&c>.15){let d=t.position.clone().addScaledVector(n,1e3).project(t);this.rayMat.uniforms.sunUv.value.set(d.x*.5+.5,d.y*.5+.5),this.rayMat.uniforms.depth.value=this.scene.depthTexture,h=Sn.smoothstep(c,.15,.7)*this.rayScale,Pp(o,this.rayMat,this.rays)}let u=new Ne().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);a.color.value=this.scene.texture,a.depth.value=this.scene.depthTexture,a.mask.value=this.mask.texture,a.rays.value=this.rays.texture,a.rayAmt.value=h,a.invVP.value.copy(u).invert(),a.prevVP.value.copy(this.prevVP),this.prevVP.copy(u),a.blur.value=this.on.blur?s:0;for(let d=0;d<6;d++){let f=this.on.haze?r[d]:null;if(a.haze.value[d].set(0,0,0,0),!f)continue;let p=f.clone().applyMatrix4(t.matrixWorldInverse),_=-p.z;if(_<1||_>60)continue;let m=f.clone().project(t),g=1.5/(_*Math.tan(t.fov*Math.PI/360)*2);a.haze.value[d].set(m.x*.5+.5,m.y*.5+.5,g,.016*Math.min(1,8/_)),a.hazeZ.value[d]=_-1.8}Pp(o,this.final,null)}},du=class{constructor(e,t=420){let n=new Float32Array(t*6),s=new Float32Array(t*2);for(let o=0;o<t;o++){let a=Math.random()*40,l=Math.random()*18,c=Math.random()*40;n.set([a,l,c,a,l,c],o*6),s[o*2+1]=1}let r=new ot;r.setAttribute("position",new pt(n,3)),r.setAttribute("end",new pt(s,1)),this.mesh=new Mi(r,new Ft({transparent:!0,depthWrite:!1,uniforms:{time:Mt.time},vertexShader:`attribute float end; uniform float time; varying float vA;
        void main(){ vec3 q=position; q.y=mod(q.y-time*19.0, 18.0);
          q.xz=mod(q.xz-cameraPosition.xz, 40.0)-20.0+cameraPosition.xz; q.y+=cameraPosition.y-7.0+end*.55; q.x+=end*.07;
          vA=1.0-end*.8; gl_Position=projectionMatrix*viewMatrix*vec4(q,1.0); }`,fragmentShader:"varying float vA; void main(){ gl_FragColor=vec4(.75,.82,.95,.34*vA); }"})),this.mesh.frustumCulled=!1,this.mesh.layers.set(2),this.mesh.visible=!1,e.add(this.mesh)}};var At=(i=1,e)=>e===void 0?Math.random()*i:i+Math.random()*(e-i),fu=class{constructor(e,t=500){this.max=t,this.n=0,this.p=new Float32Array(t*3),this.v=new Float32Array(t*3),this.t=new Float32Array(t),this.pos=new Float32Array(t*6),this.col=new Float32Array(t*6);let n=new ot;n.setAttribute("position",new pt(this.pos,3).setUsage(kh)),n.setAttribute("color",new pt(this.col,3).setUsage(kh)),this.mesh=new Mi(n,new Fi({vertexColors:!0,transparent:!0,blending:bi,depthWrite:!1})),this.mesh.frustumCulled=!1,this.mesh.layers.set(2),e.add(this.mesh)}burst(e,t,n,s,r,o,a,l=0,c=0){for(let h=0;h<o;h++){let u=this.n++%this.max;this.p.set([e,t+At(-.1,.3),n],u*3),this.v.set([s*At(2,a)+At(-4,4)+l*.6,At(1,7),r*At(2,a)+At(-4,4)+c*.6],u*3),this.t[u]=At(.3,.9)}}update(e){let t=!1;for(let n=0;n<this.max;n++){let s=n*3,r=n*6;if(this.t[n]<=0){this.col.fill(0,r,r+6);continue}t=!0,this.t[n]-=e,this.v[s+1]-=18*e;for(let a=0;a<3;a++)this.p[s+a]+=this.v[s+a]*e;this.p[s+1]<.03&&(this.p[s+1]=.03,this.v[s+1]*=-.45,this.v[s]*=.7,this.v[s+2]*=.7);let o=Math.max(0,Math.min(1,this.t[n]*2));for(let a=0;a<3;a++)this.pos[r+a]=this.p[s+a],this.pos[r+3+a]=this.p[s+a]-this.v[s+a]*.028;this.col.set([6*o,4.2*o*o,1.6*o*o*o,1.6*o,.5*o*o,0],r)}this.mesh.visible=t||this.was,this.was=t,this.mesh.visible&&(this.mesh.geometry.attributes.position.needsUpdate=this.mesh.geometry.attributes.color.needsUpdate=!0)}clear(){this.t.fill(0),this.col.fill(0),this.mesh.geometry.attributes.color.needsUpdate=!0}},pu=class{constructor(e,t=220){this.max=t,this.list=[];let n=new Rr,s=new Lt(1,1);n.index=s.index,n.setAttribute("position",s.attributes.position),this.a=new Fn(new Float32Array(t*4),4),this.b=new Fn(new Float32Array(t*2),2),n.setAttribute("iPos",this.a),n.setAttribute("iAge",this.b),n.instanceCount=0,this.mesh=new Ye(n,new Ft({transparent:!0,depthWrite:!1,blending:bi,vertexShader:`attribute vec4 iPos; attribute vec2 iAge; varying vec2 vQ, vA;
        void main(){ vQ=position.xy*2.0; vA=iAge; vec4 mv=viewMatrix*vec4(iPos.xyz,1.0); mv.xy+=position.xy*iPos.w; gl_Position=projectionMatrix*mv; }`,fragmentShader:`varying vec2 vQ, vA;
        float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); }
        float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+1.0),f.x), f.y); }
        void main(){ float k=n(vQ*2.6+vec2(vA.y*9.0, -vA.x*4.0));
          float d=clamp((1.0-length(vQ))*1.8+(k-.55)*1.4,0.0,1.0)*smoothstep(1.0,.65,length(vQ)); if(d<.01) discard;
          vec3 c=mix(vec3(5.0,3.4,1.2), vec3(3.0,.8,.05), smoothstep(0.0,.4,vA.x));
          c=mix(c, vec3(.7,.06,0.0), smoothstep(.45,1.0,vA.x));
          gl_FragColor=vec4(c, d*(1.0-vA.x)); }`})),this.mesh.frustumCulled=!1,this.mesh.layers.set(2),this.mesh.renderOrder=6,e.add(this.mesh)}emit(e,t,n,s=1,r=0,o=2,a=0,l=.6){this.list.length>=this.max&&this.list.shift(),this.list.push({x:e+At(-.25,.25),y:t+At(-.1,.2),z:n+At(-.25,.25),vx:r+At(-.6,.6),vy:o+At(-.3,1),vz:a+At(-.6,.6),t:0,life:l*At(.7,1.3),s:s*At(.7,1.3),seed:At(1)})}explode(e,t,n,s){for(let r=0;r<9;r++)this.emit(e,.8,t,At(.35,.85),n*.35+At(-4,4),At(0,5),s*.35+At(-4,4),At(.35,.8))}update(e){this.list=this.list.filter(n=>(n.t+=e)<n.life);let t=Math.exp(-2.2*e);this.list.forEach((n,s)=>{n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.vx*=t,n.vz*=t,n.vy=n.vy*t+2.5*e;let r=n.t/n.life;this.a.array.set([n.x,n.y,n.z,n.s*(.6+r)],s*4),this.b.array.set([r,n.seed],s*2)}),this.a.needsUpdate=this.b.needsUpdate=!0,this.mesh.geometry.instanceCount=this.list.length,this.mesh.visible=this.list.length>0}clear(){this.list.length=0}},mu=class{constructor(e,t,n=80){this.max=n,this.n=0,this.list=[],this.mesh=new Rn(new Xt(.16,.035,.11),t,n),this.o=new yt,this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.layers.set(2),this.mesh.setColorAt(0,new ae(1,1,1)),e.add(this.mesh)}burst(e,t,n,s,r,o){for(let a=0;a<s;a++){let l=this.n++%this.max;this.list[l]={x:e,y:At(.4,1),z:t,vx:r*.5+At(-6,6),vy:At(2,8),vz:o*.5+At(-6,6),r:At(6),w:At(-12,12),t:3,s:At(.5,1.6)},this.mesh.setColorAt(l,Math.random()<.5?n:new ae(.04,.04,.05))}this.mesh.instanceColor.needsUpdate=!0}update(e){this.list.forEach((t,n)=>{t.t-=e,t.vy-=16*e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.r+=t.w*e,t.y<.06&&(t.y=.06,t.vy*=-.35,t.vx*=.8,t.vz*=.8,t.w*=.7),this.o.position.set(t.x,t.y,t.z),this.o.rotation.set(t.r,t.r*.7,t.y>.1?t.r:0),this.o.scale.setScalar(t.t>0?t.s*Math.min(1,t.t*2):0),this.o.updateMatrix(),this.mesh.setMatrixAt(n,this.o.matrix)}),this.mesh.count=this.list.length,this.mesh.instanceMatrix.needsUpdate=!0}clear(){this.list.length=0,this.mesh.count=0}},gu=class{constructor(e,t,n=500){this.max=n,this.n=0,this.p=new Float32Array(n*3),this.v=new Float32Array(n*3),this.t=new Float32Array(n),this.c=new Float32Array(n*3);let s=new ot;s.setAttribute("position",new pt(this.p,3)),s.setAttribute("color",new pt(this.c,3)),s.setAttribute("life",new pt(this.t,1)),this.mesh=new us(s,new Ft({transparent:!0,depthWrite:!1,blending:bi,uniforms:{time:t,height:{value:700}},vertexShader:`attribute float life; attribute vec3 color; varying vec3 vC; uniform float time, height;
        void main(){ vec4 mv=modelViewMatrix*vec4(position,1.0); float tw=.55+.45*sin(time*24.0+position.x*17.0+position.y*31.0);
          vC=color*tw*3.0*clamp(life*2.0,0.0,1.0); gl_PointSize=min(48.0, height*.32*tw/max(-mv.z,1.0)); gl_Position=projectionMatrix*mv; }`,fragmentShader:`varying vec3 vC; void main(){ vec2 q=gl_PointCoord*2.0-1.0;
        float star=max(0.0,1.0-length(q*vec2(1.0,6.0)))+max(0.0,1.0-length(q*vec2(6.0,1.0)))+max(0.0,1.0-length(q)*2.2);
        if(star<.02) discard; gl_FragColor=vec4(vC*star,1.0); }`})),this.mesh.frustumCulled=!1,this.mesh.layers.set(2),this.p.fill(-99),e.add(this.mesh)}burst(e,t,n,s,r,o=5,a=0,l=0){let c=new ae(r);for(let h=0;h<s;h++){let u=this.n++%this.max;this.p.set([e,t,n],u*3),this.v.set([At(-o,o)+a*.7,At(-1,o),At(-o,o)+l*.7],u*3),this.t[u]=At(.4,1.2),this.c.set([c.r,c.g,c.b],u*3)}this.mesh.geometry.attributes.color.needsUpdate=!0}update(e){for(let t=0;t<this.max;t++)if(!(this.t[t]<=0)){this.t[t]-=e,this.v[t*3+1]-=6*e;for(let n=0;n<3;n++)this.p[t*3+n]+=this.v[t*3+n]*e;this.t[t]<=0&&(this.p[t*3+1]=-99)}this.mesh.geometry.attributes.position.needsUpdate=this.mesh.geometry.attributes.life.needsUpdate=!0}clear(){this.t.fill(0),this.p.fill(-99)}};var qx=9.81,hi=1350,vu=2100,Wo=1.38,js=(i,e,t)=>i<e?e:i>t?t:i,zr=(i,e)=>Math.atan2(Math.sin(i-e),Math.cos(i-e));function Yx(){return{x:0,z:0,vx:0,vz:0,yaw:0,yawRate:0,px:0,pz:0,pyaw:0,speed:0,fwd:0,slip:0,rpm:0,gear:1,steer:0,throttle:0,brake:0,handbrake:!1,boosting:!1,nitro:.6,damage:0,wrecked:0,safe:0,power:4e5,grip:2.1,nitroForce:9e3,idx:0,s:0,prevS:0,lat:0,progress:0,lap:0,finished:0,stuck:0}}function yu(i,e,t,n){Object.assign(i,{x:e,z:t,px:e,pz:t,yaw:n,pyaw:n,vx:0,vz:0,yawRate:0,speed:0,fwd:0,slip:0,steer:0}),i.idx=iu({x:e,z:t}),Np(i),i.prevS=i.s}function $x(i,e){i.px=i.x,i.pz=i.z,i.pyaw=i.yaw;let t=Math.sin(i.yaw),n=Math.cos(i.yaw),s=n,r=-t,o=i.vx*t+i.vz*n,a=i.vx*s+i.vz*r,l=i.yawRate,c=Math.hypot(o,a),h=i.wrecked>0,u=i.steer*.55/(1+Math.abs(o)/20),d=hi*qx+3.2*o*o,f=1-i.damage*.0022,p=0;h||(p=i.throttle*Math.min(13500,i.power/Math.max(Math.abs(o),8))*f+(i.boosting?i.nitroForce:0));let _=(h?.5:i.brake)*24e3*(o>.5?1:0),m=.85*o*Math.abs(o)+240*Math.sign(o)*Math.min(1,Math.abs(o)),g=(p-_-m)/hi,v=js(c/6,0,1),b=Math.max(Math.abs(o),4),M=O=>Math.sin(1.35*Math.atan(9*O)),A=Math.atan((a+l*Wo)/b)-u*Math.sign(o||1),y=Math.atan((a-l*Wo)/b),x=js(Math.abs(p-_)/(i.grip*d),0,.6),S=-i.grip*(d/2)*M(A),C=-i.grip*(i.handbrake?.42:1.08)*(d/2)*M(y)*Math.sqrt(1-x*x*.5),T=(C+S*Math.cos(u))/hi,P=(Wo*S*Math.cos(u)-Wo*C)/vu;if(o+=(g+a*l)*e,a+=(T-o*l)*e,l+=P*e,l*=Math.exp(-(i.handbrake?.5:1.6)*e),v<1){let O=o*Math.tan(u)/(2*Wo);l=l*v+O*(1-v),a*=Math.exp(-(1-v)*12*e)}h&&(o*=Math.exp(-1.2*e),a*=Math.exp(-1.2*e)),o<0&&i.brake&&(o=0),i.yawRate=l,i.yaw+=l*e,i.vx=t*o+s*a,i.vz=n*o+r*a,i.x+=i.vx*e,i.z+=i.vz*e,i.fwd=o,i.speed=Math.hypot(i.vx,i.vz),i.slip=c>8?js(Math.abs(Math.atan2(a,Math.abs(o)))*3.2,0,1):0;let L=[16,28,40,52,64,100];i.gear=L.findIndex(O=>Math.abs(o)<O)+1||6;let N=i.gear>1?L[i.gear-2]:0;i.rpm=i.throttle||i.boosting?.2+.8*js((Math.abs(o)-N)/(L[i.gear-1]-N),0,1):.2+Math.abs(o)/120}function Np(i){i.idx=iu(i,i.idx);let e=It[i.idx],t=i.x-e.p.x,n=i.z-e.p.z;i.lat=t*e.r.x+n*e.r.z,i.s=Fr(e.s+t*e.t.x+n*e.t.z)}function Kx(i){let e=i.s-i.prevS;e>wt/2&&(e-=wt),e<-wt/2&&(e+=wt),i.prevS=i.s,i.progress+=e}var xu=[1.15,-1.15],Js=1.06,_u=(i,e)=>({x:i.x+Math.sin(i.yaw)*e,z:i.z+Math.cos(i.yaw)*e});function Lp(i,e,t,n,s){i.vx+=n/hi,i.vz+=s/hi,i.yawRate=js(i.yawRate+(t*n-e*s)/vu*.55,-4.5,4.5)}var Dp=(i,e,t)=>({x:i.vx+i.yawRate*t,z:i.vz-i.yawRate*e});function Zx(i,e){for(let t of xu){let n=_u(i,t),s=It[iu(n,i.idx)],r=(n.x-s.p.x)*s.r.x+(n.z-s.p.z)*s.r.z,o=Et+.45-Js;if(Math.abs(r)<=o)continue;let a=Math.sign(r),l=-s.r.x*a,c=-s.r.z*a,h=Math.abs(r)-o;i.x+=l*h,i.z+=c*h;let u=n.x-i.x-l*Js,d=n.z-i.z-c*Js,f=Dp(i,u,d),p=f.x*l+f.z*c;if(p>=0)continue;let _=d*l-u*c,m=-1.25*p/(1/hi+_*_/vu),g=-c,v=l,b=f.x*g+f.z*v,M=js(-b*hi*.25,-m*.22,m*.22);Lp(i,u,d,l*m+g*M,c*m+v*M);let A=Math.atan2(s.t.x,s.t.z),y=zr(A,i.yaw);Math.abs(y)<1.6&&(i.yaw+=y*.06),e(i,-p,n.x-l*Js,n.z-c*Js,l,c)}}function Jx(i,e){for(let t=0;t<i.length;t++)for(let n=t+1;n<i.length;n++){let s=i[t],r=i[n];if(!((s.x-r.x)**2+(s.z-r.z)**2>22))for(let o of xu)for(let a of xu){let l=_u(s,o),c=_u(r,a),h=c.x-l.x,u=c.z-l.z,d=Math.hypot(h,u);if(d>=Js*2||d<.001)continue;let f=h/d,p=u/d,_=(Js*2-d)/2;s.x-=f*_,s.z-=p*_,r.x+=f*_,r.z+=p*_;let m=(l.x+c.x)/2,g=(l.z+c.z)/2,v=m-s.x,b=g-s.z,M=m-r.x,A=g-r.z,y=Dp(s,v,b),x=Dp(r,M,A),S=(x.x-y.x)*f+(x.z-y.z)*p;if(S>=0)continue;let C=b*f-v*p,T=A*f-M*p,P=-1.3*S/(2/hi+(C*C+T*T)/vu);Lp(s,v,b,-f*P,-p*P),Lp(r,M,A,f*P,p*P),e(s,-S,m,g,-f,-p,r)}}}function Up(i,e,t){return{kind:i,x:e,z:t,y:i?.53:.42,rest:i?.53:.42,vx:0,vy:0,vz:0,rx:0,rz:0,wx:0,wz:0,mass:i?45:6,r:i?.45:.34,hit:!1}}function jx(i,e,t,n){for(let s of i){for(let r of e)if(!((r.x-s.x)**2+(r.z-s.z)**2>14))for(let o of xu){let a=_u(r,o),l=s.x-a.x,c=s.z-a.z,h=Math.hypot(l,c),u=Js+s.r;if(h>=u||h<.001||s.y>1.6)continue;let d=l/h,f=c/h,p=(r.vx-s.vx)*d+(r.vz-s.vz)*f;if(s.x+=d*(u-h),s.z+=f*(u-h),p<=0)continue;let _=1.4*p*(s.mass*hi)/(s.mass+hi);s.vx+=d*_/s.mass,s.vz+=f*_/s.mass,s.vy=Math.min(9,p*.28),s.wx=(Math.random()-.5)*p*.7+f*p*.25,s.wz=(Math.random()-.5)*p*.7-d*p*.25,r.vx-=d*_/hi,r.vz-=f*_/hi,s.hit=!0,n(r,p*(s.kind?.5:.2),s.x,s.z,d,f)}if(s.hit&&(s.vy-=qx*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.rx+=s.wx*t,s.rz+=s.wz*t,s.y<s.r)){s.y=s.r,s.vy=Math.abs(s.vy)>1.5?-s.vy*.42:0;let r=Math.exp(-2.4*t);s.vx*=r,s.vz*=r,s.wx*=r,s.wz*=r}}}function Fp(i,e,t,n){let s=9+i.speed*.38,r=nn(i.s+s),o=r.p.x+r.r.x*e,a=r.p.z+r.r.z*e,l=zr(Math.atan2(o-i.x,a-i.z),i.yaw),c=Math.atan2(4*Wo*Math.sin(l),s);i.steer=js(c/(.55/(1+Math.abs(i.fwd)/20)),-1,1);let h=n;for(let u=0;u<110;u+=9)h=Math.min(h,Math.sqrt(t/Math.max(nn(i.s+u).curv,1e-4)+26*u));i.throttle=i.speed<h?1:0,i.brake=i.speed>h+2?js((i.speed-h)/8,0,1):0}var Ze,Op,Ot,Al,ws,Mu,n_,vE,Hp="menu",i_=0,Hr=0,Qx=1,e_=!1,Bp=!1,Ei={sfx:!0,music:!0,sfxVol:1,musicVol:.7,track:"auto"},Xo=i=>440*2**((i-69)/12),Qs=(i,e)=>{let t=Ze.createGain();return t.gain.value=i,t.connect(e),t},zp=(i,e,t,n)=>{let s=Ze.createBiquadFilter();return s.type=i,s.frequency.value=e,s.Q.value=t,s.connect(n),s},kr=i=>[i,i+3,i+7],ni=i=>[i,i+4,i+7],yE={menu:{name:"Apex Anthem",bpm:104,chords:[kr(57),ni(53),ni(60),ni(55)],kick:"x.......x.......",snare:"....x.......x...",hat:"..x...x...x...x.",bass:"x.....x...x.....",arp:[0,1,2,3,2,1,2,3],every:2,lead:"triangle",pad:.022},turbo:{name:"Turbo Rush",bpm:148,chords:[kr(52),ni(48),ni(55),ni(50)],kick:"x...x...x...x...",snare:"....x.......x..x",hat:"x.xxx.xxx.xxx.xx",bass:"x.xxx.xxx.xxx.xx",arp:[0,2,3,2,4,3,2,1],every:2,lead:"sawtooth",pad:.012},neon:{name:"Neon Night",bpm:112,chords:[kr(50),ni(46),ni(53),ni(48)],kick:"x.......x.x.....",snare:"....x.......x...",hat:"x.x.x.x.x.x.x.x.",bass:"xxxxxxxxxxxxxxxx",arp:[0,1,2,3,4,3,2,1],every:1,lead:"square",pad:.026},sunset:{name:"Sunset Drive",bpm:94,chords:[ni(53),kr(57),kr(50),ni(48)],kick:"x......x..x.....",snare:"....x.......x...",hat:"..x...xx..x...xx",bass:"x..x....x..x....",arp:[2,1,3,2,4,2,3,1],every:2,lead:"sine",pad:.03},drift:{name:"Drift King",bpm:170,chords:[kr(54),kr(54),ni(50),ni(52)],kick:"x.........x.....",snare:"....x..x.x..x...",hat:"x.x.x.x.x.x.x.xx",bass:"x..x..x...x..x..",arp:[3,0,2,4,1,3,0,2],every:3,lead:"sawtooth",pad:.016}};function Gr(i){i!==Hp&&(Hp=i,i_=0,Ze&&(Hr=Ze.currentTime+.05))}function kp(i,e){i==="kick"?Pt(150,.16,.34,"sine",ws,e,42):i==="snare"?(Zi(e,.14,.13,"bandpass",1800,.8,ws),Pt(210,.08,.08,"triangle",ws,e,120)):Zi(e,.035,.055,"highpass",7500,.7,ws)}function ME(i,e,t){let n=e%16,s=i.chords[(e>>4)%4],r=15/i.bpm;if(i.kick[n]==="x"&&kp("kick",t),i.snare[n]==="x"&&kp("snare",t),i.hat[n]==="x"&&kp("hat",t),i.bass[n]==="x"&&Pt(Xo(s[0]-24),r*1.8,.12,"triangle",ws,t),n===0)for(let o of s)Pt(Xo(o),r*15.5,i.pad,"sawtooth",ws,t,0,.3);if(n%i.every===0&&(e>>4)%8!==3){let o=i.arp[(n/i.every|0)%i.arp.length],a=s[o%3]+12*(1+(o/3|0));Pt(Xo(a),r*1.6,i.lead==="sine"||i.lead==="triangle"?.075:.026,i.lead,ws,t)}}function SE(){if(!Ze)return;let i=yE[Hp];if(!i||!Ei.music||!Bp&&Ze.state!=="running"){Hr=0;return}let e=Ze.currentTime;for(Hr<e&&(Hr=e+.05);Hr<e+(Bp||.25);)ME(i,i_++,Hr),Hr+=15/i.bpm}function Pt(i,e,t,n="sine",s=Ot,r=0,o=0,a=.004){let l=r||Ze.currentTime,c=Ze.createOscillator(),h=Ze.createGain();c.type=n,c.frequency.setValueAtTime(i,l),o&&c.frequency.exponentialRampToValueAtTime(o,l+e),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(t,l+Math.min(a,e/2)),h.gain.exponentialRampToValueAtTime(.001,l+e),c.connect(h),h.connect(s),c.start(l),c.stop(l+e+.02)}function Zi(i,e,t,n,s,r,o=Ot,a=0){let l=i||Ze.currentTime,c=Ze.createBufferSource(),h=Ze.createBiquadFilter(),u=Ze.createGain();c.buffer=Mu,c.loop=!0,h.type=n,h.Q.value=r,h.frequency.setValueAtTime(s,l),a&&h.frequency.exponentialRampToValueAtTime(a,l+e),u.gain.setValueAtTime(t,l),u.gain.exponentialRampToValueAtTime(.001,l+e),c.connect(h),h.connect(u),u.connect(o),c.start(l,Math.random()*.5),c.stop(l+e)}function bE(){let i=zp("lowpass",600,2,Al),e=Qs(0,i),t=[[1,"sawtooth",1],[1.5,"square",.5],[.5,"sawtooth",.9],[2.01,"sawtooth",.35]].map(([u,d,f])=>{let p=Ze.createOscillator();return p.type=d,p.connect(Qs(f,e)),p.start(),[p,u]}),n=(u,d,f)=>{let p=Ze.createBufferSource();p.buffer=Mu,p.loop=!0;let _=Qs(0,Al),m=zp(u,d,f,_);return p.connect(m),p.start(0,Math.random()),{g:_,f:m}},s=n("bandpass",1150,14),r=n("bandpass",1720,18),o=Qs(0,Al),a=zp("bandpass",1400,3,o),l=Ze.createOscillator(),c=Ze.createOscillator(),h=Ze.createGain();l.type="sawtooth",l.frequency.value=820,c.frequency.value=11,h.gain.value=45,c.connect(h),h.connect(l.frequency),l.connect(a),l.start(),c.start(),n_={engine:e,engFilter:i,oscs:t,squealA:s,squealB:r,tyre:l,tyreGain:o,road:n("lowpass",240,.5),wind:n("highpass",2200,.3),nitro:n("bandpass",520,.9),brake:n("bandpass",3100,22)}}function Vr(i){var e;if(Ze)return(e=Ze.resume)==null?void 0:e.call(Ze);try{Ze=i||new AudioContext;let t=Ze.createDynamicsCompressor();t.threshold.value=-10,t.ratio.value=6,t.connect(Ze.destination),Op=Qs(.7,t),Ot=Qs(Ei.sfx?Ei.sfxVol:0,Op),Al=Qs(1,Ot),ws=Qs(Ei.musicVol*1.5,Op),Mu=Ze.createBuffer(1,Ze.sampleRate*2,Ze.sampleRate);let n=Mu.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;bE(),i||(vE=setInterval(SE,60))}catch{Ze=null}}function s_(){Ze&&(Ot.gain.value=Ei.sfx?Ei.sfxVol:0,ws.gain.value=Ei.music?Ei.musicVol*1.5:0)}var r_=()=>Ze==null?void 0:Ze.suspend(),o_=()=>Ze==null?void 0:Ze.resume(),Es=()=>Ze&&Ei.sfx,t_={tap:()=>{Pt(620,.06,.16,"triangle",Ot,0,900),Zi(0,.02,.08,"highpass",5e3,.7)},back:()=>Pt(700,.1,.16,"triangle",Ot,0,330),select:()=>{Pt(660,.07,.14,"square"),Pt(990,.14,.12,"square",Ot,Ze.currentTime+.06)},toggle:()=>{Pt(420,.04,.2,"square"),Pt(840,.05,.12,"sine",Ot,Ze.currentTime+.035)},open:()=>Zi(0,.22,.14,"bandpass",500,1.2,Ot,3800),buy:()=>[0,4,7,12].forEach((i,e)=>Pt(Xo(76+i),.22,.12,"square",Ot,Ze.currentTime+e*.06)),error:()=>{Pt(180,.14,.22,"sawtooth"),Pt(140,.22,.22,"sawtooth",Ot,Ze.currentTime+.11)},start:()=>{Zi(0,.5,.2,"bandpass",300,1,Ot,4200),Pt(110,.55,.22,"sawtooth",Ot,0,440)}};function Wr(i){Es()&&(t_[i]||t_.tap)()}function Rl(i,e=.18){Es()&&Pt(i,e,.22,"square")}function a_(){if(Es())for(let i of[523,659,784])Pt(i*1.5,.6,.14,"sawtooth")}function Su(){Es()&&(Pt(988,.1,.13,"square"),Pt(1319,.28,.13,"square",Ot,Ze.currentTime+.07))}function l_(i){Es()&&(i?[60,64,67,72,67,72,76]:[67,63,60,55]).forEach((e,t)=>{let n=Ze.currentTime+t*(i?.12:.22);Pt(Xo(e+12),i?.3:.4,.13,"square",Ot,n),Pt(Xo(e),.34,.1,"sawtooth",Ot,n)})}function c_(){Es()&&[0,.14,.28].forEach(i=>Pt(1175,.1,.18,"square",Ot,Ze.currentTime+i))}function Gp(i){if(!Es())return;let e=.25+i*.7;Zi(0,e,.2+i*.6,"lowpass",3600,.7,Ot,180),Pt(120,e,.25+i*.35,"sine",Ot,0,32);for(let t of[317,523,871,1403])Pt(t*(.9+Math.random()*.2),.12+i*.3,.05+i*.06,"square");if(i>.6)for(let t=0;t<6;t++)Pt(2600+Math.random()*2600,.09,.05,"triangle",Ot,Ze.currentTime+.05+Math.random()*.35)}function h_(i){Es()&&(i?(Pt(240,.3,.2,"square",Ot,0,170),Pt(610,.2,.08,"triangle")):(Pt(190,.1,.22,"triangle",Ot,0,80),Zi(0,.08,.14,"lowpass",900,.7)))}function u_(){Es()&&Zi(0,.45,.2,"bandpass",2600,.6,Ot,600)}function wE(){Zi(0,.7,.3,"bandpass",260,1.4,Ot,3200),Pt(90,.5,.18,"sawtooth",Ot,0,260)}function EE(){Zi(0,.16,.09,"highpass",2600,.8,Ot,6e3)}function bu(i,e){if(!Ze)return;let t=Ze.currentTime,n=n_,s=(l,c,h=.05)=>l.setTargetAtTime(c,t,h);s(Al.gain,e?1:0,.08),e&&(i.gear>Qx&&EE(),i.boosting&&!e_&&wE()),Qx=i.gear,e_=i.boosting;for(let[l,c]of n.oscs)s(l.frequency,(36+i.rpm*132)*c,.03);s(n.engFilter.frequency,260+i.rpm*950+(i.boosting?800:0)),s(n.engine.gain,.03+i.rpm*.008,.08);let r=i.speed>7?Math.max(0,Math.min(1,(i.slip-.18)*1.8))+(i.handbrake?.25:0):0,o=Math.min(1,r);s(n.squealA.g.gain,o*.75,.04),s(n.squealB.g.gain,o*.5,.04),s(n.tyreGain.gain,o*.07,.04),s(n.tyre.frequency,760+i.speed*3+o*140),s(n.squealA.f.frequency,1050+o*220);let a=Math.min(1,i.speed/80);s(n.road.g.gain,a*.16),s(n.wind.g.gain,a*a*.09),s(n.nitro.g.gain,i.boosting?.2:0),s(n.nitro.f.frequency,420+a*500),s(n.brake.g.gain,i.brake>.5&&i.speed>18?.22:0,.03)}var er=window.Android,ui={isApp:!!er,refreshRates(){try{return JSON.parse(er.getRefreshRates())}catch{return[]}},setRefreshRate(i){try{er.setRefreshRate(i)}catch{}},vibrate(i){var e;try{er?er.vibrate(i):(e=navigator.vibrate)==null||e.call(navigator,i)}catch{}},setReminders(i){try{er.setReminders(i)}catch{}},notify(i,e){try{er.notify(i,e)}catch{}},exit(){try{er.exit()}catch{}}};var Vp={quality:"auto",fps:"auto",sfx:!0,music:!0,vibration:!0,controls:"buttons",sensitivity:1,steerAssist:!0,brakeAssist:!0,blur:!1,shake:!0,damage:!0,showFps:!1,reminders:!0,sfxVol:1,musicVol:.7,track:"auto",softFocus:!0},Wp=()=>({coins:0,unlocked:0,stars:[],best:[],car:0,cars:[0],color:0,owned:[0],up:{engine:0,grip:0,nitro:0},lastDaily:"",story:{unlocked:0,stars:[]},streak:0,stats:{races:0,wins:0,podiums:0,wrecks:0,topSpeed:0,drift:0,earned:0},settings:{...Vp}}),J=Wp();try{let i=JSON.parse(localStorage.getItem("apexrush.save"));i&&(J={...Wp(),...i,settings:{...Vp,...i.settings}})}catch{}function di(){try{localStorage.setItem("apexrush.save",JSON.stringify(J))}catch{}}function d_(){J.settings={...Vp},di()}function f_(){let i=J.settings;J=Wp(),J.settings=i,di()}var TE=["coast","pines","speed"],AE=["day","sunset","night"],RE=["Morning","Sunset","Night"],CE=["Castle Coast","Pine Hills","Sun Ring"],qn=AE.flatMap((i,e)=>TE.map((t,n)=>{let s=e*3+n;return{track:t,theme:i,name:`${CE[n]}`,sub:RE[e],laps:s<4?2:3,bots:Math.min(5,3+Math.floor(s/2)),aLat:12+s*.9,vmax:53+s*1.9}})),Cl=[["Race Red",12060429,0],["Sun Gold",16103424,300],["Ocean",1213408,300],["Pearl",15330802,500],["Violet",4854456,700],["Emerald",1357943,700],["Obsidian",1381660,1200]],p_={engine:["Engine","faster acceleration and top speed"],grip:["Tyres","more grip in corners"],nitro:["Nitro","stronger, longer boost"]},Xp=i=>[250,600,1200][i];var Ts=[{name:"Home Streets",blurb:"Your first licence, your father's old keys.",themes:["day","day","sunset"],tracks:["coast","pines","speed"],rival:{name:"Vikram",car:2,color:1213408},intro:["Meera: Your dad won his first cup on these streets. Ready?","You: I have his keys. That is a start.","Meera: Keys are easy. Corners are not."],outro:["Vikram: Lucky. The hills will not be so kind.","Meera: That was not luck. Pack your bags."]},{name:"Hill Trials",blurb:"Narrow bends, morning mist, longer slides.",themes:["fog","day","fog"],tracks:["pines","ridge","valley"],rival:{name:"Tara",car:6,color:14161964},intro:["Meera: Up here you drift or you crawl.","Tara: City driver? Try to keep my tail lights in sight."],outro:["Tara: You slide like you mean it. Watch the desert. It eats tyres."]},{name:"Desert Run",blurb:"Heat, dust and very long straights.",themes:["desert","desert","sunset"],tracks:["dune","speed","mesa"],rival:{name:"Kabir",car:9,color:16103424},intro:["Meera: Save your nitro for the straights.","Kabir: Out here nobody hears you crash."],outro:["Kabir: Fine. The monsoon circuit is yours to drown in."]},{name:"Monsoon Cup",blurb:"Wet tarmac. Brake early, steer softly.",themes:["rain","rain","fog"],tracks:["harbour","coast","valley"],rival:{name:"Ananya",car:3,color:15330802},intro:["Meera: Rain makes heroes and scrap metal. Choose one.","Ananya: I have never lost in the wet."],outro:["Ananya: Never say never. The night league is watching you now."]},{name:"Night League",blurb:"City lights, faster rivals, no mercy.",themes:["night","night","night"],tracks:["harbour","loop","mesa"],rival:{name:"Zed",car:10,color:5902560},intro:["Zed: Nobody invited you.","Meera: His car is faster. His patience is not. Make him push."],outro:["Zed: The champion will enjoy breaking you.","Meera: Let her try."]},{name:"Apex Final",blurb:"Every track, every weather, one crown.",themes:["sunset","rain","night"],tracks:["summit","ridge","loop"],rival:{name:"Rhea",car:11,color:1381660},intro:["Rhea: I drove against your father. He was better than you.","You: Then this is for both of us."],outro:["Rhea: Take the crown. You earned every corner of it.","Meera: He would have loved that drive."]}],IE=["race","drift","time","race","coins","knockout","clean","time","race","duel"],m_={race:"Grand Prix",drift:"Drift Trial",time:"Against the Clock",coins:"Star Hunter",knockout:"Knockout",clean:"Clean Drive",duel:"Rival Duel"},g_={race:"flag",drift:"drift",time:"clock",coins:"star",knockout:"bolt",clean:"shield",duel:"trophy"},Ji=Ts.flatMap((i,e)=>IE.map((t,n)=>{let s=e*10+n,r=s/59,o=(e+n)%3===2;return{story:!0,index:s,chapter:e,type:t,title:m_[t],track:i.tracks[n%3]+(o?"~m":""),theme:i.themes[(n+e)%3],name:`${i.name} ${n+1}`,sub:m_[t],laps:t==="knockout"?9:t==="duel"||e>2&&n%3===0?3:2,bots:t==="duel"?1:t==="knockout"?3+(e>2?1:0):t==="race"||t==="clean"?Math.min(5,3+(e>>1)):0,aLat:10.8+r*5+(t==="duel"?.6:0),vmax:47+r*15+(t==="duel"?1:0),need:t==="race"?n===8?e<2?2:1:3:t==="clean"?3:1,maxDamage:Math.round(60-r*30),driftGoal:Math.round((180+r*270)/10)*10,starShare:.3+r*.2,timeSlack:1.25-r*.15,interval:24}}));function Il(i){return i.type==="race"?i.need===1?"Win the race":`Finish in the top ${i.need}`:i.type==="clean"?`Top 3 with damage under ${i.maxDamage}%`:i.type==="duel"?`Beat ${Ts[i.chapter].rival.name}`:i.type==="knockout"?`Last place drops out every ${i.interval}s. Be the last one left`:i.type==="drift"?`Drift ${i.driftGoal} m before the finish`:i.type==="coins"?`Collect ${i.starGoal||"\u2026"} stars in ${i.laps} laps`:i.timeGoal?`Finish in under ${Math.floor(i.timeGoal/60)}:${String(Math.floor(i.timeGoal%60)).padStart(2,"0")}`:"Beat the target time"}var Ee=i=>document.getElementById(i),A_={play:'<path d="M7 4l13 8-13 8z" fill="currentColor"/>',flag:'<path d="M5 21V4M5 4h13l-3 4 3 4H5"/>',car:'<path d="M3 16v-4l3-5h12l3 5v4H3zM3 12h18"/><circle cx="7.5" cy="17" r="1.6"/><circle cx="16.5" cy="17" r="1.6"/>',trophy:'<path d="M8 4h8v5a4 4 0 01-8 0V4zM8 6H4c0 3 2 4 4 4M16 6h4c0 3-2 4-4 4M12 13v4M8 20h8"/>',gift:'<path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7C9 2 5 5 9 7M12 7c3-5 7-2 3 0"/>',clock:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',shield:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.500-5"/>',book:'<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 115 .5c-1 1-2.500 1.500-2.500 3M12 17v.01"/>',gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M18.700 5.300l-2.100 2.100M7.400 16.600l-2.100 2.100"/>',coin:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.500"/>',star:'<path d="M12 3l2.700 5.800 6.300.8-4.600 4.400 1.200 6.300L12 17.200 6.400 20.300l1.200-6.300L3 9.600l6.300-.8z" fill="currentColor"/>',camera:'<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.500"/>',pause:'<path d="M8 5v14M16 5v14"/>',drift:'<path d="M4 20c10 0 2-9 10-9h6M16 7l4 4-4 4M4 14c4 0 3-7 8-9"/>',bolt:'<path d="M13 2L4 14h7l-1 8 10-13h-7z"/>',lock:'<path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 017 0v3"/>'},$p=i=>`<i data-icon="${i}"><svg viewBox="0 0 24 24">${A_[i]}</svg></i>`,Pl=[100,150,200,250,300,400,800],x_=["Brake before the corner, then power out of it.","Long drifts fill the nitro bar quickly.","Keep damage under 40% and win for three stars.","Upgrade tyres if the car slides too much.","Gold stars on the road give coins and nitro.","Change the race music in Settings \u203A Sound."],$o={left:!1,right:!1,drift:!1,nitro:!1,brake:!1},tn,ji="splash",__="home",Cu=()=>ji;function fi(i){ji=i;for(let e of document.querySelectorAll(".screen"))e.hidden=e.id!==i&&!(i==="pause"&&e.id==="hud");Ee("hud").hidden=!(i==="hud"||i==="pause"),i==="home"&&PE()}function Kp(i){Ee("bar").style.width=i*100+"%"}function R_(i){Ee("splashText").textContent="Could not start: "+i.message}function Zp(i,e){Ee("loading").hidden=!i,e&&(Ee("loadingText").textContent=e),i&&(Ee("tip").textContent=x_[Math.random()*x_.length|0])}var qp=0;function nr(i,e=1.4){let t=Ee("flash");t.textContent=i,t.classList.remove("show"),t.offsetWidth,t.classList.add("show"),qp=e}function As(i,e){let t=document.createElement("div");t.className="toast",t.innerHTML=`<b>${i}</b><span>${e}</span>`,Ee("toasts").appendChild(t),setTimeout(()=>t.remove(),3800)}var C_=i=>"\u2605".repeat(i)+"<i>"+"\u2605".repeat(3-i)+"</i>",Ll=i=>`${Math.floor(i/60)}:${(i%60).toFixed(2).padStart(5,"0")}`,Yp=(i=0)=>new Date(Date.now()-i*864e5).toDateString();function Jp(){let i=J.lastDaily===Yp(),t=i||J.lastDaily===Yp(1)?J.streak%7||(J.streak?7:0):0;return{claimed:i,done:!i&&t===7?0:t}}function PE(){Ee("coins").textContent=J.coins,Ee("starTotal").textContent=`${J.stars.reduce((e,t)=>e+(t||0),0)}/${qn.length*3}`;let i=Ji[J.story.unlocked];Ee("playSub").textContent=`Chapter ${i.chapter+1} \xB7 ${i.title}`,Ee("carName").textContent=Xn[J.car].name,Ee("dailyBtn").classList.toggle("ready",!Jp().claimed)}function LE(){Ee("levelGrid").innerHTML=qn.map((i,e)=>`<button class="card t-${i.theme}" data-level="${e}" style="--d:${e*35}ms" ${e>J.unlocked?"disabled":""}>
    <svg viewBox="0 0 100 100"><path d="${Px(i.track)}"/></svg><b>${e+1}. ${i.name}</b><small>${i.sub} \xB7 ${i.laps} laps \xB7 ${i.bots} rivals</small><em>${C_(J.stars[e]||0)}</em><small>${J.best[e]?"Best lap "+Ll(J.best[e]):""}</small>${e>J.unlocked?`<span class="lock">${$p("lock")}</span>`:""}</button>`).join("")}var Ti=0,DE=i=>i.reduce((e,t)=>e+(t||0),0);function v_(){let i=J.story.unlocked,e=Ts[Ti];Ee("chTabs").innerHTML=Ts.map((t,n)=>`<button data-chapter="${n}" class="${n===Ti?"sel":""}" ${n*10>i?"disabled":""}>${n+1}</button>`).join(""),Ee("chBanner").style.backgroundImage=`linear-gradient(90deg,#0c0726ee,#0c072655 60%,#0c072600),url(story/ch${Ti+1}.jpg)`,Ee("chName").textContent=`Chapter ${Ti+1}: ${e.name}`,Ee("chBlurb").textContent=e.blurb,Ee("chStars").textContent=`\u2605 ${DE(J.story.stars.slice(Ti*10,Ti*10+10))}/30`,Ee("nodes").innerHTML=Ji.slice(Ti*10,Ti*10+10).map((t,n)=>`<button class="node ${t.index===i?"now":""} t-${t.theme}" data-story="${t.index}" style="--d:${n*30}ms" ${t.index>i?"disabled":""}>${$p(t.index>i?"lock":g_[t.type])}<b>${n+1}. ${t.title}</b><em>${C_(J.story.stars[t.index]||0)}</em></button>`).join("")}var I_=0;function Au(i){let e=Ji[i],t=Ts[e.chapter];I_=i,Ti=e.chapter,Ee("bImg").style.backgroundImage=`linear-gradient(0deg,#0c0726,#0c072600 70%),url(story/ch${e.chapter+1}.jpg)`,Ee("bKicker").textContent=`Chapter ${e.chapter+1} \xB7 Event ${i%10+1}`,Ee("bTitle").textContent=e.title;let n={day:"Clear day",sunset:"Sunset",night:"Night",fog:"Morning fog",rain:"Heavy rain",desert:"Desert heat"}[e.theme];Ee("bGoal").textContent=e.type==="time"?"Beat the target time":e.type==="coins"?"Collect enough gold stars":Il(e),Ee("bInfo").textContent=`${n} \xB7 ${e.laps===9?"until one remains":e.laps+" laps"} \xB7 ${e.bots?e.bots+(e.bots>1?" rivals":" rival"):"solo"}`;let s=i%10===0?t.intro:e.type==="duel"?[`${t.rival.name}: Just you and me. No excuses.`]:[];P_(Ee("bTalk"),s),fi("briefing")}function P_(i,e){i.innerHTML=e.map((t,n)=>{let[s,...r]=t.split(": ");return`<p style="--d:${.15+n*.35}s"><b>${s}</b>${r.join(": ")}</p>`}).join("")}var sn=-1,tr="",NE=i=>"#"+i.toString(16).padStart(6,"0");function Yo(){var h;sn<0&&(sn=J.car);let i=Xn[sn],e=J.up,t=J.cars.includes(sn),n=Math.round(285*i.power+e.engine*9),s=3.9/i.power-e.engine*.18,r=Math.round(610*i.power+e.engine*48),o=1.34*i.grip+e.grip*.07,a=Math.round(n+r*.35+o*120);Ee("gCoins").textContent=J.coins,Ee("gStars").textContent=J.stars.reduce((u,d)=>u+(d||0),0)+(J.story.stars||[]).reduce((u,d)=>u+(d||0),0),Ee("gName").textContent=i.name.toUpperCase(),Ee("gClass").textContent=1+Math.min(5,Math.floor(i.price/800)),Ee("gRating").textContent=a;let l=(u,d,f)=>`<div><span>${u}</span><b>${d}</b><u><i style="width:${Math.round(Math.min(1,Math.max(.08,f))*100)}%"></i></u></div>`;Ee("gStats").innerHTML=l("Max speed",n+" km/h",(n-220)/160)+l("Acceleration",s.toFixed(2)+" s",(4.6-s)/2)+l("Power",r+" HP",(r-450)/450)+l("Handling",o.toFixed(2)+" G",(o-1)/.85);let c=Ee("gAction");c.textContent=sn===J.car?"\u2713 SELECTED":t?"SELECT":`BUY \xB7 ${i.price}`,c.className=sn===J.car?"done":t?"":"buy",Ee("gTray").hidden=!tr,Ee("gTray").innerHTML=tr==="cars"?Xn.map((u,d)=>`<button class="carcard ${sn===d?"sel":""}" data-car="${d}"><b>${u.name}</b><small>${J.car===d?"\u2713 Selected":J.cars.includes(d)?"Owned":u.price+" coins"}</small></button>`).join(""):tr==="paint"?Cl.map(([u,d,f],p)=>`<button class="paint ${J.color===p?"sel":""}" data-paint="${p}" style="--c:${NE(d)}"><i></i><small>${J.owned.includes(p)?u:f+" c"}</small></button>`).join(""):tr==="up"?Object.entries(p_).map(([u,[d,f]])=>{let p=e[u];return`<div class="up"><b>${d} <u>${"\u25CF".repeat(p)}${"\u25CB".repeat(3-p)}</u></b><small>${f}</small><button class="small" data-up="${u}" ${p>=3?"disabled":""}>${p>=3?"MAX":Xp(p)+" coins"}</button></div>`}).join(""):"",document.querySelectorAll("[data-tray]").forEach(u=>u.classList.toggle("sel",u.dataset.tray===tr)),(h=Ee("gTray").querySelector(".sel"))==null||h.scrollIntoView({block:"nearest",inline:"center"})}var y_=i=>{sn=(i+Xn.length)%Xn.length,Yo(),tn.refreshPaint({car:sn})};function UE(){let i=J.stats,e=[["Races",i.races],["Wins",i.wins],["Podiums",i.podiums],["Stars",J.stars.reduce((t,n)=>t+(n||0),0)],["Top speed",Math.round(i.topSpeed)+" km/h"],["Drifted",(i.drift/1e3).toFixed(2)+" km"],["Wrecks",i.wrecks],["Coins earned",i.earned]];Ee("statGrid").innerHTML=e.map(([t,n],s)=>`<div class="stat" style="--d:${s*30}ms"><b>${n}</b><small>${t}</small></div>`).join(""),Ee("bestList").innerHTML=qn.map((t,n)=>`<div><span>${n+1}. ${t.name} \xB7 ${t.sub}</span><b>${J.best[n]?Ll(J.best[n]):"--"}</b></div>`).join("")}function M_(){let{claimed:i,done:e}=Jp();Ee("dayGrid").innerHTML=Pl.map((t,n)=>`<div class="day ${n<e?"done":""} ${!i&&n===e?"now":""}" style="--d:${n*40}ms"><small>Day ${n+1}</small>${$p(n===6?"gift":"coin")}<span>${n<e?"\u2713":"+"+t}</span></div>`).join(""),Ee("streakText").textContent=`${e} day streak`,Ee("claim").textContent=i?"Come back tomorrow":`Collect +${Pl[e]} coins`,Ee("claim").disabled=i}var S_={Graphics:[["Quality","quality",[["auto","Auto"],["low","Low"],["medium","Medium"],["high","High"]]],["Frame rate","fps",[["auto","Auto"],["60","60"],["90","90"],["120","120"]]],["Background soft focus","softFocus"],["Motion blur","blur"],["Camera shake","shake"],["Show FPS","showFps"]],Controls:[["Steering","controls",[["buttons","Buttons"],["tilt","Tilt"]]],["Steering speed","sensitivity",[[.7,"Soft"],[1,"Normal"],[1.35,"Sharp"]]],["Steering assist","steerAssist"],["Brake assist","brakeAssist"],["Vibration","vibration"]],Sound:[["Sound effects","sfx"],["Effects volume","sfxVol",[[.4,"Low"],[.7,"Medium"],[1,"High"]]],["Music","music"],["Music volume","musicVol",[[.35,"Low"],[.7,"Medium"],[1,"High"]]],["Race music","track",[["auto","Auto"],["turbo","Turbo"],["neon","Neon"],["sunset","Sunset"],["drift","Drift"]]]],General:[["Crash damage","damage"],["Game notifications","reminders"]]},Tu="Graphics";function qo(){let i=J.settings;Ee("tabs").innerHTML=Object.keys(S_).map(e=>`<button data-tab="${e}" class="${e===Tu?"sel":""}">${e}</button>`).join(""),Ee("options").innerHTML=S_[Tu].map(([e,t,n])=>`<div class="row"><span><b>${e}</b></span>${n?`<div class="seg">${n.map(([s,r])=>`<button data-set="${t}" data-v="${s}" class="${String(i[t])===String(s)?"sel":""}">${r}</button>`).join("")}</div>`:`<button class="switch ${i[t]?"on":""}" data-toggle="${t}" aria-label="${e}"><i></i></button>`}</div>`).join("")+(Tu==="General"?'<div class="row"><button class="small" id="testNote">Test notification</button><button class="small" id="rsSettings">Reset settings</button><button class="small danger" id="rsProgress">Reset progress</button></div><div class="row"><small>Apex Rush 1.0 \xB7 graphics, models, sounds and music are made in code for this game.</small></div>':"")}function jp({place:i,stars:e,reward:t,times:n,bestLap:s,unlocked:r,hasNext:o,story:a,ok:l=i<=3}){fi("results"),Ee("flash").classList.remove("show"),Ee("rGoal").textContent=a?(l?"\u2713 ":"\u2717 ")+a.line:"",P_(Ee("rTalk"),(a==null?void 0:a.talk)||[]),Ee("next").textContent=a?"Next event \u25B6":"Next race \u25B6",Ee("rTitle").textContent=a?a.title:i===1?"YOU WIN!":`FINISHED ${["","1ST","2ND","3RD","4TH","5TH","6TH"][i]}`,Ee("rStars").innerHTML=[0,1,2].map(h=>`<i class="${h<e?"on":""}" style="animation-delay:${.3+h*.35}s">\u2605</i>`).join(""),Ee("rTable").innerHTML=n.map((h,u)=>`<tr class="${h.me?"me":""}"><td>${u+1}</td><td>${h.name}</td><td>${h.out?"Out":Ll(h.time)}</td></tr>`).join(""),Ee("rBest").textContent=s?`Best lap ${Ll(s)}`:"",Ee("next").hidden=!o;let c=performance.now();(function h(){let u=Math.min(1,(performance.now()-c)/1200);Ee("rCoins").textContent=`+${Math.round(t*u)} coins`,u<1?requestAnimationFrame(h):Su()})();for(let h=0;h<e;h++)setTimeout(()=>Rl(660+h*220,.3),300+h*350);setTimeout(()=>tn.resultMusic(l),200),r&&setTimeout(()=>As("New race unlocked",qn[J.unlocked].name+" \xB7 "+qn[J.unlocked].sub),1500),l&&L_()}function L_(){for(let i=0;i<24;i++){let e=document.createElement("i");e.className="confetti",e.style.cssText=`left:${Math.random()*100}%;background:hsl(${Math.random()*360},90%,62%);animation-delay:${Math.random()}s;animation-duration:${2+Math.random()*2}s`,document.body.appendChild(e),setTimeout(()=>e.remove(),5200)}}var b_=0,w_,wu,E_,Eu={x:0,y:0},FE=["1st","2nd","3rd","4th","5th","6th"];function OE(i,e,t,n){let s=Ee("tags");for(;s.children.length<t.length;)s.appendChild(document.createElement("span"));[...s.children].forEach((r,o)=>{let a=t[o],l=a&&a!==e&&!a.out&&a.mesh.visible&&a.mesh.position.distanceTo(i.position)<90;if(l){let c=a.mesh.position.clone();c.y+=1.75,c.project(i),l=c.z<1&&Math.abs(c.x)<.9&&Math.abs(c.y)<.8,Eu.x=(c.x+1)/2*innerWidth,Eu.y=(1-c.y)/2*innerHeight}r.hidden=!l,l&&(r.style.transform=`translate(${Eu.x}px,${Eu.y}px) translate(-50%,-100%)`,r.textContent=FE[n.indexOf(a)])})}function Qp(i,{camera:e,player:t,cars:n,order:s,level:r,raceTime:o,coins:a,fps:l,goal:c}){if(OE(e,t,n,s),qp>0&&(qp-=i)<=0&&Ee("flash").classList.remove("show"),(b_-=i)>0)return;if(b_=.08,Ee("pos").textContent=s.indexOf(t)+1,Ee("posN").textContent="/"+n.filter(u=>!u.out).length,Ee("objective").textContent=c||"",Ee("lap").textContent=r.type==="knockout"?"KNOCKOUT":`LAP ${Math.max(1,Math.min(r.laps,t.lap+1))}/${r.laps}`,Ee("time").textContent=Ll(o),Ee("speed").textContent=Math.round(t.speed*3.6),Ee("gear").textContent=t.gear,Ee("needle").style.transform=`rotate(${-120+Math.min(1,t.speed/95)*240}deg)`,Ee("progress").textContent=Math.round(Math.min(1,Math.max(0,t.progress/(r.laps*wt)))*100)+"%",Ee("nitrobar").style.width=t.nitro*100+"%",Ee("dmgbar").style.width=t.damage+"%",Ee("hcoins").textContent=`${a} coins`,Ee("drift").textContent=t.driftRun>8?`DRIFT ${Math.round(t.driftRun)} m`:"",Ee("fps").textContent=J.settings.showFps?`${Math.round(l)} fps`:"",w_||=Ee("mini").getContext("2d"),E_!==It[0]){E_=It[0];let u=It.reduce((f,p)=>[Math.min(f[0],p.p.x),Math.max(f[1],p.p.x),Math.min(f[2],p.p.z),Math.max(f[3],p.p.z)],[1e9,-1e9,1e9,-1e9]),d=140/Math.max(u[1]-u[0],u[3]-u[2]);wu=(f,p)=>[10+(f-u[0])*d+(140-(u[1]-u[0])*d)/2,10+(p-u[2])*d+(140-(u[3]-u[2])*d)/2]}let h=w_;h.clearRect(0,0,160,160),h.lineJoin="round";for(let[u,d]of[[10,"rgba(10,8,30,.6)"],[3,"#fff"]])h.lineWidth=u,h.strokeStyle=d,h.beginPath(),It.forEach((f,p)=>p?h.lineTo(...wu(f.p.x,f.p.z)):h.moveTo(...wu(f.p.x,f.p.z))),h.closePath(),h.stroke();for(let u=n.length-1;u>=0;u--)n[u].out||(h.fillStyle="#"+n[u].color.toString(16).padStart(6,"0"),h.strokeStyle="#fff",h.lineWidth=u?1.5:3,h.beginPath(),h.arc(...wu(n[u].x,n[u].z),u?5:7,0,7),h.fill(),h.stroke())}function Ru(){tn.setPaused(!0),fi("pause")}function T_(){fi("hud"),tn.setPaused(!1)}function BE(){let i=document.querySelector("#gauge svg"),e="";for(let t=0;t<=40;t++){let n=(-120+t*6)*Math.PI/180,s=Math.sin(n),r=-Math.cos(n),o=t%4?42:38;e+=`<line class="${t>32?"red":""}" x1="${s*o}" y1="${r*o}" x2="${s*46}" y2="${r*46}"/>`,t%4||(e+=`<text class="${t>32?"red":""}" x="${s*31}" y="${r*31}">${t/4}</text>`)}i.innerHTML=e}function D_(i){BE(),tn=i;for(let a of document.querySelectorAll("i[data-icon]"))a.innerHTML=`<svg viewBox="0 0 24 24">${A_[a.dataset.icon]}</svg>`;let e=new Map,t=()=>{for(let a in $o)$o[a]=!1;for(let a of e.values())a&&($o[a]=!0);document.querySelectorAll("[data-k]").forEach(a=>a.classList.toggle("on",$o[a.dataset.k]))},n=a=>{var l,c;return(c=(l=document.elementFromPoint(a.clientX,a.clientY))==null?void 0:l.closest("[data-k]"))==null?void 0:c.dataset.k};addEventListener("pointerdown",a=>{let l=n(a);l&&(e.set(a.pointerId,l),t())}),addEventListener("pointermove",a=>{e.has(a.pointerId)&&(e.set(a.pointerId,n(a)),t())});for(let a of["pointerup","pointercancel"])addEventListener(a,l=>{e.delete(l.pointerId),t()});addEventListener("contextmenu",a=>a.preventDefault());let s=a=>{a==="levels"&&LE(),a==="story"&&(Ti=Ji[J.story.unlocked].chapter,v_()),a==="garage"&&(sn=J.car,tr="",Yo()),a==="records"&&UE(),a==="daily"&&M_(),a==="settings"&&(__=ji,qo()),fi(a)},r=(a,l)=>{Wr("error"),As("Not enough coins",`${a} more needed${l?" for "+l:""}`)},o=a=>{let l=a.dataset;return a.classList.contains("back")||l.go==="home"||a.id==="quit"||a.id==="rHome"?"back":a.id==="play"||a.id==="bStart"||l.level||a.id==="next"||a.id==="again"||a.id==="restart"?"start":l.go?"open":l.toggle||l.set||l.tab?"toggle":l.car||l.paint||l.chapter||l.story?"select":"tap"};document.addEventListener("click",a=>{let l=a.target.closest("button");if(!l||l.disabled)return;Vr(),Wr(o(l));let c=l.dataset;if(ji==="garage"&&c.go==="home"&&sn!==J.car&&tn.refreshPaint(),c.go)s(c.go);else if(l.id==="play")Au(J.story.unlocked);else if(c.story)Au(+c.story);else if(c.chapter)Ti=+c.chapter,v_();else if(l.id==="bStart")tn.startStory(I_);else if(l.id==="bBack")s("story");else if(c.level)tn.startRace(+c.level);else if(l.id==="pauseBtn")Ru();else if(l.id==="camBtn")tn.cycleCam();else if(l.id==="resume")T_();else if(l.id==="restart"||l.id==="again")tn.restart();else if(l.id==="quit"||l.id==="rHome")tn.setPaused(!1),tn.goHome();else if(l.id==="next")tn.nextLevel();else if(l.id==="back")fi(__==="pause"?"pause":"home");else if(l.id==="claim"){let{claimed:h,done:u}=Jp();if(h)return;J.streak=u+1,J.lastDaily=Yp(),J.coins+=Pl[u],J.stats.earned+=Pl[u],di(),Wr("buy"),As("Daily reward",`+${Pl[u]} coins`),L_(),M_()}else if(c.tab)Tu=c.tab,qo();else if(c.tray)tr=tr===c.tray?"":c.tray,Yo();else if(c.step)y_(sn+ +c.step);else if(l.id==="gAction"){let h=Xn[sn].price;if(sn===J.car)return;if(!J.cars.includes(sn)){if(J.coins<h)return r(h-J.coins,Xn[sn].name);J.coins-=h,J.cars.push(sn),Wr("buy"),As("New car",Xn[sn].name)}J.car=sn,di(),Yo(),tn.refreshPaint()}else if(c.car)y_(+c.car);else if(c.paint){let h=+c.paint,u=Cl[h][2];if(!J.owned.includes(h)){if(J.coins<u)return r(u-J.coins);J.coins-=u,J.owned.push(h),Wr("buy")}J.color=h,di(),Yo(),tn.refreshPaint({car:sn})}else if(c.up){let h=Xp(J.up[c.up]);if(J.coins<h)return r(h-J.coins);J.coins-=h,J.up[c.up]++,di(),Wr("buy"),Yo(),tn.refreshPaint({car:sn})}else if(c.set)J.settings[c.set]=["sensitivity","sfxVol","musicVol"].includes(c.set)?+c.v:c.v,di(),qo(),tn.applySettings(),c.set==="track"&&tn.previewMusic(c.v);else if(c.toggle){let h=c.toggle;J.settings[h]=!J.settings[h],di(),qo(),tn.applySettings(),h==="reminders"&&(ui.setReminders(J.settings[h]),ui.isApp||As("Notifications","Phone reminders work in the installed app"))}else l.id==="testNote"?(ui.notify("Apex Rush","Your car is ready. Race now!"),As("Apex Rush","Your car is ready. Race now!")):l.id==="rsSettings"?(d_(),qo(),tn.applySettings(),ui.setReminders(J.settings.reminders),As("Settings","Restored. Your progress is safe.")):l.id==="rsProgress"&&(l.dataset.sure?(f_(),tn.refreshPaint(),As("Progress","Cleared"),qo()):(l.dataset.sure=1,l.textContent="Tap again to erase"))}),window.onAndroidBack=()=>{if(ji==="hud")Ru();else if(ji==="pause")T_();else if(ji==="settings")Ee("back").click();else if(ji==="briefing")Ee("bBack").click();else if(["story","levels","garage","records","daily","help"].includes(ji))fi("home");else if(ji==="results")tn.goHome();else return!1;return!0},ui.setReminders(J.settings.reminders),setTimeout(()=>As("Welcome to Apex Rush",J.stats.races?"Good to see you again, racer.":"Start with the story: your first race is ready."),700)}var Dl=new I(3e3,0,0);function N_(i){let e=new kt;e.position.copy(Dl);let t=y=>xt(new nt(y)),n=(y,x)=>new Kt({color:new ae(y).multiplyScalar(x),fog:!1}),s=(y,x,S=!1)=>{let C=new Ye(Wn(y.map(([T,P,L,N,O,k,X=0,H=0])=>new Xt(T,P,L).rotateZ(X).rotateY(H).translate(N,O,k))),x);return C.receiveShadow=S,e.add(C),C},r=On(1024,1024,(y,x)=>{y.fillStyle="#8d9096",y.fillRect(0,0,x,x);for(let S=0;S<9e3;S++){let C=110+Math.random()*70;y.fillStyle=`rgba(${C},${C},${C+4},.16)`;let T=Math.random()**3*14+1;y.beginPath(),y.arc(Math.random()*x,Math.random()*x,T,0,7),y.fill()}y.strokeStyle="rgba(40,42,48,.5)",y.lineWidth=3;for(let S=0;S<=x;S+=256)y.strokeRect(S,-2,x,x+4),y.strokeRect(-2,S,x+4,x)});r.wrapS=r.wrapT=Dn,r.repeat.set(3,3);let o=new Ye(new Lt(48,48).rotateX(-Math.PI/2),t({map:r,color:6053993,roughness:.34,metalness:.2}));o.position.y=.002,o.receiveShadow=!0,e.add(o);let a=new Ye(new Qa(3.5,3.68,96).rotateX(-Math.PI/2),t({color:15921906,roughness:.4}));a.position.y=.008,e.add(a);let l=On(256,256,y=>{for(let x=0;x<256;x++){let S=176+34*Math.sin(x*Math.PI/16);y.fillStyle=`rgb(${S},${S+2},${S+6})`,y.fillRect(x,0,1,256)}});l.wrapS=l.wrapT=Dn,l.repeat.set(12,1);let c=t({map:l,roughness:.6,metalness:.25}),h=8.4,u=16;for(let[y,x,S]of[[0,-u,0],[-u,0,Math.PI/2],[u,0,-Math.PI/2],[0,u,Math.PI]]){let C=new Ye(new Lt(u*2,h),c);C.position.set(y,h/2,x),C.rotation.y=S,e.add(C)}let d=[];for(let y=-6;y<=6;y++)for(let x of[-u+.06])Math.abs(y)>2&&d.push([1.9,1.4,.04,y*2.3,2.6,x]);for(let y of[-u+.06,u-.06])for(let x=-6;x<=6;x++)d.push([.04,1.4,1.9,y,2.6,x*2.3]);s(d,n(12571882,.85)),s(Array.from({length:13},(y,x)=>[8.2,.34,.12,0,.2+x*.42,-u+.1]),t({color:5593958,metalness:.7,roughness:.4}));let f=t({color:3948875,metalness:.75,roughness:.38}),p=[];for(let y=-u+2;y<=u;y+=5.4){p.push([u*2,.22,.22,0,h-.5,y],[u*2,.22,.22,0,h+.7,y]);for(let x=-u;x<u;x+=2)p.push([.1,1.72,.1,x+1,h+.1,y,x/2%2?.95:-.95]);for(let x of[-u+.25,u-.25])p.push([.35,h,.35,x,h/2,y])}p.push([.4,h,.4,-4.5,h/2,-u+.2],[.4,h,.4,4.5,h/2,-u+.2]),s(p,f),s([[u*2,.1,u*2,0,h+1.6,0]],t({color:9475746,roughness:.8}));let _=[];for(let y=-10;y<=10;y+=5)for(let x=-12;x<=12;x+=6)_.push([1.1,.06,3.4,y,h+1.5,x]);s(_,n(16054527,2.6));let m=[];for(let y of[-7.2,7.2]){let x=new kt;x.position.set(y,5.4,-u+.3),e.add(x);let S=new Ye(new ka(1.7,48),n(14675711,1.5));x.add(S);let C=new Ye(new Io(1.75,.14,8,48),f);C.position.z=.15,x.add(C);let T=new kt;T.position.z=.12,x.add(T),m.push(T);for(let L=0;L<7;L++){let N=new Ye(new Xt(.5,1.55,.04).translate(0,.82,0),f);N.rotation.z=L/7*Math.PI*2,N.rotation.y=.5,T.add(N)}let P=new Ye(new ai(.3,.3,.2,24).rotateX(Math.PI/2),f);P.position.z=.2,x.add(P)}s([-12,-10.2,10.2,12].map(y=>[1.5,1.2,.8,y,.6,-u+1]),t({color:10820898,metalness:.6,roughness:.35}));let g=new Io(.38,.17,8,20).rotateX(Math.PI/2),v=t({color:1315862,roughness:.9});for(let[y,x,S]of[[-13.5,-9,4],[-13.4,-7.9,3],[13.5,-9,4],[13.2,-3,2]])for(let C=0;C<S;C++){let T=new Ye(g,v);T.position.set(y,.18+C*.34,x),e.add(T)}let b=new ks;b.background=new ae(5988716);let M=(y,x,S,C,T,P)=>{let L=new Ye(new Lt(y,x),new Kt({color:new ae(P,P,P*1.03),side:Wt}));L.position.set(S,C,T),L.lookAt(0,1,0),b.add(L)};M(3,14,-4,7,0,6),M(3,14,4,7,0,6),M(14,2.5,0,3,-10,3),M(2.5,10,-10,3,3,2.4),M(2.5,10,10,3,3,2.4),M(40,40,0,-2,0,.16);let A=i.fromScene(b,.02,.1,100).texture;return{root:e,env:A,spin:y=>m.forEach((x,S)=>x.rotation.z=y*(S?-2.2:2.6))}}var $n=Sn.clamp,tm=Sn.lerp,Fu=(i,e,t,n)=>tm(i,e,1-Math.exp(-t*n)),G_=matchMedia("(pointer:coarse)").matches,Ou=new URLSearchParams(location.hash.slice(1)),ts=1/120,U_=["YOU","Bolt","Skye","Pearl","Blaze","Moss"],kE=[15246336,679876,15001838,1053206,887384],Jt,_t,St,ta,gm,nm,Bu,Ps,Xr,na,Cs,bn,Ol,xm,ia,aa,Bl,qr,im="day",Rs=null,Ls=null,V_=[],W_=[],sm=null,F_="",Te=qn[0],X_,Vu=0,_m=null,sa=0,ra=0,Bt=[],q,Ds=[],rm=[],rr=[],Ai,Oe="loading",Bn=0,kn=0,Yn=0,Du=0,om=0,vm=0,am=0,or=0,ir=null,ns=!1,Is=null,sr=0,Ko=0,is=!0,Ri=0,Qo=0,ea=0,lm=55,Ci=0,Yr=0,oC=()=>Oe;function HE(){Jt=new Yh({antialias:!1,powerPreference:"high-performance",stencil:!1}),Jt.shadowMap.enabled=!0,Jt.shadowMap.type=Cr,Jt.shadowMap.autoUpdate=!1,document.getElementById("view").appendChild(Jt.domElement),Jt.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),location.reload()}),_t=new ks,_t.fog=new Pa(9680608,.0016),St=new hn(55,1,.3,2200),ta=nx(_t,St,1024),Bu=kx(),_t.add(Bu),gm=new zo(Jt),nm=new ks,Xr=new nl(15854826,9732188,1),_t.add(Xr),na=new Nr(G_?128:256,{type:dn}),Cs=new qs(.5,320,na),_t.add(Cs),bn=new uu(Jt),Ol=new cu(_t,200),xm=new hu(_t,300),ia=new fu(_t),aa=new pu(_t),qr=new gu(_t,Mt.time),X_=new du(_t),Bl=new mu(_t,xt(new nt({metalness:.5,roughness:.4})))}function q_(i,e){let t=i+e;if(t===F_)return!1;F_=t;let n=Sl[e];im=e,Rs&&(_t.remove(Rs),sx(Rs),Ls.dispose()),Lx(i),ix(n),_t.fog.color.set(n.fog),_t.fog.density=n.haze||.0016,Mt.wet.value=n.wet||0,X_.mesh.visible=!!n.rain,Xr.intensity=n.hemi,Xr.color.set(n.night?5927096:12375284),Xr.groundColor.set(n.night?1711144:10118208),_t.environmentIntensity=n.env,nm.add(Bu),Ps==null||Ps.dispose(),Ps=gm.fromScene(nm,0,.1,100),_t.add(Bu),_t.environment=Ps.texture,Rs=new kt,_t.add(Rs),Hx(Rs,n),Vx(Rs,n),sm=Gx(Rs),W_=Wx(Rs,n),V_=Xx();let s=nn(wp).t;return Ls=new lu(Jt,_t,ei(wp,-2.2),Math.atan2(s.x,s.z),11,30),bn.final.uniforms.exposure.value=n.exposure,bn.rayBase=n.rays,Y_(),GE(),Mm(zn),!0}function Y_(){for(let t of rm)_t.remove(t),t.geometry.dispose();Ds=[];let i=-200;for(let t=0;t<It.length;t+=4){let n=It[t];if(n.curv<.012||n.s-i<110||n.s<vn+120)continue;i=n.s;let s=nn(n.s-6).t,r=nn(n.s+6).t,o=Math.sign(s.x*r.z-s.z*r.x)>0?-1:1;for(let a=0;a<5;a++){let l=ei(n.s-18+a*4,o*(Et-1.4));Ds.push(Up(0,l.x,l.z))}for(let a=0;a<2;a++){let l=ei(n.s+14+a*2,-o*(Et-1.2));Ds.push(Up(1,l.x,l.z))}}let e=[new nt({color:16738835,roughness:.5}),new nt({color:2381257,metalness:.5,roughness:.4})];rm=["cone","barrel"].map((t,n)=>{let s=Ds.filter(o=>o.kind===n),r=new Rn(nu[t].clone(),e[n].userData.done||xt(e[n]),Math.max(1,s.length));return r.count=s.length,r.castShadow=!0,r.frustumCulled=!1,r.userData.list=s,_t.add(r),r}),$_()}var Iu=new yt;function $_(){for(let i of rm)i.userData.list.forEach((e,t)=>{Iu.position.set(e.x,e.y,e.z),Iu.rotation.set(e.rx,0,e.rz),Iu.updateMatrix(),i.setMatrixAt(t,Iu.matrix)}),i.instanceMatrix.needsUpdate=!0}function GE(){Ai&&_t.remove(Ai),rr=[];for(let i=vn+90,e=0;i<wt+vn-40;i+=95,e++)for(let t=0;t<3;t++){let n=ei(i+t*5,[-3.5,0,3.5][e%3]);rr.push({x:n.x,z:n.z,off:0})}Ai=new Rn(nu.star,(Ai==null?void 0:Ai.material)||new Kt({color:new ae(3.2,2.1,.25)}),rr.length),Ai.frustumCulled=!1,Ai.layers.set(2),_t.add(Ai)}function Wu(i){for(let l of Bt)_t.remove(l.mesh),Tx(l.mesh);let e=Cl[(Is==null?void 0:Is.color)??J.color][1],t=(Is==null?void 0:Is.car)??J.car,n=[...kE,5902560,12060429].filter(l=>l!==e);Bt=[];let s=Xn.map((l,c)=>c).filter(l=>l!==t),r=Oe!=="menu"&&Te.type==="duel"?Ts[Te.chapter].rival:null;for(let l=0;l<=i;l++){let c=l?(r==null?void 0:r.color)??n[l-1]:e,h=l?(r==null?void 0:r.car)??s[((Te.index??Bn)*2+l*3)%s.length]:t,u=l?(r==null?void 0:r.name)??U_[l]:U_[0],d=Ax(c,na.texture,l?u.toUpperCase():"APEX 07",h);_t.add(d),Bt.push(Object.assign(Yx(),{i:l,mesh:d,name:u,color:c,smokeT:0,spin:0,hitT:0}))}q=Bt[0];let o=J.up.engine+J.up.grip+J.up.nitro,a=q.mesh.userData.glow;a.visible=o>0,a.material.uniforms.amt.value=o*.09,dm||Yu()}function Xu(){let i=[[-12,3],[-5,-3],[-1,3],[-9,-5.4],[-17,-2.5],[-20,4.6]];Bt.forEach((t,n)=>{let[s,r]=i[n],o=Fr(vn+s),a=ei(o,r),l=nn(o).t;yu(t,a.x,a.z,Math.atan2(l.x,l.z)),Object.assign(t,{driftRun:0,progress:s,lap:0,finished:0,damage:0,wrecked:0,safe:0,nitro:.6,lane:r,throttle:0,brake:0,stuck:0,boosting:!1,out:0}),t.mesh.visible=!0});let e=Xn[J.car];q.power=(38e4+45e3*J.up.engine)*e.power,q.grip=(2.15+.17*J.up.grip)*e.grip*(Mt.wet.value?.87:1);for(let t of Bt)t!==q&&(t.grip=2.1*(Mt.wet.value?.87:1));sa=ra=0,Vu=Te.interval||0,_m=null,q.nitroForce=8500+1700*J.up.nitro;for(let t of Ds)t.hit&&(t.hit=!1);Y_();for(let t of rr)t.off=0;ia.clear(),aa.clear(),Bl.clear(),qr.clear(),Ol.list.length=0,Yn=am=or=0,Qo=ea=Ri=0,Ci=0,Yr=0,is=!0,Bt.forEach(t=>rv(t,1,0))}var zu=i=>(Bn=i,K_(qn[i])),cm=i=>K_({...Ji[i]});async function K_(i){Te=i,Is=null,J_(!1),Oe="loading",Zp(!0,`${Te.name} \xB7 ${Te.sub}`),Vr(),Gr(Z_(Te)),await new Promise(e=>setTimeout(e,60)),q_(Te.track,Te.theme),Wu(Te.bots),Xu(),Te.type==="time"&&(Te.timeGoal=Math.round(KE(Te.laps)*Te.timeSlack)),Te.type==="coins"&&(Te.starGoal=Math.round(rr.length*Te.laps*Te.starShare/3)*3),Zp(!1),fi("hud"),Vr(),Oe="count",Du=3.6,om=0,sr=0}var Z_=i=>J.settings.track!=="auto"?J.settings.track:{day:"turbo",sunset:"sunset",night:"neon",fog:"sunset",rain:"neon",desert:"drift"}[i.theme];function VE(i){Gr(i==="auto"?"menu":i)}function WE(i){Gr(null),l_(i),setTimeout(()=>{Oe==="results"&&Gr("menu")},2600)}function XE(){Is=null,q&&bu(q,!1),Gr("menu"),Oe="menu",Bt.length&&(Te=qn[0],Wu(2),Xu(),fi("home"),lv())}function O_(i=null){Is=i,Te=qn[0],Wu(2),Xu(),ns&&j_()}function J_(i){i!==ns&&(ns=i,i?(ir||(ir=N_(gm),_t.add(ir.root)),j_()):(_t.environment=Ps.texture,_t.environmentIntensity=Sl[im].env,Xr.intensity=Sl[im].hemi,Yu()),ir.root.visible=i,is=!0)}function j_(){_t.environment=ir.env,_t.environmentIntensity=.75,Xr.intensity=.45;for(let i of Bt)for(let e of["paint","second","glass","chrome"]){let t=i.mesh.userData[e];t.envMap!==ir.env&&(t.envMap=ir.env,t.needsUpdate=!0)}}function qE(i){!i&&Oe!=="menu"&&Oe!=="results"&&Gr(Z_(Te)),i&&(Oe==="race"||Oe==="count")?(mm=!0,bu(q,!1)):i||(mm=!1,Gu=performance.now())}var YE=()=>Te.story?cm(Te.index):zu(Bn),$E=()=>Te.story?Au(Math.min(Te.index+1,Ji.length-1)):zu(Math.min(Bn+1,qn.length-1));function Q_(){sr=(sr+1)%4,is=!0,nr(["Chase","Low chase","Hood","Cinematic"][sr]+" camera")}function Nu(i,e,t,n,s,r,o){if(Oe!=="race"&&Oe!=="done")return;let a=i===q||o===q;if(i.speed>14&&!o&&Math.random()<.4&&ia.burst(t,.4,n,s,r,2,6,i.vx,i.vz),!(e<3||kn-i.hitT<.2)){if(i.hitT=kn,ia.burst(t,.55,n,s,r,Math.min(70,e*4|0),9,i.vx,i.vz),a&&(Gp(Math.min(1,e/20)),Ri=Math.max(Ri,Math.min(.5,e/40)),J.settings.vibration&&ui.vibrate(Math.min(180,e*9|0))),e>4.5)for(let l of[i,o])l&&l.safe<=0&&kn-(l.dentT||0)>.25&&(l.dentT=kn,tu(l.mesh,t,n,Math.min(1,(e-4)/15)));if(!(e<9)){for(let l of[i,o])!l||l.safe>0||l.wrecked>0||l===q&&!J.settings.damage&&Te.type!=="clean"||(l.damage=Math.min(100,l.damage+(e-8)*(l===q?1.2:.55)),Bl.burst(t,n,new ae(l.color),Math.min(14,e|0),l.vx,l.vz),l===q&&(Ci=Math.max(Ci,l.damage)),l.damage>=100&&ev(l));e>15&&(aa.explode(t,n,i.vx,i.vz),a&&(Qo=.3,ea=.5))}}}function ev(i){i.wrecked=2.8,i.damage=100,i===q&&J.stats.wrecks++;for(let e of[[1.6,.5],[-1.4,-.6]])tu(i.mesh,i.x+Math.sin(i.yaw)*e[0]+e[1],i.z+Math.cos(i.yaw)*e[0],.9);aa.explode(i.x,i.z,i.vx,i.vz),Bl.burst(i.x,i.z,new ae(i.color),30,i.vx,i.vz),i.vx+=Ae(-6,6),i.vz+=Ae(-6,6),i.yawRate=Ae(-4,4),i===q&&(Qo=.4,ea=.9,Ri=.55,Gp(1),nr("WRECKED",1.5),J.settings.vibration&&ui.vibrate(350))}function B_(i,e){let t=ei(i.s,$n(i.lat,-3,3)),n=nn(i.s).t;yu(i,t.x,t.z,Math.atan2(n.x,n.z)),i.damage=e,i.wrecked=0,i.safe=2.5,i.stuck=0,i.lane=i.lat,i.prevS=i.s}var ym={},ku={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowDown:"brake",KeyS:"brake",Space:"drift",ShiftLeft:"nitro",KeyN:"nitro"};addEventListener("keydown",i=>{ku[i.code]&&(ym[ku[i.code]]=!0,i.preventDefault()),i.code==="KeyC"&&Q_()});addEventListener("keyup",i=>{ku[i.code]&&(ym[ku[i.code]]=!1)});var hm=0,jo=!1;addEventListener("devicemotion",i=>{var n;let e=i.accelerationIncludingGravity;if(!e||e.y==null)return;let t=((n=screen.orientation)==null?void 0:n.angle)??90;hm=$n((t===270?e.y:-e.y)/4,-1,1)});var Zo=i=>$o[i]||ym[i];function tv(i){let e=Oe==="race",t=q.finished>0||Ou.has("auto")||jo,n=J.settings;if(t){let r=0;if(jo&&Te.type==="coins"){let o=80;for(let a of rr){let l=Math.hypot(a.x-q.x,a.z-q.z),c=(a.x-q.x)*Math.sin(q.yaw)+(a.z-q.z)*Math.cos(q.yaw);if(a.off<=0&&c>2&&l<o){o=l;let h=nn(q.s+l);r=(a.x-h.p.x)*h.r.x+(a.z-h.p.z)*h.r.z}}}Fp(q,r,17,Oe==="done"?28:66),q.handbrake=jo&&Te.type==="drift"&&q.speed>22&&nn(q.s+12).curv>.008}else{let r=(Zo("left")?1:0)-(Zo("right")?1:0);if(n.controls==="tilt"&&Math.abs(hm)>.06&&(r=hm),r=$n(r*n.sensitivity,-1,1),q.steer=Fu(q.steer,r,r?6.5*n.sensitivity:11,i),q.handbrake=Zo("drift")&&q.speed>10,q.brake=Zo("brake")?1:0,q.throttle=q.brake?0:1,n.steerAssist&&!r&&!q.handbrake&&q.speed>3){let o=nn(q.s+10+q.speed*.3),a=$n(q.lat,-5,5),l=zr(Math.atan2(o.p.x+o.r.x*a-q.x,o.p.z+o.r.z*a-q.z),q.yaw);q.steer=Fu(q.steer,$n(l*2.6,-.8,.8),9,i)}if(n.brakeAssist&&!q.handbrake){let o=99;for(let a=0;a<110;a+=9)o=Math.min(o,Math.sqrt(q.grip*9/Math.max(nn(q.s+a).curv,1e-4)+30*a));q.speed>o+3&&(q.brake=Math.max(q.brake,.8),q.throttle=0)}}let s=e&&q.nitro>(q.boosting?.01:.12)&&(Zo("nitro")||(Ou.has("auto")||jo&&nn(q.s+30).curv<.004)&&q.nitro>.4);s&&!q.boosting&&(Ri=Math.max(Ri,.15)),q.boosting=s}function KE(i){let e=It.length,t=wt/e,n=It.map(s=>Math.min(62,Math.sqrt(q.grip*8/Math.max(s.curv,1e-4))));for(let s=e*2;s>0;s--)n[s%e]=Math.min(n[s%e],Math.sqrt(n[(s+1)%e]**2+24*t));for(let s=1;s<e*2;s++)n[s%e]=Math.min(n[s%e],Math.sqrt(n[(s-1)%e]**2+13*t));return n.reduce((s,r)=>s+t/r,0)*i+3}function ZE(i){let e=q.progress-i.progress,t=1-(i.i-1)*.025,n=1+$n(e/700,-.08,.1),s=Math.sin(i.progress*.013+i.i*2.1)*4.2;for(let r of Bt)if(r!==i){let o=r.progress-i.progress;o>0&&o<18&&Math.abs(r.lat-i.lane)<2.8&&(s=r.lat>0?r.lat-3.8:r.lat+3.8)}i.lane=Fu(i.lane,$n(s,-6,6),1.3,ts),Fp(i,i.lane,Te.aLat*t*(Mt.wet.value?.86:1),i.finished?28:Te.vmax*t*n),i.handbrake=!1,i.boosting=!i.finished&&(Te.story?Te.index>3:Bn>1)&&nn(i.s+20).curv<.002&&Math.sin(Yn*.5+i.i*1.7)>.94}function nv(i){if(Oe==="count"){for(let s of Bt)s.px=s.x,s.pz=s.z,s.pyaw=s.yaw;return}Yn+=i;let e=Bt.filter(s=>!s.out);for(let s of e)s!==q&&ZE(s),$x(s,i),s.safe=Math.max(0,s.safe-i);Jx(e,Nu);for(let s of e)Zx(s,Nu);let t=Ds.filter(s=>!s.hit);jx(Ds,e,i,Nu);for(let s of t)s.hit&&(s.x-q.x)**2+(s.z-q.z)**2<40&&h_(s.kind===1);for(let s of e){Np(s),Kx(s),s.wrecked>0&&(s.wrecked-=i)<=0&&B_(s,30),s.stuck=s.speed<3&&Yn>4&&!s.wrecked&&(s!==q||!Zo("brake"))?s.stuck+i:0,s.stuck>(s===q?3:2)&&B_(s,s.damage);let r=Math.floor(s.progress/wt);if(r>s.lap){if(s.lap=r,s===q&&!s.finished){let o=Yn-am;am=Yn,(!or||o<or)&&(or=o),r===Te.laps-1&&c_(),r<Te.laps&&nr(r===Te.laps-1?"FINAL LAP":`LAP ${r+1}`)}r>=Te.laps&&!s.finished&&(s.finished=Yn,s===q&&um("FINISH!"))}}for(let s of q.wrecked?[]:rr){if(s.off>0){s.off-=i;continue}(s.x-q.x)**2+(s.z-q.z)**2<5&&(s.off=14,Yr+=5,sa++,q.nitro=Math.min(1,q.nitro+.09),qr.burst(s.x,1,s.z,12,16765503,5,q.vx,q.vz),Su())}let n=q.slip>.35&&q.speed>14&&!q.wrecked;q.driftRun=n?(q.driftRun||0)+q.speed*i:0,n&&(J.stats.drift+=q.speed*i,ra+=q.speed*i),Te.type==="knockout"&&Oe==="race"&&(Vu-=i)<=0&&JE(),J.stats.topSpeed=Math.max(J.stats.topSpeed,q.speed*3.6),q.nitro=$n(q.nitro+(q.boosting?-(.3-.05*J.up.nitro):n?.2:.035)*i,0,1)}function um(i){Oe="done",vm=2.4,nr(i,1.8),QE()}function JE(){let i=qu().filter(t=>!t.out),e=i[i.length-1];if(Vu=Te.interval,e.out=Yn,e.boosting=!1,e===q)return um("ELIMINATED");e.mesh.visible=!1,nr(`${e.name} OUT`,1.2),Rl(300,.25),i.length===2&&(q.finished=Yn,um("LAST ONE LEFT!"))}function jE(i){let e=q.finished;switch(Te.type){case"race":return[i<=Te.need,i===1];case"clean":return[i<=3&&Ci<=Te.maxDamage,i===1&&Ci<=Te.maxDamage/2];case"duel":return[i===1,Ci<15];case"knockout":return[!q.out,Ci<25];case"drift":return[ra>=Te.driftGoal,ra>=Te.driftGoal*1.35];case"coins":return[sa>=Te.starGoal,sa>=Te.starGoal*1.25];default:return[e<=Te.timeGoal,e<=Te.timeGoal*.94]}}function iv(){if(!Te.story)return"";if(Te.type==="drift")return`Drift ${Math.round(ra)} / ${Te.driftGoal} m`;if(Te.type==="coins")return`\u2605 ${sa} / ${Te.starGoal}`;if(Te.type==="time"){let i=Te.timeGoal-Yn;return i>0?`Time left ${i.toFixed(1)}s`:"Over target time"}return Te.type==="knockout"?`Next out in ${Math.ceil(Vu)}s \xB7 ${Bt.filter(i=>!i.out).length} left`:Te.type==="clean"?`Damage ${Math.round(Ci)} / ${Te.maxDamage}% \xB7 top 3`:Il(Te)}function QE(){for(let i=0;i<8;i++)qr.burst(q.x+Ae(-6,6),Ae(2,6),q.z+Ae(-6,6),14,[16765503,16732120,5234943][i%3],6,q.vx,q.vz)}var qu=()=>Bt.slice().sort((i,e)=>(i.out||e.out?i.out&&e.out?e.out-i.out:i.out?1:-1:0)||(i.finished||1e9)-(e.finished||1e9)||e.progress-i.progress);function sv(){Oe="results";let i=qu(),e=i.indexOf(q)+1,t=i.map(a=>({name:a.name,me:a===q,out:!!a.out,time:a.finished||Yn+Math.max(0,Te.laps*wt-a.progress)/50}));if(Te.story)return eT(e,t);let n=e===1?Ci<40?3:2:e<=3?1:0,s=J.stars[Bn]||0,r=[300,200,120,60,40,20][e-1]+Yr+Math.max(0,n-s)*100;J.coins+=r,J.stats.races++,J.stats.earned+=r,e===1&&J.stats.wins++,e<=3&&J.stats.podiums++,J.stars[Bn]=Math.max(s,n),(!J.best[Bn]||or<J.best[Bn])&&(J.best[Bn]=or);let o=!1;n&&Bn+1>J.unlocked&&Bn+1<qn.length&&(J.unlocked=Bn+1,o=!0),di(),jp({place:e,stars:n,reward:r,times:t,bestLap:or,unlocked:o,hasNext:Bn+1<=J.unlocked&&Bn+1<qn.length})}function eT(i,e){let[t,n]=jE(i),s=Te.index,r=J.story,o=t?1+(Ci<40)+!!n:0,a=r.stars[s]||0,l=(t?150+Te.chapter*40:20)+Yr+Math.max(0,o-a)*100;r.stars[s]=Math.max(a,o),J.coins+=l,J.stats.races++,J.stats.earned+=l,t&&i===1&&Bt.length>1&&J.stats.wins++,t&&J.stats.podiums++,t&&s===r.unlocked&&s+1<Ji.length&&(r.unlocked=s+1),di(),_m={ok:t,stars:o};let c=Ts[Te.chapter],h=Bt.length===1;jp({place:i,stars:o,reward:l,times:h?[]:e,bestLap:or,ok:t,story:{title:t?"EVENT COMPLETE":"TRY AGAIN",line:Il(Te),talk:t&&s%10===9?c.outro:[]},hasNext:t&&s+1<Ji.length})}function tT(i,e,t){let n=e.spring||={roll:0,vr:0,pitch:0,vp:0,fwd:i.fwd};if(t>0){let s=$n((i.fwd-n.fwd)/t,-30,20),r=$n(i.yawRate*i.fwd,-28,28);n.fwd=i.fwd;let o=Math.min(t,1/30);n.vr+=((r*.0022-n.roll)*110-n.vr*12)*o,n.roll+=n.vr*o,n.vp+=((-s*.0017-n.pitch)*130-n.vp*13)*o,n.pitch+=n.vp*o}e.body.rotation.z=$n(n.roll,-.075,.075),e.body.rotation.x=$n(n.pitch,-.05,.05),e.body.position.y=Math.abs(i.lat||0)>8&&i.speed>8&&Oe==="race"?Math.random()*.014:0}function rv(i,e,t){let n=i.mesh,s=n.userData;if(n.position.set(tm(i.px,i.x,e),0,tm(i.pz,i.z,e)),n.rotation.y=i.pyaw+zr(i.yaw,i.pyaw)*e,i.spin+=i.fwd/s.radius*t,s.wheels.forEach(r=>r.rotation.x=i.spin),s.steer.forEach(r=>r.rotation.y=i.steer*.42),tT(i,s,t||0),s.flames.visible=i.boosting,i.boosting){let r=Ae(.8,1.3);for(let o of s.flames.children)o.isMesh&&(o.scale.z=r)}n.updateMatrixWorld()}var Uu=new I;function nT(i,e){let t=i.mesh;if(t.position.distanceToSquared(St.position)>12100)return;let n=Math.sin(t.rotation.y),s=Math.cos(t.rotation.y),r=[-.88,.88].map(a=>t.localToWorld(new I(a,.25,-1.55))),o=Oe==="count"&&i===q;if(i.smokeT+=e,i.smokeT>.035&&(o||i.slip>.4&&i.speed>12||i.handbrake&&i.speed>12||i.brake>.7&&i.speed>30)){i.smokeT=0;for(let a of r)Ol.emit(a,i.vx*.2-n*2,.2,i.vz*.2-s*2,o?1.2:1)}if(i.damage>55&&Math.random()<e*22&&Ol.emit(t.localToWorld(Uu.set(0,.9,-1.2)),i.vx*.5,1.5,i.vz*.5,.8,.22),(i.damage>80||i.wrecked>0)&&Math.random()<e*40&&aa.emit(Uu.x=i.x-n*1.2,.8,i.z-s*1.2,.9,i.vx*.6,1.8,i.vz*.6,.5),i.boosting)for(let a of[-.4,.4]){let l=t.localToWorld(Uu.set(a,.3,t.userData.tail-.5));Math.random()<e*14&&ia.burst(l.x,l.y,l.z,-n,-s,1,8,i.vx*1.3,i.vz*1.3),i===q&&Math.random()<e*16&&qr.burst(l.x,l.y,l.z,1,8378623,1.5,i.vx*1.1,i.vz*1.1)}if(Ls.mesh.visible)for(let a of r){let l=Ls.uvAt(a);if(!(!l||i.speed<2)){i===q&&kn-(i.splashT||0)>.5&&(i.splashT=kn,u_()),Ls.drop(l,-Math.min(.3,.08+i.speed*.006));for(let c=0,h=Math.min(5,i.speed/9);c<h;c++){let u=Math.random()<.5?-1:1;xm.emit(a.x,.1,a.z,i.vx*Ae(.2,.55)+s*u*Ae(1,4),Ae(1.5,4.5)*Math.min(1,i.speed/30),i.vz*Ae(.2,.55)-n*u*Ae(1,4))}}}}function ov(i){let e=q.mesh,t=e.position,n=e.rotation.y;is&&(Ko=n);let s=q.speed>4?Math.atan2(q.vx,q.vz):n,r=q.wrecked?Ko:s+zr(n,s)*.4;Ko+=zr(r,Ko)*(1-Math.exp(-6*i));let o=Math.sin(Ko),a=Math.cos(Ko),l=-a,c=o,h=(p,_,m,g)=>p.set(t.x+o*_+l*m,g,t.z+a*_+c*m),u=Uu;if(ns){let p=.85+Math.sin(kn*.18)*.28;St.position.set(Dl.x+Math.sin(p)*6.6,1.55,Math.cos(p)*6.6),u.set(Dl.x,.62,0)}else if(Oe==="menu"){let p=kn*.16+2.5;h(St.position,Math.cos(p)*7.2,Math.sin(p)*7.2,1.9),h(u,0,-1.4,.7)}else sr===0?(h(St.position,-6.9,0,2.3),h(u,6,0,.55)):sr===1?(h(St.position,-6.6,0,1.5),h(u,9,0,1)):sr===2?(h(St.position,.35,0,1.45),h(u,20,0,.9)):(h(St.position,1.5,8,1.7),h(u,.5,0,.8));Ri=Math.max(0,Ri-i*1.3),Ri>0&&J.settings.shake&&(St.position.x+=Ae(-.45,.45)*Ri,St.position.y+=Ae(-.45,.45)*Ri),St.lookAt(u);let d=ns?Math.min(40,lm):lm+(Oe==="race"?q.speed*.12+(q.boosting?7:0):0);St.fov=is?d:Fu(St.fov,d,4,i);let f=Oe!=="menu"?0:ns?-.13:Cu()==="home"?-.14:0;f?St.setViewOffset(innerWidth,innerHeight,innerWidth*f,0,innerWidth,innerHeight):St.clearViewOffset(),St.updateProjectionMatrix(),St.updateMatrixWorld();for(let p of Bt)p.mesh.visible=p===q?!0:ns?!1:!p.out&&p.mesh.position.distanceToSquared(St.position)>30;q.mesh.userData.body.visible=!(sr===2&&Oe!=="menu")}var oa=[{people:[9,80],dof:0,dpr:1.15,pixels:85e4,samples:0,shadow:1024,every:[1,4,9],cube:0,pom:0,rays:!1,haze:!1,puddle:!1,leaf:.6,sharpen:.3},{people:[22,130],dof:1,dpr:1.75,pixels:2e6,samples:2,shadow:1024,every:[1,3,6],cube:3,pom:14,rays:!0,haze:!0,puddle:!0,leaf:.85,sharpen:.22},{people:[42,200],dof:1,dpr:2.25,pixels:34e5,samples:4,shadow:2048,every:[1,2,4],cube:1,pom:24,rays:!0,haze:!0,puddle:!0,leaf:1,sharpen:.16}],zn=1,Qi=1,es=60,dm=!1,fm=0,Jo=0,z_=60,pm=!1;function k_(){let i=J.settings;Object.assign(Ei,{sfx:i.sfx,music:i.music,sfxVol:i.sfxVol,musicVol:i.musicVol}),s_();let e=(navigator.deviceMemory||8)<=2,t=(navigator.deviceMemory||4)>=8&&(navigator.hardwareConcurrency||4)>=8;zn={low:0,medium:1,high:2}[i.quality]??(G_?e?0:t?2:1:2),Qi=1,pm=!1,z_=Math.max(60,...ui.refreshRates().map(Math.round)),es=i.fps==="auto"?Math.min(120,z_):+i.fps,ui.setRefreshRate(es),document.body.classList.toggle("tilt",i.controls==="tilt"),bn&&Mm(zn)}function Mm(i){let e=oa[i];bn.final.uniforms.dof.value=e.dof&&J.settings.softFocus?1:0,bn.on.rays=e.rays,bn.on.haze=e.haze,bn.on.blur=J.settings.blur,bn.rayScale=bn.rayBase??.4,Mt.pom.value=e.pom?1:0,Mt.pomSteps.value=e.pom||8,ta.lights.forEach(t=>{var n;t.shadow.mapSize.x!==e.shadow&&(t.shadow.mapSize.set(e.shadow,e.shadow),(n=t.shadow.map)==null||n.dispose(),t.shadow.map=null),t.shadow.needsUpdate=!0});for(let t of W_)t.count=Math.round(t.userData.full*e.leaf),t.castShadow=i>0;Yu(),Hu()}function Yu(){dm=oa[zn].cube>0;let i=dm?na.texture:Ps==null?void 0:Ps.texture;for(let e of Bt)for(let t of[e.mesh.userData.paint,e.mesh.userData.second,e.mesh.userData.glass,e.mesh.userData.chrome])t.envMap!==i&&i&&(t.envMap=i,t.needsUpdate=!0)}function Hu(){let i=oa[zn],e=innerWidth,t=innerHeight;if(!e||!t)return;let n=Math.min(devicePixelRatio,i.dpr,Math.sqrt(i.pixels/(e*t)))*Qi;Jt.setPixelRatio(n),Jt.setSize(e,t),bn.resize(Math.max(2,e*n|0),Math.max(2,t*n|0),i.samples),bn.final.uniforms.sharpen.value=i.sharpen+(1-Qi)*.5,St.aspect=e/t,lm=e/t<1.2?66:e/t>2?50:54,ta.updateFrustums(),ta.lights.forEach(s=>s.shadow.needsUpdate=!0)}var Pu=0,em=0,av=0;function iT(i){if(Pu+=i,em++,Pu<2)return;let e=em/Pu;Pu=0,em=0,av=e,!(J.settings.quality!=="auto"||Oe!=="race"||Ou.has("q"))&&(e<es*.82?(pm=!0,Qi>.76?(Qi-=.12,Hu()):zn>0?(zn--,Qi=.9,Mm(zn)):J.settings.fps==="auto"&&es>60&&(es=es>90?90:60,ui.setRefreshRate(es))):e>es*.96&&!pm&&Qi<1&&(Qi=Math.min(1,Qi+.12),Hu()))}function sT(){let i=oa[zn];!i.cube||fm%i.cube||(Cs.position.set(q.mesh.position.x,1.3,q.mesh.position.z),Cs.updateMatrixWorld(!0),Cs.coordinateSystem!==Jt.coordinateSystem&&(Cs.coordinateSystem=Jt.coordinateSystem,Cs.updateCoordinateSystem(),Cs.updateMatrixWorld(!0)),q.mesh.visible=!1,Jt.setRenderTarget(na,Jo),Jt.render(_t,Cs.children[Jo]),Jo=(Jo+1)%6,q.mesh.visible=!0,Jo===0&&(na.texture.needsPMREMUpdate=!0))}function lv(){Jo=0,Yu()}var Lu=[],Nl=new yt;function Fl(i){fm++;let e=oa[zn];Mt.sunView.value.copy(Ss).transformDirection(St.matrixWorldInverse),ta.update(),ta.lights.forEach((n,s)=>{(fm%e.every[s]===0||is)&&(n.shadow.needsUpdate=!0)}),Jt.shadowMap.needsUpdate=!0,Ls.mesh.visible=e.puddle&&Ls.mesh.position.distanceToSquared(St.position)<1e4,Ls.mesh.visible&&Ls.step(!0);for(let n of Bt)if(n.mesh.visible){let s=n===q?0:n.mesh.position.distanceToSquared(St.position);Ex(n.mesh,n===q?zn?0:1:s<144&&zn>1?0:s<(zn?1156:256)?1:2)}sm&&Ox(sm,St.position,e.people[0],e.people[1]),sT(),rr.forEach((n,s)=>{Nl.position.set(n.x,1+Math.sin(kn*3+s)*.12,n.z),Nl.rotation.y=kn*3+s,Nl.scale.setScalar(n.off>0?0:1),Nl.updateMatrix(),Ai.setMatrixAt(s,Nl.matrix)}),Ai.instanceMatrix.needsUpdate=!0,Lu.length=0;for(let n of Bt)n.boosting&&!n.out&&Lu.length<6&&Lu.push(n.mesh.localToWorld(new I(0,.55,n.mesh.userData.tail-1)));Qo=Math.max(0,Qo-i*2.2),bn.final.uniforms.flash.value=Qo*.3,bn.final.uniforms.dof.value=!ns&&oa[zn].dof&&J.settings.softFocus?1:0,bn.rayScale=bn.rayBase;let t=Oe==="menu"||is||i<=0?0:$n((q.speed-14)/50,0,1)*$n(.012/i,.3,1);bn.render(_t,St,Ss,t,Lu),is=!1}var Gu=performance.now(),H_=0,Ul=0,mm=!1;function cv(i){if(Oe==="loading")return;if(kn+=i,Mt.time.value=kn,Oe==="count"){Du-=i;let n=Math.ceil(Du-.6);n!==om&&n>=1&&n<=3&&(om=n,nr(String(n),.8),Rl(440)),Du<=.6&&(Oe="race",nr("GO!",1),a_())}let e=ea>0?i*.4:i;if(ea=Math.max(0,ea-i),(Oe==="race"||Oe==="done")&&tv(e),Oe==="menu"||Oe==="results")for(let n of Bt)n.px=n.x,n.pz=n.z,n.pyaw=n.yaw,n.boosting=!1;else for(Ul=Math.min(Ul+e,ts*8);Ul>=ts;)nv(ts),Ul-=ts;let t=Oe==="race"||Oe==="done"?Ul/ts:1;for(let n of Bt)rv(n,t,e);if(Oe==="menu"&&J_(Cu()==="garage"||Cu()==="settings"&&ns),ns&&(q.mesh.position.copy(Dl),q.mesh.rotation.y=0,q.mesh.updateMatrixWorld(),ir.spin(kn)),$_(),ov(i),Oe==="race"||Oe==="done"||Oe==="count")for(let n of Bt)n.out||nT(n,e);Ol.update(e,St.position),xm.update(e),ia.update(e),aa.update(e),Bl.update(e),qr.update(e),qr.mesh.material.uniforms.height.value=Jt.domElement.height,V_.forEach((n,s)=>{n.position.y=n.userData.y+Math.sin(kn*.5+s)*1.6}),Oe==="done"&&(vm-=i)<=0&&sv()}function hv(i){if(requestAnimationFrame(hv),i-H_<1e3/es-2.5)return;H_=i;let e=Math.min(.05,Math.max(0,(i-Gu)/1e3));Gu=i,!(mm||Oe==="loading"||document.hidden)&&(cv(e),Fl(e),Oe!=="menu"&&(Qp(e,{camera:St,player:q,cars:Bt,order:qu(),level:Te,raceTime:Yn,coins:Yr,fps:av,goal:iv()}),bu(q,Oe==="race"||Oe==="count"||Oe==="done")),iT(e))}addEventListener("resize",()=>Jt&&Hu());window.onAppPause=()=>{(Oe==="race"||Oe==="count")&&Ru(),r_()};window.onAppResume=()=>{Gu=performance.now(),o_()};document.addEventListener("visibilitychange",()=>document.hidden?window.onAppPause():window.onAppResume());addEventListener("pointerdown",()=>Vr(),{once:!0});async function rT(){D_({startRace:zu,startStory:cm,goHome:XE,restart:YE,nextLevel:$E,setPaused:qE,cycleCam:Q_,applySettings:k_,refreshPaint:O_,previewMusic:VE,resultMusic:WE}),HE(),await Cx(i=>Kp(i*.8)),k_(),q_("coast","day"),Wu(2),Xu(),Kp(1),Oe="menu",ov(.016),Fl(.016),fi("home"),Vr(),Ou.has("manual")||requestAnimationFrame(hv),window.game={start:zu,story:cm,auto(i=400){jo=!0;for(let e=0;e<i*120&&Oe!=="results";e+=6)for(let t=0;t<6&&(Oe==="count"&&(Oe="race"),!(Oe!=="race"&&Oe!=="done"));t++)tv(ts),nv(ts),kn+=ts,Oe==="done"&&(vm-=ts)<=0&&sv();return jo=!1,{type:Te.type,state:Oe,time:+Yn.toFixed(1),goal:Te.timeGoal,stars:sa,starGoal:Te.starGoal,drift:ra|0,dmg:Ci|0,..._m}},studio(i,e=0,t){J.car=i,J.color=e,Oe="menu",O_(),lv(),Bt.forEach((s,r)=>s.mesh.visible=!r);let n=q.mesh;St.clearViewOffset(),St.fov=36,St.updateProjectionMatrix(),St.position.copy(n.localToWorld(new I(-5.4,2.3,6.2))),St.lookAt(n.localToWorld(new I(0,.65,0))),St.updateMatrixWorld(),t&&this.dent();for(let s=0;s<8;s++)is=!0,Fl(.016)},get cars(){return Bt},get state(){return Oe},get props(){return Ds},step(i,e=1/30){for(let t=0;t<i;t++)cv(e),t>=i-3&&Fl(e);Oe!=="menu"&&Qp(1,{camera:St,player:q,cars:Bt,order:qu(),level:Te,raceTime:Yn,coins:Yr,fps:60,goal:iv()})},warp(i,e=40){Oe="race",q.s=Fr(i);let t=ei(q.s,0),n=nn(i).t;yu(q,t.x,t.z,Math.atan2(n.x,n.z)),q.vx=n.x*e,q.vz=n.z*e,q.prevS=q.s,is=!0},dent(){let i=q.mesh;for(let[e,t]of[[-1,2.1],[-1.1,.2]]){let n=i.localToWorld(new I(e,.6,t));tu(i,n.x,n.z,.9)}},crash(){ev(q),Nu(q,20,q.x,q.z,1,0)},breakdown(){let i={};return _t.traverseVisible(e=>{var a,l,c,h;if(!e.isMesh)return;let t=e.geometry,n=(t.index?t.index.count:t.attributes.position.count)/3*(e.isInstancedMesh?e.count:1),s=e,r=!1;for(;s;)s.userData.dentable&&(r=!0),s=s.parent;let o=r?"cars":e.isInstancedMesh?e.material.map?"leaves":((l=(a=e.material).customProgramCacheKey)==null?void 0:l.call(a))==="people2"?"people":"instanced":((h=(c=e.material).customProgramCacheKey)==null?void 0:h.call(c))||e.material.type;i[o]=(i[o]||0)+Math.round(n/1e3)}),JSON.stringify(i)},info:()=>({tier:zn,scale:Qi,target:es,tris:(Jt.info.autoReset=!1,Jt.info.reset(),Fl(.016),Jt.info.autoReset=!0,Jt.info.render.triangles),calls:Jt.info.render.calls,track:Ep,length:wt,collected:Yr,props:Ds.filter(i=>i.hit).length})}}rT().catch(i=>{console.error(i),R_(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
