import * as THREE from 'three';
import { matteMat, createPalmTree, createBeachUmbrella } from './models.js';
import { createWoodTexture } from './textures.js';

/**
 * Sunny Resort 3D — Court Environment Theme System (Milestone A)
 *
 * 4 distinct pastel-matte resort venues that rotate automatically on every
 * new match and can be previewed via ?screen=court&env=cove|sunset|sakura|starlight
 *
 *   cove      — Sunny Cove (Classic Morning): powder-blue sky, turquoise ocean,
 *               Mediterranean blue court, palms + striped beach umbrellas.
 *   sunset    — Sunset Clay (Golden Hour): peach-coral-lavender gradient,
 *               low golden sun + long shadows, terracotta clay court,
 *               4 warm glowing tiki-lantern posts around the court corners.
 *   sakura    — Sakura Garden (Spring Blossom Lawn): misty lilac-blush sky,
 *               Wimbledon pastel emerald grass court, pink sakura trees,
 *               cream stone garden lanterns + drifting 3D pink petals.
 *   starlight — Starlight Pier (Cozy Twilight Night): navy-indigo starry sky,
 *               glowing moon, sapphire ocean, midnight-teal court with
 *               luminous lines, fairy-light posts + warm court spotlights so
 *               the ball & characters stay 100% bright and readable.
 */

export const COURT_ENVIRONMENTS = ['cove', 'sunset', 'sakura', 'starlight'];

export const ENVIRONMENT_THEMES = {
  cove: {
    id: 'cove',
    name: 'Sunny Cove',
    tagline: 'Classic Morning',
    // Sky dome gradient stops (top -> horizon)
    skyStops: [
      [0.0, '#6dc6f2'],
      [0.22, '#89d4f5'],
      [0.52, '#c8ecfb'],
      [0.74, '#eef7eb'],
      [0.86, '#fef6e4'],
      [1.0, '#fce9cd'],
    ],
    backgroundColor: 0xdff4ff,
    fogColor: 0xdff4ff,
    fogDensity: 0.0085,
    sun: { color: 0xfff4dc, intensity: 1.55, position: [18, 28, 16] },
    hemi: { sky: 0xc2ecff, ground: 0xfce7c8, intensity: 0.95 },
    rim: { color: 0xfffbeb, intensity: 0.32 },
    sunDisc: { color: 0xfff8de, visible: true },
    moteColor: 0xfff8dc,
    water: {
      base: '#44c7be',
      causticLight: 'rgba(220, 255, 252, 0.20)',
      causticDark: 'rgba(56, 178, 172, 0.22)',
    },
    night: false,
  },
  sunset: {
    id: 'sunset',
    name: 'Sunset Clay',
    tagline: 'Golden Hour',
    skyStops: [
      [0.0, '#6b74b8'],
      [0.42, '#a97aa8'],
      [0.66, '#f4978e'],
      [0.88, '#ffd6a5'],
      [1.0, '#ffe8c9'],
    ],
    backgroundColor: 0xf7c9a8,
    fogColor: 0xf2b48e,
    fogDensity: 0.0092,
    sun: { color: 0xffc478, intensity: 1.75, position: [26, 15, 14] },
    hemi: { sky: 0xf7c8a0, ground: 0xd98a6a, intensity: 0.72 },
    rim: { color: 0xffe3c2, intensity: 0.4 },
    sunDisc: { color: 0xffe0a8, visible: true },
    moteColor: 0xffd9a8,
    water: {
      base: '#3c7fa6',
      causticLight: 'rgba(255, 198, 150, 0.30)',
      causticDark: 'rgba(30, 90, 130, 0.26)',
    },
    night: false,
  },
  sakura: {
    id: 'sakura',
    name: 'Sakura Garden',
    tagline: 'Spring Blossom Lawn',
    skyStops: [
      [0.0, '#98c9f5'],
      [0.55, '#fde2e4'],
      [1.0, '#fff8f0'],
    ],
    backgroundColor: 0xfde8e8,
    fogColor: 0xfbe4e4,
    fogDensity: 0.0088,
    sun: { color: 0xfff5ec, intensity: 1.45, position: [16, 26, 14] },
    hemi: { sky: 0xdceafc, ground: 0xfde8e8, intensity: 0.88 },
    rim: { color: 0xfff2f2, intensity: 0.34 },
    sunDisc: { color: 0xfff4ea, visible: true },
    moteColor: 0xffe4ec,
    water: {
      base: '#65c9b8',
      causticLight: 'rgba(235, 255, 248, 0.20)',
      causticDark: 'rgba(74, 168, 152, 0.20)',
    },
    night: false,
  },
  starlight: {
    id: 'starlight',
    name: 'Starlight Pier',
    tagline: 'Cozy Twilight Night',
    skyStops: [
      [0.0, '#162447'],
      [0.55, '#283c6b'],
      [1.0, '#495e8a'],
    ],
    backgroundColor: 0x1c2c50,
    fogColor: 0x22345c,
    fogDensity: 0.0105,
    sun: { color: 0xffe9b8, intensity: 1.12, position: [10, 24, 8] },
    hemi: { sky: 0x5c7ec4, ground: 0x2a3b5c, intensity: 0.78 },
    rim: { color: 0xbcd2ff, intensity: 0.3 },
    sunDisc: { color: 0xfff8de, visible: false },
    moteColor: 0xcfe0ff,
    water: {
      base: '#1c4b75',
      causticLight: 'rgba(214, 231, 255, 0.22)',
      causticDark: 'rgba(12, 40, 70, 0.30)',
    },
    night: true,
  },
};

export function getEnvironmentTheme(envId) {
  return ENVIRONMENT_THEMES[envId] || ENVIRONMENT_THEMES.cove;
}

export function isKnownEnvironment(envId) {
  return Object.prototype.hasOwnProperty.call(ENVIRONMENT_THEMES, envId);
}

/** Cycle cove -> sunset -> sakura -> starlight -> cove ... */
export function nextEnvironmentId(currentId) {
  const idx = COURT_ENVIRONMENTS.indexOf(currentId);
  if (idx < 0) return COURT_ENVIRONMENTS[0];
  return COURT_ENVIRONMENTS[(idx + 1) % COURT_ENVIRONMENTS.length];
}

// ---------------------------------------------------------------------------
// Shared scenery helpers
// ---------------------------------------------------------------------------

function enableShadows(obj, cast = true, receive = true) {
  obj.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = cast;
      child.receiveShadow = receive;
    }
  });
}

function createTikiLanternPost() {
  const group = new THREE.Group();
  const woodMat = matteMat(0x9c6b45, 0.9);
  const glowMat = matteMat(0xffb066, 0.7, {
    emissive: 0xff9a3c,
    emissiveIntensity: 0.95,
  });

  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 2.7, 10), woodMat);
  post.position.y = 1.35;
  group.add(post);

  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.09, 0.09), woodMat);
  arm.position.set(0.3, 2.62, 0);
  group.add(arm);

  const lantern = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.42, 0.36), glowMat);
  lantern.position.set(0.58, 2.28, 0);
  group.add(lantern);

  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.18, 4), woodMat);
  cap.position.set(0.58, 2.58, 0);
  cap.rotation.y = Math.PI * 0.25;
  group.add(cap);

  const light = new THREE.PointLight(0xffab5e, 0.7, 10, 2);
  light.position.set(0.58, 2.28, 0);
  group.add(light);

  enableShadows(group, true, false);
  return { group, glowMat, light };
}

function createSakuraTree({ scale = 1.0, seed = 0 } = {}) {
  const group = new THREE.Group();
  const trunkMat = matteMat(0x8a5a44, 0.9);
  const crown = new THREE.Group();

  // Slightly leaning segmented trunk
  let parent = group;
  let segY = 0;
  for (let i = 0; i < 3; i++) {
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.16 - i * 0.03, 0.2 - i * 0.03, 0.85, 8), trunkMat);
    seg.position.y = segY + 0.42;
    seg.position.x = i * 0.1;
    seg.rotation.z = -0.06;
    seg.castShadow = true;
    seg.receiveShadow = true;
    parent.add(seg);
    parent = seg;
    segY = 0.78;
  }

  // Rounded multi-puff pastel pink crowns
  const puffMats = [matteMat(0xffb7c5, 0.9), matteMat(0xffd1dc, 0.9)];
  const puffLayout = [
    [0, 0.32, 0, 0.82],
    [-0.62, 0.05, 0.18, 0.58],
    [0.6, -0.02, -0.14, 0.62],
    [0.12, 0.1, 0.55, 0.52],
    [-0.18, 0.02, -0.55, 0.56],
  ];
  for (let i = 0; i < puffLayout.length; i++) {
    const [x, y, z, r] = puffLayout[i];
    const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), puffMats[i % 2]);
    puff.position.set(x, y, z);
    puff.scale.set(1.12, 0.88, 1.05);
    puff.castShadow = true;
    puff.receiveShadow = true;
    crown.add(puff);
  }
  crown.position.y = 0.62; // Gate A fix: grounded relative to the 3rd trunk segment!
  parent.add(crown);

  // Short angled branch twigs connecting trunk top into the pink crown puffs
  const twigGeo = new THREE.CylinderGeometry(0.032, 0.055, 0.6, 6);
  const twigTilts = [
    [0.55, 0, -0.4],
    [-0.5, 0, 0.55],
    [0.15, 0, 0.1],
  ];
  for (const [tx, , tz] of twigTilts) {
    const twig = new THREE.Mesh(twigGeo, trunkMat);
    twig.position.set(0, 0.42, 0);
    twig.rotation.set(tx, 0, tz);
    twig.castShadow = true;
    parent.add(twig);
  }
  group.scale.setScalar(scale);

  return {
    group,
    update(elapsed) {
      crown.rotation.z = Math.sin(elapsed * 1.15 + seed) * 0.05;
      crown.rotation.x = Math.cos(elapsed * 0.95 + seed * 1.3) * 0.04;
    },
  };
}

function createGardenLantern() {
  const group = new THREE.Group();
  const stoneMat = matteMat(0xf3ecdc, 0.9);
  const glowMat = matteMat(0xfff2cc, 0.75, {
    emissive: 0xffe9a8,
    emissiveIntensity: 0.75,
  });

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.24, 8), stoneMat);
  base.position.y = 0.12;
  const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.62, 8), stoneMat);
  pillar.position.y = 0.55;
  const lampBox = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.3, 0.34), glowMat);
  lampBox.position.y = 1.0;
  const roof = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.22, 4), stoneMat);
  roof.position.y = 1.26;
  roof.rotation.y = Math.PI * 0.25;
  group.add(base, pillar, lampBox, roof);
  enableShadows(group, true, false);
  return { group, glowMat };
}

function createFairyLightPost() {
  const group = new THREE.Group();
  const woodMat = matteMat(0x7a5a40, 0.9);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 2.55, 8), woodMat);
  post.position.y = 1.27;
  post.castShadow = true;
  group.add(post);

  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), matteMat(0xffe0ae, 0.8));
  knob.position.y = 2.56;
  group.add(knob);
  return group;
}

/** Warm string of sagging fairy-light bulbs between two post positions. */
let warmGlowTex = null;
function getWarmGlowTexture() {
  if (warmGlowTex) return warmGlowTex;
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 32);
  g.addColorStop(0, 'rgba(255, 236, 170, 0.95)');
  g.addColorStop(0.45, 'rgba(255, 200, 110, 0.42)');
  g.addColorStop(1, 'rgba(255, 170, 60, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  warmGlowTex = new THREE.CanvasTexture(c);
  warmGlowTex.colorSpace = THREE.SRGBColorSpace;
  return warmGlowTex;
}

function addFairyString(group, bulbMats, from, to, bulbCount = 7, sag = 0.55) {
  const bulbGeo = new THREE.SphereGeometry(0.085, 8, 8);
  const wireMat = matteMat(0x3c3226, 0.9);
  const a = new THREE.Vector3(...from);
  const b = new THREE.Vector3(...to);
  const mid = a.clone().lerp(b, 0.5);
  mid.y -= sag;

  // Thin sagging wire (3-point curve)
  const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
  const wire = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.012, 5), wireMat);
  group.add(wire);

  const glowTex = getWarmGlowTexture();
  for (let i = 1; i <= bulbCount; i++) {
    const t = i / (bulbCount + 1);
    const p = curve.getPoint(t);
    const mat = bulbMats[(i + (from[2] > 0 ? 1 : 0)) % bulbMats.length];
    const bulb = new THREE.Mesh(bulbGeo, mat);
    bulb.position.copy(p);
    group.add(bulb);

    // Gate C fix: larger warm golden radial-gradient halo so every string
    // light along the sidelines visibly twinkles with warm bloom
    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTex,
        color: 0xffd98a,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    halo.position.copy(p);
    halo.scale.set(0.95, 0.95, 1);
    group.add(halo);
  }
}

// ---------------------------------------------------------------------------
// Per-environment scenery builders (each returns { group, update(elapsed, dt) })
// ---------------------------------------------------------------------------

function buildCoveScenery() {
  const group = new THREE.Group();
  const updaters = [];

  const palmSpots = [
    [-11.2, -11.5, 1.15, 0.18, 0.5],
    [11.4, -10.8, 1.05, -0.22, 1.8],
    [-12.4, 2.2, 1.1, 0.16, 3.1],
    [12.3, 4.6, 1.0, -0.18, 4.2],
    [-10.2, 13.4, 0.95, 0.14, 5.4],
    [10.6, 13.1, 0.92, -0.16, 6.2],
  ];
  for (const [x, z, scale, lean, seed] of palmSpots) {
    const p = createPalmTree({ scale, lean, seed });
    p.group.position.set(x, -0.02, z);
    group.add(p.group);
    updaters.push(p.update);
  }

  const umb1 = createBeachUmbrella(0xf5826f, 0xfffaf0);
  umb1.position.set(-10.2, 0, -3.6);
  const umb2 = createBeachUmbrella(0x5bb8e8, 0xfffaf0);
  umb2.position.set(10.4, 0, -4.8);
  const umb3 = createBeachUmbrella(0xffd166, 0xfffaf0);
  umb3.position.set(10.1, 0, 8.8);
  group.add(umb1, umb2, umb3);

  return {
    group,
    update(elapsed) {
      for (const fn of updaters) fn(elapsed);
    },
  };
}

function buildSunsetScenery() {
  const group = new THREE.Group();
  const lanterns = [];

  // 4 warm glowing tiki-lantern posts around the court corners
  const corners = [
    [-9.3, -13.9],
    [9.3, -13.9],
    [-9.3, 13.9],
    [9.3, 13.9],
  ];
  for (const [x, z] of corners) {
    const lantern = createTikiLanternPost();
    lantern.group.position.set(x, -0.02, z);
    lantern.group.rotation.y = Math.atan2(-x, -z); // face the court
    group.add(lantern.group);
    lanterns.push(lantern);
  }

  // A couple of golden-lit palm silhouettes in the far distance
  const palmSpots = [
    [-12.6, -6.5, 1.05, 0.2, 2.2],
    [12.6, 6.5, 1.0, -0.2, 4.7],
  ];
  const palmUpdaters = [];
  for (const [x, z, scale, lean, seed] of palmSpots) {
    const p = createPalmTree({ scale, lean, seed });
    p.group.position.set(x, -0.02, z);
    group.add(p.group);
    palmUpdaters.push(p.update);
  }

  return {
    group,
    update(elapsed, dt) {
      const flicker = 0.85 + Math.sin(elapsed * 6.3) * 0.08 + Math.sin(elapsed * 11.7) * 0.05;
      for (const l of lanterns) {
        l.light.intensity = 0.7 * flicker;
        l.glowMat.emissiveIntensity = 0.95 * flicker;
      }
      void dt;
      for (const fn of palmUpdaters) fn(elapsed);
    },
  };
}

function buildSakuraScenery() {
  const group = new THREE.Group();
  const updaters = [];

  // Sculpted pastel pink cherry blossom trees (instead of palms!)
  const treeSpots = [
    [-11.2, -11.5, 1.05, 0.4],
    [11.4, -10.8, 0.98, 1.7],
    [-12.2, 2.4, 1.0, 3.0],
    [12.2, 4.8, 0.95, 4.4],
    [-10.4, 13.2, 0.92, 5.6],
    [10.6, 13.0, 0.9, 6.1],
  ];
  for (const [x, z, scale, seed] of treeSpots) {
    const t = createSakuraTree({ scale, seed });
    t.group.position.set(x, -0.02, z);
    group.add(t.group);
    updaters.push(t.update);
  }

  // Cozy cream stone garden lanterns
  const lanternSpots = [
    [-8.9, 7.4],
    [8.9, -7.4],
  ];
  const lanterns = [];
  for (const [x, z] of lanternSpots) {
    const l = createGardenLantern();
    l.group.position.set(x, -0.02, z);
    group.add(l.group);
    lanterns.push(l);
  }

  // Gently falling animated 3D pink sakura petals drifting across the court
  const PETAL_COUNT = 46;
  const petalGeo = new THREE.PlaneGeometry(0.16, 0.11);
  const petalMats = [
    new THREE.MeshStandardMaterial({ color: 0xffb7c5, roughness: 0.9, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ color: 0xffd1dc, roughness: 0.9, side: THREE.DoubleSide }),
  ];
  const petals = [];
  for (let i = 0; i < PETAL_COUNT; i++) {
    const mesh = new THREE.Mesh(petalGeo, petalMats[i % 2]);
    const state = {
      mesh,
      fall: 0.45 + Math.random() * 0.7,
      phase: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 4,
    };
    mesh.position.set(
      (Math.random() - 0.5) * 24,
      0.5 + Math.random() * 8,
      (Math.random() - 0.5) * 28
    );
    mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
    group.add(mesh);
    petals.push(state);
  }

  return {
    group,
    update(elapsed, dt) {
      for (const fn of updaters) fn(elapsed);
      const pulse = 0.7 + Math.sin(elapsed * 2.2) * 0.12;
      for (const l of lanterns) l.glowMat.emissiveIntensity = pulse;
      for (const p of petals) {
        p.mesh.position.y -= p.fall * dt;
        p.mesh.position.x += Math.sin(elapsed * 1.3 + p.phase) * 0.006;
        p.mesh.position.z += Math.cos(elapsed * 1.1 + p.phase) * 0.004;
        p.mesh.rotation.x += p.spin * dt;
        p.mesh.rotation.z += p.spin * 0.6 * dt;
        if (p.mesh.position.y < 0.06) {
          p.mesh.position.y = 7 + Math.random() * 2.5;
          p.mesh.position.x = (Math.random() - 0.5) * 24;
          p.mesh.position.z = (Math.random() - 0.5) * 28;
        }
      }
    },
  };
}

function buildStarlightScenery() {
  const group = new THREE.Group();

  // Wooden posts around the sidelines with draped warm string fairy-lights
  const bulbMats = [
    matteMat(0xffd9a0, 0.7, { emissive: 0xffc06a, emissiveIntensity: 1.25 }),
    matteMat(0xffe9c4, 0.7, { emissive: 0xffd28a, emissiveIntensity: 1.25 }),
  ];
  const postSpots = [
    [-8.9, -9],
    [-8.9, 0],
    [-8.9, 9],
    [8.9, -9],
    [8.9, 0],
    [8.9, 9],
  ];
  const bulbs = [];
  for (const [x, z] of postSpots) {
    const post = createFairyLightPost();
    post.position.set(x, -0.02, z);
    group.add(post);
  }
  // Strings along each sideline
  for (const x of [-8.9, 8.9]) {
    addFairyString(group, bulbMats, [x, 2.5, -9], [x, 2.5, 0]);
    addFairyString(group, bulbMats, [x, 2.5, 0], [x, 2.5, 9]);
  }
  // Collect bulb meshes for twinkle animation
  group.traverse((c) => {
    if (c.isMesh && bulbMats.includes(c.material)) bulbs.push(c);
  });

  // Warm golden stadium lighting pools so court center, mascot & Lob-Bot glow warmly at night!
  const spotA = new THREE.PointLight(0xffd28a, 130, 42, 1.4);
  spotA.position.set(0, 7.2, -5.2);
  const spotB = new THREE.PointLight(0xffd28a, 130, 42, 1.4);
  spotB.position.set(0, 7.2, 5.2);
  group.add(spotA, spotB);

  // Soft golden moon-reflection shimmer on the upper-left twilight water
  const moonReflect = new THREE.Mesh(
    new THREE.CircleGeometry(4.6, 24),
    new THREE.MeshBasicMaterial({
      color: 0xffeeb8,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  moonReflect.rotation.x = -Math.PI / 2;
  moonReflect.scale.set(1.0, 2.6, 1);
  moonReflect.position.set(-15, -0.52, -34);
  group.add(moonReflect);

  return {
    group,
    update(elapsed, dt) {
      void dt;
      const twinkle = 1.05 + Math.sin(elapsed * 3.1) * 0.22;
      for (let i = 0; i < bulbs.length; i++) {
        const m = bulbs[i].material;
        if (m.emissiveIntensity !== undefined) {
          m.emissiveIntensity = 1.25 * (twinkle + Math.sin(elapsed * 2.4 + i * 0.9) * 0.18);
        }
      }
    },
  };
}

const SCENERY_BUILDERS = {
  cove: buildCoveScenery,
  sunset: buildSunsetScenery,
  sakura: buildSakuraScenery,
  starlight: buildStarlightScenery,
};

/**
 * Build the scenery group for one environment venue. Built once and toggled
 * via visibility — zero memory leaks and zero buried meshes on swap.
 */
export function buildEnvironmentScenery(envId) {
  const builder = SCENERY_BUILDERS[envId] || buildCoveScenery;
  return builder();
}