import * as THREE from 'three';
import { createGrassTexture, createSandTexture, createWoodTexture } from './textures.js';
import { createShoreFoamRing } from './water.js';

export function matteMat(color, roughness = 0.85, extra = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness: 0.0,
    ...extra,
  });
}

function enableShadows(obj, cast = true, receive = true) {
  obj.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = cast;
      child.receiveShadow = receive;
    }
  });
}

/**
 * Cute pastel-matte toy Player Mascot:
 * Oversized head, sunny sports visor, blinking espresso eyes, rosy cheeks,
 * floating hands, and chunky 3D pastel racket with swing/charge/emote animations.
 */
export function createPlayerMascot({ jerseyColor = 0x5cc5ef, accentColor = 0xf5826f, onSwingSnap = null } = {}) {
  const root = new THREE.Group();
  const bodyRig = new THREE.Group();
  root.add(bodyRig);

  const skinMat = matteMat(0xffdfca, 0.86);
  const jerseyMat = matteMat(jerseyColor, 0.84);
  const shortsMat = matteMat(0xfffaf0, 0.88);
  const visorMat = matteMat(accentColor, 0.8);
  const eyeMat = matteMat(0x2f2320, 0.78);
  const blushMat = matteMat(0xffa7a7, 0.9);
  const shoeMat = matteMat(0xffffff, 0.84);
  const shoeAccentMat = matteMat(accentColor, 0.82);

  // Stubby bouncy feet
  const footGeo = new THREE.CapsuleGeometry(0.14, 0.14, 6, 12);
  const leftFoot = new THREE.Mesh(footGeo, shoeMat);
  leftFoot.rotation.x = Math.PI / 2;
  leftFoot.position.set(-0.22, 0.15, 0.04);
  const rightFoot = new THREE.Mesh(footGeo, shoeMat);
  rightFoot.rotation.x = Math.PI / 2;
  rightFoot.position.set(0.22, 0.15, 0.04);
  bodyRig.add(leftFoot, rightFoot);

  // Cute shoe stripes
  const stripeGeo = new THREE.SphereGeometry(0.11, 10, 8);
  const lTip = new THREE.Mesh(stripeGeo, shoeAccentMat);
  lTip.position.set(0, 0.1, 0.02);
  leftFoot.add(lTip);
  const rTip = new THREE.Mesh(stripeGeo, shoeAccentMat);
  rTip.position.set(0, 0.1, 0.02);
  rightFoot.add(rTip);

  // Rounded shorts + torso
  const shorts = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.4, 0.3, 18), shortsMat);
  shorts.position.y = 0.44;
  bodyRig.add(shorts);

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.35, 0.32, 10, 18), jerseyMat);
  torso.position.y = 0.82;
  bodyRig.add(torso);

  // White collar stripe
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.045, 8, 20), shortsMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 1.1;
  bodyRig.add(collar);

  // Oversized cute head
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.56, 0);
  bodyRig.add(headGroup);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.47, 22, 18), skinMat);
  head.scale.set(1.04, 0.96, 1.0);
  headGroup.add(head);

  // Soft pastel hair tuft on top
  const hairMat = matteMat(0x6d5041, 0.88);
  const hairBack = new THREE.Mesh(new THREE.SphereGeometry(0.44, 18, 14), hairMat);
  hairBack.position.set(0, 0.08, -0.09);
  headGroup.add(hairBack);

  const hairTuft = new THREE.Mesh(new THREE.SphereGeometry(0.19, 12, 10), hairMat);
  hairTuft.position.set(0.08, 0.44, 0.1);
  hairTuft.scale.set(1.2, 0.8, 1.1);
  headGroup.add(hairTuft);

  // Sunny Sports Visor (band + curved brim facing -Z toward court)
  const visorBand = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.065, 10, 24), visorMat);
  visorBand.rotation.x = Math.PI / 2;
  visorBand.position.set(0, 0.18, 0);
  headGroup.add(visorBand);

  const brimGeo = new THREE.CylinderGeometry(0.54, 0.56, 0.06, 20, 1, false, -Math.PI * 0.36, Math.PI * 0.72);
  const visorBrim = new THREE.Mesh(brimGeo, visorMat);
  visorBrim.position.set(0, 0.16, 0.16);
  visorBrim.rotation.y = Math.PI; // faces -Z (into court) by default
  visorBrim.rotation.x = 0.08;
  headGroup.add(visorBrim);

  // Expressive blinking espresso eyes (on -Z face when looking across net, plus visible nicely when turned)
  // Let's orient mascot local forward as +Z so lookAt works naturally, and face player toward -Z in Sunny Court!
  // Flip brim to +Z forward!
  visorBrim.position.set(0, 0.16, 0.16);
  visorBrim.rotation.y = 0;
  visorBrim.rotation.x = 0.08;
  hairBack.position.set(0, 0.08, -0.1);

  const eyeGeo = new THREE.SphereGeometry(0.062, 12, 10);
  const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
  leftEye.position.set(-0.16, 0.01, 0.43);
  leftEye.scale.set(0.85, 1.15, 0.65);

  const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
  rightEye.position.set(0.16, 0.01, 0.43);
  rightEye.scale.set(0.85, 1.15, 0.65);

  // Tiny white catchlights
  const glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const glintGeo = new THREE.SphereGeometry(0.022, 8, 8);
  const lGlint = new THREE.Mesh(glintGeo, glintMat);
  lGlint.position.set(-0.018, 0.024, 0.048);
  leftEye.add(lGlint);
  const rGlint = new THREE.Mesh(glintGeo, glintMat);
  rGlint.position.set(-0.018, 0.024, 0.048);
  rightEye.add(rGlint);

  headGroup.add(leftEye, rightEye);

  // Rosy pastel cheeks
  const cheekGeo = new THREE.SphereGeometry(0.075, 10, 8);
  const lCheek = new THREE.Mesh(cheekGeo, blushMat);
  lCheek.position.set(-0.27, -0.09, 0.37);
  lCheek.scale.set(1.1, 0.65, 0.5);
  const rCheek = new THREE.Mesh(cheekGeo, blushMat);
  rCheek.position.set(0.27, -0.09, 0.37);
  rCheek.scale.set(1.1, 0.65, 0.5);
  headGroup.add(lCheek, rCheek);

  // Floating hands (Wii-style expressive charm!)
  const handGeo = new THREE.SphereGeometry(0.135, 14, 12);
  const leftHandPivot = new THREE.Group();
  leftHandPivot.position.set(-0.56, 0.88, 0.14);
  bodyRig.add(leftHandPivot);
  const leftHand = new THREE.Mesh(handGeo, skinMat);
  leftHandPivot.add(leftHand);

  const rightHandPivot = new THREE.Group();
  rightHandPivot.position.set(0.56, 0.9, 0.18);
  bodyRig.add(rightHandPivot);
  const rightHand = new THREE.Mesh(handGeo, skinMat);
  rightHandPivot.add(rightHand);

  // Chunky 3D pastel racket held in right hand
  const racketGroup = new THREE.Group();
  racketGroup.position.set(0.02, 0.04, 0.14);
  rightHandPivot.add(racketGroup);

  const grip = new THREE.Mesh(
    new THREE.CylinderGeometry(0.042, 0.048, 0.36, 12),
    matteMat(0xfff9ec, 0.85)
  );
  grip.position.y = 0.14;
  racketGroup.add(grip);

  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.036, 0.042, 0.18, 10),
    matteMat(accentColor, 0.8)
  );
  neck.position.y = 0.38;
  racketGroup.add(neck);

  const frame = new THREE.Mesh(
    new THREE.TorusGeometry(0.32, 0.052, 12, 24),
    matteMat(accentColor, 0.78)
  );
  frame.scale.set(0.88, 1.16, 1.0);
  frame.position.y = 0.8;
  racketGroup.add(frame);

  // Translucent racket strings bed
  const stringBed = new THREE.Mesh(
    new THREE.CircleGeometry(0.29, 20),
    new THREE.MeshBasicMaterial({
      color: 0xfffef8,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
    })
  );
  stringBed.scale.set(0.88, 1.16, 1);
  stringBed.position.y = 0.8;
  racketGroup.add(stringBed);

  // Soft charge aura ring around player's feet (hidden until RT charging)
  const chargeAura = new THREE.Mesh(
    new THREE.RingGeometry(0.75, 1.05, 32),
    new THREE.MeshBasicMaterial({
      color: 0xffd166,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  chargeAura.rotation.x = -Math.PI / 2;
  chargeAura.position.y = 0.05;
  root.add(chargeAura);

  enableShadows(bodyRig, true, true);

  // Animation state
  let animTime = 0;
  let blinkTimer = 2.4;
  let blinkDuration = 0;
  let emoteTimer = 0;
  let emoteType = null;

  // --- Milestone B: fluid 3-phase Wii-Sports-style swing state machine ---
  // windup (0..0.22 coil) -> explosive snap (0.22..0.52 whip) -> follow-through (0.52..1 recover)
  const SWING_DURATIONS = {
    default: 0.62,
    lob: 0.66,
    slice: 0.6,
    drop: 0.56,
    smash: 0.78,
    fireSmash: 0.84,
    dive: 0.66,
  };
  let swing = null; // { type, side, t, dur, snapped }
  let hopTimer = 0; // split-step anticipation hop (Lob-Bot launch cue!)

  const smooth01 = (x) => {
    const c = Math.min(1, Math.max(0, x));
    return c * c * (3 - 2 * c);
  };
  const easeInQ = (x) => x * x;

  function triggerSwing(type = 'forehand', opts = {}) {
    swing = {
      type,
      side: opts.side >= 0 ? 1 : -1, // +1 forehand sweep, -1 backhand sweep
      t: 0,
      dur: SWING_DURATIONS[type] || SWING_DURATIONS.default,
      snapped: false,
    };
  }

  function triggerSplitStep() {
    hopTimer = 0.34;
  }

  function triggerEmote(type = 'wave') {
    emoteType = type;
    emoteTimer = 0.9;
  }

  function update(dt, { speed = 0, charge = 0, dashing = false } = {}) {
    animTime += dt;

    // Blinking espresso eyes
    blinkTimer -= dt;
    if (blinkTimer <= 0) {
      blinkDuration = 0.13;
      blinkTimer = 2.2 + Math.random() * 2.8;
    }
    if (blinkDuration > 0) {
      blinkDuration -= dt;
      leftEye.scale.y = 0.18;
      rightEye.scale.y = 0.18;
    } else {
      leftEye.scale.y = 1.15;
      rightEye.scale.y = 1.15;
    }

    // Walk / run bounce cycle
    const runRatio = Math.min(1, speed / 7.0);
    const bounceFreq = 7.5 + runRatio * 6.5;
    const bounceAmp = 0.035 + runRatio * 0.11;
    bodyRig.position.y = Math.abs(Math.sin(animTime * bounceFreq)) * bounceAmp;

    // Foot stride
    const stride = Math.sin(animTime * bounceFreq) * 0.24 * runRatio;
    leftFoot.position.z = 0.04 + stride;
    rightFoot.position.z = 0.04 - stride;
    leftFoot.position.y = 0.15 + Math.max(0, Math.cos(animTime * bounceFreq)) * 0.1 * runRatio;
    rightFoot.position.y = 0.15 + Math.max(0, -Math.cos(animTime * bounceFreq)) * 0.1 * runRatio;

    // Subtle lean when dashing or moving
    bodyRig.rotation.x = dashing ? 0.24 : runRatio * 0.08;

    // Charge aura visual
    if (charge > 0.04) {
      chargeAura.material.opacity = 0.25 + charge * 0.65;
      const s = 0.9 + charge * 0.45 + Math.sin(animTime * 16) * 0.05;
      chargeAura.scale.setScalar(s);
      chargeAura.rotation.z = animTime * 2.6;
      chargeAura.material.color.setHex(charge > 0.85 ? 0xffe066 : 0xffbe55);
    } else {
      chargeAura.material.opacity = 0;
    }

    // --- Milestone B: 3-phase swing pose (windup -> snap -> followThrough) ---
    let swingActive = false;
    if (swing) {
      swingActive = true;
      swing.t += dt;
      const tn = Math.min(1, swing.t / swing.dur);
      const dir = swing.side;
      const type = swing.type;

      // Phase envelopes
      const windup = tn < 0.22 ? smooth01(tn / 0.22) : 1;
      const snapP = tn < 0.22 ? 0 : tn < 0.52 ? (tn - 0.22) / 0.3 : 1;
      const follow = tn < 0.52 ? 0 : (tn - 0.52) / 0.48;

      // Fire the snap event once (sunnyCourt spawns the swing-arc smear here!)
      if (!swing.snapped && tn >= 0.22) {
        swing.snapped = true;
        if (onSwingSnap) onSwingSnap(type, dir);
      }

      let squash = 1; // knee dip / explosive stretch
      let twist = 0; // torso rotation.y
      let roll = 0; // body lean rotation.z
      let jumpY = 0; // leap smash parabola
      let zOff = 0; // delicate forward step (drop shot)
      // Racket arm (rightHandPivot) + racket rotation targets
      let rx = 0.56, ry = 0.9, rz = 0.18;
      let rkx = 0.42, rky = 0.22, rkz = -0.25;
      // Off-hand for balance (leftHandPivot)
      let lx = -0.56, ly = 0.88, lz = 0.16;

      if (type === 'smash' || type === 'fireSmash') {
        // Athletic leaping overhead smash: cock high, spring up, slam straight down!
        jumpY = Math.sin(Math.min(1, Math.max(0, (tn - 0.06) / 0.86)) * Math.PI) * 1.15;
        if (tn < 0.22) {
          squash = 1 - 0.1 * windup; // load the knees
          twist = 0.55 * windup;
          rx = 0.5 + 0.12 * windup;
          ry = 1.42 + 0.34 * windup;
          rz = 0.1 - 0.22 * windup;
          rkx = -2.0 * windup; // racket cocked high overhead
          rky = 0.3;
          rkz = -0.45;
          lx = -0.5;
          ly = 1.15 + 0.2 * windup;
          lz = 0.22;
        } else if (tn < 0.52) {
          const w = easeInQ(snapP);
          squash = 1 + 0.07 * snapP; // stretch in the air
          twist = 0.55 - 1.05 * snapP;
          rx = 0.62 - 0.2 * w;
          ry = 1.76 - 1.2 * w; // whip straight down through contact
          rz = -0.12 + 0.3 * w;
          rkx = -2.0 + 3.1 * w;
          rky = 0.15;
          rkz = -0.25;
          lx = -0.42;
          ly = 1.05 - 0.5 * w;
          lz = 0.3;
        } else {
          const w = smooth01(follow);
          squash = tn > 0.88 ? 0.9 : 1 + 0.03 * (1 - w); // dramatic landing squash!
          twist = -0.5 * (1 - w);
          rx = 0.42 + 0.14 * w;
          ry = 0.56 + 0.34 * w;
          rz = 0.18 + 0.06 * w;
          rkx = 1.1 - 0.7 * w;
          rky = 0.15 - 0.1 * w;
          rkz = -0.2;
          lx = -0.5;
          ly = 0.95;
          lz = 0.2;
        }
      } else if (type === 'dive') {
        // Acrobatic diving lunge: body leans horizontal toward the ball!
        const w = tn < 0.22 ? windup : tn < 0.52 ? snapP : 1 - smooth01(follow);
        roll = 1.05 * dir * w;
        squash = 1 - 0.06 * windup * (tn < 0.22 ? 1 : 0);
        twist = -0.3 * dir * w * 0.4;
        rx = 0.56 + 0.72 * dir * w;
        ry = 0.9 + 0.32 * w;
        rz = 0.18 + 0.42 * w; // racket arm fully outstretched toward the ball
        rkx = 0.5;
        rky = 0.9 * dir * w;
        rkz = -0.3;
        lx = -0.56 - 0.3 * dir * w;
        ly = 0.82;
        lz = 0.3;
        jumpY = Math.sin(tn * Math.PI) * 0.18;
      } else {
        // Ground strokes: forehand / backhand / lob / slice / drop / charge
        if (tn < 0.22) {
          squash = type === 'lob' ? 1 - 0.14 * windup : 1 - 0.08 * windup; // knee dip (squash 0.92)
          twist = -0.65 * dir * windup; // torso twists back
          rx = 0.56 + 0.3 * dir * windup; // racket arm coils behind the shoulder
          ry = 0.92 + 0.14 * windup;
          rz = 0.18 - 0.3 * windup;
          rkx = 0.3;
          rky = 1.1 * dir * windup;
          rkz = -0.35;
          lx = -0.56 + 0.42 * dir * windup; // off-hand reaches forward for balance
          ly = 0.95 + 0.22 * windup;
          lz = 0.16 + 0.3 * windup;
          if (type === 'slice') roll = 0.16 * dir * windup; // crisp body lean
          if (type === 'drop') zOff = -0.12 * windup; // delicate forward step
        } else if (tn < 0.52) {
          const w = easeInQ(snapP);
          squash = 1 + 0.07 * snapP; // explosive stretch
          twist = -0.65 * dir + 1.55 * dir * w; // rapid hip & torso uncoil
          rx = dir * (0.86 - 1.42 * w); // racket whips cleanly through contact zone
          ry = type === 'lob' ? 1.06 + 0.62 * w : type === 'slice' ? 1.24 - 0.72 * w : 1.06 - 0.18 * w;
          rz = -0.12 + 0.34 * w;
          rkx = type === 'lob' ? -0.4 + 1.5 * w : 0.3 + 0.95 * w;
          rky = dir * (1.1 - 2.5 * w);
          rkz = -0.35 + 0.55 * w;
          lx = -0.14 * dir;
          ly = 1.05;
          lz = 0.34;
          if (type === 'slice') roll = 0.16 * dir * (1 - 0.5 * w);
          if (type === 'drop') zOff = -0.3 * Math.sin(snapP * Math.PI * 0.5);
        } else {
          const w = smooth01(follow);
          squash = 1 + 0.02 * (1 - w);
          twist = 0.9 * dir * (1 - w); // ease smoothly back to ready stance
          rx = dir * (-0.56 + 1.12 * w); // wraps gracefully over the opposite shoulder
          ry = type === 'lob' ? 1.68 - 0.78 * w : 0.88 + 0.04 * w;
          rz = 0.22 - 0.04 * w;
          rkx = (type === 'lob' ? 1.1 : 1.25) - 0.85 * w;
          rky = dir * (-1.4 + 1.62 * w);
          rkz = 0.2 - 0.45 * w;
          lx = -0.56;
          ly = 0.9 + 0.05 * Math.sin(w * Math.PI);
          lz = 0.18;
          if (type === 'slice') roll = 0.06 * dir * (1 - w);
          if (type === 'drop') zOff = -0.3 * (1 - w) * 0.4;
        }
      }

      bodyRig.scale.y = squash;
      bodyRig.rotation.y = twist;
      bodyRig.rotation.z = roll;
      bodyRig.position.y += jumpY;
      bodyRig.position.z = zOff;
      rightHandPivot.position.set(rx, ry, rz);
      racketGroup.rotation.set(rkx, rky, rkz);
      leftHandPivot.position.set(lx, ly, lz);

      if (swing.t >= swing.dur) swing = null;
    } else if (emoteTimer > 0) {
      emoteTimer = Math.max(0, emoteTimer - dt);
      const t = animTime * 14;
      if (emoteType === 'spin') {
        bodyRig.rotation.y = (1 - emoteTimer / 0.9) * Math.PI * 2;
        rightHandPivot.position.set(0.55, 1.35, 0.2);
        leftHandPivot.position.set(-0.55, 1.35, 0.2);
      } else {
        bodyRig.rotation.y = Math.sin(t * 0.5) * 0.12;
        leftHandPivot.position.set(-0.58, 1.4 + Math.sin(t) * 0.14, 0.22);
        rightHandPivot.position.set(0.58, 1.35 + Math.cos(t) * 0.1, 0.24);
        racketGroup.rotation.set(0.2, 0, -0.35 + Math.sin(t) * 0.25);
      }
    } else if (charge > 0.04) {
      // Pull racket back smoothly while charging RT
      bodyRig.rotation.y = THREE.MathUtils.lerp(bodyRig.rotation.y, 0.58 * charge, dt * 10);
      rightHandPivot.position.set(0.76, 0.95 + charge * 0.2, -0.18 * charge + 0.12);
      racketGroup.rotation.set(0.25, 0.95 * charge, -0.35);
      leftHandPivot.position.set(-0.54, 0.96, 0.24);
    } else {
      // Ready athletic idle
      bodyRig.rotation.y = THREE.MathUtils.lerp(bodyRig.rotation.y, 0, dt * 8);
      const sway = Math.sin(animTime * 3.2) * 0.04;
      rightHandPivot.position.set(0.56, 0.9 + sway, 0.22);
      leftHandPivot.position.set(-0.56, 0.88 - sway, 0.16);
      racketGroup.rotation.set(0.42, 0.22, -0.25 + sway);
    }

    // Split-step anticipation hop + idle breathing reset (no swing running)
    if (!swingActive) {
      bodyRig.scale.y = runRatio < 0.05 ? 1 + Math.sin(animTime * 2.3) * 0.018 : 1;
      bodyRig.rotation.z = 0;
      bodyRig.position.z = 0;
    }
    if (hopTimer > 0) {
      hopTimer = Math.max(0, hopTimer - dt);
      bodyRig.position.y += Math.sin((1 - hopTimer / 0.34) * Math.PI) * 0.32;
    }

    // Subtle head bob
    headGroup.rotation.z = Math.sin(animTime * 2.5) * 0.04;
  }

  return {
    group: root,
    triggerSwing,
    triggerSplitStep,
    triggerEmote,
    update,
  };
}

/**
 * Lob-Bot: Matte-white & mint hovering mascot robot with expressive canvas LED face,
 * tilting top launcher chute + launch recoil, and floating side paddles.
 */
export function createLobBot() {
  const root = new THREE.Group();
  const hoverGroup = new THREE.Group();
  root.add(hoverGroup);

  const shellMat = matteMat(0xf7fafc, 0.8);
  const mintMat = matteMat(0x7ae5c5, 0.82);
  const coralMat = matteMat(0xf5826f, 0.8);
  const darkBezelMat = matteMat(0x2c4154, 0.78);

  // Soft hover ring base
  const hoverRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.46, 0.075, 10, 24),
    matteMat(0x63d6c8, 0.75, { emissive: 0x38b2ac, emissiveIntensity: 0.25 })
  );
  hoverRing.rotation.x = Math.PI / 2;
  hoverRing.position.y = 0.22;
  hoverGroup.add(hoverRing);

  // Rounded chassis dome
  const lowerBody = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.44, 0.55, 22), mintMat);
  lowerBody.position.y = 0.62;
  hoverGroup.add(lowerBody);

  const upperBody = new THREE.Mesh(new THREE.SphereGeometry(0.58, 22, 18), shellMat);
  upperBody.position.y = 1.02;
  upperBody.scale.set(1.0, 0.95, 0.96);
  hoverGroup.add(upperBody);

  // Cute mint headband trim
  const trim = new THREE.Mesh(new THREE.TorusGeometry(0.57, 0.045, 10, 24), mintMat);
  trim.rotation.x = Math.PI / 2;
  trim.position.y = 0.92;
  hoverGroup.add(trim);

  // Expressive Canvas LED Face Screen (+Z facing player)
  const faceCanvas = document.createElement('canvas');
  faceCanvas.width = 256;
  faceCanvas.height = 128;
  const fctx = faceCanvas.getContext('2d');
  const faceTex = new THREE.CanvasTexture(faceCanvas);
  faceTex.colorSpace = THREE.SRGBColorSpace;

  function drawFace(mood = 'happy') {
    fctx.fillStyle = '#1f3344';
    fctx.fillRect(0, 0, 256, 128);

    // Subtle rounded inner sheen
    fctx.strokeStyle = 'rgba(122, 229, 197, 0.22)';
    fctx.lineWidth = 6;
    fctx.strokeRect(8, 8, 240, 112);

    fctx.strokeStyle = '#7ef5d8';
    fctx.fillStyle = '#7ef5d8';
    fctx.lineWidth = 10;
    fctx.lineCap = 'round';
    fctx.lineJoin = 'round';

    if (mood === 'happy') {
      // ^ ^ joyful eyes
      fctx.beginPath();
      fctx.moveTo(46, 76);
      fctx.quadraticCurveTo(74, 34, 102, 76);
      fctx.moveTo(154, 76);
      fctx.quadraticCurveTo(182, 34, 210, 76);
      fctx.stroke();
      // rosy LED cheeks
      fctx.fillStyle = '#ff9aa2';
      fctx.beginPath();
      fctx.arc(46, 94, 9, 0, Math.PI * 2);
      fctx.arc(210, 94, 9, 0, Math.PI * 2);
      fctx.fill();
    } else if (mood === 'surprised') {
      // o o
      fctx.strokeStyle = '#ffd166';
      fctx.beginPath();
      fctx.arc(78, 64, 20, 0, Math.PI * 2);
      fctx.stroke();
      fctx.beginPath();
      fctx.arc(178, 64, 20, 0, Math.PI * 2);
      fctx.stroke();
    } else if (mood === 'star') {
      // ★ ★ impressed!
      fctx.fillStyle = '#ffd166';
      fctx.font = 'bold 54px sans-serif';
      fctx.textAlign = 'center';
      fctx.textBaseline = 'middle';
      fctx.fillText('★', 76, 66);
      fctx.fillText('★', 180, 66);
    } else if (mood === 'dizzy') {
      // > <
      fctx.strokeStyle = '#ff9aa2';
      fctx.beginPath();
      fctx.moveTo(54, 46);
      fctx.lineTo(94, 64);
      fctx.lineTo(54, 82);
      fctx.moveTo(202, 46);
      fctx.lineTo(162, 64);
      fctx.lineTo(202, 82);
      fctx.stroke();
    } else {
      // • • focused
      fctx.beginPath();
      fctx.arc(76, 64, 14, 0, Math.PI * 2);
      fctx.arc(180, 64, 14, 0, Math.PI * 2);
      fctx.fill();
      fctx.beginPath();
      fctx.arc(128, 84, 14, 0.15 * Math.PI, 0.85 * Math.PI);
      fctx.stroke();
    }

    faceTex.needsUpdate = true;
  }

  drawFace('happy');

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.4, 0.12), darkBezelMat);
  bezel.position.set(0, 1.06, 0.51);
  hoverGroup.add(bezel);

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.66, 0.32),
    new THREE.MeshBasicMaterial({ map: faceTex })
  );
  screen.position.set(0, 1.06, 0.576);
  hoverGroup.add(screen);

  // Tilting top tennis-ball launcher chute
  const chutePivot = new THREE.Group();
  chutePivot.position.set(0, 1.52, -0.02);
  hoverGroup.add(chutePivot);

  const chuteTube = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.48, 16), coralMat);
  chuteTube.position.y = 0.22;
  chutePivot.add(chuteTube);

  const chuteLip = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.04, 10, 20), shellMat);
  chuteLip.rotation.x = Math.PI / 2;
  chuteLip.position.y = 0.46;
  chutePivot.add(chuteLip);

  // Floating pastel side paddles
  const paddleGeo = new THREE.BoxGeometry(0.12, 0.52, 0.36);
  const leftPaddle = new THREE.Mesh(paddleGeo, mintMat);
  leftPaddle.position.set(-0.78, 0.96, 0.12);
  const rightPaddle = new THREE.Mesh(paddleGeo, mintMat);
  rightPaddle.position.set(0.78, 0.96, 0.12);
  hoverGroup.add(leftPaddle, rightPaddle);

  enableShadows(hoverGroup, true, true);

  let animTime = 0;
  let currentMood = 'happy';
  let moodHold = 0;
  let launchRecoil = 0;
  let paddleSwing = 0;

  function setMood(mood, holdSeconds = 1.2) {
    if (mood !== currentMood) {
      currentMood = mood;
      drawFace(mood);
    }
    moodHold = holdSeconds;
  }

  function triggerLaunch() {
    launchRecoil = 1.0;
    setMood('happy', 0.9);
  }

  function triggerPaddleHit() {
    paddleSwing = 1.0;
    setMood('focused', 0.8);
  }

  function getChuteWorldPosition(out = new THREE.Vector3()) {
    chuteLip.getWorldPosition(out);
    return out;
  }

  // Milestone B: comical dizzy spin recoil + lateral banking tilt
  let dizzyTimer = 0;
  let bankTilt = 0;

  function triggerDizzy(duration = 1.5) {
    dizzyTimer = duration;
    setMood('dizzy', duration);
  }

  function update(dt, glideVx = 0) {
    animTime += dt;

    if (moodHold > 0) {
      moodHold -= dt;
      if (moodHold <= 0 && currentMood !== 'happy') {
        currentMood = 'happy';
        drawFace('happy');
      }
    }

    // Gentle hover bob
    hoverGroup.position.y = Math.sin(animTime * 3.1) * 0.1;

    // Smooth lateral banking tilt proportional to glide velocity
    const targetBank = THREE.MathUtils.clamp(-glideVx * 0.055, -0.42, 0.42);
    bankTilt = THREE.MathUtils.lerp(bankTilt, targetBank, Math.min(1, dt * 6));
    hoverGroup.rotation.z = bankTilt;

    // Dizzy spin recoil (fire smash scored past / hit near!)
    if (dizzyTimer > 0) {
      dizzyTimer = Math.max(0, dizzyTimer - dt);
      hoverGroup.rotation.y += dt * 9.5; // comical > < spin
      hoverGroup.position.x = Math.sin(animTime * 22) * 0.09;
    } else {
      hoverGroup.rotation.y = THREE.MathUtils.lerp(hoverGroup.rotation.y % (Math.PI * 2), 0, Math.min(1, dt * 5));
      hoverGroup.position.x = THREE.MathUtils.lerp(hoverGroup.position.x, 0, Math.min(1, dt * 5));
    }

    // Launch chute recoil & tilt
    if (launchRecoil > 0) {
      launchRecoil = Math.max(0, launchRecoil - dt * 4.0);
    }
    chutePivot.rotation.x = 0.28 - launchRecoil * 0.42;
    chutePivot.scale.set(1 + launchRecoil * 0.15, 1 - launchRecoil * 0.22, 1 + launchRecoil * 0.15);

    // Floating paddle animation
    if (paddleSwing > 0) {
      paddleSwing = Math.max(0, paddleSwing - dt * 4.5);
    }
    const flap = Math.sin(animTime * 3.8) * 0.08;
    leftPaddle.position.y = 0.96 + flap;
    rightPaddle.position.y = 0.96 - flap;
    leftPaddle.rotation.x = -paddleSwing * 0.9;
    rightPaddle.rotation.x = -paddleSwing * 0.9;
  }

  return {
    group: root,
    setMood,
    triggerLaunch,
    triggerPaddleHit,
    triggerDizzy,
    getChuteWorldPosition,
    update,
  };
}

/**
 * Swaying low-poly pastel palm tree
 */
export function createPalmTree({ scale = 1.0, lean = 0.16, seed = 0 } = {}) {
  const group = new THREE.Group();
  const trunkMat = matteMat(0xd9ad7c, 0.9);
  const frondMat = matteMat(0x63cb7b, 0.86);
  const cocoMat = matteMat(0x8c5e3c, 0.88);

  const segments = 5;
  let parent = group;
  let segY = 0;

  for (let i = 0; i < segments; i++) {
    const rBot = 0.24 - i * 0.028;
    const rTop = 0.21 - i * 0.026;
    const h = 0.78;
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, 8), trunkMat);
    seg.position.y = segY + h * 0.5;
    seg.position.x = i === 0 ? 0 : lean * 0.22;
    seg.rotation.z = -lean * 0.25;
    seg.castShadow = true;
    seg.receiveShadow = true;
    parent.add(seg);
    parent = seg;
    segY = h * 0.46;
  }

  const crown = new THREE.Group();
  crown.position.y = 0.42;
  parent.add(crown);

  // 6 soft arched fronds
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const frondPivot = new THREE.Group();
    frondPivot.rotation.y = angle;

    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.45, 2.15, 5), frondMat);
    leaf.scale.set(1.0, 1.0, 0.26);
    leaf.rotation.x = Math.PI * 0.37;
    leaf.position.set(0, 0.1, 0.98);
    leaf.castShadow = true;
    frondPivot.add(leaf);
    crown.add(frondPivot);
  }

  // Tiny coconuts
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const coco = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), cocoMat);
    coco.position.set(Math.cos(a) * 0.22, -0.1, Math.sin(a) * 0.22);
    crown.add(coco);
  }

  group.scale.setScalar(scale);

  return {
    group,
    update(elapsed) {
      crown.rotation.z = Math.sin(elapsed * 1.45 + seed) * 0.075;
      crown.rotation.x = Math.cos(elapsed * 1.15 + seed * 1.3) * 0.055;
    },
  };
}

/**
 * Layered puffy matte-white 3D cloud
 */
export function createPuffyCloud(scale = 1.0) {
  const group = new THREE.Group();
  const mat = matteMat(0xfffefb, 0.94);

  const puffs = [
    [0, 0, 0, 1.25],
    [-1.05, -0.15, 0.15, 0.92],
    [1.1, -0.18, -0.1, 0.96],
    [0.35, 0.45, 0.18, 0.84],
    [-0.45, 0.38, -0.2, 0.78],
  ];

  for (const [x, y, z, r] of puffs) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 12), mat);
    m.position.set(x, y, z);
    m.scale.set(1.1, 0.86, 0.95);
    group.add(m);
  }

  group.scale.setScalar(scale);
  return group;
}

/**
 * Pastel striped beach umbrella
 */
export function createBeachUmbrella(colorA = 0xf5826f, colorB = 0xfffaf0) {
  const group = new THREE.Group();
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 2.45, 10),
    matteMat(0xe2c290, 0.88)
  );
  pole.position.y = 1.22;
  pole.castShadow = true;
  group.add(pole);

  const segments = 8;
  for (let i = 0; i < segments; i++) {
    const slice = new THREE.Mesh(
      new THREE.ConeGeometry(1.5, 0.62, 1, 1, false, (i / segments) * Math.PI * 2, (Math.PI * 2) / segments),
      matteMat(i % 2 === 0 ? colorA : colorB, 0.84, { side: THREE.DoubleSide })
    );
    slice.position.y = 2.38;
    slice.castShadow = true;
    slice.receiveShadow = true;
    group.add(slice);
  }

  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), matteMat(0xffd166, 0.8));
  finial.position.y = 2.7;
  group.add(finial);

  return group;
}

/**
 * Warm pastel wooden resort bench
 */
export function createParkBench() {
  const group = new THREE.Group();
  const woodMat = matteMat(0xffffff, 0.88, { map: createWoodTexture() });
  const legMat = matteMat(0xf5f0e6, 0.84);

  const seat = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.14, 0.72), woodMat);
  seat.position.y = 0.56;
  group.add(seat);

  const back = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.42, 0.12), woodMat);
  back.position.set(0, 0.94, -0.32);
  back.rotation.x = -0.14;
  group.add(back);

  const legGeo = new THREE.BoxGeometry(0.14, 0.56, 0.58);
  const legL = new THREE.Mesh(legGeo, legMat);
  legL.position.set(-0.85, 0.28, 0);
  const legR = new THREE.Mesh(legGeo, legMat);
  legR.position.set(0.85, 0.28, 0);
  group.add(legL, legR);

  enableShadows(group, true, true);
  return group;
}

/**
 * Rounded layered toy-diorama island base (grass plateau + sandy bevel + cliff + foam ring)
 */
export function createIslandBase({ radiusX = 14, radiusZ = 18, height = 1.6, ocean = null, phase = 0 } = {}) {
  const group = new THREE.Group();

  const sandMat = matteMat(0xffffff, 0.9, { map: createSandTexture() });
  const grassMat = matteMat(0xffffff, 0.88, { map: createGrassTexture() });
  const cliffMat = matteMat(0xe5cfa8, 0.92);

  // Underwater cliff base (top cleanly at y = -0.58, well below beach & grass!)
  const cliffH = height + 1.4;
  const cliff = new THREE.Mesh(new THREE.CylinderGeometry(0.96, 1.14, cliffH, 32), cliffMat);
  cliff.scale.set(radiusX, 1, radiusZ);
  cliff.position.y = -0.58 - cliffH * 0.5;
  cliff.receiveShadow = true;
  group.add(cliff);

  // Sandy beach rim (top cleanly at y = -0.22)
  const beachH = 0.56;
  const beach = new THREE.Mesh(new THREE.CylinderGeometry(0.96, 1.04, beachH, 36), sandMat);
  beach.scale.set(radiusX, 1, radiusZ);
  beach.position.y = -0.22 - beachH * 0.5;
  beach.receiveShadow = true;
  group.add(beach);

  // Mowed pastel sage-mint grass plateau (top surface cleanly at y = -0.01)
  const plateauH = 0.28;
  const plateau = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.91, plateauH, 36), grassMat);
  plateau.scale.set(radiusX, 1, radiusZ);
  plateau.position.y = -0.01 - plateauH * 0.5;
  plateau.receiveShadow = true;
  group.add(plateau);

  // Shoreline foam ring (Gate C: y = -0.50 clears the -0.55 wave crests)
  const foam = createShoreFoamRing(radiusX * 1.07, radiusZ * 1.07, -0.5);
  group.add(foam);
  if (ocean) {
    ocean.registerFoamRing(foam, radiusX * 1.07, radiusZ * 1.07, phase);
  }

  return group;
}
