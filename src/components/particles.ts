import * as THREE from "three";

export type ParticleScene = { show: (shape: number) => void; dispose: () => void };

const SHAPE_COUNT = 3;
const CODE = 2;
/** Below this width the shape sits under the text. Matches the hero breakpoint in globals.css. */
const STACKED_WIDTH = 960;
const HOLD_SECONDS = 7;
const MORPH_SECONDS = 1.9;
const OFFSCREEN = 9;

/** Bell-shaped random number between -1 and 1. */
const bell = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

function planet(count: number) {
  const out = new Float32Array(count * 3);
  const body = Math.floor(count * 0.56);
  for (let i = 0; i < count; i++) {
    if (i < body) {
      // Evenly spaced points on a sphere.
      const y = 1 - (2 * (i + 0.5)) / body;
      const r = Math.sqrt(1 - y * y);
      const a = i * 2.399963;
      out.set([Math.cos(a) * r * 1.2, y * 1.2, Math.sin(a) * r * 1.2], i * 3);
    } else {
      // Ring with a gap, thinning towards the outside.
      let r: number;
      do r = 1.55 + Math.random() * 0.95;
      while ((r > 2.02 && r < 2.12) || Math.random() < (r - 1.5) * 0.45);
      const a = Math.random() * Math.PI * 2;
      out.set([Math.cos(a) * r, bell() * 0.012, Math.sin(a) * r], i * 3);
    }
  }
  return out;
}

function galaxy(count: number) {
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    if (Math.random() < 0.2) {
      const r = Math.abs(bell()) * 0.55;
      const a = Math.random() * Math.PI * 2;
      out.set([Math.cos(a) * r, bell() * 0.28 * (1 - r), Math.sin(a) * r], i * 3);
    } else {
      const r = 0.25 + Math.random() ** 0.75 * 2.2;
      const a = (i % 3) * ((Math.PI * 2) / 3) + r * 2.1 + bell() * (0.62 - r * 0.12);
      out.set([Math.cos(a) * r, bell() * 0.09, Math.sin(a) * r], i * 3);
    }
  }
  return out;
}

/** Draws the text off screen, then scatters points over its filled pixels. */
function text(count: number, value: string, family: string) {
  const w = 600;
  const h = 300;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.font = `600 250px ${family}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(value, w / 2, h / 2);
  const pixels = ctx.getImageData(0, 0, w, h).data;
  const filled: [number, number][] = [];
  for (let y = 0; y < h; y += 2)
    for (let x = 0; x < w; x += 2) if (pixels[(y * w + x) * 4 + 3] > 128) filled.push([x, y]);

  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const [x, y] = filled[Math.floor(Math.random() * filled.length)] ?? [w / 2, h / 2];
    out.set([(x + Math.random() * 2 - w / 2) / 112, -(y + Math.random() * 2 - h / 2) / 112, bell() * 0.16], i * 3);
  }
  return out;
}

/** Per particle: star position (x, y), a random seed, and 1 if it is always a background star. */
function seeds(count: number) {
  const out = new Float32Array(count * 4);
  for (let i = 0; i < count; i++)
    out.set([Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random(), Math.random() < 0.022 ? 1 : 0], i * 4);
  return out;
}

const vertexShader = /* glsl */ `
attribute vec3 galaxyPos, codePos;
attribute vec4 seed;
uniform float time, from, to, morph, size, aspect, scatter, pointPx, scroll;
uniform vec2 spin, centre, pointer;
varying vec4 tint;

vec3 rotY(vec3 p, float a) { float s = sin(a), c = cos(a); return vec3(c*p.x + s*p.z, p.y, c*p.z - s*p.x); }
vec3 rotX(vec3 p, float a) { float s = sin(a), c = cos(a); return vec3(p.x, c*p.y - s*p.z, s*p.y + c*p.z); }
vec3 rotZ(vec3 p, float a) { float s = sin(a), c = cos(a); return vec3(c*p.x - s*p.y, s*p.x + c*p.y, p.z); }

// Returns position in xyz and brightness in w.
vec4 shapeAt(float id, out vec3 colour) {
  vec3 p;
  float light;
  if (id < 0.5) {
    bool body = length(position) < 1.3;
    p = rotZ(rotX(rotY(position, time*0.12 + spin.x), 0.36 + spin.y), -0.34);
    if (body) {
      float band = 0.62 + 0.38*sin(position.y*13.0 + sin(position.x*3.0 + position.z*2.0)*0.7);
      light = (0.07 + 1.25*max(0.0, dot(normalize(p), normalize(vec3(-0.62, 0.5, 0.62)))))*band;
      colour = mix(vec3(0.42, 0.53, 1.0), vec3(1.0, 0.95, 0.9), band*0.75);
    } else {
      light = 0.62;
      colour = mix(vec3(1.0, 0.82, 0.76), vec3(0.62, 0.71, 1.0), smoothstep(1.6, 2.4, length(position)));
    }
    // Hide whatever is behind the planet, so it reads as solid.
    if (p.z < 0.0 && length(p.xy) < 1.19) light = 0.0;
  } else if (id < 1.5) {
    p = rotZ(rotX(rotY(galaxyPos, time*0.1 + spin.x), 0.92 + spin.y), -0.22);
    float r = length(galaxyPos.xz);
    colour = mix(vec3(1.0, 0.88, 0.8), vec3(0.5, 0.62, 1.0), smoothstep(0.1, 1.5, r));
    light = mix(0.75, 0.5, smoothstep(0.0, 2.4, r));
  } else {
    p = rotX(rotY(codePos, sin(time*0.45)*0.38 + spin.x), spin.y + sin(time*0.3)*0.1);
    colour = mix(vec3(0.55, 0.66, 1.0), vec3(1.0, 0.96, 0.93), smoothstep(-1.8, 1.8, codePos.x));
    light = 0.62;
  }
  return vec4(p, light);
}

void main() {
  vec3 colourA, colourB;
  vec4 a = shapeAt(from, colourA), b = shapeAt(to, colourB);
  float k = smoothstep(0.0, 1.0, clamp(morph*1.7 - seed.z*0.7, 0.0, 1.0));
  vec4 s = mix(a, b, k);
  vec3 p = s.xyz + sin(k*3.14159)*vec3(seed.xy, seed.z - 0.5)*0.9;

  float depth = 6.5 - p.z;
  vec2 pos = p.xy/depth*size;
  pos.x /= aspect;
  pos += centre;

  // Push away from the pointer.
  vec2 away = pos - pointer;
  away.x *= aspect;
  float reach = length(away);
  vec2 dir = away/max(reach, 0.001);
  dir.x /= aspect;
  pos += dir*0.11*(1.0 - smoothstep(0.0, 0.3, reach));

  // Scatter into a starfield on scroll.
  float star = seed.w;
  float loose = clamp(scatter*1.5 - seed.z*0.5, 0.0, 1.0);
  loose = max(loose*loose*(3.0 - 2.0*loose), star);
  vec2 sky = seed.xy*1.05;
  sky.y = mod(sky.y + 1.05 + scroll*(0.04 + seed.z*0.16) + time*0.003, 2.1) - 1.05;
  pos = mix(pos, sky, loose);

  float skyLight = star > 0.5 ? mix(0.7, 0.3, scatter) : (seed.z > 0.985 ? 0.3 : 0.0);
  tint = vec4(mix(colourA, colourB, k), mix(s.w, skyLight, loose));
  gl_Position = vec4(pos, 0.0, 1.0);
  gl_PointSize = pointPx*mix(1.15 + seed.z*1.1, 0.9 + seed.z*1.5, loose)*mix(6.5/depth, 1.0, loose);
}`;

const fragmentShader = /* glsl */ `
varying vec4 tint;
void main() {
  float r = length(gl_PointCoord - 0.5);
  gl_FragColor = vec4(tint.rgb, tint.a*(1.0 - smoothstep(0.18, 0.5, r)));
}`;

export function createParticles(
  container: HTMLElement,
  hero: HTMLElement,
  fontFamily: string,
  onShape: (shape: number) => void,
): ParticleScene {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const count = innerWidth < 760 ? 13000 : 26000;

  const renderer = new THREE.WebGLRenderer({ alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  container.append(renderer.domElement);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(planet(count), 3));
  geometry.setAttribute("galaxyPos", new THREE.BufferAttribute(galaxy(count), 3));
  geometry.setAttribute("codePos", new THREE.BufferAttribute(text(count, "</>", fontFamily), 3));
  geometry.setAttribute("seed", new THREE.BufferAttribute(seeds(count), 4));

  const u = {
    time: { value: 0 },
    from: { value: 1 },
    to: { value: 0 },
    morph: { value: calm ? 1 : 0 },
    spin: { value: new THREE.Vector2() },
    centre: { value: new THREE.Vector2() },
    pointer: { value: new THREE.Vector2(OFFSCREEN, OFFSCREEN) },
    size: { value: 1 },
    aspect: { value: 1 },
    scatter: { value: 0 },
    scroll: { value: 0 },
    pointPx: { value: 1 },
  };
  const material = new THREE.ShaderMaterial({
    uniforms: u,
    vertexShader,
    fragmentShader,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  const scene = new THREE.Scene();
  scene.add(points);
  const camera = new THREE.Camera();

  const events = new AbortController();
  const { signal } = events;

  function fit() {
    const w = innerWidth;
    const h = innerHeight;
    const narrow = w <= STACKED_WIDTH;
    renderer.setSize(w, h, false);
    u.aspect.value = w / h;
    u.centre.value.set(narrow ? 0.06 : 0.44, narrow ? -0.4 : 0.02);
    u.size.value = narrow ? (2.3 * w) / h : Math.min(2.05, (1.22 * w) / h);
    // Grow the points with the screen, or the shape looks faint on large monitors.
    u.pointPx.value = renderer.getPixelRatio() * (narrow ? 1.05 : 1.2) * THREE.MathUtils.clamp(h / 820, 1, 2);
  }
  fit();
  addEventListener("resize", fit, { signal });

  let current = 0;
  let held = 0;
  let auto = !calm;
  let velocity = 0;
  let drag: { x: number; y: number } | null = null;
  let target: { x: number; y: number } | null = null;

  function morphTo(shape: number) {
    if (shape === current) return;
    u.from.value = current;
    u.to.value = current = shape;
    u.morph.value = calm ? 1 : 0;
    held = 0;
    onShape(shape);
  }

  hero.addEventListener(
    "pointerdown",
    (e) => {
      if (!(e.target as Element).closest("a, button")) drag = { x: e.clientX, y: e.clientY };
    },
    { signal },
  );
  addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "mouse")
        target = { x: (e.clientX / innerWidth) * 2 - 1, y: 1 - (e.clientY / innerHeight) * 2 };
      if (!drag) return;
      const spin = u.spin.value;
      velocity = (e.clientX - drag.x) * 0.006;
      spin.x += velocity;
      spin.y = THREE.MathUtils.clamp(spin.y + (e.clientY - drag.y) * 0.004, -0.6, 0.6);
      drag = { x: e.clientX, y: e.clientY };
    },
    { signal },
  );
  for (const name of ["pointerup", "pointercancel"]) addEventListener(name, () => (drag = null), { signal });
  document.documentElement.addEventListener(
    "pointerleave",
    () => {
      target = null;
      u.pointer.value.set(OFFSCREEN, OFFSCREEN);
    },
    { signal },
  );

  let last = performance.now();
  renderer.setAnimationLoop(() => {
    const now = performance.now();
    const dt = Math.min(0.05, (now - last) / 1000);
    const frames = dt * 60; // keeps easing the same on 60 Hz and 120 Hz screens
    last = now;

    if (!calm) u.time.value += dt;
    if (u.morph.value < 1) u.morph.value = Math.min(1, u.morph.value + dt / MORPH_SECONDS);
    else if (auto && !drag && scrollY < 200 && (held += dt) > HOLD_SECONDS) morphTo((current + 1) % SHAPE_COUNT);

    if (!drag) {
      if (!calm) u.spin.value.x += velocity * frames;
      velocity *= 0.94 ** frames;
      u.spin.value.y *= 0.97 ** frames;
      if (current === CODE) {
        // Turn the symbol back to face the viewer, so it stays readable.
        const turn = Math.PI * 2;
        const facing = Math.round(u.spin.value.x / turn) * turn;
        u.spin.value.x += (facing - u.spin.value.x) * (1 - 0.95 ** frames);
      }
    }
    if (target) {
      const p = u.pointer.value;
      if (p.x > OFFSCREEN / 2) p.set(target.x, target.y);
      const ease = 1 - 0.86 ** frames;
      p.x += (target.x - p.x) * ease;
      p.y += (target.y - p.y) * ease;
    }
    u.scatter.value = THREE.MathUtils.clamp(scrollY / (innerHeight * 0.75), 0, 1);
    u.scroll.value = scrollY / innerHeight;
    renderer.render(scene, camera);
  });

  return {
    show(shape) {
      auto = false;
      morphTo(shape);
    },
    dispose() {
      events.abort();
      renderer.setAnimationLoop(null);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
