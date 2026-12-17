import * as THREE from 'three';
import { createBaseMode } from './modeInterface.js';
import {
  createBeachUmbrella,
  createIslandBase,
  createLobBot,
  createPalmTree,
  createPlayerMascot,
  createPuffyCloud,
  matteMat,
} from '../engine/models.js';
import { createCourtTexture, createNetTexture } from '../engine/textures.js';
import { createBreezyBayDiorama, createPebblePuttDiorama } from './placeholders.js';

/**
 * Miniature live animated Island 1 preview diorama for the Welcome Hub
 */
function createSunnyCourtMiniDiorama(ocean) {
  const group = new THREE.Group();

  const base = createIslandBase({
    radiusX: 6.4,
    radiusZ: 5.8,
    height: 1.5,
    ocean,
    phase: 0.0,
  });
  group.add(base);

  // Mini Mediterranean blue court & apricot apron
  const court = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 0.16, 7.6),
    matteMat(0xffffff, 0.86, { map: createCourtTexture() })
  );
  court.position.y = 0.08;
  court.receiveShadow = true;
  court.castShadow = true;
  group.add(court);

  // Mini woven net
  const net = new THREE.Mesh(
    new THREE.PlaneGeometry(3.8, 0.56),
    new THREE.MeshBasicMaterial({
      map: createNetTexture(),
      transparent: true,
      side: THREE.DoubleSide,
    })
  );
  net.position.set(0, 0.44, 0);
  group.add(net);

  // Mini net posts
  const postGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.65, 8);
  const postMat = matteMat(0xfffdf7, 0.8);
  const pL = new THREE.Mesh(postGeo, postMat);
  pL.position.set(-1.95, 0.42, 0);
  const pR = pL.clone();
  pR.position.x = 1.95;
  group.add(pL, pR);

  // Mini waving mascot & mini Lob-Bot rallying automatically!
  const miniPlayer = createPlayerMascot();
  miniPlayer.group.scale.setScalar(0.54);
  miniPlayer.group.position.set(0.35, 0.16, 2.35);
  miniPlayer.group.rotation.y = Math.PI;
  group.add(miniPlayer.group);

  const miniBot = createLobBot();
  miniBot.group.scale.setScalar(0.54);
  miniBot.group.position.set(-0.25, 0.16, -2.35);
  group.add(miniBot.group);

  // Bouncing mini tennis ball arcing continuously between them
  const miniBall = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 12, 10),
    matteMat(0xe5f952, 0.5, { emissive: 0xc2d828, emissiveIntensity: 0.25 })
  );
  miniBall.castShadow = true;
  group.add(miniBall);

  // Palms + sunny beach umbrella
  const palm1 = createPalmTree({ scale: 0.58, lean: 0.2, seed: 0.8 });
  palm1.group.position.set(-3.8, 0, -2.1);
  const palm2 = createPalmTree({ scale: 0.52, lean: -0.22, seed: 2.3 });
  palm2.group.position.set(3.9, 0, 1.4);
  const umbrella = createBeachUmbrella(0xf5826f, 0xfffaf0);
  umbrella.scale.setScalar(0.62);
  umbrella.position.set(3.6, 0, -1.9);
  group.add(palm1.group, palm2.group, umbrella);

  let lastBounceHalf = 0;

  function update(elapsed, dt) {
    palm1.update(elapsed);
    palm2.update(elapsed);
    miniPlayer.update(dt, { speed: 1.5 });
    miniBot.update(dt);

    const cycle = (elapsed * 0.72) % 2;
    const goingToBot = cycle < 1;
    const t = goingToBot ? cycle : cycle - 1;
    const halfId = goingToBot ? 0 : 1;
    if (halfId !== lastBounceHalf) {
      lastBounceHalf = halfId;
      if (goingToBot) miniPlayer.triggerSwing('forehand');
      else miniBot.triggerLaunch();
    }

    const z = goingToBot
      ? THREE.MathUtils.lerp(2.0, -2.0, t)
      : THREE.MathUtils.lerp(-2.0, 2.0, t);
    const x = goingToBot
      ? THREE.MathUtils.lerp(0.35, -0.25, t)
      : THREE.MathUtils.lerp(-0.25, 0.35, t);
    const y = 0.75 + Math.sin(t * Math.PI) * 1.45;
    miniBall.position.set(x, y, z);
  }

  return { group, update };
}

/**
 * Tiny bobbing resort sailboat floating in the archipelago bay
 */
function createToySailboat() {
  const g = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.3, 1.55), matteMat(0xfffaf0, 0.84));
  hull.position.y = 0.08;
  const trim = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.08, 1.58), matteMat(0x5bb8e8, 0.8));
  trim.position.y = 0.22;
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.55, 8), matteMat(0xe2c290, 0.85));
  mast.position.y = 0.9;
  const sail = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.25, 3), matteMat(0xf5826f, 0.84));
  sail.position.set(0, 1.0, 0.14);
  sail.scale.set(0.2, 1, 1);
  g.add(hull, trim, mast, sail);
  g.traverse((c) => {
    if (c.isMesh) c.castShadow = true;
  });
  return g;
}

export function createHubMode({ ocean, onEnterSunnyCourt, getProgress }) {
  const root = new THREE.Group();

  const islands = [
    {
      id: 'sunny-court',
      title: 'Sunny Court 3D',
      description: 'Friendly island tennis with Lob-Bot! Master sticks, shots & triggers at your own pace.',
      playable: true,
      badge: 'Playable Now',
      pos: new THREE.Vector3(0, 0, 5.2),
      camOffset: new THREE.Vector3(0, 9.2, 28.5),
      lookOffset: new THREE.Vector3(0, 2.2, -3.5),
    },
    {
      id: 'breezy-bay',
      title: 'Breezy Bay Glide',
      description: 'Soar a pastel seaplane through golden lighthouse sky rings over turquoise coves.',
      playable: false,
      badge: 'Coming in Phase 2',
      previewNote: 'Preview Diorama • Dual-Stick Flight & Analog Throttle',
      pos: new THREE.Vector3(-15.5, 0, -6.5),
      camOffset: new THREE.Vector3(-2.0, 9.2, 23.0),
      lookOffset: new THREE.Vector3(0, 2.5, -1.0),
    },
    {
      id: 'pebble-putt',
      title: 'Pebble Putt Resort',
      description: 'Cozy terraced mini-golf around spinning wooden windmills and breezy sand traps.',
      playable: false,
      badge: 'Coming in Phase 3',
      previewNote: 'Preview Diorama • Precision Aim & Trigger Swing',
      pos: new THREE.Vector3(15.5, 0, -6.5),
      camOffset: new THREE.Vector3(2.0, 9.2, 23.0),
      lookOffset: new THREE.Vector3(0, 2.2, -1.0),
    },
  ];

  // Build the 3 animated miniature islands
  const miniSunny = createSunnyCourtMiniDiorama(ocean);
  miniSunny.group.position.copy(islands[0].pos);
  miniSunny.group.userData.islandIndex = 0;

  const miniBreezy = createBreezyBayDiorama(ocean);
  miniBreezy.group.position.copy(islands[1].pos);
  miniBreezy.group.userData.islandIndex = 1;

  const miniPebble = createPebblePuttDiorama(ocean);
  miniPebble.group.position.copy(islands[2].pos);
  miniPebble.group.userData.islandIndex = 2;

  root.add(miniSunny.group, miniBreezy.group, miniPebble.group);
  const islandGroups = [miniSunny.group, miniBreezy.group, miniPebble.group];

  // Selection beacon ring floating softly beneath the active island
  const selectRing = new THREE.Mesh(
    new THREE.RingGeometry(6.7, 7.35, 48),
    new THREE.MeshBasicMaterial({
      color: 0xffd166,
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  selectRing.rotation.x = -Math.PI / 2;
  selectRing.position.set(0, -0.58, 5.2);
  root.add(selectRing);

  // Floating puffy 3D clouds drifting across the sunlit sky
  const clouds = [];
  const cloudCoords = [
    [-22, 14, -22, 1.8],
    [4, 17, -28, 2.2],
    [24, 15, -18, 1.6],
    [-10, 15, 12, 1.3],
    [18, 16, 8, 1.4],
  ];
  for (let i = 0; i < cloudCoords.length; i++) {
    const [x, y, z, s] = cloudCoords[i];
    const c = createPuffyCloud(s);
    c.position.set(x, y, z);
    root.add(c);
    clouds.push({ mesh: c, baseX: x, baseY: y, speed: 0.4 + i * 0.12, phase: i * 1.3 });
  }

  // Cute toy sailboats bobbing in open bay (clear of island selection rings)
  const boats = [];
  const boatConfigs = [
    { cx: -10.8, cz: 5.2, r: 2.0, speed: 0.35, phase: 0.4 },
    { cx: 11.2, cz: 4.8, r: 2.2, speed: -0.28, phase: 2.1 },
  ];
  for (const cfg of boatConfigs) {
    const b = createToySailboat();
    root.add(b);
    boats.push({ mesh: b, ...cfg });
  }

  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();

  let selectedIndex = 0;
  let navCooldown = 0;
  let elapsed = 0;
  let orbitNudgeX = 0;
  let bounceImpulse = [0, 0, 0];

  function refreshHubCard(ctx) {
    const item = islands[selectedIndex];
    const prog = getProgress();
    ctx.hud.updateHubIsland(
      {
        ...item,
        stars: item.playable ? prog.sunnyStars : 0,
        bestRally: item.playable ? prog.bestRally : 0,
      },
      ctx.input
    );
  }

  function selectIndex(idx, ctx, playSound = true) {
    const next = (idx + islands.length) % islands.length;
    if (next !== selectedIndex) {
      selectedIndex = next;
      bounceImpulse[selectedIndex] = 1.0;
      if (playSound) {
        ctx.audio.playUiClick(1.0 + selectedIndex * 0.08);
        ctx.input.rumble({ strong: 0.08, weak: 0.16, duration: 40 });
      }
    }
    refreshHubCard(ctx);
  }

  function activateSelected(ctx) {
    const item = islands[selectedIndex];
    if (item.playable) {
      ctx.audio.playStageClear();
      ctx.input.rumble({ strong: 0.25, weak: 0.3, duration: 90 });
      onEnterSunnyCourt();
    } else {
      bounceImpulse[selectedIndex] = 1.0;
      ctx.audio.playUiClick(0.85);
      ctx.fx.spawnCallout(
        item.pos.clone().add(new THREE.Vector3(0, 4.6, 0)),
        item.badge,
        'info'
      );
    }
  }

  const mode = createBaseMode({
    id: 'hub',
    title: 'Sunny Resort 3D',
    musicTheme: 'hub',
    playable: true,

    enter(ctx) {
      ctx.scene.add(root);
      ctx.lighting.setShadowBounds(new THREE.Vector3(0, 0, 0), 30);
      ctx.hud.setScreen('hub');
      ctx.controllerOverlay.setHighlighted(['LS', 'BOTTOM']);
      refreshHubCard(ctx);

      const sel = islands[selectedIndex];
      const camTarget = sel.pos.clone().add(sel.camOffset);
      const lookTarget = sel.pos.clone().add(sel.lookOffset);
      if (elapsed === 0) {
        ctx.cameraRig.snapTo(camTarget, lookTarget);
      } else {
        ctx.cameraRig.swoopTo(camTarget, lookTarget, 0.85);
      }
    },

    exit(ctx) {
      ctx.scene.remove(root);
    },

    update(dt, ctx) {
      elapsed += dt;
      navCooldown = Math.max(0, navCooldown - dt);

      const st = ctx.input.getState();

      // Update miniature island animations
      miniSunny.update(elapsed, dt);
      miniBreezy.update(elapsed);
      miniPebble.update(elapsed);

      // Gentle bounce animation on island focus
      for (let i = 0; i < islandGroups.length; i++) {
        if (bounceImpulse[i] > 0) {
          bounceImpulse[i] = Math.max(0, bounceImpulse[i] - dt * 3.4);
        }
        const pop = Math.sin(bounceImpulse[i] * Math.PI) * 0.45;
        const bob = Math.sin(elapsed * 1.4 + i * 1.9) * 0.08;
        islandGroups[i].position.y = pop + bob;
      }

      // Clouds & sailboats
      for (const c of clouds) {
        c.mesh.position.x = c.baseX + Math.sin(elapsed * 0.08 * c.speed + c.phase) * 4.5;
        c.mesh.position.y = c.baseY + Math.sin(elapsed * 0.6 + c.phase) * 0.35;
      }
      for (const b of boats) {
        const a = elapsed * b.speed + b.phase;
        b.mesh.position.set(b.cx + Math.cos(a) * b.r, -0.78 + Math.sin(elapsed * 2.3 + b.phase) * 0.05, b.cz + Math.sin(a) * b.r);
        b.mesh.rotation.y = -a + (b.speed > 0 ? 0 : Math.PI);
        b.mesh.rotation.z = Math.sin(elapsed * 2.1 + b.phase) * 0.06;
      }

      // Navigation via LS, D-Pad, or Keyboard Arrow Keys
      const stickDir =
        Math.abs(st.ls.x) > 0.55
          ? Math.sign(st.ls.x)
          : st.justPressed.DR || st.arrowRightJustPressed
            ? 1
            : st.justPressed.DL || st.arrowLeftJustPressed
              ? -1
              : 0;
      if (stickDir !== 0 && navCooldown <= 0) {
        selectIndex(selectedIndex + stickDir, ctx, true);
        navCooldown = 0.28;
      }

      // Subtle right-stick orbit peek (gamepad only, so keyboard Arrows cleanly browse islands)
      const targetNudge = st.connected ? st.rs.x * 4.2 : 0;
      orbitNudgeX = THREE.MathUtils.lerp(orbitNudgeX, targetNudge, dt * 4.5);

      // Confirm with BOTTOM / START
      if ((st.justPressed.BOTTOM || st.justPressed.START) && !ctx.hud.isModalOpen()) {
        activateSelected(ctx);
      }

      // Update selection ring position & pulse
      const sel = islands[selectedIndex];
      selectRing.position.x = THREE.MathUtils.lerp(selectRing.position.x, sel.pos.x, dt * 7);
      selectRing.position.z = THREE.MathUtils.lerp(selectRing.position.z, sel.pos.z, dt * 7);
      const ringPulse = 1 + Math.sin(elapsed * 3.4) * 0.035;
      selectRing.scale.setScalar(ringPulse);

      // Smooth scenic camera tracking
      if (!ctx.cameraRig.isSwooping()) {
        const swayX = Math.sin(elapsed * 0.38) * 1.15 + orbitNudgeX;
        const swayY = Math.cos(elapsed * 0.45) * 0.35;
        const camPos = sel.pos.clone().add(sel.camOffset).add(new THREE.Vector3(swayX, swayY, 0));
        const lookAt = sel.pos.clone().add(sel.lookOffset);
        ctx.cameraRig.setTarget(camPos, lookAt);
      }

      // Live Controller Tester drawer update
      ctx.hud.updateTester(st, ctx.input);
    },

    onPointerClick(clientX, clientY, ctx) {
      pointerNdc.x = (clientX / window.innerWidth) * 2 - 1;
      pointerNdc.y = -(clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, ctx.cameraRig.camera);
      const hits = raycaster.intersectObjects(islandGroups, true);
      if (hits.length > 0) {
        let obj = hits[0].object;
        while (obj && obj.userData.islandIndex === undefined) {
          obj = obj.parent;
        }
        if (obj && obj.userData.islandIndex !== undefined) {
          const clickedIdx = obj.userData.islandIndex;
          if (clickedIdx === selectedIndex) {
            activateSelected(ctx);
          } else {
            selectIndex(clickedIdx, ctx, true);
          }
        }
      }
    },
  });

  return {
    ...mode,
    cycleIsland: (delta, ctx) => selectIndex(selectedIndex + delta, ctx, true),
    activateSelected,
    refreshHubCard,
  };
}
