// ripple water, smoke, spray, and the post-processing chain
import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { U, canvasTex, rnd } from './common.js';

const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
quad.frustumCulled = false;
const VS = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.0,1.0); }';
const pass = (renderer, mat, target) => { quad.material = mat; renderer.setRenderTarget(target); renderer.render(quad, quadCam); };

/* ---------- height-field ripple simulation + planar-reflection puddle ---------- */
export class Puddle {
  constructor(renderer, scene, center, ry, w, l) {
    this.renderer = renderer; this.w = w; this.l = l; this.center = center.clone(); this.ry = ry;
    const opt = { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    this.a = new THREE.WebGLRenderTarget(128, 256, opt); this.b = this.a.clone();
    this.sim = new THREE.ShaderMaterial({
      uniforms: { tex: { value: null }, drops: { value: Array.from({ length: 16 }, () => new THREE.Vector3()) }, size: { value: new THREE.Vector2(w, l) } },
      vertexShader: VS,
      fragmentShader: `uniform sampler2D tex; uniform vec3 drops[16]; uniform vec2 size; varying vec2 vUv;
        void main(){ vec2 e=vec2(1.0/128.0,1.0/256.0); vec2 c=texture2D(tex,vUv).rg;
          float n=texture2D(tex,vUv+vec2(e.x,0)).r+texture2D(tex,vUv-vec2(e.x,0)).r+texture2D(tex,vUv+vec2(0,e.y)).r+texture2D(tex,vUv-vec2(0,e.y)).r;
          float nx=(n*.5-c.g)*.986;
          for(int i=0;i<16;i++){ if(drops[i].z!=0.0){ float d=length((vUv-drops[i].xy)*size); nx+=drops[i].z*max(0.0,1.0-d*d/.2); } }
          gl_FragColor=vec4(clamp(nx,-2.0,2.0), c.r, 0.0, 1.0); }`,
    });
    this.queue = [];
    const mesh = new Reflector(new THREE.PlaneGeometry(w, l), {
      textureWidth: 384, textureHeight: 640, clipBias: .003,
      shader: {
        name: 'puddle',
        uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, ripple: { value: null }, sun: { value: U.sunW.value }, on: { value: 1 } },
        vertexShader: `uniform mat4 textureMatrix; varying vec4 vP; varying vec2 vUv; varying vec3 vW;
          void main(){ vUv=uv; vP=textureMatrix*vec4(position,1.0); vW=(modelMatrix*vec4(position,1.0)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.0); }`,
        fragmentShader: `uniform vec3 color, sun; uniform sampler2D tDiffuse, ripple; uniform float on; varying vec4 vP; varying vec2 vUv; varying vec3 vW;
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
            gl_FragColor=vec4(col, a*.96); }`,
      },
    });
    mesh.material.transparent = true; mesh.material.depthWrite = false;
    mesh.rotation.set(-Math.PI / 2, 0, ry, 'YXZ'); mesh.rotation.order = 'YXZ'; mesh.rotation.set(-Math.PI / 2, ry, 0);
    mesh.position.copy(center).setY(.045);
    mesh.layers.set(2);              // main camera only: not in cube map or car mask
    scene.add(mesh); mesh.updateMatrixWorld();
    this.mesh = mesh; this.scene = scene;
    this.inv = mesh.matrixWorld.clone().invert();
  }
  dispose() { this.scene.remove(this.mesh); this.mesh.geometry.dispose(); this.mesh.dispose(); this.a.dispose(); this.b.dispose(); this.sim.dispose(); }
  // returns plane uv if the world point lies on the water
  uvAt(p) {
    const v = p.clone().setY(this.mesh.position.y).applyMatrix4(this.inv);
    const u = v.x / this.w + .5, t = v.y / this.l + .5;
    const qx = u * 2 - 1, qy = t * 2 - 1;
    return Math.hypot(qx ** 3, qy ** 3) < .9 ? [u, t] : null;
  }
  drop(uv, s) { if (this.queue.length < 40) this.queue.push([uv[0], uv[1], s]); }
  step(on) {
    if (on && rnd() < .12) this.drop([rnd(.2, .8), rnd(.1, .9)], .1);
    const d = this.sim.uniforms.drops.value;
    for (let i = 0; i < 16; i++) { const q = this.queue.shift(); q ? d[i].set(...q) : d[i].set(0, 0, 0); }
    this.sim.uniforms.tex.value = this.a.texture;
    pass(this.renderer, this.sim, this.b);
    [this.a, this.b] = [this.b, this.a];
    this.mesh.material.uniforms.ripple.value = this.a.texture;
    this.mesh.material.uniforms.on.value = on ? 1 : 0;
  }
}

/* ---------- sun-lit smoke: noisy impostor puffs with self-shadowing ---------- */
export class Smoke {
  constructor(scene, max = 260) {
    this.max = max; this.list = [];
    const noise = canvasTex(128, 128, (c, w) => {
      c.fillStyle = '#808080'; c.fillRect(0, 0, w, w);
      for (let i = 0; i < 260; i++) {
        const x = rnd(w), y = rnd(w), r = rnd(6, 24), v = rnd() < .5 ? 0 : 255;
        for (const dx of [-w, 0, w]) for (const dy of [-w, 0, w]) {
          const g = c.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
          g.addColorStop(0, `rgba(${v},${v},${v},.34)`); g.addColorStop(1, `rgba(${v},${v},${v},0)`);
          c.fillStyle = g; c.fillRect(x + dx - r, y + dy - r, r * 2, r * 2);
        }
      }
    }, { srgb: false, repeat: true });
    const g = new THREE.InstancedBufferGeometry();
    g.index = new THREE.PlaneGeometry(1, 1).index;
    g.setAttribute('position', new THREE.PlaneGeometry(1, 1).attributes.position);
    this.aPos = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4);
    this.aDat = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3);
    g.setAttribute('iPos', this.aPos); g.setAttribute('iDat', this.aDat); g.instanceCount = 0;
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { noise: { value: noise }, sunView: U.sunView, time: U.time },
      vertexShader: `attribute vec4 iPos; attribute vec3 iDat; varying vec2 vQ; varying vec3 vDat; varying float vY, vZ; varying vec3 vDir;
        void main(){ vQ=position.xy*2.0; vDat=iDat; vec4 mv=viewMatrix*vec4(iPos.xyz,1.0); mv.xy+=position.xy*iPos.w;
          vY=iPos.y+position.y*iPos.w; vDir=normalize(mv.xyz); vZ=-mv.z; gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `uniform sampler2D noise; uniform vec3 sunView; uniform float time; varying vec2 vQ; varying vec3 vDat, vDir; varying float vY, vZ;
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
          gl_FragColor=vec4(col,a); }`,
    }));
    this.mesh.frustumCulled = false; this.mesh.layers.set(2); this.mesh.renderOrder = 5;
    scene.add(this.mesh);
  }
  emit(p, vx, vy, vz, size = 1, tint = 1) {
    if (this.list.length >= this.max) this.list.shift();
    this.list.push({ x: p.x + rnd(-.3, .3), y: p.y + rnd(.15), z: p.z + rnd(-.3, .3), vx: vx + rnd(-.8, .8), vy: vy + rnd(.3, 1.3), vz: vz + rnd(-.8, .8), t: 0, life: rnd(1.3, 2.4), s: size * rnd(.8, 1.2), r: rnd(6.28), w: rnd(-.6, .6), tint });
  }
  update(dt, cam) {
    const k = Math.exp(-1.8 * dt);
    this.list = this.list.filter((q) => (q.t += dt) < q.life);
    for (const q of this.list) {
      q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; q.vx *= k; q.vz *= k; q.vy = q.vy * k + .25 * dt; q.r += q.w * dt;
      q.d = (q.x - cam.x) ** 2 + (q.y - cam.y) ** 2 + (q.z - cam.z) ** 2;
    }
    const sorted = this.list.slice().sort((a, b) => b.d - a.d), P = this.aPos.array, D = this.aDat.array;
    sorted.forEach((q, i) => {
      const f = q.t / q.life;
      P.set([q.x, q.y, q.z, q.s * (.6 + f * 2.2)], i * 4);
      D.set([Math.min(q.t * 9, 1) * (1 - f) * (1 - f) * .6, q.r, q.tint], i * 3);
    });
    this.aPos.needsUpdate = this.aDat.needsUpdate = true;
    this.mesh.geometry.instanceCount = sorted.length;
  }
}

/* ---------- water spray ---------- */
export class Spray {
  constructor(scene, max = 500) {
    this.max = max; this.n = 0; this.p = new Float32Array(max * 3); this.v = new Float32Array(max * 3); this.t = new Float32Array(max);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3));
    const dot = canvasTex(32, 32, (c) => { const gr = c.createRadialGradient(16, 16, 0, 16, 16, 15); gr.addColorStop(0, '#fff'); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, 32, 32); });
    this.pts = new THREE.Points(g, new THREE.PointsMaterial({ map: dot, color: 0xd5ecff, size: .2, transparent: true, depthWrite: false, opacity: .85 }));
    this.pts.frustumCulled = false; this.pts.layers.set(2); this.p.fill(-99); scene.add(this.pts);
  }
  emit(x, y, z, vx, vy, vz) {
    const i = this.n++ % this.max; this.p.set([x, y, z], i * 3); this.v.set([vx, vy, vz], i * 3); this.t[i] = 1.1;
  }
  update(dt) {
    for (let i = 0; i < this.max; i++) {
      if (this.t[i] <= 0) continue;
      this.t[i] -= dt; this.v[i * 3 + 1] -= 14 * dt;
      for (let k = 0; k < 3; k++) this.p[i * 3 + k] += this.v[i * 3 + k] * dt;
      if (this.t[i] <= 0 || this.p[i * 3 + 1] < 0) { this.p[i * 3 + 1] = -99; this.t[i] = 0; }
    }
    this.pts.geometry.attributes.position.needsUpdate = true;
  }
}

/* ---------- post: car mask, god rays, motion blur, heat haze, tone map ---------- */
export class Post {
  constructor(renderer) {
    this.r = renderer;
    this.on = { rays: true, blur: true, haze: true };
    this.rayScale = .4;
    this.prevVP = new THREE.Matrix4();
    this.maskMat = new THREE.ShaderMaterial({
      uniforms: { depth: { value: null }, res: { value: new THREE.Vector2() }, near: { value: .3 }, far: { value: 1500 } },
      vertexShader: `void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `uniform sampler2D depth; uniform vec2 res; uniform float near, far;
        float lin(float d){ return near*far/(far-d*(far-near)); }
        void main(){ float d=texture2D(depth, gl_FragCoord.xy/res).r; if(lin(gl_FragCoord.z)>lin(d)+.25) discard; gl_FragColor=vec4(1.0); }`,
      side: THREE.DoubleSide,
    });
    this.rayMat = new THREE.ShaderMaterial({
      uniforms: { depth: { value: null }, color: { value: null }, sunUv: { value: new THREE.Vector2() }, aspect: { value: 1 } },
      vertexShader: VS,
      fragmentShader: `uniform sampler2D depth, color; uniform vec2 sunUv; uniform float aspect; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); }
        void main(){ vec2 d=(sunUv-vUv); float len=length(d); d*=min(1.0,.9/max(len,.001))/40.0;
          vec2 uv=vUv+d*h(vUv); float acc=0.0, w=1.0;
          for(int i=0;i<40;i++){
            vec2 c=clamp(uv,0.001,.999);
            if(texture2D(depth,c).r>.99999){ vec2 q=(c-sunUv)*vec2(aspect,1.0); acc+=w*(exp(-dot(q,q)*40.0)+.004); }
            uv+=d; w*=.965; }
          gl_FragColor=vec4(vec3(acc/17.0),1.0); }`,
    });
    this.final = new THREE.ShaderMaterial({
      uniforms: {
        color: { value: null }, depth: { value: null }, mask: { value: null }, rays: { value: null }, rayAmt: { value: 0 },
        dof: { value: 1 }, sharpen: { value: .22 }, exposure: { value: .82 }, flash: { value: 0 }, texel: { value: new THREE.Vector2() },
        invVP: { value: new THREE.Matrix4() }, prevVP: { value: new THREE.Matrix4() }, blur: { value: 0 }, time: U.time, aspect: { value: 1 },
        haze: { value: Array.from({ length: 6 }, () => new THREE.Vector4()) }, hazeZ: { value: new Float32Array(6) }, near: { value: .3 }, far: { value: 1500 },
      },
      vertexShader: VS,
      fragmentShader: `uniform float sharpen, exposure, flash, dof; uniform vec2 texel; uniform sampler2D color, depth, mask, rays; uniform float rayAmt, blur, time, aspect, near, far; uniform mat4 invVP, prevVP;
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
          gl_FragColor=vec4(col+(h(vUv*731.0)-.5)/255.0,1.0); }`,
    });
  }
  resize(w, h, samples) {
    for (const t of [this.scene, this.mask, this.rays]) t?.dispose();
    this.scene = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples, depthTexture: new THREE.DepthTexture(w, h, THREE.UnsignedIntType) });
    this.mask = new THREE.WebGLRenderTarget(w >> 1, h >> 1, { depthBuffer: true });
    this.rays = new THREE.WebGLRenderTarget(w >> 2, h >> 2, { type: THREE.HalfFloatType, depthBuffer: false });
    this.maskMat.uniforms.res.value.set(w >> 1, h >> 1);
    this.final.uniforms.texel.value.set(1 / w, 1 / h); this.maskDirty = true;
    this.final.uniforms.aspect.value = this.rayMat.uniforms.aspect.value = w / h;
  }
  render(scene, cam, sunDir, motion, haze) {
    const r = this.r, F = this.final.uniforms;
    cam.layers.enableAll();
    r.setRenderTarget(this.scene); r.render(scene, cam);
    r.shadowMap.needsUpdate = false;
    // car mask (only needed for motion blur)
    if ((this.on.blur && motion > 0) || this.maskDirty) {
    this.maskDirty = false;
    this.maskMat.uniforms.depth.value = this.scene.depthTexture;
    cam.layers.set(1); scene.overrideMaterial = this.maskMat;
    r.setRenderTarget(this.mask); r.setClearColor(0x000000, 1); r.clear(); r.render(scene, cam);
    scene.overrideMaterial = null; cam.layers.enableAll();
    }
    // god rays
    const fwd = cam.getWorldDirection(new THREE.Vector3()), facing = fwd.dot(sunDir);
    let amt = 0;
    if (this.on.rays && facing > .15) {
      const s = cam.position.clone().addScaledVector(sunDir, 1000).project(cam);
      this.rayMat.uniforms.sunUv.value.set(s.x * .5 + .5, s.y * .5 + .5);
      this.rayMat.uniforms.depth.value = this.scene.depthTexture;
      amt = THREE.MathUtils.smoothstep(facing, .15, .7) * this.rayScale;
      pass(r, this.rayMat, this.rays);
    }
    const vp = new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    F.color.value = this.scene.texture; F.depth.value = this.scene.depthTexture; F.mask.value = this.mask.texture; F.rays.value = this.rays.texture;
    F.rayAmt.value = amt;
    F.invVP.value.copy(vp).invert(); F.prevVP.value.copy(this.prevVP); this.prevVP.copy(vp);
    F.blur.value = this.on.blur ? motion : 0;
    for (let i = 0; i < 6; i++) {
      const h = this.on.haze ? haze[i] : null;
      F.haze.value[i].set(0, 0, 0, 0);
      if (!h) continue;
      const v = h.clone().applyMatrix4(cam.matrixWorldInverse), dist = -v.z;
      if (dist < 1 || dist > 60) continue;
      const s = h.clone().project(cam), rad = 1.5 / (dist * Math.tan(cam.fov * Math.PI / 360) * 2);
      F.haze.value[i].set(s.x * .5 + .5, s.y * .5 + .5, rad, .016 * Math.min(1, 8 / dist));
      F.hazeZ.value[i] = dist - 1.8;
    }
    pass(r, this.final, null);
  }
}

/* ---------- rain: short streaks that travel with the camera ---------- */
export class Rain {
  constructor(scene, count = 420) {
    const p = new Float32Array(count * 6), end = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) { const x = Math.random() * 40, y = Math.random() * 18, z = Math.random() * 40; p.set([x, y, z, x, y, z], i * 6); end[i * 2 + 1] = 1; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('end', new THREE.BufferAttribute(end, 1));
    this.mesh = new THREE.LineSegments(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { time: U.time },
      vertexShader: `attribute float end; uniform float time; varying float vA;
        void main(){ vec3 q=position; q.y=mod(q.y-time*19.0, 18.0);
          q.xz=mod(q.xz-cameraPosition.xz, 40.0)-20.0+cameraPosition.xz; q.y+=cameraPosition.y-7.0+end*.55; q.x+=end*.07;
          vA=1.0-end*.8; gl_Position=projectionMatrix*viewMatrix*vec4(q,1.0); }`,
      fragmentShader: 'varying float vA; void main(){ gl_FragColor=vec4(.75,.82,.95,.34*vA); }',
    }));
    this.mesh.frustumCulled = false; this.mesh.layers.set(2); this.mesh.visible = false; scene.add(this.mesh);
  }
}
