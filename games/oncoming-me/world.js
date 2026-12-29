// The look of Oncoming Me: road, town, trees, sea, sky, light and car models.
// Nothing here affects handling or rules; game.js owns those.
window.buildWorld=({ren,scene,cam,R,N,HALF,at,nearTrack,phone,rnd})=>{
const T=THREE,A=window.ASSETS,{PI,sin,cos,abs,min,max,hypot,floor,exp,sqrt}=Math;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,smooth=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
const C=h=>{const c=new T.Color(h);return[c.r,c.g,c.b]};

/* ---------- textures and materials ---------- */
const waits=[],loader=new T.TextureLoader();
const tex=(n,srgb)=>{let ok;waits.push(new Promise(r=>ok=r));const t=loader.load(A[n],ok,undefined,ok);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=phone?4:12;if(srgb)t.colorSpace=T.SRGBColorSpace;return t};
const U={lamp:{value:new T.Color(0,0,0)},win:{value:0},time:{value:0}};
// aX carries street-lamp light baked per vertex, or for windows how brightly the room is lit.
const patch=(m,key,frag)=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uLamp:U.lamp,uWin:U.win,uTime:U.time},m.userData.u||{});
  s.vertexShader='attribute float aX;varying float vX;varying vec3 vW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvX=aX;vW=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader='uniform vec3 uLamp;uniform float uWin,uTime;varying float vX;varying vec3 vW;uniform sampler2D tB,tC;\n'+frag(s.fragmentShader)};m.customProgramCacheKey=()=>key;return m};
const LIT='#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vX*uLamp;';
const lampLit=m=>patch(m,'lamp',f=>f.replace('#include <emissivemap_fragment>',LIT));
const std=(o,n=1)=>{const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.9,...o});if(o.normalMap)m.normalScale.setScalar(n);return m};
const M={
  road:patch(std({map:tex('asphalt_c',1),normalMap:tex('asphalt_n'),roughnessMap:tex('asphalt_r'),roughness:1},.8),'road',f=>f.replace('#include <map_fragment>',`#include <map_fragment>
    float mac=texture2D(map,vMapUv*.071).g*3.6+texture2D(map,vMapUv*.23+.4).g*3.;diffuseColor.rgb*=.6+mac*.46;`).replace('#include <emissivemap_fragment>',LIT)),
  concrete:lampLit(std({map:tex('concrete_c',1),normalMap:tex('concrete_n')},.7)),
  plaster:lampLit(std({map:tex('plaster_c',1),normalMap:tex('plaster_n'),roughness:.95},.6)),
  roof:lampLit(std({map:tex('roof_c',1),normalMap:tex('roof_n'),roughness:.85},1.1)),
  paving:lampLit(std({map:tex('paving_c',1),normalMap:tex('paving_n'),roughness:.88},.7)),
  steel:lampLit(std({roughness:.42,metalness:.85})),
  paint:lampLit(std({roughness:.6})),
  shutter:lampLit(std({map:tex('shutter',1),roughness:.65})),
  rail:lampLit(std({map:tex('rail',1),alphaTest:.45,side:T.DoubleSide,roughness:.5,metalness:.4})),
  line:lampLit(std({alphaMap:tex('worn'),transparent:true,depthWrite:false,roughness:.62,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),
  win:patch(std({map:tex('win_c',1),roughnessMap:tex('win_r'),roughness:1,emissiveMap:tex('win_e',1),emissive:'#fff'}),'win',f=>f.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance*=vX*uWin;')),
};
M.shutter.map.wrapS=M.shutter.map.wrapT=T.RepeatWrapping;
const noShadow=new Set(['line','win']);

/* ---------- street lamps come first: their light is baked into everything else ---------- */
const lamps=[];const P=(i,l,dy=0)=>{const q=R[((i%N)+N)%N];return[q.x+q.nx*l,q.y+dy,q.z+q.nz*l]};
for(let i=14;i<N-10;i+=32){const e=i/32%2<1?1:-1,a=P(i,e*9.1);let cov=false;for(let j=0;j<N;j+=3){const d=min(abs(i-j),N-abs(i-j));if(d>60&&hypot(R[j].x-a[0],R[j].z-a[2])<12)cov=true}if(!cov)lamps.push({i,e,p:P(i,e*6.1,8.05)})}
const lampAt=(x,y,z,nx,ny,nz)=>{let s=0;for(const{p}of lamps){const dx=p[0]-x,dz=p[2]-z;if(abs(dx)>30||abs(dz)>30)continue;const dy=p[1]-y;if(dy<.2)continue;const d2=dx*dx+dy*dy+dz*dz,d=sqrt(d2),n=max(0,(dx*nx+dy*ny+dz*nz)/d),c=dy/d;s+=n*c*c*60/(d2+6)}return min(s,1.6)};

/* ---------- geometry batches: one mesh per material and map tile ---------- */
const bat=new Map(),tile=120;
const store=(m,x,z)=>{const k=m+'|'+floor(x/tile)+'|'+floor(z/tile);let b=bat.get(k);if(!b)bat.set(k,b={m,p:[],n:[],u:[],c:[],x:[]});return b};
// a,b,c,d run anticlockwise seen from outside; s = metres per texture repeat
function quad(m,a,b,c,d,o={}){const e1=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],e2=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];let n=o.n;if(!n){n=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]];const l=hypot(...n)||1;n=n.map(v=>v/l)}
  const s=o.s||3,w=hypot(...e1)/s,h=hypot(...e2)/s,ou=o.ou||0,ov=o.ov||0,uv=o.uv||[ou,ov,ou+w,ov,ou+w,ov+h,ou,ov+h],col=o.col||[1,1,1],sh=o.sh||[1,1,1,1],q=store(m,(a[0]+c[0])/2,(a[2]+c[2])/2),v=[a,b,c,d];
  for(const i of[0,1,2,0,2,3]){const p=v[i];q.p.push(...p);q.n.push(...n);q.u.push(uv[i*2],uv[i*2+1]);q.c.push(col[0]*sh[i],col[1]*sh[i],col[2]*sh[i]);q.x.push(o.x!==undefined?o.x:lampAt(p[0],p[1],p[2],n[0],n[1],n[2]))}}
const frame=(x,y,z,r)=>{const c=cos(r),s=sin(r);return(a,b,d)=>[x+a*c+d*s,y+b,z-a*s+d*c]};
function box(m,F,x,y,z,w,h,d,o={}){const X=w/2,Z=d/2,t=o.t??1,v=(a,b,c)=>F(x+a,y+b,z+c),B=[[-X,Z],[X,Z],[X,-Z],[-X,-Z]];
  for(let i=0;i<4;i++){const p=B[i],q=B[(i+1)%4];quad(m,v(p[0],0,p[1]),v(q[0],0,q[1]),v(q[0]*t,h,q[1]*t),v(p[0]*t,h,p[1]*t),o)}
  quad(m,v(-X*t,h,Z*t),v(X*t,h,Z*t),v(X*t,h,-Z*t),v(-X*t,h,-Z*t),{...o,col:o.top||o.col});if(o.under)quad(m,v(-X,0,-Z),v(X,0,-Z),v(X,0,Z),v(-X,0,Z),{...o,sh:[.5,.5,.5,.5]})}
function tube(m,pts,r0,r1,n,o={}){const rings=pts.map((p,i)=>{const a=pts[max(0,i-1)],b=pts[min(pts.length-1,i+1)];let d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];const l=hypot(...d);d=d.map(v=>v/l);const up=abs(d[1])>.9?[1,0,0]:[0,1,0];let s=[d[1]*up[2]-d[2]*up[1],d[2]*up[0]-d[0]*up[2],d[0]*up[1]-d[1]*up[0]];const k=hypot(...s);s=s.map(v=>v/k);const t=[d[1]*s[2]-d[2]*s[1],d[2]*s[0]-d[0]*s[2],d[0]*s[1]-d[1]*s[0]],r=mix(r0,r1,i/(pts.length-1));
  return Array.from({length:n},(_,j)=>{const g=-j/n*2*PI;return p.map((v,e)=>v+(s[e]*cos(g)+t[e]*sin(g))*r)})});
  for(let i=0;i<rings.length-1;i++)for(let j=0;j<n;j++)quad(m,rings[i][j],rings[i][(j+1)%n],rings[i+1][(j+1)%n],rings[i+1][j],o)}

/* ---------- the road ---------- */
{
  const lats=[-HALF,-6,-4.4,-2.6,-1,.8,2.6,4.4,6,HALF],wear=[.78,.95,1.05,.9,1.02,.9,1.03,.92,.96,.78];
  const prof=[[7.98,0,.5],[8,.1,.6],[8.2,.34,.8],[8.32,.95,1.02],[8.52,.95,1.02],[8.6,-1.35,.8]];
  const white=C('#e8e5dc'),red=C('#a3261d'),conc=[1,1,1];
  for(let i=0;i<N;i+=2){const j=min(i+2,N),v0=i/4,v1=j/4,k=abs(R[i].k),sharp=k>.016,rub=sharp?.84:1;
    for(let q=0;q<lats.length-1;q++){const a=lats[q],b=lats[q+1],w0=wear[q]*rub,w1=wear[q+1]*rub;
      quad('road',P(i,a),P(i,b),P(j,b),P(j,a),{n:[0,1,0],uv:[a/4,v0,b/4,v0,b/4,v1,a/4,v1],sh:[w0,w1,w1,w0]})}
    for(const e of[-1,1]){const block=floor(i/4)%2,c=sharp?(block?white:red):conc;let u=0;
      for(let q=0;q<prof.length-1;q++){const[a,y0,s0]=prof[q],[b,y1,s1]=prof[q+1],l=hypot(b-a,y1-y0),c2=q<4?c:conc,A1=P(i,e*a,y0),B1=P(j,e*a,y0),B2=P(j,e*b,y1),A2=P(i,e*b,y1),uv=[i/3,u/3,j/3,u/3,j/3,(u+l)/3,i/3,(u+l)/3];
        if(e>0)quad('concrete',A1,B1,B2,A2,{uv,col:c2,sh:[s0,s0,s1,s1]});else quad('concrete',B1,A1,A2,B2,{uv:[uv[2],uv[3],uv[0],uv[1],uv[6],uv[7],uv[4],uv[5]],col:c2,sh:[s0,s0,s1,s1]});u+=l}
      if(i%4==0){const j2=min(i+4,N),st=[.55,.57,.58];const h=(q,l,y)=>P(q,e*(8.42+l),y);
        for(const[y,t]of[[1.42,.045]]){const F=[[-t,-t],[t,-t],[t,t],[-t,t]];for(let g=0;g<4;g++){const a=F[g],b=F[(g+1)%4];const p1=h(i,a[0],y+a[1]),p2=h(i,b[0],y+b[1]),p3=h(j2,b[0],y+b[1]),p4=h(j2,a[0],y+a[1]);quad('steel',e>0?p2:p1,e>0?p1:p2,e>0?p4:p3,e>0?p3:p4,{col:st})}}
        const q=R[i%N];box('steel',frame(...h(i,0,.93),q.yaw),0,0,0,.07,.5,.07,{col:st})}
      // edge line
      const l0=e*7.28,l1=e*7.44;quad('line',P(i,min(l0,l1),.012),P(i,max(l0,l1),.012),P(j,max(l0,l1),.012),P(j,min(l0,l1),.012),{n:[0,1,0],uv:[.1,i/5,.16,i/5,.16,j/5,.1,j/5],col:C('#dedbd0')})}
    quad('concrete',P(i,8.6,-1.35),P(i,-8.6,-1.35),P(j,-8.6,-1.35),P(j,8.6,-1.35),{sh:[.6,.6,.6,.6]});
    if(i%12<4)for(const l of[-2.6,2.6])quad('line',P(i,l-.075,.012),P(i,l+.075,.012),P(j,l+.075,.012),P(j,l-.075,.012),{n:[0,1,0],uv:[.4,i/5,.46,i/5,.46,j/5,.4,j/5],col:C('#dedbd0')});
    // tyre marks through the corners
    if(k>.009){const o=clamp(-R[i].k*160,-4,4),o2=clamp(-R[j%N].k*160,-4,4),al=clamp((k-.012)*90,0,1)*.028;for(const t of[-1.7,-.05])quad('line',P(i,o+t-.1,.008),P(i,o+t+.1,.008),P(j,o2+t+.1,.008),P(j,o2+t-.1,.008),{n:[0,1,0],uv:[.7,i/9,.75,i/9,.75,j/9,.7,j/9],col:[1,1,1].map(()=>mix(.11,.05,smooth(.009,.02,k)))})}
    if(R[i].y>2&&i%26==0){quad('steel',P(i,-8,.01),P(i,8,.01),P(i,8,.01).map((v,q)=>v+[R[i].tx,0,R[i].tz][q]*.22),P(i,-8,.01).map((v,q)=>v+[R[i].tx,0,R[i].tz][q]*.22),{n:[0,1,0],col:[.12,.12,.12]})}}
  // piers
  for(let i=0;i<N;i+=26){const q=R[i];if(q.y<2.2)continue;let ok=true;for(let j=0;j<N;j+=2){const o=R[j],d=min(abs(i-j),N-abs(i-j));if(d>60&&hypot(o.x-q.x,o.z-q.z)<13)ok=false}
    if(ok){const F=frame(q.x,0,q.z,q.yaw);box('concrete',F,0,-.5,0,2.6,q.y-1.9,1.7,{sh:[.75,.75,1,1]});box('concrete',F,0,q.y-2.4,0,10,1.06,2,{under:1})}}
  for(let a=0;a<20;a++)for(let b=0;b<3;b++){const l=-8+a*.8;quad('line',P(0,l,.014).map((v,q)=>v+[R[0].tx,0,R[0].tz][q]*b*.8),P(0,l+.8,.014).map((v,q)=>v+[R[0].tx,0,R[0].tz][q]*b*.8),P(0,l+.8,.014).map((v,q)=>v+[R[0].tx,0,R[0].tz][q]*(b+1)*.8),P(0,l,.014).map((v,q)=>v+[R[0].tx,0,R[0].tz][q]*(b+1)*.8),{n:[0,1,0],s:5,col:(a+b)%2?C('#dedbd0'):[.02,.02,.02]})}
  // gantry
  const o=R[4],F=frame(o.x,o.y,o.z,o.yaw),g=[.5,.52,.53];for(const e of[-1,1]){box('steel',F,9.3*e,-1,0,.42,10,.42,{col:g});box('concrete',F,9.3*e,-1.2,0,1,1.4,1)}
  for(const y of[8.3,9])for(const z of[-.35,.35])box('steel',F,0,y,z,19,.14,.14,{col:g,under:1});for(let x=-9;x<9;x+=1.2)for(const z of[-.35,.35])box('steel',F,x,8.35,z,.07,.7,.07,{col:g});
  for(const{i,e,p}of lamps){const b=P(i,e*8.75,-1.2),t=P(i,e*8.75,7.4),t2=P(i,e*8.1,8.05),q=R[i];tube('steel',[b,t,t2,p.map((v,k)=>v+[0,.08,0][k])],.11,.05,phone?6:9,{col:[.42,.44,.45]});box('steel',frame(p[0],p[1]-.02,p[2],q.yaw),0,0,0,.9,.13,.34,{col:[.4,.42,.43]})}
}

/* ---------- the town ---------- */
const tints=['#e9d3ac','#dcae8a','#efe6d2','#c98a68','#e6c98f','#d9d6cc','#e2b9a0','#efe9dc','#d6bd98'].map(C),shut=['#44604f','#4b6378','#6b4a35','#8a8f88','#335049'].map(C),fabric=['#9d2f26','#e4ddca','#2e4d62','#b58a3c'].map(C),spots=[],H=3.15;
function house(x,z,w,d,r,fl,det){
  const F=frame(x,.16,z,r),tint=tints[floor(rnd()*tints.length)],sc=shut[floor(rnd()*shut.length)],style=floor(rnd()*4),flat=fl>4||rnd()<.3,shops=rnd()<.6,G=3.7,top=G+(fl-1)*H,ou=rnd()*9,cs=[.93,.91,.87],balc=rnd()<.7;
  box('paving',frame(x,0,z,r),0,-.3,0,w+6,.46,d+6,{s:2.4,sh:[.6,.6,.8,.8]});
  const sides=[[w,(u,y,e)=>F(u-w/2,y,d/2+e)],[d,(u,y,e)=>F(w/2+e,y,d/2-u)],[w,(u,y,e)=>F(w/2-u,y,-d/2-e)],[d,(u,y,e)=>F(-w/2-e,y,u-d/2)]];
  sides.forEach(([W,Q],si)=>{const m=max(2,floor(W/3.1)),bw=W/m;
    const wall=(u0,y0,u1,y1,o={})=>{const s=y=>y<.8?.7:y>top-.6?.84:1;quad('plaster',Q(u0,y0,0),Q(u1,y0,0),Q(u1,y1,0),Q(u0,y1,0),{uv:[(ou+u0)/4,y0/4,(ou+u1)/4,y0/4,(ou+u1)/4,y1/4,(ou+u0)/4,y1/4],col:tint,sh:[s(y0),s(y0),s(y1),s(y1)],...o})};
    const pane=(u0,y0,u1,y1,e,k,lit)=>quad('win',Q(u0,y0,e),Q(u1,y0,e),Q(u1,y1,e),Q(u0,y1,e),{uv:[k/4,0,(k+1)/4,0,(k+1)/4,1,k/4,1],x:lit});
    const hole=(u0,y0,u1,y1,U0,V0,U1,V1,k,lit)=>{ // wall panel U,V with an opening u,y set back into the wall
      wall(U0,V0,U1,y0);wall(U0,y1,U1,V1);wall(U0,y0,u0,y1);wall(u1,y0,U1,y1);const D=-.24,o={col:tint,s:4};
      quad('plaster',Q(u0,y0,0),Q(u0,y0,D),Q(u0,y1,D),Q(u0,y1,0),{...o,sh:[.8,.55,.5,.7]});quad('plaster',Q(u1,y0,D),Q(u1,y0,0),Q(u1,y1,0),Q(u1,y1,D),{...o,sh:[.55,.8,.7,.5]});quad('plaster',Q(u0,y1,D),Q(u1,y1,D),Q(u1,y1,0),Q(u0,y1,0),{...o,sh:[.45,.45,.6,.6]});quad('concrete',Q(u0,y0,0),Q(u1,y0,0),Q(u1,y0,D),Q(u0,y0,D),{col:cs});pane(u0,y0,u1,y1,D,k,lit)};
    const bx=(mm,u0,u1,y0,y1,e0,e1,o={})=>{quad(mm,Q(u0,y0,e1),Q(u1,y0,e1),Q(u1,y1,e1),Q(u0,y1,e1),o);quad(mm,Q(u0,y1,e1),Q(u1,y1,e1),Q(u1,y1,e0),Q(u0,y1,e0),o);quad(mm,Q(u0,y0,e0),Q(u1,y0,e0),Q(u1,y0,e1),Q(u0,y0,e1),{...o,sh:[.45,.45,.6,.6]});quad(mm,Q(u0,y0,e0),Q(u0,y0,e1),Q(u0,y1,e1),Q(u0,y1,e0),o);quad(mm,Q(u1,y0,e1),Q(u1,y0,e0),Q(u1,y1,e0),Q(u1,y1,e1),o)};
    if(!det){wall(0,0,W,top);for(let f=0;f<fl;f++)for(let b=0;b<m;b++){const c=(b+.5)*bw,y=f?G+(f-1)*H+.9:.9;pane(c-.55,y,c+.55,y+1.6,.03,style,rnd()<.4?.5+rnd():0)}return}
    for(let b=0;b<m;b++){const U0=b*bw,U1=U0+bw,c=U0+bw/2;
      if(shops&&rnd()<.75){hole(c-1.15,.35,c+1.15,2.85,U0,0,U1,G,2,rnd()<.6?1.1:0);if(rnd()<.6){const fc=fabric[floor(rnd()*4)];quad('paint',Q(c-1.35,2.65,1.25),Q(c+1.35,2.65,1.25),Q(c+1.35,3.2,.03),Q(c-1.35,3.2,.03),{col:fc});quad('paint',Q(c-1.35,3.18,.03),Q(c+1.35,3.18,.03),Q(c+1.35,2.63,1.25),Q(c-1.35,2.63,1.25),{col:fc,sh:[.5,.5,.6,.6]});quad('paint',Q(c-1.35,2.42,1.25),Q(c+1.35,2.42,1.25),Q(c+1.35,2.65,1.25),Q(c-1.35,2.65,1.25),{col:fc})}}
      else hole(c-.55,.95,c+.55,2.6,U0,0,U1,G,style,rnd()<.35?.6+rnd()*.6:0);
      const isB=balc&&(b+si)%2==0;
      for(let f=1;f<fl;f++){const y=G+(f-1)*H,y0=isB?y+.12:y+.95,y1=y+2.5,lit=rnd()<.45?.5+rnd()*.8:0;hole(c-.52,y0,c+.52,y1,U0,y,U1,y+H,style,lit);
        if(rnd()<.85){const sh={uv:[0,0,1,0,1,1,0,1],col:sc};for(const[a,q]of[[c-1.08,c-.54],[c+.54,c+1.08]]){quad('shutter',Q(a,y0,.05),Q(q,y0,.05),Q(q,y1,.05),Q(a,y1,.05),sh);quad('shutter',Q(a,y0,0),Q(a,y0,.05),Q(a,y1,.05),Q(a,y1,0),{...sh,sh:[.6,.6,.6,.6]});quad('shutter',Q(q,y0,.05),Q(q,y0,0),Q(q,y1,0),Q(q,y1,.05),{...sh,sh:[.6,.6,.6,.6]})}}
        if(isB){bx('concrete',c-1.3,c+1.3,y-.06,y+.12,0,1.05,{col:cs});const rl=(p,q,l)=>quad('rail',p,q,[q[0],q[1]+1,q[2]],[p[0],p[1]+1,p[2]],{uv:[0,0,l/2.2,0,l/2.2,1,0,1]});rl(Q(c-1.26,y+.1,1),Q(c+1.26,y+.1,1),2.5);rl(Q(c-1.26,y+.1,0),Q(c-1.26,y+.1,1),1);rl(Q(c+1.26,y+.1,1),Q(c+1.26,y+.1,0),1)}
        else bx('concrete',c-.64,c+.64,y0-.09,y0,0,.12,{col:cs})}}
    bx('concrete',-.06,W+.06,G-.16,G+.04,0,.09,{col:cs});bx('concrete',-.18,W+.18,top-.22,top,0,.2,{col:cs});quad('concrete',Q(0,0,.03),Q(W,0,.03),Q(W,.55,.03),Q(0,.55,.03),{sh:[.5,.5,.72,.72]})});
  if(flat){for(const[a,b,W,D]of[[0,d/2-.12,w,.24],[0,-d/2+.12,w,.24],[w/2-.12,0,.24,d],[-w/2+.12,0,.24,d]])box('plaster',F,a,top,b,W,.9,D,{col:tint});quad('concrete',F(-w/2,top+.05,d/2),F(w/2,top+.05,d/2),F(w/2,top+.05,-d/2),F(-w/2,top+.05,-d/2),{col:[.8,.76,.7]});
    box('plaster',F,w*.2,top,-d*.15,3.2,2.5,3,{col:tint});for(let i=0;i<3;i++)box('steel',F,-w*.28+i*1.5,top,d*.2,.95,.8,.5,{col:[.6,.61,.6]});if(det)tube('concrete',[F(-w*.3,top,-d*.25),F(-w*.3,top+1.8,-d*.25)],.75,.75,10,{col:[.5,.5,.52]})}
  else{const o=.55,h=min(w,d)*.24,L=max(0,(w-d)/2),K=max(0,(d-w)/2),a=F(-w/2-o,top,d/2+o),b=F(w/2+o,top,d/2+o),c=F(w/2+o,top,-d/2-o),e=F(-w/2-o,top,-d/2-o),r1=F(-L,top+h,K),r2=F(L,top+h,K),r3=F(L,top+h,-K),r4=F(-L,top+h,-K);const T2=(p,q,s,t,wd,rd)=>{const sl=hypot((wd-0)/2,h)/2.6;const W=hypot(q[0]-p[0],q[2]-p[2])/3,g=hypot(s[0]-t[0],s[2]-t[2])/3,m0=(W-g)/2;quad('roof',p,q,s,t,{uv:[0,0,W,0,m0+g,sl*1.0,m0,sl]})};
    T2(a,b,r2,r1,d);T2(b,c,r3,r2,w);T2(c,e,r4,r3,d);T2(e,a,r1,r4,w);quad('paint',e,c,b,a,{col:[.5,.42,.34],sh:[.55,.55,.55,.55]});if(rnd()<.6)box('plaster',F,w*.18,top+h*.3,d*.12,.8,h*.9,.6,{col:tint})}}
for(let gx=-300;gx<150;gx+=24)for(let gz=-290;gz<310;gz+=24){const x=gx+rnd()*5,z=gz+rnd()*5,w=mix(9.5,14.5,rnd()),d=mix(9.5,14,rnd()),n=nearTrack(x,z),sk=rnd();if(n<21.5||sk<.2||x>150)continue;
  let r=(rnd()-.5)*.1;if(n<50){let bi=0,bd=1e9;for(let i=0;i<N;i+=4){const q=(x-R[i].x)**2+(z-R[i].z)**2;if(q<bd){bd=q;bi=i}}r=R[bi].yaw}
  const fl=2+floor(rnd()*3.4)+(rnd()<.16?2:0);house(x,z,w,d,r,fl,n<(phone?48:85));spots.push([x,z,hypot(w,d)/2+1])}
const free=(x,z,g)=>!spots.some(s=>hypot(s[0]-x,s[1]-z)<s[2]+g);

/* ---------- turn batches into meshes ---------- */
for(const b of bat.values()){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.u,2));g.setAttribute('color',new T.Float32BufferAttribute(b.c,3));g.setAttribute('aX',new T.Float32BufferAttribute(b.x,1));
  const m=new T.Mesh(g,M[b.m]);m.castShadow=!noShadow.has(b.m)&&b.m!='road';m.receiveShadow=true;m.matrixAutoUpdate=false;if(b.m=='line')m.renderOrder=1;scene.add(m)}
bat.clear();

/* ---------- land and sea ---------- */
const hash=(x,y)=>{const s=sin(x*127.1+y*311.7)*43758.5453;return s-floor(s)},vn=(x,y)=>{const i=floor(x),j=floor(y),u=smooth(0,1,x-i),v=smooth(0,1,y-j);return mix(mix(hash(i,j),hash(i+1,j),u),mix(hash(i,j+1),hash(i+1,j+1),u),v)},fbm=(x,y,o=5)=>{let s=0,a=.5;for(let k=0;k<o;k++){s+=a*vn(x,y);x=x*2.03+7;y=y*2.03+3;a*=.5}return s};
const land=(x,z)=>{const d=hypot(x*.95+20,z),shore=172+18*fbm(z*.012,3,3);let h=0;const hill=smooth(235,620,d);const rid=1-abs(2*fbm(x*.0036+5,z*.0036,5)-1);h+=hill*(26+210*rid*rid*fbm(x*.0016,z*.0016+9,3)*1.6);h*=smooth(0,120,shore+70-x+hill*40);h-=smooth(shore-8,shore+26,x)*3.4;
  for(const[a,b,r,k]of[[640,-420,190,95],[820,260,260,130],[470,560,120,48]]){const q=1-hypot(x-a,z-b)/r;if(q>0)h+=smooth(0,1,q)*k*(.6+.8*fbm(x*.011,z*.011,4))}return{h,shore,hill}};
{ const n=phone?130:220,p=[],c=[],u=[],x=[],ix=[],ax=t=>{const s=t*2-1;return Math.sign(s)*(abs(s)*230+abs(s)**4*1100)};
  for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){const X=ax(i/n),Z=ax(j/n),l=land(X,Z),g=fbm(X*.03,Z*.03,4),near=spots.length&&l.hill<.05?nearTrack(X,Z):99;p.push(X,l.h-(l.hill<.02&&X<l.shore-8?.02+.0*g:0),Z);u.push(X/7,Z/7);
    const sand=smooth(l.shore-34,l.shore-20,X)*(l.h<6?1:0),town=!free(X,Z,7)?1:0,forest=smooth(.03,.2,l.hill)*smooth(.35,.55,fbm(X*.013+3,Z*.013,4));c.push(clamp(smooth(.46,.6,g)*.75+town*.6,0,1),sand,X>l.shore+60&&l.h>3?.9:forest);x.push(l.hill<.1?lampAt(X,0,Z,0,1,0):0)}
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const a=i*(n+1)+j;ix.push(a,a+1,a+n+2,a,a+n+2,a+n+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('aX',new T.Float32BufferAttribute(x,1));g.setIndex(ix);g.computeVertexNormals();
  const m=std({map:tex('grass_c',1),roughness:1});m.userData.u={tB:{value:tex('dirt_c',1)},tC:{value:tex('sand_c',1)}};patch(m,'land',f=>f.replace('#include <map_fragment>',`vec2 q=vMapUv;vec3 gr=mix(texture2D(map,q).rgb,texture2D(map,q*.37+.3).rgb,.5);float mc=clamp(texture2D(map,q*.043).g*6.,.4,1.7);gr*=(.7+.75*mc)*vec3(1.75,1.7,1.15);
    vec3 di=mix(texture2D(tB,q*1.3).rgb,texture2D(tB,q*.31).rgb,.4),sa=mix(texture2D(tC,q*1.4).rgb,texture2D(tC,q*.27).rgb,.5);vec3 b=mix(gr,di*1.05,smoothstep(.3,.8,vColor.r+(.12-gr.g)*1.2));b=mix(b,vec3(.035,.06,.022)*(.6+mc),vColor.b*.92);b=mix(b,sa,vColor.g);
    float wet=smoothstep(.1,-1.3,vW.y);b*=mix(1.,.42,wet);diffuseColor.rgb=b;`).replace('#include <color_fragment>','').replace('#include <emissivemap_fragment>',LIT));
  const e=new T.Mesh(g,m);e.receiveShadow=true;scene.add(e)}
const seaM=new T.MeshStandardMaterial({color:'#0a2f38',roughness:.09,normalMap:tex('water_n')});seaM.normalScale.setScalar(.5);seaM.onBeforeCompile=s=>{s.uniforms.uTime=U.time;s.vertexShader='varying vec3 vW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader='uniform float uTime;varying vec3 vW;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`vec2 w=vW.xz;vec3 n1=texture2D(normalMap,w*.045+uTime*vec2(.012,.02)).xyz+texture2D(normalMap,w*.017-uTime*vec2(.009,.004)).xyz+texture2D(normalMap,w.yx*.0052+uTime*.0022).xyz-1.5;
  float far=1.-smoothstep(40.,900.,length(vViewPosition))*.8;normal=normalize((viewMatrix*vec4(normalize(vec3(n1.x*.32*far,1.,n1.y*.32*far)),0.)).xyz);`).replace('#include <map_fragment>',`#include <map_fragment>
  float sh=1.-smoothstep(176.,214.,vW.x);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.07,.24,.23),sh);float foam=smoothstep(.62,.8,sin(vW.x*.55+uTime*.8+sin(vW.z*.07)*2.+sin(vW.z*.21)*.6)*.5+.5)*sh*sh;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.75),foam*.8);`)};
{const s=new T.Mesh(new T.PlaneGeometry(4200,5200),seaM);s.rotation.x=-PI/2;s.position.set(2240,-1.05,0);s.receiveShadow=true;scene.add(s)}

/* ---------- models from the asset pack ---------- */
const unpack=s=>{const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a.buffer};
const cb=unpack(A.car.bin),tb=unpack(A.tree.bin);
const carG=l=>Object.fromEntries(Object.entries(A.car.meta[l]).map(([k,[n,m,p,q,a,i]])=>{const g=new T.BufferGeometry(),P=new Int16Array(cb,p,n*3),f=new Float32Array(n*3),c=new Float32Array(n*3),o=new Uint8Array(cb,a,n);for(let e=0;e<n*3;e++){f[e]=P[e]/12000;c[e]=mix(.25,1,o[floor(e/3)]/255)}g.setAttribute('position',new T.BufferAttribute(f,3));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(cb,q,n*3),3,true));g.setAttribute('color',new T.BufferAttribute(c,3));g.setIndex(new T.BufferAttribute(new Uint16Array(cb,i,m),1));return[k,g]}));
const treeG=(n,k)=>{const[c,m,p,q,u,i]=A.tree.meta[n][k],g=new T.BufferGeometry(),f=Float32Array.from(new Int16Array(tb,p,c*3),v=>v/2000);g.setAttribute('position',new T.BufferAttribute(f,3));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(tb,q,c*3),3,true));g.setAttribute('uv',new T.BufferAttribute(Float32Array.from(new Int16Array(tb,u,c*2),v=>v/2000),2));g.setIndex(new T.BufferAttribute(new Uint16Array(tb,i,m),1));return g};

/* ---------- planting ---------- */
{
  const bark=new T.MeshStandardMaterial({map:tex('bark_c',1),normalMap:tex('bark_n'),roughness:.95});
  // thin leaves pass some light: lift the unlit side a little
  const leaf=(n,c)=>{const m=new T.MeshStandardMaterial({map:tex(n,1),color:c,alphaTest:.42,side:T.DoubleSide,roughness:.72});m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(vNormal);').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n#if NUM_DIR_LIGHTS > 0\ntotalEmissiveRadiance+=diffuseColor.rgb*directionalLights[0].color*.035;\n#endif')};return m};
  const palm=(()=>{const p=[],n=[],u=[],q=(a,b,c,d,uv)=>{const e=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],f=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];let m=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];const l=hypot(...m)||1;m=m.map(v=>v/l*(m[1]<0?-1:1));m[1]+=.5;const V=[a,b,c,d];for(const i of[0,1,2,0,2,3]){p.push(...V[i]);n.push(...m);u.push(uv[i*2],uv[i*2+1])}};
    for(let k=0;k<26;k++){const a=k*2.399,y0=mix(1.25,-.35,(k/25)**1.2),len=mix(2.7,3.5,hash(k,1)),dx=cos(a),dz=sin(a);let P=[dx*.12,0,dz*.12],sl=y0,prev;for(let s=0;s<=5;s++){const t=s/5,w=.62*sin(PI*min(1,.2+t*.82))**.7,sx=-dz*w,sz=dx*w,dr=w*.42;const cur=[P,[P[0]+sx,P[1]-dr,P[2]+sz],[P[0]-sx,P[1]-dr,P[2]-sz],t];if(prev){q(prev[0],prev[1],cur[1],cur[0],[prev[3],.5,prev[3],1,t,1,t,.5]);q(prev[2],prev[0],cur[0],cur[2],[prev[3],0,prev[3],.5,t,.5,t,0])}prev=cur;const c=1/sqrt(1+sl*sl);P=[P[0]+dx*c*len/5,P[1]+sl*c*len/5,P[2]+dz*c*len/5];sl-=.62}}
    const mk=(p,n,u)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));return g};
    const l=mk(p,n,u);l.translate(0,7.6,0);const t=new T.CylinderGeometry(.15,.24,7.7,9,12);t.translate(0,3.85,0);{const a=t.attributes.position;for(let i=0;i<a.count;i++){const y=a.getY(i),r=1+.09*(floor(y/.64)%2)+max(0,1-y/.9)*.5;a.setXYZ(i,a.getX(i)*r+0,y,a.getZ(i)*r)}t.computeVertexNormals();const uv=t.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i),uv.getY(i)*5)}return{b:t,l}})();
  const kinds={oak:[treeG('oak','b'),treeG('oak','l'),leaf('leaf_oak','#a9b87a')],ash:[treeG('ash','b'),treeG('ash','l'),leaf('leaf_ash','#9fb070')],aspen:[treeG('aspen','b'),treeG('aspen','l'),leaf('leaf_aspen','#b3bf7c')],bush:[null,treeG('bush','l'),leaf('leaf_oak','#8fa066')],palm:[palm.b,palm.l,leaf('frond','#c9cf9a')]};
  const put=new Map(),add=(k,x,z,s,y=0)=>{const key=k+'|'+floor(x/tile)+'|'+floor(z/tile);(put.get(key)||put.set(key,[]).get(key)).push([x,y,z,s])};
  const T1=phone?80:150;for(let i=0,k=0;i<2400&&k<T1;i++){const x=mix(-230,172,rnd()),z=mix(-190,205,rnd()),n=nearTrack(x,z);if(n<13||n>52||!free(x,z,3))continue;const pal=x>88;if(pal?n<11:0)continue;k++;add(pal?'palm':['oak','ash','aspen','oak'][floor(rnd()*4)],x,z,mix(.72,1.12,rnd()));spots.push([x,z,pal?1.5:3])}
  for(let z=-150;z<190;z+=13)if(nearTrack(154,z)>12&&free(154,z,1))add('palm',154+rnd()*3,z+rnd()*3,mix(.85,1.15,rnd()));
  for(let i=0,k=0;i<2000&&k<(phone?70:190);i++){const j=floor(rnd()*N),e=rnd()<.5?-1:1,q=P(j,e*mix(10.4,15,rnd()));if(R[j].y>3||nearTrack(q[0],q[2])<10||!free(q[0],q[2],-.5)||q[0]>160)continue;k++;add('bush',q[0],q[2],mix(.55,1.05,rnd()),-.1)}
  const m4=new T.Matrix4(),qt=new T.Quaternion(),e=new T.Euler(),v=new T.Vector3(),s3=new T.Vector3(),col=new T.Color();
  for(const[key,L]of put){const k=key.split('|')[0],[b,l,lm]=kinds[k];for(const[g,mat]of[[b,bark],[l,lm]]){if(!g)continue;const im=new T.InstancedMesh(g,mat,L.length);L.forEach(([x,y,z,s],i)=>{e.set((hash(x,z)-.5)*.09,hash(z,x)*6.28,(hash(x,z+1)-.5)*.09);im.setMatrixAt(i,m4.compose(v.set(x,y,z),qt.setFromEuler(e),s3.set(s,s*mix(.92,1.1,hash(x,3)),s)));if(mat==lm){const h=hash(x,z+5);im.setColorAt(i,col.setRGB(mix(.82,1.12,h),mix(.86,1.06,hash(z,2)),mix(.75,1,h)))}});im.castShadow=im.receiveShadow=true;im.computeBoundingSphere();scene.add(im)}}
}

/* ---------- cars ---------- */
const hiG=carG(phone?'lo':'hi'),loG=carG('lo');
const cm={trim:new T.MeshStandardMaterial({color:'#0b0c0e',metalness:.3,roughness:.32,vertexColors:true}),dark:new T.MeshStandardMaterial({color:'#0c0c0d',roughness:.75,vertexColors:true}),glass:new T.MeshStandardMaterial({color:'#050708',roughness:.07,transparent:true,opacity:.8}),
  rim:new T.MeshStandardMaterial({color:'#c4c7ca',metalness:1,roughness:.36}),rimdark:new T.MeshStandardMaterial({color:'#3a3c40',metalness:.8,roughness:.42}),tire:new T.MeshStandardMaterial({color:'#242424',roughness:.8,vertexColors:true}),signal:new T.MeshStandardMaterial({color:'#5a2a06',roughness:.2})};
const headM=new T.MeshStandardMaterial({color:'#e8eef2',emissive:'#f4f7ff',emissiveIntensity:1.4,roughness:.1});
const PAINT=[['#8f2b3e',.55],['#c98a06',.25],['#0b4f8f',.55],['#dfe1e0',.05],['#0c4a34',.55],['#b8410a',.4],['#6d0f3c',.6],['#33205f',.6]];
const WHEELS=[[.98,.38,1.49,0],[-.98,.38,1.49,PI],[.98,.38,-1.31,0],[-.98,.38,-1.31,PI]];
const HOURS=['6 AM','8 AM','10 AM','NOON','2 PM','4 PM','6 PM','8 PM'];
const plate=i=>{const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d'),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;x.fillStyle='#eceae2';x.fillRect(0,0,256,64);x.fillStyle='#123f8c';x.fillRect(0,0,26,64);x.fillStyle='#15171a';x.font='800 50px Overpass,Arial Narrow,Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(HOURS[i],140,36);return new T.MeshStandardMaterial({map:t,roughness:.4})};
const plates=HOURS.map((_,i)=>plate(i)),plateG=new T.PlaneGeometry(.52,.13);
const glowC=document.createElement('canvas');glowC.width=glowC.height=64;{const x=glowC.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.12,'#fff8');g.addColorStop(.4,'#fff2');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,64,64)}const glowT=new T.CanvasTexture(glowC);
const underC=document.createElement('canvas');underC.width=64;underC.height=128;{const x=underC.getContext('2d');x.filter='blur(7px)';x.fillStyle='#000';x.fillRect(13,13,38,102)}
const underM=new T.MeshBasicMaterial({map:new T.CanvasTexture(underC),transparent:true,opacity:.85,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),underG=new T.PlaneGeometry(3,5.6);
function makeCar(i,hero){const G=hero?hiG:loG,g=new T.Group(),[pc,met]=PAINT[i],paint=new T.MeshPhysicalMaterial({color:pc,metalness:met,roughness:.34,clearcoat:1,clearcoatRoughness:.06,vertexColors:true}),brake=new T.MeshStandardMaterial({color:'#4a0402',emissive:'#ff1408',emissiveIntensity:1,roughness:.2});
  const body=new T.Group();g.add(body);for(const k in G){if(k.startsWith('w_'))continue;const m=new T.Mesh(G[k],k=='paint'?paint:k=='brake'?brake:k=='head'?headM:cm[k]);m.castShadow=k!='glass';m.receiveShadow=true;if(k=='glass')m.renderOrder=2;body.add(m)}
  for(const[z,r]of[[-1.955,PI]]){const p=new T.Mesh(plateG,plates[i]);p.position.set(0,.27,z);p.rotation.y=r;body.add(p)}
  g.wheels=WHEELS.map(([x,y,z,r])=>{const s=new T.Group(),w=new T.Group();s.position.set(x,y,z);w.rotation.order='YXZ';for(const k in G)if(k.startsWith('w_')){const m=new T.Mesh(G[k],cm[k.slice(2)]);m.castShadow=true;w.add(m)}w.flip=r?-1:1;const f=new T.Group();f.rotation.y=r;f.add(w);s.add(f);g.add(s);s.spin=w;return s});
  const u=new T.Mesh(underG,underM);u.rotation.x=-PI/2;u.position.y=.03;g.add(u);
  g.glow=[-.72,.72].map(x=>{const s=new T.Sprite(new T.SpriteMaterial({map:glowT,color:'#fff4dc',blending:T.AdditiveBlending,depthWrite:false,transparent:true}));s.position.set(x,.63,2.25);g.add(s);return s});
  g.brake=brake;g.body=body;g.roll=(dist,steer=0)=>{g.wheels.forEach((s,k)=>{s.spin.rotation.x=dist/.38*s.spin.flip;if(k<2)s.rotation.y=steer})};g.visible=false;scene.add(g);return g}
// parked cars beside the buildings
{const L=[];for(let i=0;i<900&&L.length<(phone?8:26);i++){const j=floor(rnd()*N),e=rnd()<.5?-1:1,l=mix(12.6,15,rnd()),q=P(j,e*l);if(R[j].y>2.4||q[0]>140||nearTrack(q[0],q[2])<12.2||L.some(o=>hypot(o[0]-q[0],o[2]-q[2])<7)||!free(q[0],q[2],-1.5))continue;L.push([q[0],.17,q[2],R[j].yaw+(rnd()<.5?PI:0)])}
  const cols=['#d9dad8','#1b1d20','#7d8286','#5b1518','#23364d','#c9c4b6','#2e3b33'],m4=new T.Matrix4(),b4=new T.Matrix4(),w4=new T.Matrix4(),c=new T.Color(),pm=new T.MeshPhysicalMaterial({metalness:.4,roughness:.36,clearcoat:.9,clearcoatRoughness:.05,vertexColors:true}),off=new T.MeshStandardMaterial({color:'#5a0a08',roughness:.25}),hoff=new T.MeshStandardMaterial({color:'#b9c0c4',roughness:.15});
  for(const k in loG){const wh=k.startsWith('w_'),n=L.length*(wh?4:1),im=new T.InstancedMesh(loG[k],k=='paint'?pm:k=='brake'?off:k=='head'?hoff:cm[wh?k.slice(2):k],n);L.forEach(([x,y,z,r],i)=>{b4.makeRotationY(r).setPosition(x,y,z);if(!wh){im.setMatrixAt(i,b4);if(k=='paint')im.setColorAt(i,c.set(cols[i%7]))}else WHEELS.forEach(([a,b,d,f],q)=>{w4.makeRotationY(f).setPosition(a,b,d);im.setMatrixAt(i*4+q,m4.multiplyMatrices(b4,w4))})});im.castShadow=im.receiveShadow=true;im.computeBoundingSphere();scene.add(im)}}

/* ---------- sky, sun and exposure ---------- */
const sky=new T.Sky();sky.scale.setScalar(3000);scene.add(sky);const su=sky.material.uniforms;su.mieDirectionalG.value=.8;su.cloudScale.value=.00022;su.cloudElevation.value=.45;
const nightM=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,depthTest:true,transparent:true,blending:T.AdditiveBlending,fog:false,uniforms:{k:{value:0},st:{value:1}},vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}',
 fragmentShader:`uniform float k,st;varying vec3 v;float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 void main(){vec3 d=normalize(v);float y=max(d.y,0.);vec3 c=mix(vec3(.034,.03,.034),vec3(.0035,.006,.015),pow(y,.38));vec3 q=d*260.,g=floor(q),f=fract(q)-.5;float r=h(g);c+=st*step(.9965,r)*smoothstep(.32,.0,length(f))*smoothstep(.03,.3,d.y)*(.15+fract(r*913.)*.7)*vec3(.9,.95,1.);gl_FragColor=vec4(c*k,1.);}`});
const nightDome=new T.Mesh(new T.SphereGeometry(2000,32,20),nightM);nightDome.frustumCulled=false;scene.add(nightDome);
scene.fog=new T.FogExp2('#fff',.001);
const sun=new T.DirectionalLight('#fff',3),SH=phone?52:62,ms=phone?1536:4096;sun.castShadow=true;sun.shadow.mapSize.setScalar(ms);Object.assign(sun.shadow.camera,{left:-SH,right:SH,top:SH,bottom:-SH,near:1,far:460});sun.shadow.bias=-.00025;sun.shadow.normalBias=.045;sun.shadow.radius=2.2;scene.add(sun,sun.target);
const headL=new T.SpotLight('#fff3df',0,95,.42,.65,1.4);scene.add(headL,headL.target);
//        hour  sun°  azimuth  colour    light exposure  clouds haze night sky
const KEY=[[6,  5,   .15, '#ffb27a', 2.6, .62, .42, .011, 0],[7.5,17, .45,'#ffd9b0', 4.2, .5, .4, .006, 0],[12, 58, 1.35,'#fff4e6', 5.2, .44, .36, .004,0],[16, 32, 2.6,'#ffe6c2', 5, .56, .4, .005,0],
 [18, 9.5, 3.0,'#ffb06a', 3.6, .56, .46, .009,0],[19, 2.2, 3.12,'#ff7f45', 1.9, .85, .5, .012,.15],[19.7,-2.5,3.2,'#c77a86', .35, 1.5, .5, .012,.6],[20.4,-7, 3.3,'#8ea6d8', .3, 2.1, .4, .01,1],[22,-16,3.4,'#93a9dc', .34, 2.2, .35, .01,1]];
const sunDir=new T.Vector3(0,1,0),lightDir=new T.Vector3(0,1,0),ca=new T.Color(),cb2=new T.Color(),S={night:0,exposure:1};
const pm=new T.PMREMGenerator(ren);let env=null,envHour=-9;
// what the paintwork reflects: the same sky, plus a road, a skyline and, at night, lamps
const envS=new T.Scene(),envSky=new T.Mesh(sky.geometry,sky.material);envSky.scale.setScalar(3000);envSky.onBeforeRender=sky.onBeforeRender;envS.add(envSky);const envNight=new T.Mesh(nightDome.geometry,nightM);envS.add(envNight);
const eG=new T.MeshBasicMaterial({color:'#444'}),eB=new T.MeshBasicMaterial({color:'#777'}),eD=new T.MeshBasicMaterial({color:'#222'}),eL=new T.MeshBasicMaterial({color:'#000'});{const f=new T.Mesh(new T.CircleGeometry(900,40),eG);f.rotation.x=-PI/2;f.position.y=-1.2;envS.add(f);for(let i=0;i<34;i++){const a=i/34*2*PI;if(cos(a)>.72)continue;const h=mix(4,13,hash(i,4)),b=new T.Mesh(new T.BoxGeometry(mix(6,13,hash(i,7)),h,8),i%3?eD:eB);b.position.set(cos(a)*48,h/2-1.2,sin(a)*48);b.rotation.y=-a+PI/2;envS.add(b)}for(let i=0;i<12;i++){const a=i/12*2*PI,b=new T.Mesh(new T.BoxGeometry(1.6,.3,1.6),eL);b.position.set(cos(a)*17,7,sin(a)*17);envS.add(b)}}
const hz=new T.WebGLRenderTarget(16,4,{type:T.FloatType}),hzCam=new T.PerspectiveCamera(8,4,1,9000),px=new Float32Array(16*4*4),hzS=new T.Scene();{const a=new T.Mesh(sky.geometry,sky.material);a.scale.setScalar(3000);a.onBeforeRender=sky.onBeforeRender;const b=new T.Mesh(nightDome.geometry,nightM);hzS.add(a,b)}
function relight(){const tm=ren.toneMapping,old=env;ren.toneMapping=T.NoToneMapping;su.showSunDisc.value=0;nightM.uniforms.st.value=0;const f=lightDir.y*sun.intensity/PI;
  // sample the horizon so distant haze is exactly the colour of the sky behind it
  let r=0,g=0,b=0,n=0;const rt=ren.getRenderTarget();for(const a of[0,2.1,4.2]){hzCam.position.set(0,2,0);hzCam.lookAt(cos(a)*100,9,sin(a)*100);ren.setRenderTarget(hz);ren.render(hzS,hzCam);ren.readRenderTargetPixels(hz,0,0,16,4,px);for(let i=0;i<64;i++){if(!isFinite(px[i*4]))continue;r+=min(px[i*4],3);g+=min(px[i*4+1],3);b+=min(px[i*4+2],3);n++}}ren.setRenderTarget(rt);if(n)scene.fog.color.setRGB(r/n,g/n,b/n);
  const amb=ca.copy(scene.fog.color);eG.color.setRGB(.17*(f*sun.color.r+amb.r*1.6),.165*(f*sun.color.g+amb.g*1.6),.155*(f*sun.color.b+amb.b*1.6));eB.color.setRGB(.55*(f*.6*sun.color.r+amb.r*.9),.5*(f*.6*sun.color.g+amb.g*.9),.43*(f*.6*sun.color.b+amb.b*.9));eB.color.multiplyScalar(.6);eD.color.copy(eB.color).multiplyScalar(.28);eL.color.setRGB(9*S.night,6.2*S.night,3.4*S.night);
  env=pm.fromScene(envS,0,.1,9000,{size:phone?128:256});scene.environment=env.texture;old?.dispose();
  su.showSunDisc.value=1;nightM.uniforms.st.value=1;ren.toneMapping=tm}
function setHour(h){let i=0;while(i<KEY.length-2&&h>KEY[i+1][0])i++;const a=KEY[i],b=KEY[i+1],t=clamp((h-a[0])/(b[0]-a[0]),0,1),v=k=>mix(a[k],b[k],t),el=v(1)*PI/180,az=v(2);
  sunDir.set(cos(el)*cos(az),sin(el),-cos(el)*sin(az));su.sunPosition.value.copy(sunDir);su.rayleigh.value=mix(1.1,2.4,smooth(25,2,v(1)));su.mieCoefficient.value=v(7)*.55;su.cloudCoverage.value=v(6);su.cloudDensity.value=.42;
  const moon=smooth(19.4,20.1,h),me=.75;lightDir.copy(sunDir);if(h>19.35){const k=smooth(19.35,19.9,h);lightDir.set(mix(sunDir.x,.45,k),mix(max(sunDir.y,.05),me,k),mix(sunDir.z,.5,k))}lightDir.y=max(lightDir.y,.035);lightDir.normalize();
  sun.color.copy(ca.set(a[3])).lerp(cb2.set(b[3]),t);sun.intensity=v(4)*(h>19.2&&h<19.9?abs((h-19.55)/.35):1);S.night=v(8);S.exposure=v(5);nightM.uniforms.k.value=S.night;ren.toneMappingExposure=v(5)*mix(.92,1.12,S.on||0);
  const on=smooth(18.6,19.4,h);U.lamp.value.setRGB(1.05*on,.72*on,.4*on);U.win.value=smooth(17.8,19.4,h)*.75+.02;headL.intensity=on*420;headM.emissiveIntensity=mix(1.2,5,on);scene.environmentIntensity=mix(.6,2.1,on);scene.fog.density=mix(.0003,.0010,v(7)/.012);S.on=on;
  if(abs(h-envHour)>(h>18.3&&h<20.6?.05:.2)){envHour=h;relight()}}
// Shadow box follows the car, moving in whole texels so edges do not crawl.
const lx=new T.Vector3(),ly=new T.Vector3(),ct=new T.Vector3();
function follow(x,y,z,yaw,time){U.time.value=su.time.value=time;su.time.value=time*8;ct.set(x+sin(yaw)*SH*.72,y,z+cos(yaw)*SH*.72);lx.set(0,1,0).cross(lightDir).normalize();ly.copy(lightDir).cross(lx);const s=SH*2/ms,a=ct.dot(lx),b=ct.dot(ly);ct.addScaledVector(lx,floor(a/s)*s-a).addScaledVector(ly,floor(b/s)*s-b);sun.target.position.copy(ct);sun.position.copy(ct).addScaledVector(lightDir,230);
  headL.position.set(x+sin(yaw)*2.2,y+.75,z+cos(yaw)*2.2);headL.target.position.set(x+sin(yaw)*32,y-.6,z+cos(yaw)*32);nightDome.position.copy(cam.position);sky.position.copy(cam.position)}

/* ---------- camera pipeline: bloom, exposure curve, lens ---------- */
ren.toneMapping=T.ACESFilmicToneMapping;let comp=null,lens;
if(!phone){comp=new T.EffectComposer(ren,new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4}));comp.addPass(new T.RenderPass(scene,cam));comp.addPass(new T.ShaderPass({uniforms:{tDiffuse:{value:null}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D tDiffuse;varying vec2 u;void main(){gl_FragColor=vec4(min(texture2D(tDiffuse,u).rgb,vec3(14.)),1.);}'}));comp.bloom=new T.UnrealBloomPass(new T.Vector2(4,4),.07,.6,4);comp.addPass(comp.bloom);comp.addPass(new T.OutputPass());
  lens=new T.ShaderPass({uniforms:{tDiffuse:{value:null},blur:{value:0},t:{value:0},asp:{value:1}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`uniform sampler2D tDiffuse;uniform float blur,t,asp;varying vec2 u;float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   void main(){vec2 d=u-vec2(.5,.56);float r=length(d*vec2(min(asp,1.6),1.));float w=blur*smoothstep(.28,.95,r);vec3 c=vec3(0.);float j=h(gl_FragCoord.xy+t);for(int i=0;i<7;i++){c+=texture2D(tDiffuse,u-d*w*((float(i)+j)/7.)).rgb;}c/=7.;
   float l=dot(c,vec3(.3,.59,.11));c*=1.-.3*smoothstep(.45,1.15,r);c+=(h(gl_FragCoord.xy*.9+fract(t)*91.)-.5)*.028*(1.-l*.6);gl_FragColor=vec4(c,1.);}`});comp.addPass(lens)}
const size=(w,h)=>{if(comp){comp.setPixelRatio(ren.getPixelRatio());comp.setSize(w,h);lens.uniforms.asp.value=w/h}};
const render=(speed,t)=>{if(comp){lens.uniforms.blur.value=speed;lens.uniforms.t.value=t%7;comp.render()}else ren.render(scene,cam)};
return{makeCar,setHour,follow,size,render,S,sun,headM,glowT,ready:Promise.all(waits)};
};
