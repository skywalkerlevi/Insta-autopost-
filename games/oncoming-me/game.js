// Oncoming Me. All models are built in code and all sound is synthesised here; no outside assets.
// Units: metres, seconds. The track is a list of 1 m samples; cars are placed by (s, lat):
// s = distance along the lap, lat = metres right of the centre line.
{
const T=THREE, $=i=>document.getElementById(i), {PI,sin,cos,abs,min,max,hypot,floor,atan2,exp}=Math;
const clamp=(v,a,b)=>v<a?a:v>b?b:v, mix=(a,b,t)=>a+(b-a)*t, wrapPi=a=>atan2(sin(a),cos(a));
const LAPS=8, DT=1/120, HALF=8, LIM=6.9;
const HOURS=['6 am','8 am','10 am','noon','2 pm','4 pm','6 pm','8 pm'];
const COLS=['#ff8f9a','#ffc72e','#27b4ea','#f4f6f8','#12b886','#ff7a1a','#ea2f7c','#8d66ff'];
// Where each finished lap reappears, as a fraction of the lap ahead of you. Spread so that
// two past selves rarely meet you at the same spot.
const SPAWN=[.5,.8,.3,.65,.4,.92,.22];
const MEDALS=[[230,'Gold'],[255,'Silver'],[290,'Bronze']];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let seed=7; const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647};

/* ---------- track ---------- */
const K=.62, PTS=[[0,190,1],[110,182,1],[200,120,1],[212,15,2],[140,-52,7],[45,-22,10],[-60,28,10.5],[-150,36,8],[-215,-20,4],[-205,-110,1],[-120,-160,1],[-38,-112,1],[-2,-30,.6],[8,58,.6],[-42,98,1],[-112,98,1],[-145,112,1],[-159,145,1],[-145,178,1],[-112,191,1]];
const curve=new T.CatmullRomCurve3(PTS.map(p=>new T.Vector3(p[0]*K,p[2],p[1]*K)),true,'centripetal');
curve.arcLengthDivisions=3000;
const N=floor(curve.getLength()), L=N, R=[];
for(let i=0;i<N;i++){const p=curve.getPointAt(i/N);R.push({x:p.x,y:p.y,z:p.z})}
R.forEach((r,i)=>{const a=R[(i+N-2)%N],b=R[(i+2)%N],d=hypot(b.x-a.x,b.z-a.z);r.tx=(b.x-a.x)/d;r.tz=(b.z-a.z)/d;r.nx=-r.tz;r.nz=r.tx;r.yaw=atan2(r.tx,r.tz)});
const raw=R.map((r,i)=>wrapPi(R[(i+1)%N].yaw-r.yaw));
R.forEach((r,i)=>{let c=0;for(let j=-6;j<=6;j++)c+=raw[(i+j+N)%N];r.k=c/13});
const mod=(s)=>((s%L)+L)%L;
const at=(s,lat,o={})=>{s=mod(s);const i=floor(s)%N,f=s-floor(s),a=R[i],b=R[(i+1)%N];
  o.nx=mix(a.nx,b.nx,f);o.nz=mix(a.nz,b.nz,f);o.x=mix(a.x,b.x,f)+o.nx*lat;o.y=mix(a.y,b.y,f);o.z=mix(a.z,b.z,f)+o.nz*lat;
  o.yaw=a.yaw+wrapPi(b.yaw-a.yaw)*f;o.k=mix(a.k,b.k,f);return o};
const project=(x,z,near)=>{let bi=0,bd=1e9;const c=floor(near);for(let j=-14;j<=14;j++){const i=((c+j)%N+N)%N,r=R[i],d=(x-r.x)**2+(z-r.z)**2;if(d<bd){bd=d;bi=i}}
  const r=R[bi],dx=x-r.x,dz=z-r.z;return{s:mod(bi+clamp(dx*r.tx+dz*r.tz,-1,1)),lat:dx*r.nx+dz*r.nz}};
const nearTrack=(x,z)=>{let m=1e9;for(let i=0;i<N;i+=5){const d=(x-R[i].x)**2+(z-R[i].z)**2;if(d<m)m=d}return Math.sqrt(m)};

/* ---------- renderer and mesh building ---------- */
const phone=matchMedia('(pointer:coarse)').matches;
const ren=new T.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});
ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFShadowMap;
const scene=new T.Scene(), cam=new T.PerspectiveCamera(62,1,.3,1500);
scene.fog=new T.Fog('#fff',120,620);
class Build{constructor(){this.p=[];this.c=[]}
  tri(a,b,c,col){col=new T.Color(col);for(const v of[a,b,c]){this.p.push(...v);this.c.push(col.r,col.g,col.b)}}
  quad(a,b,c,d,col){this.tri(a,b,c,col);this.tri(a,c,d,col)}
  // box standing on y0; tx/tz shrink the top, sh slides it along z
  box(x,y,z,w,h,d,col,o={}){const t=o.t??1,u=o.u??t,sh=o.sh||0,r=o.r||0,cs=cos(r),sn=sin(r),v=(a,b,c)=>[x+a*cs+c*sn,y+b,z-a*sn+c*cs];
    const X=w/2,Z=d/2,A=[v(-X,0,Z),v(X,0,Z),v(X,0,-Z),v(-X,0,-Z)],B=[v(-X*t,h,Z*u+sh),v(X*t,h,Z*u+sh),v(X*t,h,-Z*u+sh),v(-X*t,h,-Z*u+sh)];
    for(let i=0;i<4;i++){const j=(i+1)%4;this.quad(A[i],A[j],B[j],B[i],o.sides?.[i]||col)}
    this.quad(B[0],B[1],B[2],B[3],o.top||col);if(o.bottom)this.quad(A[3],A[2],A[1],A[0],col)}
  cone(x,y,z,r,h,n,col,r2=0){for(let i=0;i<n;i++){const a=i/n*2*PI,b=(i+1)/n*2*PI,P=(q,g,yy)=>[x+cos(g)*q,yy,z+sin(g)*q];
    if(r2){this.quad(P(r,b,y),P(r,a,y),P(r2,a,y+h),P(r2,b,y+h),col);this.tri(P(r2,b,y+h),P(r2,a,y+h),[x,y+h,z],col)}else this.tri(P(r,b,y),P(r,a,y),[x,y+h,z],col)}}
  mesh(mat,sh=true){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.computeVertexNormals();const m=new T.Mesh(g,mat);m.castShadow=m.receiveShadow=sh;return m}}
const lit=new T.MeshLambertMaterial({vertexColors:true}), flat=()=>new T.MeshBasicMaterial({vertexColors:true});

/* ---------- world ---------- */
const winLit=new T.MeshBasicMaterial({color:'#fff'}), lampMat=new T.MeshBasicMaterial({color:'#fff'});
const sea=new T.Mesh(new T.PlaneGeometry(1600,2400),new T.MeshLambertMaterial({color:'#2a8fb8'}));
{
  const g=new Build(), G='#c9b98a';
  g.quad([-900,0,900],[178,0,900],[178,0,-900],[-900,0,-900],G);          // land
  g.quad([178,0,900],[190,-1.4,900],[190,-1.4,-900],[178,0,-900],'#efe3bd'); // beach
  sea.rotation.x=-PI/2;sea.position.set(980,-1.2,0);scene.add(sea);
  // park patches between the roads
  for(let i=0;i<46;i++){const x=mix(-190,165,rnd()),z=mix(-150,170,rnd()),r=mix(10,28,rnd());const n=9;for(let k=0;k<n;k++){const a=k/n*2*PI,b=(k+1)/n*2*PI;g.tri([x,.03+i*.002,z],[x+cos(b)*r,.03+i*.002,z+sin(b)*r],[x+cos(a)*r,.03+i*.002,z+sin(a)*r],i%3?'#8fae5d':'#7d9f55')}}
  // far hills to the west
  for(let i=0;i<26;i++){const a=mix(PI*.62,PI*1.42,i/25)+rnd()*.05,d=mix(430,560,rnd());g.cone(cos(a)*d,-2,sin(a)*d,mix(90,150,rnd()),mix(45,120,rnd()),7,i%2?'#7c9a78':'#93a77c')}
  // islands and sails in the bay
  for(const[x,z,r,h]of[[420,-160,60,34],[520,120,85,46],[350,310,40,20]])g.cone(x,-2,z,r,h,8,'#7f9f6f',r*.3);
  for(let i=0;i<14;i++){const x=mix(215,380,rnd()),z=mix(-260,280,rnd());g.box(x,-1.2,z,2.4,1,7,'#f7f3ea',{t:1.25});g.tri([x,.4,z+3],[x,.4,z-2.5],[x,9,z-1.5],'#fff');g.tri([x,.4,z-2.5],[x,.4,z+3],[x,9,z-1.5],i%3?'#fff':'#e2543c')}
  scene.add(g.mesh(lit));

  // the road deck
  const r=new Build(), P=(i,l,dy)=>{const q=R[(i+N)%N];return[q.x+q.nx*l,q.y+dy,q.z+q.nz*l]};
  const strip=(i,j,a,b,dy,c)=>r.quad(P(i,a,dy),P(i,b,dy),P(j,b,dy),P(j,a,dy),c);
  const wall=(i,j,l,y0,y1,c,f)=>f?r.quad(P(i,l,y0),P(j,l,y0),P(j,l,y1),P(i,l,y1),c):r.quad(P(j,l,y0),P(i,l,y0),P(i,l,y1),P(j,l,y1),c);
  for(let i=0;i<N;i+=2){const j=i+2>N?N:i+2,q=R[i],w=HALF+.35,sharp=abs(q.k)>.016;
    strip(i,j,-HALF,HALF,0,'#5b616b');
    for(const e of[-1,1]){strip(i,j,e>0?7.25:-7.5,e>0?7.5:-7.25,.02,'#f3efe2');
      const c=sharp?(floor(i/6)%2?'#f7f7f4':'#e0392b'):'#e9e4d8';
      wall(i,j,e*HALF,0,.95,c,e<0);wall(i,j,e*w,-1.3,.95,'#d5cdbd',e>0);strip(i,j,e>0?HALF:-w,e>0?w:-HALF,.95,c)}
    r.quad(P(i,w,-1.3),P(i,-w,-1.3),P(j,-w,-1.3),P(j,w,-1.3),'#a59e92');
    if(i%14<5)for(const l of[-2.5,2.5])strip(i,j,l-.09,l+.09,.02,'#e9e6da')}
  // pillars, but never on the road below
  for(let i=0;i<N;i+=22){const q=R[i];if(q.y<2.2)continue;let ok=true;for(let j=0;j<N;j+=2){const o=R[j],d=min(abs(i-j),N-abs(i-j));if(d>60&&hypot(o.x-q.x,o.z-q.z)<12)ok=false}
    if(ok)r.box(q.x,0,q.z,3,q.y-1.2,3,'#bdb5a6',{r:q.yaw,t:1.3})}
  // start line and gantry
  for(let a=0;a<16;a++)for(let b=0;b<2;b++)r.quad(P(b,a-8,.03),P(b,a-7,.03),P(b+1,a-7,.03),P(b+1,a-8,.03),(a+b)%2?'#fff':'#1a1d24');
  const o=R[4];for(const e of[-1,1])r.box(o.x+o.nx*9*e,0,o.z+o.nz*9*e,.6,9.4,.6,'#e6e9ee',{r:o.yaw});
  r.box(o.x,8.9,o.z,18.6,.5,.5,'#e6e9ee',{r:o.yaw,bottom:1});
  scene.add(r.mesh(lit));

  // town
  const b=new Build(), wl=new Build(), wd=new Build(), wallC=['#f2d6b3','#eeb79a','#f6ead2','#d98f73','#b9d3cf','#e9c46f','#cfdce6','#f0a58f'],roofC=['#b9503a','#c96a4a','#8c4a3e','#6f7f8a'];
  for(let gx=-300;gx<170;gx+=23)for(let gz=-290;gz<310;gz+=23){
    const x=gx+rnd()*5,z=gz+rnd()*5,w=mix(11,17,rnd()),d=mix(11,17,rnd()),n=nearTrack(x,z);if(n<21||rnd()<.2||x>160)continue;
    const inner=hypot(x,z)<150,h=(2+floor(rnd()*(inner?4:7)*(rnd()<.2?1.8:1)))*3.4,c=wallC[floor(rnd()*8)];
    b.box(x,0,z,w,h,d,c,{top:'#d8cdb8'});
    if(h<15&&rnd()<.75)b.box(x,h,z,w+1.2,3.6,d+1.2,roofC[floor(rnd()*4)],{t:.12,u:.55});else{b.box(x,h,z,w+.7,.7,d+.7,'#fff8ea');b.box(x+w*.2,h+.7,z,3,2.4,3.4,'#cfc6b6')}
    for(let y=1.1;y<h-1.5;y+=3.4)for(let f=0;f<4;f++){const len=f%2?d:w,m=floor(len/3.1);for(let q=0;q<m;q++){const u=(q-(m-1)/2)*3,W=.75,H=1.6,e=.06,t=rnd()<.42?wl:wd;
      if(f==0)t.quad([x+u-W,y,z+d/2+e],[x+u+W,y,z+d/2+e],[x+u+W,y+H,z+d/2+e],[x+u-W,y+H,z+d/2+e],'#fff');
      if(f==2)t.quad([x+u+W,y,z-d/2-e],[x+u-W,y,z-d/2-e],[x+u-W,y+H,z-d/2-e],[x+u+W,y+H,z-d/2-e],'#fff');
      if(f==1)t.quad([x+w/2+e,y,z+u+W],[x+w/2+e,y,z+u-W],[x+w/2+e,y+H,z+u-W],[x+w/2+e,y+H,z+u+W],'#fff');
      if(f==3)t.quad([x-w/2-e,y,z+u-W],[x-w/2-e,y,z+u+W],[x-w/2-e,y+H,z+u+W],[x-w/2-e,y+H,z+u-W],'#fff')}}}
  scene.add(b.mesh(lit),wl.mesh(winLit,false),wd.mesh(new T.MeshLambertMaterial({color:'#4c6f8c'}),false));
  // trees
  const t=new Build();for(let i=0,k=0;i<900&&k<230;i++){const x=mix(-230,172,rnd()),z=mix(-200,210,rnd()),n=nearTrack(x,z);if(n<12.5||n>46)continue;k++;const h=mix(4,7.5,rnd());
    if(x>95){t.box(x,0,z,.5,h+2,.5,'#a07a52',{t:.6});for(let a=0;a<6;a++){const g1=a/6*2*PI+rnd(),X=x+cos(g1)*3.4,Z=z+sin(g1)*3.4,wx=-sin(g1)*.8,wz=cos(g1)*.8,y=h+2;t.tri([x+wx,y,z+wz],[x-wx,y,z-wz],[X,y-1.2,Z],'#4f9a55');t.tri([x-wx,y,z-wz],[x+wx,y,z+wz],[X,y-1.2,Z],'#3f8149')}}
    else{t.box(x,0,z,.6,2,.6,'#7b5a3c');t.cone(x,1.5,z,h*.42,h*.45,7,'#5c9247',h*.5);t.cone(x,1.5+h*.45,z,h*.5,h*.5,7,i%4?'#6ba251':'#83b356',h*.15)}}
  scene.add(t.mesh(lit));
  // street lamps
  const lp=new Build(),lb=new Build();for(let i=14;i<N-10;i+=34){const e=i/34%2<1?1:-1,l=e*(HALF+.7),a=P(i,l,-.5),c=P(i,l-e*2.6,7.5),q=R[i];let cov=false;for(let j=0;j<N;j+=3){const d=min(abs(i-j),N-abs(i-j));if(d>60&&hypot(R[j].x-a[0],R[j].z-a[2])<11)cov=true}if(cov)continue;
    lp.box(a[0],a[1],a[2],.22,8.2,.22,'#e6e9ee',{r:q.yaw});const m=P(i,l-e*1.3,7.6);lp.box(m[0],m[1],m[2],2.8,.16,.2,'#e6e9ee',{r:q.yaw,bottom:1});lb.box(c[0],c[1]-.05,c[2],1.1,.14,.5,'#fff',{r:q.yaw,bottom:1})}
  scene.add(lp.mesh(lit),lb.mesh(lampMat,false));
}
const label=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;const go=()=>{x.clearRect(0,0,w,h);draw(x,w,h);t.needsUpdate=true};go();document.fonts?.load('900 40px Overpass').then(go,()=>{});return t};
{ // gantry sign and corner chevrons
  const s=label(1024,256,(x,w,h)=>{x.fillStyle='#0a4a9e';x.fillRect(0,0,w,h);x.strokeStyle='#fff';x.lineWidth=12;x.strokeRect(16,16,w-32,h-32);x.fillStyle='#fff';x.font='900 118px Overpass,Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('You are here',w/2,h/2+8)});
  const m=new T.Mesh(new T.PlaneGeometry(11,2.75),new T.MeshLambertMaterial({map:s,emissive:'#fff',emissiveMap:s,emissiveIntensity:.35}));const o=R[4];m.position.set(o.x-o.tx*.4,9.9,o.z-o.tz*.4);m.rotation.y=o.yaw+PI;scene.add(m);
  const ch=label(256,256,(x)=>{x.fillStyle='#0a4a9e';x.fillRect(0,0,256,256);x.strokeStyle='#fff';x.lineWidth=46;x.beginPath();x.moveTo(80,20);x.lineTo(180,128);x.lineTo(80,236);x.stroke()});
  const cm=new T.MeshLambertMaterial({map:ch,emissive:'#fff',emissiveMap:ch,emissiveIntensity:.3}),pg=new T.PlaneGeometry(2.1,2.1);
  let last=-99;for(let i=0;i<N;i++)if(abs(R[i].k)>.018&&i-last>13){last=i;const r=R[i],right=r.k<0,e=right?-1:1,p=new T.Mesh(pg,cm);p.position.set(r.x+r.nx*e*(HALF+.8),r.y+2.1,r.z+r.nz*e*(HALF+.8));p.rotation.y=r.yaw+PI+(right?.5:-.5)*1;if(!right)p.rotation.z=PI;scene.add(p)}
}

/* ---------- sky and time of day ---------- */
const SKY=[ // hour, zenith, horizon, light, strength, sun elevation, azimuth, ambient, night
 [6,'#6f86c8','#ffb9a0','#ffb68c',2.1,.2,.2,1.5,.25],[8,'#4f9fe6','#ffe3bd','#ffe9c4',2.9,.5,.5,1.7,0],[12,'#2b86dc','#c4eaf6','#ffffff',3.2,1.15,1.5,1.9,0],[16,'#3b8ad2','#ffe9b8','#ffe2a6',3.1,.6,2.7,1.7,0],
 [18,'#5b5fae','#ff9c5e','#ff9348',2.7,.2,3.1,1.35,.3],[19.4,'#2c2c70','#e0607c','#d06a92',1.2,.16,3.3,1.15,.8],[20.4,'#141b4a','#4a4a90','#8fa6ff',.9,.8,1.2,1.05,1],[22,'#0a1030','#2a3470','#9db2ff',.95,.9,1.2,1,1]];
const skyU={top:{value:new T.Color()},hor:{value:new T.Color()},sun:{value:new T.Color()},dir:{value:new T.Vector3()},night:{value:0}};
const dome=new T.Mesh(new T.SphereGeometry(1300,24,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:skyU,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform vec3 top,hor,sun,dir;uniform float night;varying vec3 v;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
 void main(){vec3 d=normalize(v);float y=max(d.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.7));float s=max(dot(d,normalize(dir)),0.);c+=sun*(pow(s,9.)*.22*(1.-night)+smoothstep(.9985,.9991,s)*.9);
 vec3 g=floor(d*190.);c+=night*step(.9975,h(g))*smoothstep(.04,.3,d.y)*.7;gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}));
dome.frustumCulled=false;scene.add(dome);
const sun=new T.DirectionalLight('#fff',3),hemi=new T.HemisphereLight('#fff','#b59d7a',1.6);sun.castShadow=true;sun.shadow.mapSize.setScalar(phone?1024:2048);Object.assign(sun.shadow.camera,{left:-75,right:75,top:75,bottom:-75,near:1,far:420});sun.shadow.bias=-.0006;sun.shadow.normalBias=.08;scene.add(sun,sun.target,hemi);
const head=new T.SpotLight('#fff1cf',0,75,.5,.7,1);scene.add(head,head.target);
const cA=new T.Color(),cB=new T.Color(),sunDir=new T.Vector3();let night=0;
function setHour(h){let i=0;while(i<SKY.length-2&&h>SKY[i+1][0])i++;const a=SKY[i],b=SKY[i+1],t=clamp((h-a[0])/(b[0]-a[0]),0,1),col=(k,o)=>o.copy(cA.set(a[k])).lerp(cB.set(b[k]),t),n=k=>mix(a[k],b[k],t);
  col(1,skyU.top.value);col(2,skyU.hor.value);col(3,skyU.sun.value);sun.color.copy(skyU.sun.value);sun.intensity=n(4);scene.fog.color.copy(skyU.hor.value);
  const e=n(5),z=n(6);sunDir.set(cos(e)*cos(z),sin(e),-cos(e)*sin(z)*.8+.2);skyU.dir.value.copy(sunDir);hemi.intensity=n(7);hemi.color.copy(skyU.top.value).lerp(cA.set('#fff'),mix(.6,.12,n(8)));night=skyU.night.value=n(8);
  winLit.color.set('#4c6f8c').lerp(cA.set('#ffd98c'),clamp(night*1.4,0,1));lampMat.color.set('#e8ecf0').lerp(cA.set('#fff0c4'),night);head.intensity=night*160;
  sea.material.color.set('#2a8fb8').lerp(skyU.hor.value,.35)}

/* ---------- cars ---------- */
const glowTex=label(64,64,x=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.25,'#fff9');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,64,64)});
const under=label(64,128,x=>{x.filter='blur(7px)';x.fillStyle='#000';x.fillRect(12,12,40,104)}),underMat=new T.MeshBasicMaterial({map:under,transparent:true,opacity:.6,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4}),underGeo=new T.PlaneGeometry(2.9,5.6);
function makeCar(i){const col=COLS[i],dark='#1b2230',b=new Build(),g=new T.Group();
  b.box(0,.32,0,1.95,.5,4.3,col,{t:.97,u:.98});b.box(0,.82,.0,1.88,.18,4.2,col,{t:.92,u:.94});
  b.box(0,1,-.35,1.62,.56,2.25,dark,{t:.78,u:.6,sh:-.12,top:col});
  b.box(0,.22,0,2.02,.16,4.36,dark);b.box(0,1.12,-2,1.75,.09,.42,dark);for(const x of[-.7,.7])b.box(x,.95,-1.98,.1,.2,.2,dark);
  for(const x of[-.92,.92])for(const z of[-1.32,1.36]){const n=9;for(let k=0;k<n;k++){const a=k/n*2*PI,c=(k+1)/n*2*PI,q=(e,t)=>[x+e*.14,.36+sin(t)*.36,z+cos(t)*.36];b.quad(q(-1,a),q(1,a),q(1,c),q(-1,c),'#15181f');for(const e of[-1,1]){const A=q(e,a),C=q(e,c),O=[x+e*.14,.36,z];e>0?b.tri(O,C,A,'#cfd6de'):b.tri(O,A,C,'#cfd6de')}}}
  g.add(b.mesh(lit));const l=new Build();for(const x of[-.66,.66]){l.box(x,.6,2.1,.42,.18,.12,'#fffbe6');l.box(x,.68,-2.12,.46,.14,.1,'#ff2a1f')}g.add(l.mesh(flat(),false));
  const tx=label(256,128,(x)=>{x.fillStyle=['#10131a','#10131a','#fff','#10131a','#fff','#fff','#fff','#fff'][i];x.font='900 84px Overpass,Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(HOURS[i],128,70)});
  const num=new T.Mesh(new T.PlaneGeometry(1.2,.6),new T.MeshBasicMaterial({map:tx,transparent:true}));num.rotation.set(-PI/2,0,PI);num.position.set(0,1.575,-.47);g.add(num);
  const ub=new T.Mesh(underGeo,underMat);ub.rotation.x=-PI/2;ub.position.y=.04;g.add(ub);
  g.glow=[-.66,.66].map(x=>{const s=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#fff2c8',blending:T.AdditiveBlending,depthWrite:false,transparent:true}));s.position.set(x,.68,2.3);s.scale.setScalar(1.6);g.add(s);return s});
  scene.add(g);g.visible=false;return g}
const mine=COLS.map((_,i)=>makeCar(i)), past=COLS.slice(0,7).map((_,i)=>makeCar(i));
// Ribbons: the next stretch of road each past self is about to cover.
const RN=26,RT=1.75;const ribs=past.map((_,i)=>{const g=new T.BufferGeometry(),ix=[];for(let k=0;k<RN-1;k++){const a=k*2;ix.push(a,a+1,a+3,a,a+3,a+2)}g.setIndex(ix);const c=new T.Color(COLS[i]),ca=[];for(let k=0;k<RN;k++){const al=.72*(1-(k/(RN-1))**1.6);ca.push(c.r,c.g,c.b,al,c.r,c.g,c.b,al)}
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(RN*6),3).setUsage(T.DynamicDrawUsage));g.setAttribute('color',new T.Float32BufferAttribute(ca,4));const m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2}));m.frustumCulled=false;m.visible=false;scene.add(m);return m});
// sparks and debris
const PN=160,parts=Array.from({length:PN},()=>({l:0,x:0,y:-99,z:0,a:0,b:0,c:0})),pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(new Float32Array(PN*3),3));pg.setAttribute('color',new T.BufferAttribute(new Float32Array(PN*3),3));
const pm=new T.Points(pg,new T.PointsMaterial({size:.42,vertexColors:true}));pm.frustumCulled=false;scene.add(pm);let pi=0;
function spark(x,y,z,n,col,v){cA.set(col);for(let i=0;i<n;i++){const p=parts[pi];p.l=.3+Math.random()*.7;p.x=x;p.y=y;p.z=z;p.a=(Math.random()-.5)*v+me.vx*.5;p.b=Math.random()*v*.6;p.c=(Math.random()-.5)*v+me.vz*.5;pg.attributes.color.setXYZ(pi,cA.r,cA.g,cA.b);pi=(pi+1)%PN}pg.attributes.color.needsUpdate=true}

/* ---------- state ---------- */
const me={x:0,z:0,y:0,yaw:0,vx:0,vz:0,s:0,lat:0,rel:0,vf:0,steer:0};
let mode='title',paused=false,dist=0,lap=0,time=0,lapT=0,rec=[],ghosts=[],laps=[],hits=[],misses=0,boost=0,boosting=false,sliding=false,hot=0,inv=0,spin=0,shake=0,freeze=0,wallT=0,tick=0,lastWall=0,trapped=0;
let best=null;try{best=JSON.parse(localStorage.getItem('oncoming-me.best'))}catch{}
const inp={l:0,r:0,slide:0,boost:0,ax:0};
function reset(m){mode=m;dist=-62;lap=0;time=lapT=0;rec=[];ghosts=[];laps=[];hits=[];misses=0;boost=.35;hot=inv=spin=shake=freeze=wallT=tick=trapped=0;boosting=sliding=false;
  const p=at(dist,0);Object.assign(me,{x:p.x,z:p.z,y:p.y,yaw:p.yaw,vx:sin(p.yaw)*30,vz:cos(p.yaw)*30,s:mod(dist),lat:0,rel:0,vf:30,steer:0});px=me.x;pz=me.z;pyaw=me.yaw;camYaw=me.yaw;camY=me.y;lastCount=9;
  for(const g of past)g.visible=false;for(const r of ribs)r.visible=false}
let px=0,pz=0,pyaw=0,camYaw=0,camY=0,lastCount=9;

/* a past self: plays frames backwards, facing the way it now travels */
const frameS=(g,f,o)=>{const n=g.f.length;f=((f%n)+n)%n;const i=floor(f),t=f-i,a=g.f[i],b=g.f[(i+1)%n];let sb=b[0];if(sb<a[0]-L/2)sb+=L;o.s=mod(mix(a[0],sb,t));o.lat=mix(a[1],b[1],t);o.rel=mix(a[2],b[2],t);return o};
function addGhost(i,frames){const n=frames.length;for(let k=1;k<=50&&k<n;k++){const f=frames[n-k],w=1-k/50;f[1]=mix(f[1],frames[0][1],w);f[2]=mix(f[2],frames[0][2],w)}
  const want=SPAWN[i]*L;let at0=0;while(at0<n-1&&frames[at0][0]<want)at0++;
  ghosts.push({i,f:frames,p:at0,s:want,lat:0,rel:0,age:0,ds:null,hit:0})}
const tmp={};
function latOf(g,s){ // where this past self will be when it reaches road position s, and how soon
  for(let t=0;t<=RT*60;t+=3){frameS(g,g.p-t,tmp);const d=wrapS(tmp.s-s);if(d<=1.5&&d>-30)return{lat:tmp.lat,t:t/60}}return null}
const wrapS=d=>{d=mod(d);return d>L/2?d-L:d};

/* ---------- simulation, one fixed step ---------- */
function step(c){
  if(freeze>0){freeze-=DT;return}
  px=me.x;pz=me.z;pyaw=me.yaw;
  const road=at(me.s,0),fx=sin(me.yaw),fz=cos(me.yaw);let vf=me.vx*fx+me.vz*fz,vl=me.vx*-fz+me.vz*fx; // vl: + is right
  const want=clamp(c.steer,-1,1);me.steer+=clamp(want-me.steer,-DT*(want*me.steer<0||!want?11:6.5),DT*(want*me.steer<0||!want?11:6.5));
  sliding=!!c.slide&&vf>12;boosting=!!c.boost&&boost>0&&mode!='done';
  if(boosting)boost=max(0,boost-DT/2.4);
  const top=boosting?60:44;vf+=(vf<top?(boosting?34:15)*(1-(vf/top)**2):-7)*DT;if(sliding)vf-=4*DT*(vf/44);
  const sp=clamp(vf/20,0,1),turn=(sliding?1.75:.8)*sp;
  me.yaw-=me.steer*turn*DT;
  me.yaw+=road.k*vf*DT*.35;                                 // a third of the corner is steered for you
  if(!want)me.yaw-=wrapPi(me.yaw-road.yaw)*1.5*DT;
  let rel=clamp(wrapPi(me.yaw-road.yaw),-1.1,1.1);me.yaw=road.yaw+rel;
  const keep=exp(-(sliding?5:9)*DT),lost=abs(vl)*(1-keep);vl*=keep;vf-=lost*(sliding?.05:.16);
  const f2x=sin(me.yaw),f2z=cos(me.yaw);
  // carry the old velocity through the turn
  const wx=fx*vf-fz*vl,wz=fz*vf+fx*vl;me.vx=wx;me.vz=wz;
  me.x+=me.vx*DT;me.z+=me.vz*DT;
  const pr=project(me.x,me.z,me.s);let ds=wrapS(pr.s-me.s);me.s=pr.s;me.lat=pr.lat;dist+=ds;
  // walls
  const r=at(me.s,0);wallT=max(0,wallT-DT);
  if(abs(me.lat)>LIM){const e=Math.sign(me.lat),over=abs(me.lat)-LIM;me.x-=r.nx*e*over;me.z-=r.nz*e*over;me.lat=e*LIM;const out=(me.vx*r.nx+me.vz*r.nz)*e;
    if(out>0){me.vx-=r.nx*e*out*1.25;me.vz-=r.nz*e*out*1.25;if(out>5){shake=max(shake,min(.6,out*.04));sfx.scrape(min(1,out/14))}}
    const v=hypot(me.vx,me.vz),k=max(.2,1-DT*(v>18?1.5:0));me.vx*=k;me.vz*=k;me.yaw-=wrapPi(me.yaw-r.yaw)*6*DT;wallT=.12;if(tick%6==0&&v>10)spark(me.x+r.nx*e,r.y+.6,me.z+r.nz*e,2,'#ffd37a',9)}
  me.y=r.y;me.vf=me.vx*f2x+me.vz*f2z;me.rel=wrapPi(me.yaw-r.yaw);
  inv=max(0,inv-DT);spin=max(0,spin-DT);shake=max(0,shake-DT*1.6);tick++;
  if(sliding&&abs(vl)>4)boost=min(1,boost+DT*.2);
  // past selves
  let onLine=false;
  for(const g of ghosts){g.p-=60*DT;g.age+=DT;frameS(g,g.p,g);const ds2=wrapS(g.s-me.s),dl=abs(g.lat-me.lat);
    if(mode!='done'){
      if(g.age>.5&&!inv&&abs(ds2)<4.1&&dl<1.85){crash(g);g.hit=1}
      if(g.ds!==null&&g.ds>0&&ds2<=0&&g.ds<20){const side=Math.sign(g.lat-me.lat)||1;sfx.pass(side,clamp(1-(dl-1.8)/8,0,1));if(!g.hit&&!inv&&dl<4.2){const q=clamp((4.2-dl)/2.35,0,1);boost=min(1,boost+.12+.2*q);misses++;g.near=q;if(q>.55)say('Close one!','',.7)}g.hit=0}
      if(!inv&&ds2>0&&ds2<170&&tick%2==0){const q=latOf(g,me.s);if(q&&abs(q.lat-me.lat)<1.5){onLine=true;if(q.t<.75&&!g.honk){g.honk=1;sfx.honk(g.i)}}}
      if(ds2<0)g.honk=0}
    g.ds=ds2}
  if(tick%2==0)hot=onLine?min(1,hot+DT*12):max(0,hot-DT*6);
  if(hot>.3)boost=min(1,boost+DT*.42);
  // laps
  if(mode=='done')return;
  if(dist>=0){time+=DT;lapT+=DT;if(tick%2==0)rec.push([mod(dist-lap*L),me.lat,me.rel]);
    if(dist>=(lap+1)*L)endLap()}
}
function crash(g){hits.push(g.i);const r=at(me.s,0),e=Math.sign(me.lat-g.lat)||(me.lat>0?-1:1);me.vx=me.vx*.28+r.nx*e*7;me.vz=me.vz*.28+r.nz*e*7;boost*=.5;inv=1.5;spin=.9;shake=1;freeze=mode=='race'?.07:0;
  spark(me.x,me.y+.8,me.z,34,COLS[lap],24);spark(me.x,me.y+.8,me.z,34,COLS[g.i],24);sfx.crash();if(mode=='race')navigator.vibrate?.(80);say('Hit by yourself',`${HOURS[g.i]} you was here first`,1.5)}
function endLap(){laps.push(lapT);const f=rec,i=lap;rec=[];
  const ref=best?.laps?.slice(0,lap+1).reduce((a,b)=>a+b,0);delta=ref?time-ref:null;lapT=0;lap++;
  if(lap>=LAPS){lap=LAPS-1;finish();return}
  addGhost(i,f);sfx.lap(lap);hudLaps();
  if(mode=='race')say(`${HOURS[lap]}, lap ${lap+1}`,lap==1?'Here comes the lap you just drove. Follow its stripe to charge boost, then swerve!':lap==LAPS-1?'Last one. All seven of you are out there.':delta!=null?`${delta<0?'':'+'}${delta.toFixed(1)} s against your best`:'',lap==1?4:2)}
let delta=null;

/* autopilot: title screen, victory lap and test runs */
const pilot={lat:0,t:0};
function auto(skill=1){ // skill 0 ignores traffic, 1 dodges
  if((pilot.t-=DT)<=0){pilot.t=.1;let bestC=1e9,b=0;for(let l=-6;l<=6;l+=1){let c=abs(l-pilot.lat)*.25+abs(l)*.1;const k=at(me.s+25,0).k;c+=abs(l-clamp(-k*260,-4,4))*.35;if(skill)for(const g of ghosts){const d=wrapS(g.s-me.s);if(d<-3||d>200)continue;const f=frameS(g,g.p-d/90*60,{});if(abs(f.lat-l)<2.6)c+=40/(1+d/60);const n=abs(g.lat-me.lat);}if(c<bestC){bestC=c;b=l}}pilot.lat=b}
  const k=at(me.s+me.vf*.15,0).k,going=wrapPi(atan2(me.vx,me.vz)-at(me.s,0).yaw),need=-k*me.vf*.65;
  const st=(going-clamp((me.lat-pilot.lat)*.09,-.3,.3))*5+need/.8;
  return{steer:clamp(st,-1,1),slide:abs(need)>.8,boost:(boost>.5||boosting)&&abs(at(me.s+30,0).k)<.02&&abs(k)<.02}}

/* ---------- sound ---------- */
let ac,out,mus,eng,noiseBuf,muted=false;try{muted=localStorage.getItem('oncoming-me.mute')=='1'}catch{}
const sfx={
  start(){if(ac){ac.resume?.();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();out=ac.createGain();out.gain.value=muted?0:.8;const cp=ac.createDynamicsCompressor();out.connect(cp).connect(ac.destination);mus=ac.createGain();mus.gain.value=.34;mus.connect(out);
    noiseBuf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    const o1=ac.createOscillator(),o2=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();o1.type='sawtooth';o2.type='square';f.type='lowpass';g.gain.value=0;o1.connect(f);o2.connect(f);f.connect(g).connect(out);o1.start();o2.start();
    const n=ac.createBufferSource(),nf=ac.createBiquadFilter(),ng=ac.createGain();n.buffer=noiseBuf;n.loop=true;nf.type='bandpass';nf.Q.value=.8;ng.gain.value=0;n.connect(nf).connect(ng).connect(out);n.start();eng={o1,o2,f,g,nf,ng};nextT=ac.currentTime+.1;beat=0},
  noise(t,len,freq,vol,type='bandpass',pan=0,to=freq,dst=out){const n=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();n.buffer=noiseBuf;n.loop=true;f.type=type;f.frequency.setValueAtTime(freq,t);f.frequency.exponentialRampToValueAtTime(to,t+len);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);let e=n.connect(f).connect(g);if(pan&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=pan;e=e.connect(p)}e.connect(dst);n.start(t,Math.random()*.5);n.stop(t+len+.02)},
  tone(t,f,len,vol,type='triangle',dst=out,to=f,pan=0){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+len);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+len);let e=o.connect(g);if(pan&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=pan;e=e.connect(p)}e.connect(dst);o.start(t);o.stop(t+len+.02)},
  on:()=>ac&&mode!='title',
  pass(side,q){if(!this.on())return;const t=ac.currentTime;this.noise(t,.45,1900,.12+.4*q,'bandpass',side*.7,260);this.tone(t,190,.35,.05+.1*q,'sawtooth',out,95,side*.7)},
  honk(i){if(!this.on())return;const t=ac.currentTime,f=330*2**([0,2,3,5,7,8,10][i]/12);this.tone(t,f,.4,.07,'square',out,f*.97);this.tone(t,f*1.26,.4,.07,'square',out,f*1.22)},
  scrape(q){if(!this.on())return;this.noise(ac.currentTime,.22,900,.25*q+.05,'bandpass',0,400)},
  crash(){if(!this.on())return;const t=ac.currentTime;this.noise(t,.7,2600,.8,'lowpass',0,120);this.tone(t,140,.4,.6,'sine',out,38);for(let i=0;i<4;i++)this.tone(t+.06+i*.07,900+Math.random()*1600,.12,.06,'square')},
  lap(n){if(!this.on())return;const t=ac.currentTime;[0,4,7,12].forEach((s,i)=>this.tone(t+i*.07,523*2**(s/12),.35,.14))},
  beep(hi){if(!this.on())return;this.tone(ac.currentTime,hi?880:440,hi?.5:.16,.22,'square')}};
// Music: every past self on the road adds one more part to the loop.
let nextT=0,beat=0;const CH=[[45,52,57,60],[41,48,53,57],[48,55,60,64],[43,50,55,59]],hz=m=>440*2**((m-69)/12);
function music(){if(!ac||ac.state!='running')return;if(nextT<ac.currentTime-.5)nextT=ac.currentTime+.05;while(nextT<ac.currentTime+.15){const t=nextT,b=beat%64,c=CH[floor(b/16)],q=b%16,n=mode=='race'||mode=='done'?lap+1:0;
  if(!paused&&n){
   if(q%4==0){sfx.tone(t,120,.18,.75,'sine',mus,42)}
   if([0,3,6,10,12,14].includes(q))sfx.tone(t,hz(c[0]-12+(q==14?12:0)),.2,.42,'sawtooth',mus);
   if(n>1&&q%2==0)sfx.noise(t,q%4==2?.09:.03,8500,.2,'highpass',0,8500,mus);
   if(n>2&&q%8==4)sfx.noise(t,.16,1800,.5,'bandpass',0,1300,mus);
   if(n>3&&(q==0||q==6))for(const m of c.slice(1))sfx.tone(t,hz(m+12),.5,.1,'sawtooth',mus);
   if(n>4)sfx.tone(t,hz(c[1+[0,1,2,1,2,0,1,2][q%8]]+24),.12,.12,'square',mus);
   if(n>5){const m=[76,0,0,74,0,0,72,0,69,0,0,0,72,0,74,0,72,0,0,69,0,0,65,0,69,0,0,0,0,0,0,0,76,0,0,79,0,0,76,0,72,0,0,0,74,0,76,0,74,0,0,71,0,0,67,0,71,0,74,0,0,0,0,0][b];if(m)sfx.tone(t,hz(m),.34,.24,'triangle',mus)}
   if(n>6&&q%4!=0)sfx.noise(t,.025,5200,.14,'bandpass',.4,5200,mus);
   if(n>7&&q%4==2)sfx.tone(t,hz(c[3]+24),.3,.12,'sawtooth',mus)}
  beat++;nextT+=60/126/4}}
function engine(){if(!eng)return;const t=ac.currentTime,on=!paused&&mode!='title',v=max(0,me.vf),g=min(3,floor(v/13)),r=clamp((v-g*13)/17,0,1),f=52+r*62+g*9+(boosting?22:0);eng.o1.frequency.setTargetAtTime(f,t,.03);eng.o2.frequency.setTargetAtTime(f*.5,t,.03);eng.f.frequency.setTargetAtTime(280+v*13+(boosting?900:0),t,.05);eng.g.gain.setTargetAtTime(on?.1:0,t,.05);
  const sl=sliding||wallT>0;eng.nf.frequency.setTargetAtTime(sl?1500:500+v*12,t,.05);eng.ng.gain.setTargetAtTime(on?(sl?.13:.0009*v+(boosting?.08:0)):0,t,.04)}
function setMute(m){muted=m;if(out)out.gain.setTargetAtTime(m?0:.8,ac.currentTime,.02);$('bmute').textContent=m?'Unmute':'Mute';$('bmute').setAttribute('aria-label',m?'Unmute sound':'Mute sound');try{localStorage.setItem('oncoming-me.mute',m?'1':'0')}catch{}}

/* ---------- HUD and flow ---------- */
const fmt=t=>`${floor(t/60)}:${(floor(t%60*10)/10).toFixed(1).padStart(4,'0')}`;
let sayT=0;function say(a,b,t){if(mode!='race')return;const e=$('say');if(sayT>.6&&t<1)return;e.textContent=a;if(b){const s=document.createElement('small');s.textContent=b;e.append(s)}e.className='on';sayT=t}
function hudLaps(){$('laps').innerHTML=COLS.map((c,i)=>`<i class="${i<lap?'on':i==lap?'on now':''}" ${i<=lap?`style="background:${c}"`:''}></i>`).join('')}
const show=(id,v)=>$(id).hidden=!v;
function drive(){sfx.start();document.activeElement?.blur?.();reset('race');paused=false;delta=null;inp.l=inp.r=inp.slide=inp.boost=inp.ax=0;sayT=0;$('say').className='';show('title',0);show('end',0);show('pause',0);show('hud',1);show('pad',1);show('acts',1);hudLaps()}
function medal(t){return MEDALS.find(m=>t<=m[0])}
function finish(){if(mode!='race'){reset('title');return}mode='done';endAt=performance.now()+900;const was=best?.total,m=medal(time),next=[...MEDALS].reverse().find(q=>time>q[0]);const isBest=!was||time<was;
  if(isBest){best={total:time,laps:[...laps]};try{localStorage.setItem('oncoming-me.best',JSON.stringify(best))}catch{}}
  $('verdict').textContent=m?`${m[1]} finish`:'You got home';$('total').textContent=fmt(time);
  const cnt=hits.reduce((o,i)=>(o[i]=(o[i]||0)+1,o),{}),worst=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0];
  $('note').textContent=[isBest&&was?`New best, ${(was-time).toFixed(1)} s quicker.`:was&&!isBest?`Your best is ${fmt(was)}.`:'',hits.length?`You hit yourself ${hits.length==1?'once':hits.length+' times'}. Worst offender: ${HOURS[worst[0]]} you.`:'You never hit yourself once.',m?.[1]=='Gold'?'':`${(next||MEDALS.find(q=>q[1]=='Gold'))[1]=='Gold'||!next?'Gold':next[1]} is ${fmt((next||MEDALS[0])[0])}.`].filter(Boolean).join(' ');
  const lo=min(...laps)*.7,hi=max(...laps);$('bars').innerHTML=laps.map((t,i)=>`<div><span>${HOURS[i]}</span><i style="background:${COLS[i]};width:${(t-lo)/(hi-lo)*100}%"></i><span>${t.toFixed(1)} s</span></div>`).join('');
  show('hud',0);show('pad',0);show('acts',0);show('end',1);sfx.lap(8)}
let endAt=0;const again=()=>{if(performance.now()>endAt)drive()};
function pause(v){if(mode!='race'||paused==v)return;paused=v;show('pause',v);if(v)$('resume').focus();else{document.activeElement?.blur?.();sfx.start();inp.l=inp.r=inp.slide=inp.boost=inp.ax=0}}
function bestLine(){$('best').textContent=best?.total?`Your best: ${fmt(best.total)}`:`Gold: ${fmt(MEDALS[0][0])}`}
$('go').onclick=drive;$('again').onclick=again;$('resume').onclick=()=>pause(false);$('restart').onclick=drive;$('bpause').onclick=()=>pause(true);$('bmute').onclick=e=>{setMute(!muted);e.currentTarget.blur()};
const KEY={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowDown:'slide',KeyS:'slide',ShiftLeft:'slide',ShiftRight:'slide',Space:'boost'};
addEventListener('keydown',e=>{const k=KEY[e.code];if(mode=='race'&&!paused&&(k||e.code=='ArrowUp')){e.preventDefault();if(k)inp[k]=1}if(e.repeat)return;
  if(e.code=='KeyR'&&mode!='title'&&!e.ctrlKey&&!e.metaKey)mode=='done'?again():drive();else if(e.code=='KeyM')setMute(!muted);else if(e.code=='KeyP'||e.code=='Escape')pause(!paused);else if(e.code=='Enter'&&e.target==document.body)mode=='title'?drive():mode=='done'&&again()});
addEventListener('keyup',e=>{const k=KEY[e.code];if(k)inp[k]=0});
addEventListener('blur',()=>{inp.l=inp.r=inp.slide=inp.boost=0;pause(true)});document.addEventListener('visibilitychange',()=>{if(document.hidden){pause(true);ac?.suspend()}else ac?.resume()});
const touchOn=()=>document.body.classList.add('touch');if(phone)touchOn();addEventListener('pointerdown',e=>{if(e.pointerType=='touch')touchOn()},true);
addEventListener('contextmenu',e=>e.preventDefault());
{const pad=$('pad'),mv=e=>{const r=pad.getBoundingClientRect();inp.ax=clamp((e.clientX-r.left-r.width/2)/(r.width*.3),-1,1);if(abs(inp.ax)<.12)inp.ax=0};
 pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);pad.classList.add('dn');mv(e)};pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))mv(e)};pad.onpointerup=pad.onpointercancel=()=>{inp.ax=0;pad.classList.remove('dn')};
 for(const[id,k]of[['ts','slide'],['tb','boost']]){const b=$(id);b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);inp[k]=1;b.classList.add('dn')};b.onpointerup=b.onpointercancel=()=>{inp[k]=0;b.classList.remove('dn')}}}
let gpA=0,gpS=0;function control(){let st=inp.r-inp.l||inp.ax,sl=inp.slide,bo=inp.boost;const g=[...(navigator.getGamepads?.()||[])].find(Boolean);
  if(g){const a=g.axes[0]||0;if(abs(a)>.15)st=a;if(g.buttons[14]?.pressed)st=-1;if(g.buttons[15]?.pressed)st=1;sl||=g.buttons[1]?.pressed||g.buttons[6]?.pressed;bo||=g.buttons[0]?.pressed||g.buttons[7]?.pressed}return{steer:st,slide:sl,boost:bo}}
function padButtons(){const g=[...(navigator.getGamepads?.()||[])].find(Boolean);if(!g)return;const a=g.buttons[0]?.pressed,s=g.buttons[9]?.pressed;if(a&&!gpA){if(mode=='title')drive();else if(mode=='done')again()}if(s&&!gpS)pause(!paused);gpA=a;gpS=s}

/* ---------- drawing ---------- */
let W=0,H=0;function size(){W=innerWidth||1;H=innerHeight||1;ren.setPixelRatio(min(devicePixelRatio||1,phone?1.5:2)*scale);ren.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}
let scale=1,slow=0;addEventListener('resize',size);size();
const o1={},look=new T.Vector3();let fov=62,orbit=0;
function draw(a,dt){
  const x=mix(px,me.x,a),z=mix(pz,me.z,a),yaw=pyaw+wrapPi(me.yaw-pyaw)*a,vlat=wrapPi(atan2(me.vx,me.vz)-yaw);
  setHour(6+16*clamp((mode=='title'?dist+L*.55:dist)/(L*LAPS),0,1));
  mine.forEach((m,i)=>m.visible=i==lap);const c=mine[lap];c.position.set(x,me.y+.03,z);
  const pitch=atan2(at(me.s+2,0,o1).y-me.y,2);c.rotation.set(0,yaw+(spin>0?(1-(1-spin/.9)**2-0)*-2*PI:0)+(sliding?-me.steer*.22:0),0,'YXZ');c.rotation.x=-pitch-(boosting?.03:0);c.rotation.z=me.steer*.045*clamp(me.vf/40,0,1);if(inv>0&&spin<=0)c.visible=floor(inv*14)%2==0||calm;
  for(const s of c.glow){s.material.opacity=night*.3;s.visible=night>.05}
  for(const g of ghosts){const m=past[g.i],q=at(g.s,g.lat,o1),pt=atan2(at(g.s+2,0,{}).y-q.y,2);m.visible=true;m.position.set(q.x,q.y+.03,q.z);m.rotation.set(pt,q.yaw+g.rel+PI,0,'YXZ');m.scale.setScalar(clamp(g.age*2.5,.01,1));
    const op=mix(.25,.95,night);for(const s of m.glow){s.material.opacity=op;s.scale.setScalar(mix(1,3,night))}
    const r=ribs[g.i];r.visible=true;const p=r.geometry.attributes.position;for(let k=0;k<RN;k++){frameS(g,g.p-2-k/(RN-1)*RT*60,tmp);for(let e=0;e<2;e++){const w=at(tmp.s,tmp.lat+(e?.95:-.95),o1);p.setXYZ(k*2+e,w.x,w.y+.05,w.z)}}p.needsUpdate=true}
  // particles
  const pp=pg.attributes.position;parts.forEach((p,i)=>{if(p.l>0&&!paused){p.l-=dt;p.b-=22*dt;p.x+=p.a*dt;p.y+=p.b*dt;p.z+=p.c*dt;if(p.y<me.y+.1){p.y=me.y+.1;p.b*=-.4}if(p.l<=0)p.y=-99}pp.setXYZ(i,p.x,p.y,p.z)});pp.needsUpdate=true;
  // camera
  const tall=clamp(H/W,.5,2.2),ahead=at(me.s+18,0,o1);let ty=yaw+vlat*.45+wrapPi(ahead.yaw-yaw)*.3;if(spin>0)ty=ahead.yaw;camYaw+=wrapPi(ty-camYaw)*(1-exp(-dt*9));camY+=(me.y-camY)*(1-exp(-dt*10));
  let back=9.6,up=5+(tall>1?1:0),cy=camYaw;if(mode=='done'){orbit+=dt*.35;cy+=PI*.8+sin(orbit)*.7;back=10;up=2.6}else if(mode=='title'){orbit+=dt*.2;cy+=sin(orbit)*.25;back=10;up=4.6}else orbit=0;
  const sh=calm?0:shake*shake*.55,j=()=>(Math.random()-.5)*sh;
  let cx=x-sin(cy)*back,cz=z-cos(cy)*back;const cp=project(cx,cz,me.s-(mode=='done'?0:back));if(abs(cp.lat)>7.2){const r=at(cp.s,Math.sign(cp.lat)*7.2,o1);cx=r.x;cz=r.z}
  cam.position.set(cx+j(),camY+up+j(),cz+j());const shift=(mode!='race'&&W>H)?(mode=='title'?4:5):0;look.set(x+sin(cy)*9+cos(cy)*shift,camY+1.2+(H>W&&mode!='race'?-3:0),z+cos(cy)*9-sin(cy)*shift);cam.lookAt(look);
  const f=clamp(54+tall*13,58,80)+(calm?0:clamp((me.vf-40)*.75,0,14));fov+=(f-fov)*(1-exp(-dt*5));if(abs(cam.fov-fov)>.02){cam.fov=fov;cam.updateProjectionMatrix()}
  dome.position.copy(cam.position);sun.target.position.set(x+sin(yaw)*35,me.y,z+cos(yaw)*35);sun.position.copy(sun.target.position).addScaledVector(sunDir,200);head.position.set(x+sin(yaw)*1.5,me.y+1.4,z+cos(yaw)*1.5);head.target.position.set(x+sin(yaw)*30,me.y,z+cos(yaw)*30);
  ren.render(scene,cam);
  if(mode=='race'){$('time').textContent=fmt(time);$('hour').textContent=`${HOURS[lap]}, lap ${lap+1} of ${LAPS}`;$('speed').firstChild.data=`${Math.round(max(0,me.vf)*4.6)} `;$('fill').style.transform=`scaleX(${boost})`;$('meter').className=hot>.3?'hot':'';
    const n=dist<0?Math.ceil(-dist/20.7):0;if(n!=lastCount){$('count').textContent=n&&n<4?n:'';if(n<4&&lastCount!=9||n==3){sfx.beep(!n);if(!n)say('Go!','Drive a lap. Remember where you drove it.',2.4)}lastCount=n}if(dist<-61.9)$('count').textContent='';
    if(!paused&&(sayT-=dt)<=0)$('say').className=''}}

/* ---------- loop ---------- */
let last=0,acc=0;function frame(now){requestAnimationFrame(frame);let dt=min(.1,(now-last)/1000);last=now;padButtons();
  if(!paused&&!frame.hold){acc+=dt;let n=0;while(acc>=DT&&n++<14){step(mode=='race'?control():auto());acc-=DT}if(n>=14)acc=0}
  if(!document.hidden){slow+=((dt>.026?1:0)-slow)*.02;if(slow>.7&&scale>.55){scale-=.15;slow=.2;size()}}
  music();engine();draw(paused||frame.hold?1:acc/DT,dt)}
reset('title');dist=0;
// Give the title screen a road that is already busy.
{const p=at(0,0);Object.assign(me,{x:p.x,z:p.z,s:0,yaw:p.yaw});px=me.x;pz=me.z;for(let i=0;i<L*3/44/DT*1.3&&lap<3;i++)step(auto())}
setMute(muted);bestLine();requestAnimationFrame(t=>{last=t;frame(t)});
if(location.hash=='#test')window.G={me,step,auto,reset,drive,control,inp,frame,get s(){return{mode,paused,dist,lap,time,laps,hits,misses,boost,hot,L,ghosts,muted,vf:me.vf,lat:me.lat,scale,best}},mode:m=>mode=m,R};
}
