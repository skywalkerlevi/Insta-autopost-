// Oncoming Me: track, handling, rules, sound and HUD. The scene itself is built in world.js.
// Units: metres, seconds. The track is a list of 1 m samples; cars are placed by (s, lat):
// s = distance along the lap, lat = metres right of the centre line.
{
const T=THREE, $=i=>document.getElementById(i), {PI,sin,cos,abs,min,max,hypot,floor,atan2,exp}=Math;
const clamp=(v,a,b)=>v<a?a:v>b?b:v, mix=(a,b,t)=>a+(b-a)*t, wrapPi=a=>atan2(sin(a),cos(a));
const LAPS=8, DT=1/120, HALF=8, LIM=6.9;
const HOURS=['6 am','8 am','10 am','noon','2 pm','4 pm','6 pm','8 pm'];
const COLS=['#e0637b','#f0b429','#3b9be0','#eef1f2','#2aa577','#f0702a','#d8327c','#8a6be8'];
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

/* ---------- renderer ---------- */
const phone=matchMedia('(pointer:coarse)').matches;
const ren=new T.WebGLRenderer({canvas:$('c'),antialias:phone,powerPreference:'high-performance'});
ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFShadowMap;
const scene=new T.Scene(), cam=new T.PerspectiveCamera(62,1,.3,9000);
const world=buildWorld({ren,scene,cam,R,N,HALF,at,nearTrack,phone,rnd});
const label=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;const go=()=>{x.clearRect(0,0,w,h);draw(x,w,h);t.needsUpdate=true};go();document.fonts?.load('900 40px Overpass').then(go,()=>{});return t};
{ // gantry sign and corner chevrons
  const s=label(1024,256,(x,w,h)=>{x.fillStyle='#0a4a9e';x.fillRect(0,0,w,h);x.strokeStyle='#fff';x.lineWidth=12;x.strokeRect(16,16,w-32,h-32);x.fillStyle='#fff';x.font='900 118px Overpass,Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('You are here',w/2,h/2+8)});
  const m=new T.Mesh(new T.PlaneGeometry(11,2.75),new T.MeshStandardMaterial({map:s,roughness:.45,emissive:'#fff',emissiveMap:s,emissiveIntensity:.05}));const o=R[4];m.castShadow=true;m.position.set(o.x-o.tx*.5,o.y+8.6,o.z-o.tz*.5);m.rotation.y=o.yaw+PI;scene.add(m);
  const ch=label(256,256,(x)=>{x.fillStyle='#0a4a9e';x.fillRect(0,0,256,256);x.strokeStyle='#fff';x.lineWidth=46;x.beginPath();x.moveTo(80,20);x.lineTo(180,128);x.lineTo(80,236);x.stroke()});
  const cm=new T.MeshStandardMaterial({map:ch,roughness:.45,emissive:'#fff',emissiveMap:ch,emissiveIntensity:.05}),pg=new T.PlaneGeometry(1.5,1.5);
  let last=-99;for(let i=0;i<N;i++)if(abs(R[i].k)>.018&&i-last>13){last=i;const r=R[i],right=r.k<0,e=right?-1:1,p=new T.Mesh(pg,cm);p.position.set(r.x+r.nx*e*(HALF+.8),r.y+2.15,r.z+r.nz*e*(HALF+.8));p.rotation.y=r.yaw+PI+(right?.5:-.5)*1;if(!right)p.rotation.z=PI;scene.add(p)}
}

/* ---------- cars ---------- */
const mine=COLS.map((_,i)=>world.makeCar(i,true)), past=COLS.slice(0,7).map((_,i)=>world.makeCar(i));
// Ribbons: the next stretch of road each past self is about to cover.
const RN=26,RT=1.75;const ribs=past.map((_,i)=>{const g=new T.BufferGeometry(),ix=[];for(let k=0;k<RN-1;k++)for(let e=0;e<3;e++){const a=k*4+e;ix.push(a,a+1,a+5,a,a+5,a+4)}g.setIndex(ix);const c=new T.Color(COLS[i]),ca=[];for(let k=0;k<RN;k++){const al=.5*(1-(k/(RN-1))**1.6);for(const v of[0,al,al,0])ca.push(c.r,c.g,c.b,v)}
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(RN*12),3).setUsage(T.DynamicDrawUsage));g.setAttribute('color',new T.Float32BufferAttribute(ca,4));const m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2}));m.renderOrder=3;m.frustumCulled=false;m.visible=false;scene.add(m);return m});const RW=[-1.05,-.72,.72,1.05];
// sparks and debris
const cA=new T.Color();
const PN=160,parts=Array.from({length:PN},()=>({l:0,x:0,y:-99,z:0,a:0,b:0,c:0})),pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(new Float32Array(PN*3),3));pg.setAttribute('color',new T.BufferAttribute(new Float32Array(PN*3),3));
const pm=new T.Points(pg,new T.PointsMaterial({size:.2,map:world.glowT,transparent:true,depthWrite:false,vertexColors:true}));pm.frustumCulled=false;scene.add(pm);let pi=0;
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
  spark(me.x,me.y+.7,me.z,45,'#ffb45e',26);spark(me.x,me.y+.8,me.z,35,'#aab4ba',18);sfx.crash();if(mode=='race')navigator.vibrate?.(80);say('Hit by yourself',`The ${HOURS[g.i]} you got there first`,1.5)}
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
let W=0,H=0;function size(){W=innerWidth||1;H=innerHeight||1;ren.setPixelRatio(min(devicePixelRatio||1,phone?1.5:2)*scale);ren.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();world.size(W,H)}
let scale=1,slow=0;addEventListener('resize',size);size();
const o1={},look=new T.Vector3();let fov=62,orbit=0;
let rolled=0;function draw(a,dt,now){
  const x=mix(px,me.x,a),z=mix(pz,me.z,a),yaw=pyaw+wrapPi(me.yaw-pyaw)*a,vlat=wrapPi(atan2(me.vx,me.vz)-yaw);
  world.setHour(6+16*clamp((mode=='title'?dist+L*.55:dist)/(L*LAPS),0,1));
  const lit=world.S.on;mine.forEach((m,i)=>m.visible=i==lap);const c=mine[lap];c.position.set(x,me.y,z);if(!paused)rolled+=me.vf*dt;c.roll(rolled,-me.steer*.3);
  const pitch=atan2(at(me.s+2,0,o1).y-me.y,2);c.rotation.set(0,yaw+(spin>0?(1-(1-spin/.9)**2-0)*-2*PI:0)+(sliding?-me.steer*.22:0),0,'YXZ');c.rotation.x=-pitch;c.body.rotation.z=me.steer*.035*clamp(me.vf/40,0,1);c.body.rotation.x=(sliding?.012:0)-(boosting?.014:0);if(inv>0&&spin<=0)c.visible=floor(inv*14)%2==0||calm;
  for(const s of c.glow)s.visible=false;c.brake.emissiveIntensity=sliding||wallT>0?6:mix(.5,1.6,lit);
  for(const g of ghosts){const m=past[g.i],q=at(g.s,g.lat,o1),pt=atan2(at(g.s+2,0,{}).y-q.y,2);m.visible=true;m.position.set(q.x,q.y,q.z);m.roll(-g.s);m.rotation.set(pt,q.yaw+g.rel+PI,0,'YXZ');m.scale.setScalar(clamp(g.age*2.5,.01,1));
    const far=clamp(hypot(q.x-x,q.z-z)/90,.25,1);for(const s of m.glow){s.material.opacity=mix(.3,.75,lit)*far;s.scale.setScalar(mix(.9,3.4,lit)*(.45+far))}m.brake.emissiveIntensity=mix(.4,1.6,lit);
    const r=ribs[g.i];r.visible=true;r.material.color.setScalar(mix(1,.26,lit));const p=r.geometry.attributes.position;for(let k=0;k<RN;k++){frameS(g,g.p-2-k/(RN-1)*RT*60,tmp);for(let e=0;e<4;e++){const w=at(tmp.s,tmp.lat+RW[e],o1);p.setXYZ(k*4+e,w.x,w.y+.05,w.z)}}p.needsUpdate=true}
  // particles
  const pp=pg.attributes.position;parts.forEach((p,i)=>{if(p.l>0&&!paused){p.l-=dt;p.b-=22*dt;p.x+=p.a*dt;p.y+=p.b*dt;p.z+=p.c*dt;if(p.y<me.y+.1){p.y=me.y+.1;p.b*=-.4}if(p.l<=0)p.y=-99}pp.setXYZ(i,p.x,p.y,p.z)});pp.needsUpdate=true;
  // camera
  const tall=clamp(H/W,.5,2.2),ahead=at(me.s+18,0,o1);let ty=yaw+vlat*.45+wrapPi(ahead.yaw-yaw)*.3;if(spin>0)ty=ahead.yaw;camYaw+=wrapPi(ty-camYaw)*(1-exp(-dt*9));camY+=(me.y-camY)*(1-exp(-dt*10));
  let back=9.6,up=5+(tall>1?1:0),cy=camYaw;if(mode=='done'){orbit+=dt*.35;cy+=PI*.8+sin(orbit)*.7;back=10;up=2.6}else if(mode=='title'){orbit+=dt*.2;cy+=sin(orbit)*.25;back=10;up=4.6}else orbit=0;
  const sh=calm?0:shake*shake*.55,j=()=>(Math.random()-.5)*sh;
  let cx=x-sin(cy)*back,cz=z-cos(cy)*back;const cp=project(cx,cz,me.s-(mode=='done'?0:back));if(abs(cp.lat)>7.2){const r=at(cp.s,Math.sign(cp.lat)*7.2,o1);cx=r.x;cz=r.z}
  cam.position.set(cx+j(),camY+up+j(),cz+j());const shift=(mode!='race'&&W>H)?(mode=='title'?4:5):0;look.set(x+sin(cy)*9+cos(cy)*shift,camY+1.2+(H>W&&mode!='race'?-3:0),z+cos(cy)*9-sin(cy)*shift);cam.lookAt(look);if(window.G?.view){cam.position.set(...G.view[0]);cam.lookAt(...G.view[1])}
  const f=clamp(54+tall*13,58,80)+(calm?0:clamp((me.vf-40)*.75,0,14));fov+=(f-fov)*(1-exp(-dt*5));if(abs(cam.fov-fov)>.02){cam.fov=fov;cam.updateProjectionMatrix()}
  world.follow(x,me.y,z,yaw,now/1000);world.render(calm?0:clamp((me.vf-26)/36,0,1)*.022+(boosting?.022:0),now/1000);
  if(mode=='race'){$('time').textContent=fmt(time);$('hour').textContent=`${HOURS[lap]}, lap ${lap+1} of ${LAPS}`;$('speed').firstChild.data=`${Math.round(max(0,me.vf)*4.6)} `;$('fill').style.transform=`scaleX(${boost})`;$('meter').className=hot>.3?'hot':'';
    const n=dist<0?Math.ceil(-dist/20.7):0;if(n!=lastCount){$('count').textContent=n&&n<4?n:'';if(n<4&&lastCount!=9||n==3){sfx.beep(!n);if(!n)say('Go!','Drive a lap. Remember where you drove it.',2.4)}lastCount=n}if(dist<-61.9)$('count').textContent='';
    if(!paused&&(sayT-=dt)<=0)$('say').className=''}}

/* ---------- loop ---------- */
let last=0,acc=0;function frame(now){requestAnimationFrame(frame);let dt=min(.1,(now-last)/1000);last=now;padButtons();
  if(!paused&&!frame.hold){acc+=dt;let n=0;while(acc>=DT&&n++<14){step(mode=='race'?control():auto());acc-=DT}if(n>=14)acc=0}
  if(!document.hidden){slow+=((dt>.026?1:0)-slow)*.02;if(slow>.7&&scale>.55){scale-=.15;slow=.2;size()}}
  music();engine();draw(paused||frame.hold?1:acc/DT,dt,now)}
reset('title');dist=0;
// Give the title screen a road that is already busy.
{const p=at(0,0);Object.assign(me,{x:p.x,z:p.z,s:0,yaw:p.yaw});px=me.x;pz=me.z;for(let i=0;i<L*3/44/DT*1.3&&lap<3;i++)step(auto())}
setMute(muted);bestLine();world.ready.then(()=>{$('go').disabled=false;$('go').textContent='Drive';requestAnimationFrame(t=>{last=t;frame(t)})});
if(location.hash=='#test')window.G={ren,scene,world,cam,look:v=>{G.view=v},me,step,auto,reset,drive,control,inp,frame,get s(){return{mode,paused,dist,lap,time,laps,hits,misses,boost,hot,L,ghosts,muted,vf:me.vf,lat:me.lat,scale,best}},mode:m=>mode=m,R};
}
