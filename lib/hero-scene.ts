// Original procedural mesh artwork for MEBAA, not photography or a product specification.
type Vec = [number, number, number]
type Surface = (u: number, v: number) => Vec
type Mesh = number[]
const PI = Math.PI
const TAU = PI * 2
const sub = (a: Vec, b: Vec): Vec => [a[0]-b[0], a[1]-b[1], a[2]-b[2]]
const cross = (a: Vec, b: Vec): Vec => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]]
const unit = (a: Vec): Vec => { const m = Math.hypot(...a) || 1; return [a[0]/m,a[1]/m,a[2]/m] }
const color = (hex: string): Vec => [0,2,4].map(i => parseInt(hex.slice(i,i+2),16)/255) as Vec

// Position, surface normal, RGB color, material selector.
function surface(out: Mesh, fn: Surface, cols: number, rows: number, shade: Vec, material: number, reverse = false) {
  const normal = (u: number, v: number) => {
    const du = sub(fn(u+.0005,v),fn(u-.0005,v))
    const dv = sub(fn(u,v+.0005),fn(u,v-.0005))
    return unit(reverse ? cross(dv,du) : cross(du,dv))
  }
  const vertex = (u: number, v: number) => out.push(...fn(u,v),...normal(u,v),...shade,material)
  for(let j=0;j<rows;j++) for(let i=0;i<cols;i++) {
    const u=i/cols, v=j/rows, U=(i+1)/cols, V=(j+1)/rows
    vertex(u,v);vertex(U,v);vertex(U,V);vertex(u,v);vertex(U,V);vertex(u,V)
  }
}

function lathe(out: Mesh, profile: readonly [number,number][], x: number, z: number, shade: Vec, material=1) {
  for(let i=0;i<profile.length-1;i++){
    const [r,y]=profile[i], [R,Y]=profile[i+1]
    surface(out,(u,v)=>{const radius=r+(R-r)*v; return [x+radius*Math.cos(u*TAU),y+(Y-y)*v,z+radius*Math.sin(u*TAU)]},48,1,shade,material,true)
  }
}
function mound(out: Mesh,x:number,y:number,z:number,r:number,h:number,shade:Vec){
  surface(out,(u,v)=>{const t=Math.max(.002,Math.min(1,v)); const a=u*TAU;const ripple=.013*Math.sin(a*11+t*27)*Math.sin(t*32);return [x+r*t*Math.cos(a),y+h*(1-Math.pow(t,1.26))+ripple,z+r*t*Math.sin(a)]},48,18,shade,2)
}
function ellipsoid(out: Mesh, x:number,y:number,z:number, rx:number,ry:number,rz:number, shade:Vec, material=2){
  surface(out,(u,v)=>{const a=u*TAU,b=PI*Math.max(.0001,Math.min(.9999,v));const wobble=1+.07*Math.sin(3*a+2*b);return [x+rx*Math.sin(b)*Math.cos(a)*wobble,y+ry*Math.cos(b),z+rz*Math.sin(b)*Math.sin(a)*wobble]},12,8,shade,material)
}
function leaf(out:Mesh,x:number,y:number,z:number,length:number,angle:number){
  const green=color('567c2b'), co=Math.cos(angle),si=Math.sin(angle)
  surface(out,(u,v)=>{const t=Math.max(0,Math.min(1,v));const width=Math.sin(PI*t)*length*.25;const side=(u*2-1)*width;const along=(t-.5)*length;return [x+along*co-side*si,y+.15*Math.sin(PI*t)+.11*(1-Math.abs(u*2-1))*Math.sin(PI*t),z+along*si+side*co]},12,16,green,3,true)
}
function chili(out:Mesh,x:number,y:number,z:number,length:number,angle:number){
  const co=Math.cos(angle),si=Math.sin(angle)
  surface(out,(u,v)=>{const t=Math.max(.001,Math.min(.999,v));const a=TAU*u;const r=length*.115*Math.pow(Math.sin(PI*t),.65)*(1.1-.7*t)*(1+.07*Math.sin(7*a+19*t));const along=(t-.5)*length, side=length*.16*Math.sin(PI*t)+r*Math.cos(a);return [x+along*co-side*si,y+r*Math.sin(a),z+along*si+side*co]},20,24,color('a62b16'),4)
  ellipsoid(out,x-length*.47*co,y,z-length*.47*si,length*.08,length*.045,length*.08,color('657a32'),3)
}
function seeded(seed:number){ return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296} }

export function createHeroGeometry(){
  const platter:Mesh=[], bean:Mesh=[], pepper:Mesh=[], herb:Mesh=[], grain:Mesh=[]
  lathe(platter,[[.01,-1.18],[1.18,-1.18],[1.57,-1.08],[1.86,-.89],[1.97,-.71],[1.96,-.62],[1.88,-.60],[1.79,-.72],[1.55,-.84],[.01,-.88]],0,0,color('a66d38'))
  const bowls:[number,number,string][]=[[-.82,.32,'bd431b'],[.80,.35,'d96a24'],[0,-.78,'dbb064']]
  for(const [x,z,tint] of bowls){
    lathe(platter,[[.01,-.84],[.41,-.84],[.62,-.71],[.71,-.49],[.72,-.41],[.68,-.37],[.63,-.42],[.55,-.58],[.01,-.65]],x,z,color('8d522b'))
    mound(platter,x,-.41,z,.62,.35,color(tint))
  }
  const random=seeded(293)
  for(let i=0;i<44;i++){
    const angle=random()*TAU, radius=1.31+random()*.36
    const x=Math.cos(angle)*radius,z=Math.sin(angle)*radius
    ellipsoid(platter,x,-.71+random()*.045,z,.074,.065,.069,color(i%3===0?'dfb86e':'e8c68b'))
  }
  chili(platter,-.35,-.33,.86,.85,-.25); chili(platter,.15,-.32,.93,.75,.65)
  for(let i=0;i<6;i++) leaf(platter,1.04,-.28,-.72,.64,i*.88)
  ellipsoid(bean,0,0,0,.115,.10,.105,color('e4bd7e'))
  chili(pepper,0,0,0,.73,.1)
  leaf(herb,0,0,0,.57,.25)
  ellipsoid(grain,0,0,0,.035,.033,.034,color('c84a1f'))
  return { platter:new Float32Array(platter), bean:new Float32Array(bean), pepper:new Float32Array(pepper), herb:new Float32Array(herb), grain:new Float32Array(grain) }
}
export const VERTEX_SHADER = `
attribute vec3 aPosition;
attribute vec3 aNormal;
attribute vec3 aColor;
attribute float aMaterial;
uniform vec3 uOffset;
uniform float uSpin;
uniform float uAspect;
varying vec3 vNormal;
varying vec3 vLocal;
varying vec3 vColor;
varying float vMaterial;
void main(){
  float c=cos(uSpin), s=sin(uSpin);
  mat3 ry=mat3(c,0.,-s,0.,1.,0.,s,0.,c);
  float t=uSpin*.55;
  mat3 rz=mat3(cos(t),sin(t),0.,-sin(t),cos(t),0.,0.,0.,1.);
  vec3 p=rz*ry*aPosition+uOffset;
  vNormal=rz*ry*aNormal;
  vLocal=aPosition; vColor=aColor; vMaterial=aMaterial;
  float sy=.74*p.y-.673*p.z;
  float depth=.673*p.y+.74*p.z;
  gl_Position=vec4(p.x*.46/max(1.,uAspect), (sy+.16)*.46*min(1.,uAspect), -depth*.18,1.);
}
`
export const FRAGMENT_SHADER = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec3 vNormal;
varying vec3 vLocal;
varying vec3 vColor;
varying float vMaterial;
float hash(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,39.425)))*43758.5453);}
void main(){
  vec3 n=normalize(vNormal+vec3(.00001));
  vec3 light=normalize(vec3(-.55,1.,.65));
  float diffuse=max(dot(n,light),0.);
  float back=max(dot(n,normalize(vec3(.6,.3,-.9))),0.);
  float grain=hash(floor(vLocal*170.));
  vec3 base=vColor;
  if(vMaterial<1.5){
    float rings=sin(length(vLocal.xz)*95.+sin(vLocal.z*8.)*3.+sin(vLocal.y*24.)*2.);
    base*=.88+.14*rings+.15*grain;
  }else if(vMaterial<2.5){
    base*=.83+.35*grain;
  }else if(vMaterial<3.5){
    base*=.9+.15*sin(vLocal.x*37.+vLocal.z*23.)+.12*grain;
  }else{
    base*=.86+.16*grain;
  }
  float spec=pow(max(dot(n,normalize(light+vec3(0.,.67,.74))),0.),vMaterial>3.5?23.:45.);
  vec3 rgb=base*(.52+.67*diffuse+.12*back)+spec*(vMaterial>3.5?.20:.075);
  gl_FragColor=vec4(clamp(rgb,0.,1.),1.);
}
`
export type HeroRenderer = { setPlaying: (value:boolean)=>void; dispose:()=>void }

export function createHeroRenderer(canvas:HTMLCanvasElement):HeroRenderer {
  const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false,powerPreference:'low-power'})
  if(!gl) throw new Error('WebGL unavailable')
  const makeShader=(type:number,source:string)=>{
    const shader=gl.createShader(type)
    if(!shader) throw new Error('Shader allocation failed')
    gl.shaderSource(shader,source);gl.compileShader(shader)
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){
      const reason=gl.getShaderInfoLog(shader);gl.deleteShader(shader);throw new Error(reason||'Shader compilation failed')
    }
    return shader
  }
  const vs=makeShader(gl.VERTEX_SHADER,VERTEX_SHADER),fs=makeShader(gl.FRAGMENT_SHADER,FRAGMENT_SHADER)
  const program=gl.createProgram()
  if(!program) throw new Error('Program allocation failed')
  gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);gl.deleteShader(vs);gl.deleteShader(fs)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)){ const reason=gl.getProgramInfoLog(program);gl.deleteProgram(program);throw new Error(reason||'WebGL link failed') }
  gl.useProgram(program)
  const attrs=['aPosition','aNormal','aColor','aMaterial'].map(name=>gl.getAttribLocation(program,name))
  const offset=gl.getUniformLocation(program,'uOffset'),spin=gl.getUniformLocation(program,'uSpin'),aspect=gl.getUniformLocation(program,'uAspect')
  const geometry=createHeroGeometry()
  const buffers=Object.entries(geometry).map(([name,data])=>{
    const buffer=gl.createBuffer();if(!buffer) throw new Error('Mesh allocation failed')
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW)
    return {name,buffer,count:data.length/10}
  })
  const draw=(name:string,x:number,y:number,z:number,rotation:number)=>{
    const mesh=buffers.find(b=>b.name===name);if(!mesh)return
    gl.bindBuffer(gl.ARRAY_BUFFER,mesh.buffer)
    attrs.forEach((index,i)=>{if(index>=0){gl.enableVertexAttribArray(index);gl.vertexAttribPointer(index,i===3?1:3,gl.FLOAT,false,40,i*12)}})
    gl.uniform3f(offset,x,y,z);gl.uniform1f(spin,rotation);gl.drawArrays(gl.TRIANGLES,0,mesh.count)
  }
  gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0)
  const rng=seeded(427),particles=Array.from({length:26},(_,i)=>({
    name:i%7===0?'pepper':i%5===0?'herb':i%3===0?'grain':'bean',
    x:(rng()-.5)*3.25,z:(rng()-.5)*1.6,phase:rng(),speed: .10+rng()*.10,spin:(rng()-.5)*3
  }))
  let frame=0,time=0,last=0,playing=false,disposed=false
  const render=()=>{
    if(disposed||gl.isContextLost())return
    const ratio=Math.min(window.devicePixelRatio||1,1.5)
    const width=Math.max(1,Math.min(1000,Math.round(canvas.clientWidth*ratio)))
    const height=Math.max(1,Math.min(1000,Math.round(canvas.clientHeight*ratio)))
    if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
    gl.viewport(0,0,width,height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
    gl.uniform1f(aspect,width/height)
    draw('platter',0,0,0,0)
    particles.forEach(p=>{
      const phase=(p.phase+time*p.speed)%1
      if(phase<.04||phase>.94)return
      draw(p.name,p.x+.13*Math.sin(phase*TAU),2.35-2.5*phase,p.z,time*p.spin+p.phase*TAU)
    })
  }
  const tick=(now:number)=>{
    frame=0;if(!playing||disposed)return
    if(!last||now-last>=32){if(last)time+=Math.min((now-last)/1000,.08);last=now;render()}
    frame=requestAnimationFrame(tick)
  }
  const resize=()=>render()
  const observer=typeof ResizeObserver==='undefined'?undefined:new ResizeObserver(resize)
  observer?.observe(canvas);window.addEventListener('resize',resize);render()
  return {
    setPlaying(value){if(disposed||playing===value)return;playing=value;last=0;if(playing)frame=requestAnimationFrame(tick);else if(frame){cancelAnimationFrame(frame);frame=0}},
    dispose(){disposed=true;playing=false;if(frame)cancelAnimationFrame(frame);observer?.disconnect();window.removeEventListener('resize',resize);buffers.forEach(b=>gl.deleteBuffer(b.buffer));gl.deleteProgram(program)}
  }
}
