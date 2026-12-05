import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/*
 * Home-page scene, drawn after the group's cover art for the fluidic-actuation paper: a pillared
 * layered metal–organic framework. Square-grid layers (thick linkers, rounded metal nodes,
 * a finer secondary grid) are stacked along y and joined by pillars; white spheres are
 * guest molecules floating in the interlayer channels.
 *
 * The camera starts outside the crystal, dives into one interlayer channel as the page
 * scrolls (dive 0 → 1), then flies along it (flight, in scene units). The framework
 * repeats every PERIOD_Z along z and the guests every GUEST_SPAN, so both are moved in
 * whole periods to stay around the camera: the channel never ends.
 */

const A = 4; // node spacing inside a layer
const LY = 8; // interlayer distance
const PERIOD_Z = 2 * A; // pillars sit on every second node
const NZ = 16; // cells along -z
const DEPTH = NZ * A;
const GUEST_SPAN = DEPTH; // multiple of PERIOD_Z
const CAM = { x: A, y: LY / 2 }; // channel axis: halfway between two layers and two pillar rows
const ENTRY_Z = -2;
const CENTER = new THREE.Vector3(0, 0, -DEPTH / 2);

const NIGHT = 0x090f20;

export type Quality = 'high' | 'low';
export type SceneOptions = { quality: Quality; intro: boolean; onReady?: () => void };
export type MofScene = {
  /** dive: 0 outside the crystal → 1 inside the channel. flight: distance along the channel. */
  setTarget(dive: number, flight: number): void;
  /** Pointer position, -1…1 on both axes. */
  setPointer(x: number, y: number): void;
  /** Accelerate down the channel; resolves when the screen is filled with light. */
  warp(ms: number): Promise<void>;
  resize(): void;
  dispose(): void;
};

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const damp = (a: number, b: number, k: number, dt: number) => a + (b - a) * (1 - Math.exp(-k * dt));
const mod = (a: number, n: number) => ((a % n) + n) % n;

// Seeded random numbers, so the framework looks the same on every visit.
function seeded(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function instanced(geo: THREE.BufferGeometry, mat: THREE.Material, list: THREE.Matrix4[]) {
  const mesh = new THREE.InstancedMesh(geo, mat, list.length);
  list.forEach((m, i) => mesh.setMatrixAt(i, m));
  mesh.instanceMatrix.needsUpdate = true;
  mesh.frustumCulled = false;
  return mesh;
}

function buildFramework(q: Quality) {
  const NX = q === 'high' ? 8 : 5; // cells on each side of x = 0
  const NL = q === 'high' ? 3 : 2; // layers on each side of y = 0
  const group = new THREE.Group();

  const linkerMat = new THREE.MeshStandardMaterial({ color: 0xbcd0ee, emissive: 0x0b1a3c, roughness: 0.24, metalness: 0.05, envMapIntensity: 0.9 });
  const fineMat = new THREE.MeshStandardMaterial({ color: 0x8ea9d4, roughness: 0.36, metalness: 0, envMapIntensity: 0.6 });
  const nodeGeo = q === 'high' ? new THREE.SphereGeometry(1, 14, 10) : new THREE.SphereGeometry(1, 10, 8);
  const rodGeo = new THREE.CylinderGeometry(1, 1, 1, q === 'high' ? 12 : 8, 1, true);

  const X = new THREE.Vector3(1, 0, 0);
  const Z = new THREE.Vector3(0, 0, 1);
  const alongX = new THREE.Quaternion().setFromAxisAngle(Z, Math.PI / 2);
  const alongZ = new THREE.Quaternion().setFromAxisAngle(X, Math.PI / 2);
  const alongY = new THREE.Quaternion();
  const nodeScale = new THREE.Vector3(0.62, 0.48, 0.62);

  const nodes: THREE.Matrix4[] = [];
  const linkers: THREE.Matrix4[] = [];
  const fine: THREE.Matrix4[] = [];
  const v = new THREE.Vector3();
  const rod = (list: THREE.Matrix4[], x: number, y: number, z: number, rot: THREE.Quaternion, r: number, len: number) =>
    list.push(new THREE.Matrix4().compose(v.set(x, y, z), rot, new THREE.Vector3(r, len, r)));

  for (let l = -NL; l <= NL; l++) {
    const y = l * LY;
    for (let i = -NX; i <= NX; i++) {
      for (let k = 0; k <= NZ; k++) {
        const x = i * A;
        const z = -k * A;
        nodes.push(new THREE.Matrix4().compose(v.set(x, y, z), alongY, nodeScale));
        if (i < NX) rod(linkers, x + A / 2, y, z, alongX, 0.3, A);
        if (k < NZ) rod(linkers, x, y, z - A / 2, alongZ, 0.3, A);
        if (i < NX && k < NZ) {
          // finer secondary grid through the middle of each cell
          rod(fine, x + A / 2, y, z - A / 2, alongX, 0.1, A);
          rod(fine, x + A / 2, y, z - A / 2, alongZ, 0.1, A);
        }
        // pillar to the layer above, on every second node
        if (l < NL && mod(i, 2) === 0 && k % 2 === 0) rod(linkers, x, y + LY / 2, z, alongY, 0.26, LY);
      }
    }
  }

  group.add(instanced(nodeGeo, linkerMat, nodes), instanced(rodGeo, linkerMat, linkers), instanced(rodGeo, fineMat, fine));
  return { group, NX, NL };
}

type Guest = { x: number; y: number; z: number; r: number; ph: number; amp: number; outer?: boolean };

function buildGuests(q: Quality, NX: number, NL: number) {
  const count = q === 'high' ? 420 : 180;
  const rand = seeded(20261201);
  const list: Guest[] = [];
  while (list.length < count) {
    const inChannel = rand() < 0.62; // most guests sit in the channel the camera flies through
    const gap = inChannel ? 0 : Math.floor(rand() * 2 * NL) - NL;
    const s = rand();
    const r = s < 0.68 ? 0.08 + rand() * 0.22 : s < 0.93 ? 0.34 + rand() * 0.3 : 0.7 + rand() * 0.38;
    const x = (rand() * 2 - 1) * NX * A;
    const y = gap * LY + r + 0.5 + rand() * Math.max(0, LY - 2 * r - 1);
    const z = -rand() * GUEST_SPAN;
    const px = x - Math.round(x / PERIOD_Z) * PERIOD_Z;
    const pz = z - Math.round(z / PERIOD_Z) * PERIOD_Z;
    if (Math.hypot(px, pz) < r + 0.6) continue; // clear of pillars
    if (gap === 0 && Math.hypot(x - CAM.x, y - CAM.y) < r + 1.15) continue; // clear of the flight path
    list.push({ x, y, z, r, ph: rand() * Math.PI * 2, amp: 0.06 + rand() * 0.2 });
  }
  // a few guests drifting just outside the crystal, seen before the dive
  const outer = q === 'high' ? 70 : 30;
  const hx = NX * A + 2;
  const hy = NL * LY + 2;
  while (list.length < count + outer) {
    const r = 0.3 + rand() * 1.1;
    const x = (rand() * 2 - 1) * (hx + 18);
    const y = (rand() * 2 - 1) * (hy + 14);
    const z = 16 - rand() * (DEPTH + 34);
    if (Math.abs(x) < hx + r && Math.abs(y) < hy + r && z < 2 + r && z > -DEPTH - 2 - r) continue; // not inside
    if (z > -2 && Math.hypot(x - CAM.x, y - CAM.y) < 12) continue; // not on the way in
    list.push({ x, y, z, r, ph: rand() * Math.PI * 2, amp: 0.5 + rand() * 1.2, outer: true });
  }
  const mat = new THREE.MeshStandardMaterial({ color: 0xf4f8ff, roughness: 0.2, metalness: 0, envMapIntensity: 1 });
  const mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, q === 'high' ? 28 : 16, q === 'high' ? 18 : 12), mat, list.length);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.frustumCulled = false;
  return { mesh, list };
}

function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, 'rgba(235,244,255,1)');
  grad.addColorStop(0.12, 'rgba(150,190,255,0.75)');
  grad.addColorStop(0.4, 'rgba(60,110,230,0.22)');
  grad.addColorStop(1, 'rgba(20,40,120,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function stars(count: number) {
  const rand = seeded(42);
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const u = rand() * 2 - 1;
    const th = rand() * Math.PI * 2;
    const rad = 260 + rand() * 420;
    const s = Math.sqrt(1 - u * u);
    pos.set([CENTER.x + rad * s * Math.cos(th), CENTER.y + rad * u, CENTER.z + rad * s * Math.sin(th)], i * 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ color: 0xc9d6ea, size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0.6, fog: false, depthWrite: false });
  return new THREE.Points(geo, mat);
}

function speedLines(count: number) {
  const rand = seeded(9);
  const base = new Float32Array(count * 3); // x, y, z of the head of each line, in camera space
  for (let i = 0; i < count; i++) {
    const a = rand() * Math.PI * 2;
    const r = 1.2 + Math.pow(rand(), 0.7) * 11;
    base.set([Math.cos(a) * r, Math.sin(a) * r * 0.55, -4 - rand() * 90], i * 3);
  }
  const pos = new Float32Array(count * 6);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
  const mat = new THREE.LineBasicMaterial({ color: 0xb4d0ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const lines = new THREE.LineSegments(geo, mat);
  lines.frustumCulled = false;
  const update = (speed: number, dt: number) => {
    const len = Math.min(26, 0.3 + speed * 0.07);
    for (let i = 0; i < count; i++) {
      let z = base[i * 3 + 2] + speed * dt;
      if (z > -1) z -= 92;
      base[i * 3 + 2] = z;
      pos.set([base[i * 3], base[i * 3 + 1], z, base[i * 3], base[i * 3 + 1], z - len], i * 6);
    }
    geo.attributes.position.needsUpdate = true;
  };
  return { lines, update };
}

function bezier(p0: THREE.Vector3, p1: THREE.Vector3, p2: THREE.Vector3, p3: THREE.Vector3, t: number, out: THREE.Vector3) {
  const u = 1 - t;
  return out
    .copy(p0)
    .multiplyScalar(u * u * u)
    .addScaledVector(p1, 3 * u * u * t)
    .addScaledVector(p2, 3 * u * t * t)
    .addScaledVector(p3, t * t * t);
}

export function createMofScene(container: HTMLElement, opts: SceneOptions): MofScene {
  const q = opts.quality;
  const useBloom = q === 'high';

  const renderer = new THREE.WebGLRenderer({ antialias: !useBloom, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(NIGHT, 1);
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(NIGHT);
  const fog = new THREE.FogExp2(NIGHT, 0.004);
  scene.fog = fog;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 900);
  scene.add(camera);

  // crystal (rotates while seen from outside) → inner (re-centres) → framework (moves in whole periods)
  const crystal = new THREE.Group();
  crystal.position.copy(CENTER);
  const inner = new THREE.Group();
  inner.position.copy(CENTER).multiplyScalar(-1);
  crystal.add(inner);
  scene.add(crystal);

  const fw = buildFramework(q);
  inner.add(fw.group);
  const guests = buildGuests(q, fw.NX, fw.NL);
  inner.add(guests.mesh);

  scene.add(new THREE.HemisphereLight(0xb8d0ff, 0x0a1430, 0.75));
  const key = new THREE.DirectionalLight(0xf4f8ff, 1.05);
  key.position.set(-30, 60, 40);
  scene.add(key);
  const under = new THREE.DirectionalLight(0x3d6dff, 0.7); // blue fill on the undersides, as on the cover
  under.position.set(20, -40, 10);
  scene.add(under);
  const core = new THREE.PointLight(0x5d8fff, 260, 0, 2);
  scene.add(core);

  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: glowTexture(), color: 0x8fb6ff, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false }),
  );
  scene.add(glow);

  const sky = stars(q === 'high' ? 1100 : 500);
  scene.add(sky);

  const speed = speedLines(q === 'high' ? 260 : 140);
  camera.add(speed.lines);

  let composer: EffectComposer | null = null;
  let bloom: UnrealBloomPass | null = null;
  if (useBloom) {
    const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
    composer = new EffectComposer(renderer, rt);
    composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.5, 0.55, 0.8);
    composer.addPass(bloom);
    composer.addPass(new OutputPass());
  }

  // ---- state ----
  let targetDive = 0;
  let targetFlight = 0;
  let dive = 0;
  let flight = 0;
  let drift = 0;
  let warpDist = 0;
  let prevD = 0;
  let vel = 0;
  let introT = opts.intro ? 0 : 1;
  let t = 0;
  let px = 0;
  let py = 0;
  let yaw = 0;
  let pitch = 0;
  let warpState: { start: number; dur: number; resolve: () => void; done: boolean } | null = null;
  let ready = false;

  let hero = { pos: new THREE.Vector3(), target: new THREE.Vector3(), fov: 34 };
  let aspect = 1;
  const insideFov = () => (aspect >= 1 ? 60 : 76);

  function computeHero() {
    const wide = aspect >= 1.05;
    const fov = wide ? 34 : 50;
    const dist = wide ? 150 : 215;
    const dir = new THREE.Vector3(-0.42, 0.3, 1).normalize();
    const pos = CENTER.clone().addScaledVector(dir, dist);
    const fwd = CENTER.clone().sub(pos).normalize();
    const right = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize();
    const up = new THREE.Vector3().crossVectors(right, fwd);
    const halfH = Math.tan(THREE.MathUtils.degToRad(fov / 2)) * dist;
    const target = CENTER.clone();
    if (wide) target.addScaledVector(right, -halfH * aspect * 0.4); // crystal to the right of the headline
    else target.addScaledVector(up, halfH * 0.34); // crystal below the headline
    hero = { pos, target, fov };
  }

  function resize() {
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    aspect = w / h;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    if (composer && bloom) {
      composer.setPixelRatio(renderer.getPixelRatio());
      composer.setSize(w, h);
      bloom.resolution.set(w, h);
    }
    computeHero();
  }
  resize();

  const E = new THREE.Vector3(CAM.x, CAM.y, ENTRY_Z);
  const P0 = new THREE.Vector3();
  const P1 = new THREE.Vector3();
  const P2 = new THREE.Vector3(CAM.x, CAM.y + 1.5, ENTRY_Z + 58);
  const pos = new THREE.Vector3();
  const look = new THREE.Vector3();
  const ahead = new THREE.Vector3();
  const local = new THREE.Vector3();
  const m4 = new THREE.Matrix4();
  const qI = new THREE.Quaternion();
  const sv = new THREE.Vector3();
  const tv = new THREE.Vector3();
  let last = performance.now();

  function frame() {
    const now = performance.now();
    const dt = Math.min((now - last) / 1000, 1 / 20);
    last = now;
    t += dt;

    // warp: forces the dive to finish and accelerates down the channel
    let wt = 0;
    if (warpState) {
      wt = clamp01((now - warpState.start) / warpState.dur);
      if (wt >= 1 && !warpState.done) {
        warpState.done = true;
        warpState.resolve();
      }
    }
    const warpDive = warpState ? easeInOut(clamp01(wt * 1.7)) : 0;

    dive = damp(dive, targetDive, 4, dt);
    flight = damp(flight, targetFlight, 3.2, dt);
    const d = Math.max(dive, warpDive);
    const inside = smooth(0.85, 1, d);

    if (introT < 1) introT = Math.min(1, introT + dt / 3.4);
    const io = easeOut(introT);

    // slow floating drift once inside; it repeats every GUEST_SPAN so it can be wrapped unseen
    if (d > 0.995) drift += dt * 1.8;
    else drift = damp(drift, 0, 2.2, dt);
    if (drift > GUEST_SPAN && flight + drift - GUEST_SPAN > 3 * A) drift -= GUEST_SPAN;
    if (warpState) warpDist += (18 + 460 * Math.pow(wt, 2.6)) * dt * smooth(0.75, 1, d);

    const D = flight + drift + warpDist;
    const v = dt > 0 ? (D - prevD) / dt : 0;
    prevD = D;
    vel = damp(vel, Math.abs(v), 6, dt);

    // camera path: outside → dive (bezier) → along the channel
    P0.copy(CENTER).addScaledVector(tv.copy(hero.pos).sub(CENTER), 1 + 1.7 * (1 - io));
    P1.copy(P0).lerp(E, 0.38);
    bezier(P0, P1, P2, E, easeInOut(d), pos);
    const zPath = ENTRY_Z - D;
    const swayX = 0.45 * Math.sin(((2 * Math.PI) / GUEST_SPAN) * zPath);
    const swayY = 0.3 * Math.sin(((4 * Math.PI) / GUEST_SPAN) * zPath + 1);
    const roll = 0.05 * Math.sin(((2 * Math.PI) / GUEST_SPAN) * zPath + 2);
    camera.position.set(pos.x + swayX * inside, pos.y + swayY * inside, pos.z - D * inside);

    ahead.copy(camera.position).add(sv.set(0, 0, -60));
    look.copy(hero.target).lerp(ahead, smooth(0.15, 0.85, d));
    camera.lookAt(look);
    yaw = damp(yaw, -px * (0.05 + 0.1 * inside), 3, dt);
    pitch = damp(pitch, py * (0.035 + 0.06 * inside), 3, dt);
    camera.rotateY(yaw);
    camera.rotateX(pitch);
    camera.rotateZ(roll * inside);

    const heroFov = hero.fov * (1 - 0.3 * (1 - io));
    camera.fov = THREE.MathUtils.lerp(heroFov, insideFov(), smooth(0.3, 1, d)) + 50 * Math.pow(wt, 2.2);
    camera.updateProjectionMatrix();

    // crystal turns slowly while seen from outside, and squares up before the camera enters
    const rf = 1 - smooth(0.05, 0.7, d);
    crystal.rotation.set((0.1 + 0.04 * Math.sin(t * 0.09)) * rf, (-0.42 + 0.16 * Math.sin(t * 0.12) + 0.9 * (1 - io)) * rf, 0);
    crystal.updateMatrixWorld(true);

    // keep framework and guests around the camera
    inner.worldToLocal(local.copy(camera.position));
    const lz = local.z;
    fw.group.position.z = Math.min(0, PERIOD_Z * Math.ceil((lz + 2 * A) / PERIOD_Z));
    const hi = lz + 2 * A;
    const wrap = lz < -2 * A;
    for (let i = 0; i < guests.list.length; i++) {
      const g = guests.list[i];
      const z = wrap && !g.outer ? hi - mod(hi - g.z, GUEST_SPAN) : g.z;
      sv.set(g.x + g.amp * 0.6 * Math.cos(t * 0.45 + g.ph), g.y + g.amp * Math.sin(t * 0.6 + g.ph), z);
      tv.setScalar(g.r);
      guests.mesh.setMatrixAt(i, m4.compose(sv, qI, tv));
    }
    guests.mesh.instanceMatrix.needsUpdate = true;

    // light: crystal core when outside, a glow far down the channel when inside
    sv.copy(CENTER);
    tv.copy(camera.position).add(local.set(0, 0.2, -46));
    glow.position.copy(sv).lerp(tv, inside);
    glow.scale.set(THREE.MathUtils.lerp(90, 110, inside), THREE.MathUtils.lerp(90, 14, inside), 1);
    (glow.material as THREE.SpriteMaterial).opacity = 0.8 + 0.15 * inside + 0.6 * wt;
    tv.copy(camera.position).add(local.set(0, 0, -24));
    core.position.copy(sv).lerp(tv, inside);
    core.intensity = THREE.MathUtils.lerp(1400, 380, inside) * (1 + 3 * wt * wt);

    fog.density = THREE.MathUtils.lerp(0.0042, 0.032, smooth(0.55, 1, d)) * (1 - 0.5 * wt);
    (sky.material as THREE.PointsMaterial).opacity = 0.6 * (1 - smooth(0.7, 1, d)) * (0.3 + 0.7 * io);

    const lineAlpha = 0.85 * clamp01(wt * 1.6) + 0.28 * clamp01((vel - 8) / 50) * inside;
    (speed.lines.material as THREE.LineBasicMaterial).opacity = lineAlpha;
    if (lineAlpha > 0.01) speed.update(vel + 20 * wt, dt);

    renderer.toneMappingExposure = 1.05 + 2.2 * Math.pow(wt, 3);
    if (composer && bloom) {
      bloom.strength = 0.45 + 0.15 * inside + 1.6 * wt * wt;
      composer.render(dt);
    } else {
      renderer.render(scene, camera);
    }

    if (!ready) {
      ready = true;
      opts.onReady?.();
    }
  }

  renderer.setAnimationLoop(frame);

  return {
    setTarget(dv, fl) {
      targetDive = clamp01(dv);
      targetFlight = Math.max(0, fl);
    },
    setPointer(x, y) {
      px = x;
      py = y;
    },
    warp(ms) {
      return new Promise<void>((resolve) => {
        if (warpState) return resolve();
        warpState = { start: performance.now(), dur: ms, resolve, done: false };
      });
    },
    resize,
    dispose() {
      renderer.setAnimationLoop(null);
      scene.traverse((o) => {
        const obj = o as THREE.Mesh;
        obj.geometry?.dispose();
        const mat = obj.material as THREE.Material | THREE.Material[] | undefined;
        (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((m) => {
          (m as THREE.SpriteMaterial).map?.dispose();
          m.dispose();
        });
      });
      envTex.dispose();
      pmrem.dispose();
      composer?.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
