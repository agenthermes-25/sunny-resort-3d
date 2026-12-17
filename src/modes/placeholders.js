import * as THREE from 'three';
import { createIslandBase, createPalmTree, matteMat } from '../engine/models.js';
import { createSandTexture, createWoodTexture } from '../engine/textures.js';

/**
 * Miniature 3D Hub Diorama for Phase 2: Breezy Bay Glide
 * Tiny coastal cove, striped pastel red-and-cream lighthouse with rotating beam,
 * 3 floating golden sky rings, and a circling pastel toy seaplane!
 */
export function createBreezyBayDiorama(ocean) {
  const group = new THREE.Group();

  const island = createIslandBase({
    radiusX: 5.8,
    radiusZ: 5.4,
    height: 1.5,
    ocean,
    phase: 1.4,
  });
  group.add(island);

  // Rocky pastel promontory mound for lighthouse
  const mound = new THREE.Mesh(
    new THREE.CylinderGeometry(1.75, 2.55, 1.35, 18),
    matteMat(0x88de8d, 0.88)
  );
  mound.position.set(-1.3, 0.55, -0.7);
  mound.castShadow = true;
  mound.receiveShadow = true;
  group.add(mound);

  // Striped Lighthouse
  const lhGroup = new THREE.Group();
  lhGroup.position.set(-1.3, 1.2, -0.7);
  group.add(lhGroup);

  const stripes = [
    [0.0, 0.62, 0.54, 0.72, 0xf5826f],
    [0.7, 0.54, 0.47, 0.7, 0xfffaf0],
    [1.38, 0.47, 0.4, 0.68, 0xf5826f],
    [2.04, 0.4, 0.35, 0.65, 0xfffaf0],
  ];
  for (const [y, rBot, rTop, h, col] of stripes) {
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, 16), matteMat(col, 0.82));
    seg.position.y = y + h * 0.5;
    seg.castShadow = true;
    lhGroup.add(seg);
  }

  // Lantern gallery & roof dome
  const gallery = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.42, 0.14, 16), matteMat(0x5c758c, 0.8));
  gallery.position.y = 2.74;
  lhGroup.add(gallery);

  const glass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.32, 0.46, 14),
    matteMat(0xfff1a6, 0.35, { emissive: 0xffd166, emissiveIntensity: 0.65 })
  );
  glass.position.y = 3.04;
  lhGroup.add(glass);

  const dome = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.5, 14), matteMat(0xf5826f, 0.82));
  dome.position.y = 3.5;
  dome.castShadow = true;
  lhGroup.add(dome);

  // Soft rotating lighthouse beam cone
  const beamPivot = new THREE.Group();
  beamPivot.position.y = 3.04;
  lhGroup.add(beamPivot);
  const beam = new THREE.Mesh(
    new THREE.ConeGeometry(0.75, 4.4, 16, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0xfff6c2,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  beam.rotation.z = Math.PI / 2;
  beam.position.x = 2.2;
  beamPivot.add(beam);

  // Tiny wooden pier
  const pier = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 0.16, 2.3),
    matteMat(0xffffff, 0.88, { map: createWoodTexture() })
  );
  pier.position.set(2.4, 0.05, 2.8);
  pier.rotation.y = -0.35;
  pier.castShadow = true;
  group.add(pier);

  // Swaying palms
  const palmA = createPalmTree({ scale: 0.56, lean: 0.2, seed: 2.1 });
  palmA.group.position.set(2.2, 0, -1.6);
  const palmB = createPalmTree({ scale: 0.45, lean: -0.18, seed: 4.5 });
  palmB.group.position.set(0.8, 0, 2.1);
  group.add(palmA.group, palmB.group);

  // 3 Floating Golden Sky Rings
  const rings = [];
  const ringMat = matteMat(0xffd166, 0.6, { emissive: 0xf4a922, emissiveIntensity: 0.22 });
  for (let i = 0; i < 3; i++) {
    const angle = (i / 3) * Math.PI * 2 + 0.4;
    const rMesh = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.1, 10, 22), ringMat);
    rMesh.position.set(Math.cos(angle) * 4.5, 4.1 + (i % 2) * 0.5, Math.sin(angle) * 4.5);
    rMesh.rotation.y = -angle;
    rMesh.castShadow = true;
    group.add(rMesh);
    rings.push({ mesh: rMesh, baseY: rMesh.position.y, phase: i * 1.9 });
  }

  // Cute circling pastel toy seaplane
  const planeOrbit = new THREE.Group();
  planeOrbit.position.y = 4.35;
  group.add(planeOrbit);

  const plane = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.72, 8, 12), matteMat(0xfffaf0, 0.8));
  body.rotation.x = Math.PI / 2;
  plane.add(body);

  const wing = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.07, 0.36), matteMat(0x5bb8e8, 0.8));
  wing.position.set(0, 0.18, 0.05);
  plane.add(wing);

  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.06, 0.22), matteMat(0xf5826f, 0.8));
  tail.position.set(0, 0.14, -0.5);
  plane.add(tail);

  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.32, 0.24), matteMat(0xf5826f, 0.8));
  fin.position.set(0, 0.24, -0.48);
  plane.add(fin);

  // Twin pontoons
  const floatGeo = new THREE.CapsuleGeometry(0.07, 0.56, 6, 8);
  const floatL = new THREE.Mesh(floatGeo, matteMat(0xffd166, 0.82));
  floatL.rotation.x = Math.PI / 2;
  floatL.position.set(-0.32, -0.25, 0.06);
  const floatR = floatL.clone();
  floatR.position.x = 0.32;
  plane.add(floatL, floatR);

  // Spinning nose propeller
  const prop = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.06, 0.04), matteMat(0x4b5c6b, 0.75));
  prop.position.set(0, 0, 0.54);
  plane.add(prop);

  plane.traverse((c) => {
    if (c.isMesh) c.castShadow = true;
  });
  planeOrbit.add(plane);

  function update(elapsed) {
    palmA.update(elapsed);
    palmB.update(elapsed);
    beamPivot.rotation.y = elapsed * 1.1;

    // Circle toy seaplane gracefully through sky rings
    const a = elapsed * 0.72;
    plane.position.set(Math.cos(a) * 4.5, Math.sin(a * 2) * 0.35, Math.sin(a) * 4.5);
    plane.rotation.y = -a;
    plane.rotation.z = 0.28; // cozy bank inward
    prop.rotation.z = elapsed * 26;

    for (const r of rings) {
      r.mesh.position.y = r.baseY + Math.sin(elapsed * 2.0 + r.phase) * 0.16;
    }
  }

  return { group, update };
}

/**
 * Miniature 3D Hub Diorama for Phase 3: Pebble Putt Resort
 * Terraced sage-mint putting green, cream sand bunker, pastel flagstick,
 * miniature wooden bridge, and a spinning wooden Dutch windmill!
 */
export function createPebblePuttDiorama(ocean) {
  const group = new THREE.Group();

  const island = createIslandBase({
    radiusX: 5.8,
    radiusZ: 5.4,
    height: 1.5,
    ocean,
    phase: 3.1,
  });
  group.add(island);

  // Terraced pastel putting greens
  const tier1 = new THREE.Mesh(
    new THREE.CylinderGeometry(3.8, 4.1, 0.36, 28),
    matteMat(0x7be08a, 0.88)
  );
  tier1.position.set(0.2, 0.16, 0.3);
  tier1.receiveShadow = true;
  tier1.castShadow = true;
  group.add(tier1);

  const tier2 = new THREE.Mesh(
    new THREE.CylinderGeometry(2.1, 2.4, 0.42, 24),
    matteMat(0x95ea96, 0.88)
  );
  tier2.position.set(1.3, 0.52, -0.5);
  tier2.receiveShadow = true;
  tier2.castShadow = true;
  group.add(tier2);

  // Cute sand bunker
  const bunker = new THREE.Mesh(
    new THREE.CylinderGeometry(0.95, 1.05, 0.08, 18),
    matteMat(0xffffff, 0.9, { map: createSandTexture() })
  );
  bunker.scale.set(1.25, 1, 0.8);
  bunker.position.set(-0.9, 0.36, 2.0);
  bunker.receiveShadow = true;
  group.add(bunker);

  // Putting hole cup + pastel flagstick
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.04, 14), matteMat(0x2c4154, 0.9));
  cup.position.set(1.5, 0.74, -0.45);
  group.add(cup);

  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.9, 8), matteMat(0xfffaf0, 0.8));
  pole.position.set(1.5, 1.68, -0.45);
  pole.castShadow = true;
  group.add(pole);

  const flag = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.65, 3), matteMat(0xf5826f, 0.84));
  flag.rotation.z = -Math.PI / 2;
  flag.position.set(1.82, 2.42, -0.45);
  flag.castShadow = true;
  group.add(flag);

  // Spinning Wooden Windmill!
  const millGroup = new THREE.Group();
  millGroup.position.set(-1.55, 0.34, -0.95);
  millGroup.rotation.y = 0.45;
  group.add(millGroup);

  const woodMat = matteMat(0xffffff, 0.86, { map: createWoodTexture() });
  const millTower = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.96, 2.55, 8), woodMat);
  millTower.position.y = 1.28;
  millTower.castShadow = true;
  millTower.receiveShadow = true;
  millGroup.add(millTower);

  const millRoof = new THREE.Mesh(new THREE.ConeGeometry(0.78, 0.82, 8), matteMat(0x5bb8e8, 0.82));
  millRoof.position.y = 2.94;
  millRoof.castShadow = true;
  millGroup.add(millRoof);

  // Cute mini archway door
  const arch = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.56, 0.2), matteMat(0x4b5c6b, 0.85));
  arch.position.set(0, 0.28, 0.88);
  millGroup.add(arch);

  // Windmill blades hub
  const bladesHub = new THREE.Group();
  bladesHub.position.set(0, 2.28, 0.72);
  millGroup.add(bladesHub);

  const hubCap = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), matteMat(0xffd166, 0.8));
  bladesHub.add(hubCap);

  for (let i = 0; i < 4; i++) {
    const arm = new THREE.Group();
    arm.rotation.z = (i * Math.PI) / 2;

    const spar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.55, 0.06), woodMat);
    spar.position.y = 0.78;
    spar.castShadow = true;
    arm.add(spar);

    const sail = new THREE.Mesh(new THREE.BoxGeometry(0.36, 1.18, 0.03), matteMat(0xfffaf0, 0.86));
    sail.position.set(0.18, 0.9, 0.02);
    sail.castShadow = true;
    arm.add(sail);

    bladesHub.add(arm);
  }

  // Rolling toy golf ball
  const golfBall = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), matteMat(0xffffff, 0.75));
  golfBall.castShadow = true;
  group.add(golfBall);

  // Tiny palm tree
  const palm = createPalmTree({ scale: 0.52, lean: -0.15, seed: 5.7 });
  palm.group.position.set(-2.6, 0, 1.6);
  group.add(palm.group);

  function update(elapsed) {
    bladesHub.rotation.z = -elapsed * 1.35;
    flag.rotation.y = Math.sin(elapsed * 4.2) * 0.22;
    palm.update(elapsed);

    // Playful golf ball rolling back and forth near the green
    const t = (elapsed * 0.55) % 1;
    const x = THREE.MathUtils.lerp(-0.2, 1.45, Math.sin(t * Math.PI));
    const z = THREE.MathUtils.lerp(1.2, -0.42, Math.sin(t * Math.PI));
    golfBall.position.set(x, 0.86 + Math.abs(Math.sin(t * Math.PI * 3)) * 0.06, z);
  }

  return { group, update };
}
