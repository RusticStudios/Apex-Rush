// Sparks, fire, flying debris and sparkling glitter.
import * as THREE from 'three';

const R = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));

export class Sparks {
  constructor(scene, max = 500) {
    this.max = max; this.n = 0; this.p = new Float32Array(max * 3); this.v = new Float32Array(max * 3); this.t = new Float32Array(max);
    this.pos = new Float32Array(max * 6); this.col = new Float32Array(max * 6);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('color', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
    this.mesh = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.mesh.frustumCulled = false; this.mesh.layers.set(2); scene.add(this.mesh);
  }
  burst(x, y, z, dx, dz, n, speed, cvx = 0, cvz = 0) {
    for (let k = 0; k < n; k++) {
      const i = this.n++ % this.max;
      this.p.set([x, y + R(-.1, .3), z], i * 3);
      this.v.set([dx * R(2, speed) + R(-4, 4) + cvx * .6, R(1, 7), dz * R(2, speed) + R(-4, 4) + cvz * .6], i * 3);
      this.t[i] = R(.3, .9);
    }
  }
  update(dt) {
    let live = false;
    for (let i = 0; i < this.max; i++) {
      const a = i * 3, b = i * 6;
      if (this.t[i] <= 0) { this.col.fill(0, b, b + 6); continue; }
      live = true; this.t[i] -= dt; this.v[a + 1] -= 18 * dt;
      for (let k = 0; k < 3; k++) this.p[a + k] += this.v[a + k] * dt;
      if (this.p[a + 1] < .03) { this.p[a + 1] = .03; this.v[a + 1] *= -.45; this.v[a] *= .7; this.v[a + 2] *= .7; }
      const h = Math.max(0, Math.min(1, this.t[i] * 2));
      for (let k = 0; k < 3; k++) { this.pos[b + k] = this.p[a + k]; this.pos[b + 3 + k] = this.p[a + k] - this.v[a + k] * .028; }
      this.col.set([6 * h, 4.2 * h * h, 1.6 * h * h * h, 1.6 * h, .5 * h * h, 0], b);
    }
    this.mesh.visible = live || this.was; this.was = live;
    if (!this.mesh.visible) return;
    this.mesh.geometry.attributes.position.needsUpdate = this.mesh.geometry.attributes.color.needsUpdate = true;
  }
  clear() { this.t.fill(0); this.col.fill(0); this.mesh.geometry.attributes.color.needsUpdate = true; }
}

export class Fire {
  constructor(scene, max = 220) {
    this.max = max; this.list = [];
    const g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(1, 1);
    g.index = q.index; g.setAttribute('position', q.attributes.position);
    this.a = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4);
    this.b = new THREE.InstancedBufferAttribute(new Float32Array(max * 2), 2);
    g.setAttribute('iPos', this.a); g.setAttribute('iAge', this.b); g.instanceCount = 0;
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec4 iPos; attribute vec2 iAge; varying vec2 vQ, vA;
        void main(){ vQ=position.xy*2.0; vA=iAge; vec4 mv=viewMatrix*vec4(iPos.xyz,1.0); mv.xy+=position.xy*iPos.w; gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `varying vec2 vQ, vA;
        float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); }
        float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+1.0),f.x), f.y); }
        void main(){ float k=n(vQ*2.6+vec2(vA.y*9.0, -vA.x*4.0));
          float d=clamp((1.0-length(vQ))*1.8+(k-.55)*1.4,0.0,1.0)*smoothstep(1.0,.65,length(vQ)); if(d<.01) discard;
          vec3 c=mix(vec3(5.0,3.4,1.2), vec3(3.0,.8,.05), smoothstep(0.0,.4,vA.x));
          c=mix(c, vec3(.7,.06,0.0), smoothstep(.45,1.0,vA.x));
          gl_FragColor=vec4(c, d*(1.0-vA.x)); }`,
    }));
    this.mesh.frustumCulled = false; this.mesh.layers.set(2); this.mesh.renderOrder = 6; scene.add(this.mesh);
  }
  emit(x, y, z, size = 1, vx = 0, vy = 2, vz = 0, life = .6) {
    if (this.list.length >= this.max) this.list.shift();
    this.list.push({ x: x + R(-.25, .25), y: y + R(-.1, .2), z: z + R(-.25, .25), vx: vx + R(-.6, .6), vy: vy + R(-.3, 1), vz: vz + R(-.6, .6), t: 0, life: life * R(.7, 1.3), s: size * R(.7, 1.3), seed: R(1) });
  }
  explode(x, z, vx, vz) {
    for (let i = 0; i < 9; i++) this.emit(x, .8, z, R(.35, .85), vx * .35 + R(-4, 4), R(0, 5), vz * .35 + R(-4, 4), R(.35, .8));
  }
  update(dt) {
    this.list = this.list.filter((p) => (p.t += dt) < p.life);
    const k = Math.exp(-2.2 * dt);
    this.list.forEach((p, i) => {
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.vx *= k; p.vz *= k; p.vy = p.vy * k + 2.5 * dt;
      const f = p.t / p.life;
      this.a.array.set([p.x, p.y, p.z, p.s * (.6 + f)], i * 4); this.b.array.set([f, p.seed], i * 2);
    });
    this.a.needsUpdate = this.b.needsUpdate = true;
    this.mesh.geometry.instanceCount = this.list.length; this.mesh.visible = this.list.length > 0;
  }
  clear() { this.list.length = 0; }
}

export class Debris {
  constructor(scene, material, max = 80) {
    this.max = max; this.n = 0; this.list = [];
    this.mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(.16, .035, .11), material, max);
    this.o = new THREE.Object3D(); this.mesh.frustumCulled = false; this.mesh.count = 0; this.mesh.layers.set(2);
    this.mesh.setColorAt(0, new THREE.Color(1, 1, 1)); scene.add(this.mesh);
  }
  burst(x, z, color, n, vx, vz) {
    for (let k = 0; k < n; k++) {
      const i = this.n++ % this.max;
      this.list[i] = { x, y: R(.4, 1), z, vx: vx * .5 + R(-6, 6), vy: R(2, 8), vz: vz * .5 + R(-6, 6), r: R(6), w: R(-12, 12), t: 3, s: R(.5, 1.6) };
      this.mesh.setColorAt(i, Math.random() < .5 ? color : new THREE.Color(.04, .04, .05));
    }
    this.mesh.instanceColor.needsUpdate = true;
  }
  update(dt) {
    this.list.forEach((p, i) => {
      p.t -= dt; p.vy -= 16 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.r += p.w * dt;
      if (p.y < .06) { p.y = .06; p.vy *= -.35; p.vx *= .8; p.vz *= .8; p.w *= .7; }
      this.o.position.set(p.x, p.y, p.z); this.o.rotation.set(p.r, p.r * .7, p.y > .1 ? p.r : 0);
      this.o.scale.setScalar(p.t > 0 ? p.s * Math.min(1, p.t * 2) : 0); this.o.updateMatrix(); this.mesh.setMatrixAt(i, this.o.matrix);
    });
    this.mesh.count = this.list.length; this.mesh.instanceMatrix.needsUpdate = true;
  }
  clear() { this.list.length = 0; this.mesh.count = 0; }
}

export class Glitter {
  constructor(scene, time, max = 500) {
    this.max = max; this.n = 0; this.p = new Float32Array(max * 3); this.v = new Float32Array(max * 3); this.t = new Float32Array(max); this.c = new Float32Array(max * 3);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('color', new THREE.BufferAttribute(this.c, 3));
    g.setAttribute('life', new THREE.BufferAttribute(this.t, 1));
    this.mesh = new THREE.Points(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { time, height: { value: 700 } },
      vertexShader: `attribute float life; attribute vec3 color; varying vec3 vC; uniform float time, height;
        void main(){ vec4 mv=modelViewMatrix*vec4(position,1.0); float tw=.55+.45*sin(time*24.0+position.x*17.0+position.y*31.0);
          vC=color*tw*3.0*clamp(life*2.0,0.0,1.0); gl_PointSize=min(48.0, height*.32*tw/max(-mv.z,1.0)); gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `varying vec3 vC; void main(){ vec2 q=gl_PointCoord*2.0-1.0;
        float star=max(0.0,1.0-length(q*vec2(1.0,6.0)))+max(0.0,1.0-length(q*vec2(6.0,1.0)))+max(0.0,1.0-length(q)*2.2);
        if(star<.02) discard; gl_FragColor=vec4(vC*star,1.0); }`,
    }));
    this.mesh.frustumCulled = false; this.mesh.layers.set(2); this.p.fill(-99); scene.add(this.mesh);
  }
  burst(x, y, z, n, color, spread = 5, vx = 0, vz = 0) {
    const col = new THREE.Color(color);
    for (let k = 0; k < n; k++) {
      const i = this.n++ % this.max;
      this.p.set([x, y, z], i * 3); this.v.set([R(-spread, spread) + vx * .7, R(-1, spread), R(-spread, spread) + vz * .7], i * 3);
      this.t[i] = R(.4, 1.2); this.c.set([col.r, col.g, col.b], i * 3);
    }
    this.mesh.geometry.attributes.color.needsUpdate = true;
  }
  update(dt) {
    for (let i = 0; i < this.max; i++) {
      if (this.t[i] <= 0) continue;
      this.t[i] -= dt; this.v[i * 3 + 1] -= 6 * dt;
      for (let k = 0; k < 3; k++) this.p[i * 3 + k] += this.v[i * 3 + k] * dt;
      if (this.t[i] <= 0) this.p[i * 3 + 1] = -99;
    }
    this.mesh.geometry.attributes.position.needsUpdate = this.mesh.geometry.attributes.life.needsUpdate = true;
  }
  clear() { this.t.fill(0); this.p.fill(-99); }
}
