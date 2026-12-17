import * as THREE from 'three';
import { createBaseMode } from './modeInterface.js';
import {
  createIslandBase,
  createLobBot,
  createParkBench,
  createPlayerMascot,
  createPuffyCloud,
  matteMat,
} from '../engine/models.js';
import {
  createCourtBumpTexture,
  createCourtTextureForEnv,
  createNetTexture,
  createShadowBlobTexture,
} from '../engine/textures.js';
import {
  COURT_ENVIRONMENTS,
  buildEnvironmentScenery,
  getEnvironmentTheme,
  isKnownEnvironment,
  nextEnvironmentId,
} from '../engine/environments.js';
import { isMoveUnlocked } from '../engine/progression.js';

/**
 * Exposed Gameplay Tuning Parameters for Sunny Court 3D
 */
export const SUNNY_COURT_TUNING = {
  courtWidth: 10,
  courtLength: 20,
  netHeight: 1.05,
  gravity: -16.5,
  chillSpeedMultiplier: 0.78,
  playerBaseSpeed: 8.6,
  playerDashSpeed: 18.8,
  playerDashDuration: 0.22,
  playerDashCooldown: 0.55,
  hitReachXZ: 2.35,
  hitReachY: 3.15,
  inputBufferSeconds: 0.17,
  matchPointsToWin: 5,
  hitStopSeconds: 0.035,
};

const SHOT_COLORS = {
  normal: 0xffe866,
  lob: 0x5cd6ff,
  slice: 0xff8598,
  smash: 0xffa63d,
  charge: 0xfff07a,
  bot: 0x9ef0d2,
  // Milestone B specialty trails
  fireSmash: 0xff4d2e, // blazing crimson-gold
  drop: 0xc8b8f0, // soft mint-lavender
  tornadoSlice: 0x9be8ff, // cyan-white
};

// ---------------------------------------------------------------------------
// Milestone A — Match difficulty profiles & persisted match config
// ---------------------------------------------------------------------------

export const DIFFICULTY_PROFILES = {
  rookie: {
    id: 'rookie',
    label: 'Rookie',
    blurb: 'Chill & Friendly',
    speed: 4.5,
    pace: 1.0,
    errorRate: 0.3,
    reach: 1.55,
    cornerBias: 0.3,
    lobs: 0.08,
    slices: 0.12,
    smashChance: 0,
  },
  pro: {
    id: 'pro',
    label: 'Pro',
    blurb: 'Wii Sports Rally',
    speed: 6.4,
    pace: 1.14,
    errorRate: 0.14,
    reach: 1.95,
    cornerBias: 0.6,
    lobs: 0.24,
    slices: 0.3,
    smashChance: 0.08,
  },
  champion: {
    id: 'champion',
    label: 'Champion',
    blurb: 'Island Champion',
    speed: 8.1,
    pace: 1.26,
    errorRate: 0.05,
    reach: 2.35,
    cornerBias: 0.85,
    lobs: 0.3,
    slices: 0.35,
    smashChance: 0.3,
  },
};

const DIFFICULTY_ORDER = ['rookie', 'pro', 'champion'];
const FORMAT_ORDER = ['tennis', 'quick5'];
const FORMAT_LABELS = { tennis: 'Tennis Set', quick5: 'Quick 5-Pt' };
const VENUE_ORDER = ['auto', ...COURT_ENVIRONMENTS];
const VENUE_LABELS = {
  auto: 'Auto-Rotate',
  cove: 'Sunny Cove',
  sunset: 'Sunset Clay',
  sakura: 'Sakura Garden',
  starlight: 'Starlight Pier',
};

const STORAGE_MATCH_CONFIG_KEY = '***';
const POINT_LABELS = ['0', '15', '30', '40'];
const GAMES_TO_WIN_MATCH = 2;

function loadMatchConfig() {
  const defaults = { difficulty: 'pro', format: 'tennis', venue: 'auto' };
  try {
    const raw = localStorage.getItem(STORAGE_MATCH_CONFIG_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return {
      difficulty: DIFFICULTY_ORDER.includes(parsed.difficulty) ? parsed.difficulty : defaults.difficulty,
      format: FORMAT_ORDER.includes(parsed.format) ? parsed.format : defaults.format,
      venue: VENUE_ORDER.includes(parsed.venue) ? parsed.venue : defaults.venue,
    };
  } catch {
    return defaults;
  }
}

function persistMatchConfig(config) {
  try {
    localStorage.setItem(STORAGE_MATCH_CONFIG_KEY, JSON.stringify(config));
  } catch {
    // Storage unavailable (private mode) — match config just won't persist.
  }
}

export function createSunnyCourtMode({ ocean, onReturnHub, progressApi }) {
  const root = new THREE.Group();

  // --- Build Full-Scale Sunny Court 3D Island ---
  const island = createIslandBase({
    radiusX: 16.5,
    radiusZ: 21.5,
    height: 1.8,
    ocean,
    phase: 0.4,
  });
  root.add(island);

  // Main court + apricot apron slab (16 x 26 world units; inner court is 10 x 20)
  const courtGeo = new THREE.BoxGeometry(16, 0.24, 26);
  const courtMat = matteMat(0xffffff, 0.88, {
    map: createCourtTextureForEnv('cove'),
    bumpMap: createCourtBumpTexture(),
    bumpScale: 0.012,
  });
  const courtMesh = new THREE.Mesh(courtGeo, courtMat);
  courtMesh.position.y = -0.08;
  courtMesh.receiveShadow = true;
  root.add(courtMesh);

  // Subtle rounded pastel trim curb around apron
  const curbMat = matteMat(0xfff5e4, 0.86);
  const curbN = new THREE.Mesh(new THREE.BoxGeometry(16.4, 0.26, 0.28), curbMat);
  curbN.position.set(0, -0.02, -13.1);
  const curbS = curbN.clone();
  curbS.position.z = 13.1;
  const curbW = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.26, 26.4), curbMat);
  curbW.position.set(-8.1, -0.04, 0);
  const curbE = curbW.clone();
  curbE.position.x = 8.1;
  root.add(curbN, curbS, curbW, curbE);

  // Translucent woven tennis net at Z = 0
  const netMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(11.0, SUNNY_COURT_TUNING.netHeight),
    new THREE.MeshBasicMaterial({
      map: createNetTexture(),
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  netMesh.position.set(0, SUNNY_COURT_TUNING.netHeight * 0.5 + 0.02, 0);
  root.add(netMesh);

  const postMat = matteMat(0xfffdf7, 0.8);
  const postCapMat = matteMat(0xf5826f, 0.78);
  for (const side of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 1.24, 14), postMat);
    post.position.set(side * 5.65, 0.62, 0);
    post.castShadow = true;
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), postCapMat);
    cap.position.set(side * 5.65, 1.26, 0);
    root.add(post, cap);
  }

  // --- Milestone A: 4 swappable resort venue scenery groups ---
  // Built once at startup and toggled via visibility — zero memory leaks,
  // zero buried meshes when switching environments mid-session.
  let currentEnvId = 'cove';
  const sceneryGroups = {};
  for (const envId of COURT_ENVIRONMENTS) {
    const scenery = buildEnvironmentScenery(envId);
    scenery.group.visible = envId === currentEnvId;
    root.add(scenery.group);
    sceneryGroups[envId] = scenery;
  }
  let activeScenery = sceneryGroups.cove;

  const benchL = createParkBench();
  benchL.position.set(-9.5, 0, 1.2);
  benchL.rotation.y = Math.PI * 0.5;
  const benchR = createParkBench();
  benchR.position.set(9.5, 0, 1.2);
  benchR.rotation.y = -Math.PI * 0.5;
  root.add(benchL, benchR);

  const clouds = [];
  for (let i = 0; i < 4; i++) {
    const c = createPuffyCloud(1.5 + (i % 2) * 0.5);
    c.position.set(-22 + i * 15, 15 + (i % 2) * 3, -24 - (i % 2) * 6);
    root.add(c);
    clouds.push({ mesh: c, baseX: c.position.x, phase: i * 1.7 });
  }

  const COURT_TOP_Y = 0.04;

  // --- Milestone A: persisted match config (difficulty / format / venue) ---
  let matchConfig = loadMatchConfig();

  function currentDifficulty() {
    return DIFFICULTY_PROFILES[matchConfig.difficulty] || DIFFICULTY_PROFILES.pro;
  }

  /**
   * Swap the full venue theme: scenery group visibility, court texture,
   * lighting sky/sun/fog and ocean palette. Island base Y-layers are never
   * touched, so the court slab always sits cleanly above the grass at
   * COURT_TOP_Y = 0.04.
   */
  function applyEnvironment(envId, ctx) {
    const safeId = isKnownEnvironment(envId) ? envId : 'cove';
    currentEnvId = safeId;
    for (const id of COURT_ENVIRONMENTS) {
      sceneryGroups[id].group.visible = id === safeId;
    }
    activeScenery = sceneryGroups[safeId];
    for (const c of clouds) c.mesh.visible = safeId !== 'starlight';
    courtMat.map = createCourtTextureForEnv(safeId);
    // Gate C fix: subtle midnight-teal emissive glow so the Starlight court
    // slab and luminous lines pop cleanly at night (other venues untouched)
    if (safeId === 'starlight') {
      courtMat.emissive.set(0x164b60);
      courtMat.emissiveIntensity = 0.22;
    } else {
      courtMat.emissive.set(0x000000);
      courtMat.emissiveIntensity = 1;
    }
    courtMat.needsUpdate = true;
    if (ctx) {
      ctx.lighting.applyTheme(safeId);
      ocean.applyTheme(safeId);
    }
  }

  // --- Characters ---
  const player = createPlayerMascot({ jerseyColor: 0x5cc5ef, accentColor: 0xf5826f });
  player.group.position.set(0, COURT_TOP_Y, 7.6);
  player.group.rotation.y = Math.PI; // face net (-Z)
  root.add(player.group);

  const lobBot = createLobBot();
  lobBot.group.position.set(0, COURT_TOP_Y, -7.2);
  root.add(lobBot.group);

  // Soft grounded contact shadows directly beneath both characters
  const charShadowGeo = new THREE.PlaneGeometry(1.65, 1.65);
  const charShadowMat = new THREE.MeshBasicMaterial({
    map: createShadowBlobTexture(),
    transparent: true,
    opacity: 0.48,
    depthWrite: false,
  });
  const playerContactShadow = new THREE.Mesh(charShadowGeo, charShadowMat);
  playerContactShadow.rotation.x = -Math.PI / 2;
  playerContactShadow.position.set(0, COURT_TOP_Y + 0.015, 7.6);
  const botContactShadow = new THREE.Mesh(charShadowGeo, charShadowMat.clone());
  botContactShadow.rotation.x = -Math.PI / 2;
  botContactShadow.position.set(0, COURT_TOP_Y + 0.015, -7.2);
  root.add(playerContactShadow, botContactShadow);

  // Expanding court bounce ripple ring
  const bounceRipple = new THREE.Mesh(
    new THREE.RingGeometry(0.28, 0.44, 28),
    new THREE.MeshBasicMaterial({
      color: 0xfff8dc,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  bounceRipple.rotation.x = -Math.PI / 2;
  bounceRipple.position.y = COURT_TOP_Y + 0.022;
  root.add(bounceRipple);
  let bounceRippleLife = 0;
  let netFlexTimer = 0;

  // --- Tennis Ball & Triple Beginner Cues ---
  const ballRadius = 0.22;
  const ballGroup = new THREE.Group();
  const ballSphere = new THREE.Mesh(
    new THREE.SphereGeometry(ballRadius, 18, 14),
    matteMat(0xe5fb4c, 0.55, { emissive: 0xbdd820, emissiveIntensity: 0.22 })
  );
  ballSphere.castShadow = true;
  const ballSeam = new THREE.Mesh(
    new THREE.TorusGeometry(ballRadius * 0.99, 0.018, 6, 20),
    new THREE.MeshBasicMaterial({ color: 0xffffff })
  );
  ballGroup.add(ballSphere, ballSeam);
  ballGroup.visible = false;
  root.add(ballGroup);

  // Milestone B: glowing fiery aura shell (Blazing / Meteor Fire Smash flights)
  const auraMat = new THREE.MeshBasicMaterial({
    color: 0xff8a3d,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const auraShell = new THREE.Mesh(new THREE.SphereGeometry(ballRadius * 1.8, 16, 12), auraMat);
  auraShell.visible = false;
  ballGroup.add(auraShell);

  // Cue 1: Soft Ground Contact Shadow directly beneath ball
  const contactShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.1, 1.1),
    new THREE.MeshBasicMaterial({
      map: createShadowBlobTexture(),
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    })
  );
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.y = COURT_TOP_Y + 0.018;
  contactShadow.visible = false;
  root.add(contactShadow);

  // Cue 2: Glowing 3D Landing Ring + Shrinking Sweet-Spot Timing Ring
  const landingGroup = new THREE.Group();
  landingGroup.position.y = COURT_TOP_Y + 0.025;
  landingGroup.visible = false;

  const landingOuter = new THREE.Mesh(
    new THREE.RingGeometry(0.68, 0.88, 36),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  landingOuter.rotation.x = -Math.PI / 2;

  const landingFill = new THREE.Mesh(
    new THREE.CircleGeometry(0.68, 32),
    new THREE.MeshBasicMaterial({
      color: 0x7ef5d8,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  landingFill.rotation.x = -Math.PI / 2;

  const timingRing = new THREE.Mesh(
    new THREE.RingGeometry(0.84, 0.98, 36),
    new THREE.MeshBasicMaterial({
      color: 0xffd166,
      transparent: true,
      opacity: 0.92,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  timingRing.rotation.x = -Math.PI / 2;
  timingRing.position.y = 0.01;

  landingGroup.add(landingOuter, landingFill, timingRing);

  // Cue 2B: Diegetic 3D Floating Button Prompt above Landing Ring (Tutorial Stages 2-4)
  const promptCanvas = document.createElement('canvas');
  promptCanvas.width = 160;
  promptCanvas.height = 160;
  const promptCtx = promptCanvas.getContext('2d');
  const promptTex = new THREE.CanvasTexture(promptCanvas);
  promptTex.colorSpace = THREE.SRGBColorSpace;
  const promptSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: promptTex, transparent: true, depthTest: false })
  );
  promptSprite.scale.set(1.18, 1.18, 1);
  promptSprite.position.set(0, 1.15, 0);
  promptSprite.visible = false;
  landingGroup.add(promptSprite);

  let lastPromptKey = '';
  const PROMPT_TONE_HEX = {
    BOTTOM: '#3bb98d',
    RIGHT: '#ed6f5d',
    LEFT: '#4da6e8',
    TOP: '#e8a72b',
    RT: '#f59e0b',
    LT: '#38bdf8',
  };

  function updateDiegeticPrompt(inputApi) {
    if (subMode !== 'tutorial' || tutorialStage < 2 || tutorialStage > 4) {
      promptSprite.visible = false;
      return;
    }
    let logical = 'BOTTOM';
    if (tutorialStage === 2) logical = 'BOTTOM';
    else if (tutorialStage === 3) {
      if (!stage3Checklist.lob) logical = 'RIGHT';
      else if (!stage3Checklist.slice) logical = 'LEFT';
      else if (!stage3Checklist.smash) logical = 'TOP';
    } else if (tutorialStage === 4) {
      logical = stage4Charges < 2 ? 'RT' : 'LT';
    }
    const label = inputApi.getLabel(logical);
    const fill = PROMPT_TONE_HEX[logical] || '#3bb98d';
    const key = `${logical}:${label}`;
    promptSprite.visible = true;
    if (key === lastPromptKey) return;
    lastPromptKey = key;

    promptCtx.clearRect(0, 0, 160, 160);
    // Soft outer white badge ring
    promptCtx.save();
    promptCtx.shadowColor = 'rgba(30, 58, 78, 0.28)';
    promptCtx.shadowBlur = 14;
    promptCtx.shadowOffsetY = 6;
    promptCtx.fillStyle = '#fffdf8';
    promptCtx.beginPath();
    promptCtx.arc(80, 76, 56, 0, Math.PI * 2);
    promptCtx.fill();
    promptCtx.restore();

    // Colored inner disc
    promptCtx.fillStyle = fill;
    promptCtx.beginPath();
    promptCtx.arc(80, 76, 46, 0, Math.PI * 2);
    promptCtx.fill();

    // Crisp label
    promptCtx.fillStyle = '#ffffff';
    promptCtx.font = `900 ${label.length > 1 ? 38 : 52}px "Fredoka", "Nunito", "Trebuchet MS", sans-serif`;
    promptCtx.textAlign = 'center';
    promptCtx.textBaseline = 'middle';
    promptCtx.fillText(label, 80, 78);
    promptTex.needsUpdate = true;
  }

  root.add(landingGroup);

  // Stage 1 Footwork Target Rings
  const footworkGroup = new THREE.Group();
  root.add(footworkGroup);
  const footworkRingCoords = [
    [-2.8, 6.4],
    [2.8, 6.4],
    [2.6, 3.6],
    [-2.6, 3.6],
  ];
  const footworkRings = [];

  function buildFootworkRings() {
    footworkGroup.clear();
    footworkRings.length = 0;
    for (let i = 0; i < footworkRingCoords.length; i++) {
      const [x, z] = footworkRingCoords[i];
      const holder = new THREE.Group();
      holder.position.set(x, 0.05, z);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.95, 0.09, 10, 28),
        matteMat(0xffd166, 0.45, { emissive: 0xf4b23c, emissiveIntensity: 0.35 })
      );
      ring.rotation.x = Math.PI / 2;

      const disc = new THREE.Mesh(
        new THREE.CircleGeometry(0.88, 24),
        new THREE.MeshBasicMaterial({
          color: 0xfff3b0,
          transparent: true,
          opacity: 0.26,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      disc.rotation.x = -Math.PI / 2;

      holder.add(ring, disc);
      footworkGroup.add(holder);
      footworkRings.push({ holder, x, z, collected: false, phase: i * 1.4 });
    }
  }

  // --- Gameplay State ---
  let ballTrail = null;
  let windRingTimer = 0;
  let elapsed = 0;
  let paused = false;

  // Sub-modes: 'tutorial' | 'rally' | 'match'
  let subMode = 'tutorial';
  let tutorialStage = 1; // 1..5
  let stage2Hits = 0;
  let stage3Checklist = { lob: false, slice: false, smash: false };
  let stage4Dashes = 0;
  let stage4Charges = 0;
  let stageAdvanceTimer = 0;

  // Player kinematic state
  const playerPos = new THREE.Vector3(0, 0, 7.6);
  const playerVel = new THREE.Vector3();
  let dashTimer = 0;
  let dashCooldown = 0;
  const dashDir = new THREE.Vector3();
  let storedCharge = 0;
  let chargeDecayTimer = 0;

  // Input swing buffer (forgiving early press!)
  let bufferedShot = null;
  let bufferedTimer = 0;

  // Lob-Bot state
  const botPos = new THREE.Vector3(0, 0, -7.2);
  let botServeTimer = 0.9;
  let botReturnDelay = 0;

  // Rally & Match Score state
  let rallyCount = 0;
  let playerScore = 0;
  let botScore = 0;
  let matchFinished = false;
  let matchRecorded = false;
  // Classic tennis scoring state (format: 'tennis'): points + games
  let tennis = { p: 0, b: 0, pGames: 0, bGames: 0 };

  /** Tennis point label for one side ('0'..'40', 'AD' at deuce territory). */
  function tennisPointText(side) {
    const { p, b } = tennis;
    if (p >= 3 && b >= 3) {
      if (p === b) return '40';
      return side === 'p' ? (p > b ? 'AD' : '40') : (b > p ? 'AD' : '40');
    }
    return POINT_LABELS[Math.min(side === 'p' ? p : b, 3)];
  }

  /** Is the given side one point away from winning the current game? */
  function isGamePoint(side) {
    const { p, b } = tennis;
    const s = side === 'p' ? p : b;
    const o = side === 'p' ? b : p;
    return s >= 3 && s - o >= 1;
  }

  /** Is the given side one point away from winning the whole match? */
  function isMatchPoint(side) {
    const games = side === 'p' ? tennis.pGames : tennis.bGames;
    return games + 1 >= GAMES_TO_WIN_MATCH && isGamePoint(side);
  }

  // Ball state
  const ball = {
    active: false,
    pos: new THREE.Vector3(),
    vel: new THREE.Vector3(),
    spinAccelX: 0,
    owner: 'bot', // 'bot' (coming to player) | 'player' (going to bot)
    bounces: 0,
    shotType: 'bot',
    landPos: new THREE.Vector3(),
    totalFlightTime: 1.2,
    elapsedFlight: 0,
    restitution: 0.72,
    smashDizzy: false,
  };

  function resetPositions() {
    playerPos.set(0, 0, 7.6);
    playerVel.set(0, 0, 0);
    player.group.position.copy(playerPos);
    botPos.set(0, 0, -7.2);
    lobBot.group.position.copy(botPos);
    dashTimer = 0;
    dashCooldown = 0;
    storedCharge = 0;
    bufferedShot = null;
    bufferedTimer = 0;
    ball.active = false;
    ballGroup.visible = false;
    auraShell.visible = false;
    contactShadow.visible = false;
    landingGroup.visible = false;
    if (ballTrail) ballTrail.reset();
  }

  /**
   * Analytically compute 3D parabolic trajectory from start to (targetX, ballRadius, targetZ)
   * over flightTime seconds, ensuring clean net clearance.
   */
  function launchBall({
    startPos,
    targetX,
    targetZ,
    flightTime,
    spinAccelX = 0,
    owner,
    shotType,
    extraApex = 0,
    restitution = 0.72,
  }) {
    const g = SUNNY_COURT_TUNING.gravity;
    const T = Math.max(0.45, flightTime);

    const dx = targetX - startPos.x;
    const dz = targetZ - startPos.z;
    const vx = (dx - 0.5 * spinAccelX * T * T) / T;
    const vz = dz / T;
    let vy = (ballRadius - startPos.y - 0.5 * g * T * T) / T + extraApex;

    // Guarantee net clearance at z = 0
    if ((startPos.z > 0 && targetZ < 0) || (startPos.z < 0 && targetZ > 0)) {
      const tNet = -startPos.z / vz;
      if (tNet > 0 && tNet < T) {
        const yAtNet = startPos.y + vy * tNet + 0.5 * g * tNet * tNet;
        const minClear = SUNNY_COURT_TUNING.netHeight + 0.42;
        if (yAtNet < minClear) {
          vy += (minClear - yAtNet) / tNet;
        }
      }
    }

    ball.active = true;
    ball.pos.copy(startPos);
    ball.vel.set(vx, vy, vz);
    ball.spinAccelX = spinAccelX;
    ball.owner = owner;
    ball.bounces = 0;
    ball.shotType = shotType;
    ball.landPos.set(targetX, 0, targetZ);
    ball.totalFlightTime = T;
    ball.elapsedFlight = 0;
    ball.restitution = restitution;
    ball.smashDizzy = false;
    windRingTimer = 0;

    // Milestone B: fiery aura shell glows on smash / meteor smash flights
    const fiery = shotType === 'smash' || shotType === 'fireSmash';
    auraShell.visible = fiery;
    if (fiery) {
      auraMat.color.setHex(shotType === 'fireSmash' ? 0xff3b1f : 0xff8a3d);
      auraShell.scale.setScalar(1);
    }

    ballGroup.visible = true;
    ballGroup.position.copy(ball.pos);
    contactShadow.visible = true;

    if (ballTrail) {
      ballTrail.reset(ball.pos);
      ballTrail.setColor(SHOT_COLORS[shotType] || SHOT_COLORS.normal);
    }

    // Show glowing landing ring whenever ball is heading to player's side!
    landingGroup.visible = owner === 'bot';
    if (owner === 'bot') {
      landingGroup.position.set(targetX, COURT_TOP_Y + 0.025, targetZ);
      timingRing.scale.setScalar(2.4);
    }
  }

  function lobBotFeed(ctx, gentle = false) {
    const chutePos = lobBot.getChuteWorldPosition(new THREE.Vector3());
    lobBot.triggerLaunch();
    player.triggerSplitStep?.(); // Lob-Bot feeds hop the player onto their toes
    ctx.audio.playBotChirp('launch');
    ctx.fx.spawnBurst(chutePos, 0xf4fbff, 8, 'puff');

    // Choose friendly landing spot on player's side
    const diff = currentDifficulty();
    let targetX = (Math.random() - 0.5) * (gentle ? 4.4 : 7.4);
    let targetZ = gentle ? 5.6 + Math.random() * 2.0 : 4.2 + Math.random() * 4.4;

    // During tutorial Stage 2/3/4 keep feeds super welcoming near center-ish
    if (subMode === 'tutorial') {
      targetX = THREE.MathUtils.clamp(playerPos.x * 0.35 + (Math.random() - 0.5) * 3.8, -3.4, 3.4);
      targetZ = 5.4 + Math.random() * 1.9;
    }

    // Match: difficulty-driven corner aggression on serves
    if (subMode === 'match' && Math.random() < diff.cornerBias) {
      targetX = (Math.random() < 0.5 ? -1 : 1) * (3.0 + Math.random() * 1.3);
    }

    const flightTime = gentle
      ? 1.55
      : subMode === 'match'
        ? Math.max(0.95, (1.38 - rallyCount * 0.025) / diff.pace)
        : 1.38;

    launchBall({
      startPos: chutePos,
      targetX,
      targetZ,
      flightTime,
      spinAccelX: 0,
      owner: 'bot',
      shotType: 'bot',
    });
  }

  function getHighlightedControls() {
    if (subMode !== 'tutorial') return [];
    if (tutorialStage === 1) return ['LS'];
    if (tutorialStage === 2) return ['BOTTOM'];
    if (tutorialStage === 3) {
      const need = [];
      if (!stage3Checklist.lob) need.push('RIGHT');
      if (!stage3Checklist.slice) need.push('LEFT');
      if (!stage3Checklist.smash) need.push('TOP');
      return need;
    }
    if (tutorialStage === 4) {
      const need = [];
      if (stage4Dashes < 2) need.push('LT');
      if (stage4Charges < 2) need.push('RT');
      return need;
    }
    return [];
  }

  function refreshScoreHUD(ctx) {
    const prog = progressApi.get();
    const label =
      subMode === 'tutorial'
        ? `Lesson ${tutorialStage}/5`
        : subMode === 'rally'
          ? 'Chill Rally'
          : FORMAT_LABELS[matchConfig.format] || 'Tennis Set';

    const tennisFormat = subMode === 'match' && matchConfig.format === 'tennis';
    ctx.hud.updateCourtScore({
      modeLabel: label,
      rally: rallyCount,
      bestRally: prog.bestRally,
      matchMode: subMode === 'match',
      playerScore,
      botScore,
      stars: prog.sunnyStars,
      badgeText:
        subMode === 'match'
          ? `${currentDifficulty().label} • ${getEnvironmentTheme(currentEnvId).name}`
          : null,
      youLabel: tennisFormat ? tennisPointText('p') : String(playerScore),
      botLabel: tennisFormat ? tennisPointText('b') : String(botScore),
      gamesText: tennisFormat ? `${tennis.pGames}–${tennis.bGames}` : null,
      trophy: !!prog.championTrophy,
    });
  }

  function refreshCoachHUD(ctx) {
    ctx.controllerOverlay.setHighlighted(getHighlightedControls());

    if (subMode !== 'tutorial') {
      ctx.hud.updateCoach({ visible: false });
      return;
    }

    const bBottom = ctx.input.getLabel('BOTTOM');
    const bRight = ctx.input.getLabel('RIGHT');
    const bLeft = ctx.input.getLabel('LEFT');
    const bTop = ctx.input.getLabel('TOP');
    const bRt = ctx.input.getLabel('RT');
    const bLt = ctx.input.getLabel('LT');

    const skipAction = {
      label: 'Skip to Free Play',
      onClick: () => startSubMode('rally', ctx),
    };

    if (tutorialStage === 1) {
      const collected = footworkRings.filter((r) => r.collected).length;
      ctx.hud.updateCoach({
        visible: true,
        stageTag: 'Stage 1 of 5 • Footwork',
        stageIndex: 1,
        totalStages: 5,
        title: 'Glide Around the Sunny Court!',
        segments: [
          'Use ',
          { badge: 'LS', tone: 'c-stick' },
          ' (or WASD) to jog through all 4 glowing golden rings.',
        ],
        checklist: [{ label: `Rings: ${collected} / 4`, done: collected >= 4 }],
        actions: [skipAction],
      });
    } else if (tutorialStage === 2) {
      ctx.hud.updateCoach({
        visible: true,
        stageTag: 'Stage 2 of 5 • First Swings',
        stageIndex: 2,
        totalStages: 5,
        title: 'Return Lob-Bot’s Friendly Feeds!',
        segments: [
          'Step near the glowing landing ring and tap ',
          { badge: bBottom, tone: 'c-bottom' },
          ' (or Space/J) to swing back!',
        ],
        checklist: [{ label: `Rallies: ${stage2Hits} / 4`, done: stage2Hits >= 4 }],
        actions: [skipAction],
      });
    } else if (tutorialStage === 3) {
      ctx.hud.updateCoach({
        visible: true,
        stageTag: 'Stage 3 of 5 • Shot Variety',
        stageIndex: 3,
        totalStages: 5,
        title: 'Try All 3 Specialty Shots!',
        segments: [
          'Press ',
          { badge: bRight, tone: 'c-right' },
          ' High Lob, ',
          { badge: bLeft, tone: 'c-left' },
          ' Curving Slice, and ',
          { badge: bTop, tone: 'c-top' },
          ' Snappy Smash.',
        ],
        checklist: [
          { label: `${bRight} Lob`, done: stage3Checklist.lob },
          { label: `${bLeft} Slice`, done: stage3Checklist.slice },
          { label: `${bTop} Smash`, done: stage3Checklist.smash },
        ],
        actions: [skipAction],
      });
    } else if (tutorialStage === 4) {
      ctx.hud.updateCoach({
        visible: true,
        stageTag: 'Stage 4 of 5 • Triggers',
        stageIndex: 4,
        totalStages: 5,
        title: 'Super Charge & Quick-Step Dash!',
        segments: [
          'Tap ',
          { badge: bLt, tone: 'c-stick' },
          ' (Q/RClick) to Dash, and hold + release ',
          { badge: bRt, tone: 'c-trigger' },
          ' (E/LClick) for a Super Charge shot!',
        ],
        checklist: [
          { label: `${bLt} Dash: ${stage4Dashes}/2`, done: stage4Dashes >= 2 },
          { label: `${bRt} Charge Shot: ${stage4Charges}/2`, done: stage4Charges >= 2 },
        ],
        actions: [skipAction],
      });
    } else {
      ctx.hud.updateCoach({
        visible: true,
        enableGamepadSelect: true,
        stageTag: 'Stage 5 of 5 • Certified Islander!',
        stageIndex: 5,
        totalStages: 5,
        title: 'You’ve Mastered Sunny Court!',
        segments: [
          'Use ',
          { badge: 'LS', tone: 'c-stick' },
          ' + ',
          { badge: bBottom, tone: 'c-bottom' },
          ' to pick Chill Rally, Tennis Set Match, or open Match Setup!',
        ],
        actions: [
          { label: 'Chill Endless Rally', primary: true, onClick: () => startSubMode('rally', ctx) },
          { label: 'Tennis Set Match', primary: true, onClick: () => startSubMode('match', ctx) },
          { label: 'Match Setup', primary: true, onClick: () => openMatchSetup(ctx) },
        ],
      });
    }
    updateDiegeticPrompt(ctx.input);
  }

  /** Milestone B: refresh the bottom Court Legend with current mastery state. */
  function refreshCourtLegend(ctx) {
    const prog = progressApi.get();
    ctx.hud.updateCourtLegend(ctx.input, {
      tier: prog.masteryTier || 1,
      unlockAll: Boolean(prog.unlockAllMoves),
    });
  }

  /** Milestone B: banner + confetti + fanfare the moment a new tier unlocks. */
  function celebrateTierResult(result, ctx) {
    if (!result || !result.newlyUnlocked || !result.tierInfo) return;
    const info = result.tierInfo;
    ctx.hud.showBanner(`🌟 TIER ${info.id} UNLOCKED: ${info.label} — ${info.blurb}`, 3200);
    ctx.fx.spawnBurst(playerPos.clone().add(new THREE.Vector3(0, 2.2, 0)), 0xffd166, 40, 'confetti');
    ctx.audio.playTierFanfare();
    ctx.input.rumble({ strong: 0.5, weak: 0.6, duration: 240 });
    refreshCourtLegend(ctx);
  }

  function advanceTutorialStage(nextStage, ctx) {
    tutorialStage = nextStage;
    ctx.audio.playStageClear();
    ctx.fx.spawnBurst(playerPos.clone().add(new THREE.Vector3(0, 1.8, 0)), 0xffd166, 26, 'confetti');
    ctx.fx.spawnCallout(playerPos.clone().add(new THREE.Vector3(0, 2.3, 0)), 'STAGE CLEAR!', 'perfect');
    ctx.input.rumble({ strong: 0.35, weak: 0.45, duration: 150 });

    if (progressApi.recordTutorialStage) {
      celebrateTierResult(progressApi.recordTutorialStage(tutorialStage), ctx);
    }

    if (tutorialStage === 5) {
      progressApi.recordTutorialComplete();
    }

    if (tutorialStage === 2 || tutorialStage === 3 || tutorialStage === 4) {
      botServeTimer = 0.85;
    }
    refreshScoreHUD(ctx);
    refreshCoachHUD(ctx);
  }

  function startSubMode(nextMode, ctx) {
    subMode = nextMode;
    paused = false;
    matchFinished = false;
    rallyCount = 0;
    playerScore = 0;
    botScore = 0;
    tutorialStage = 1;
    stage2Hits = 0;
    stage3Checklist = { lob: false, slice: false, smash: false };
    stage4Dashes = 0;
    stage4Charges = 0;
    stageAdvanceTimer = 0;
    matchRecorded = false;

    if (nextMode === 'match') {
      tennis = { p: 0, b: 0, pGames: 0, bGames: 0 };
      // Auto-rotating venue: cycle to the next environment on every new
      // match unless the player pinned a specific venue in Match Setup.
      if (matchConfig.venue === 'auto') {
        applyEnvironment(nextEnvironmentId(currentEnvId), ctx);
      } else {
        applyEnvironment(matchConfig.venue, ctx);
      }
      ctx.hud.showBanner(
        `Now Playing: ${getEnvironmentTheme(currentEnvId).name} • ${currentDifficulty().label}`,
        2600
      );
    }

    ctx.hud.hideModal();
    resetPositions();

    if (subMode === 'tutorial') {
      buildFootworkRings();
      footworkGroup.visible = true;
      botServeTimer = 999; // Wait until Stage 2
    } else {
      footworkGroup.visible = false;
      botServeTimer = 0.9;
    }

    refreshScoreHUD(ctx);
    refreshCoachHUD(ctx);
  }

  function openPauseMenu(ctx) {
    paused = true;
    ctx.audio.stopChargeSwell();
    const resume = () => {
      paused = false;
      ctx.hud.hideModal();
    };
    ctx.hud.showModal({
      title: 'Sunny Court 3D',
      subtitle: 'Take a sunny breather or pick another way to play.',
      onDismiss: resume,
      confirmLabel: ctx.input.getLabel('BOTTOM'),
      backLabel: ctx.input.getLabel('RIGHT'),
      buttons: [
        {
          label: 'Resume',
          accent: 'accent-sky',
          onClick: resume,
        },
        {
          label: 'Chill Endless Rally',
          onClick: () => startSubMode('rally', ctx),
        },
        {
          label: 'Tennis Set Match vs. Lob-Bot',
          onClick: () => startSubMode('match', ctx),
        },
        {
          label: 'Match Setup (Difficulty / Format / Venue)',
          onClick: () => openMatchSetup(ctx),
        },
        {
          label: `Unlock All Moves: ${progressApi.get().unlockAllMoves ? 'On' : 'Off'}`,
          onClick: () => {
            const next = progressApi.toggleUnlockAllMoves
              ? progressApi.toggleUnlockAllMoves()
              : !progressApi.get().unlockAllMoves;
            refreshCourtLegend(ctx);
            ctx.audio.playUiClick(1.1);
            ctx.hud.showBanner(`Unlock All Moves: ${next ? 'On' : 'Off'}`, 1800);
          },
        },
        {
          label: 'Replay 5-Stage Guided Tutorial',
          onClick: () => startSubMode('tutorial', ctx),
        },
        {
          label: 'Return to Archipelago Hub',
          accent: 'accent-coral',
          onClick: () => {
            paused = false;
            ctx.hud.hideModal();
            onReturnHub();
          },
        },
      ],
    });
  }

  /**
   * Full GameSir Super Nova navigable Match Setup modal:
   * cycle Difficulty / Format / Venue with D-Pad + Left/Right, confirm with A.
   */
  function openMatchSetup(ctx, onCancel = null) {
    paused = true;
    ctx.audio.stopChargeSwell();
    const rows = [
      {
        key: 'difficulty',
        label: 'Difficulty',
        options: DIFFICULTY_ORDER.map((id) => DIFFICULTY_PROFILES[id].label),
        index: Math.max(0, DIFFICULTY_ORDER.indexOf(matchConfig.difficulty)),
      },
      {
        key: 'format',
        label: 'Format',
        options: FORMAT_ORDER.map((id) => FORMAT_LABELS[id]),
        index: Math.max(0, FORMAT_ORDER.indexOf(matchConfig.format)),
      },
      {
        key: 'venue',
        label: 'Court Venue',
        options: VENUE_ORDER.map((id) => VENUE_LABELS[id]),
        index: Math.max(0, VENUE_ORDER.indexOf(matchConfig.venue)),
      },
      {
        key: 'unlockAll',
        label: 'Unlock All Moves',
        options: ['Off', 'On'],
        index: progressApi.get().unlockAllMoves ? 1 : 0,
      },
    ];

    ctx.hud.showSetupModal({
      title: 'Match Setup',
      subtitle: 'Pick difficulty, format and venue for your next match!',
      rows,
      confirmLabel: ctx.input.getLabel('BOTTOM'),
      backLabel: ctx.input.getLabel('RIGHT'),
      onCycle: (key, dir) => {
        const row = rows.find((r) => r.key === key);
        if (!row) return;
        row.index = (row.index + dir + row.options.length) % row.options.length;
        if (key === 'difficulty') matchConfig.difficulty = DIFFICULTY_ORDER[row.index];
        else if (key === 'format') matchConfig.format = FORMAT_ORDER[row.index];
        else if (key === 'venue') {
          matchConfig.venue = VENUE_ORDER[row.index];
          // Instant venue preview while cycling (Auto-Rotate keeps current)
          if (matchConfig.venue !== 'auto') applyEnvironment(matchConfig.venue, ctx);
        } else if (key === 'unlockAll') {
          if (progressApi.setUnlockAllMoves) progressApi.setUnlockAllMoves(row.index === 1);
          refreshCourtLegend(ctx);
        }
        persistMatchConfig(matchConfig);
        refreshScoreHUD(ctx);
        ctx.audio.playUiClick(1.15);
      },
      onConfirm: () => startSubMode('match', ctx),
      onCancel: () => {
        if (onCancel) {
          onCancel();
        } else {
          paused = false;
          ctx.hud.hideModal();
        }
      },
    });
  }

  function checkAndExecutePlayerShot(shotType, chargeLevel, ctx) {
    if (!ball.active || ball.owner !== 'bot') return false;

    const dx = ball.pos.x - playerPos.x;
    const dz = ball.pos.z - playerPos.z;
    const distXZ = Math.hypot(dx, dz);

    // Diving Lunge Save extends XZ reach by +1.65 for acrobatic retrieves!
    const reachXZ =
      shotType === 'dive' ? SUNNY_COURT_TUNING.hitReachXZ + 1.65 : SUNNY_COURT_TUNING.hitReachXZ;

    if (distXZ > reachXZ || ball.pos.y > SUNNY_COURT_TUNING.hitReachY) {
      return false;
    }

    const st = ctx.input.getState();

    // Visual swing animation per shot type (auto forehand/backhand for drives)
    if (shotType === 'smash' || shotType === 'fireSmash') player.triggerSwing(shotType);
    else if (shotType === 'lob') player.triggerSwing('lob');
    else if (shotType === 'drop') player.triggerSwing('drop');
    else if (shotType === 'slice' || shotType === 'tornadoSlice') player.triggerSwing('slice');
    else if (shotType === 'dive') player.triggerSwing('dive');
    else player.triggerSwing(ball.pos.x >= playerPos.x ? 'forehand' : 'backhand');

    // Aim across net using Left Stick X!
    const aimX = THREE.MathUtils.clamp(st.ls.x * 4.2 + (Math.random() - 0.5) * 0.7, -4.3, 4.3);
    let targetZ = -6.8;
    let flightTime = 1.05;
    let spinAccelX = 0;
    let extraApex = 0;
    let restitution = 0.72;

    // Timing quality bonus (sweet spot = ball near landing / ideal height)
    const idealTiming =
      (ball.bounces === 1 && ball.pos.y > 0.4 && ball.pos.y < 2.2) ||
      (ball.bounces === 0 && distXZ < 1.35 && ball.pos.y < 1.8);

    if (shotType === 'lob') {
      targetZ = -8.6;
      flightTime = 1.62;
      extraApex = 1.8;
      ctx.audio.playLob();
      ctx.fx.spawnBurst(ball.pos, SHOT_COLORS.lob, 12, 'sparkle');
      ctx.fx.spawnCallout(ball.pos, 'LOB!', 'great');
      ctx.input.rumble({ strong: 0.15, weak: 0.25, duration: 75 });
    } else if (shotType === 'slice') {
      targetZ = -6.4;
      flightTime = 0.96;
      // Visible lateral spin curve!
      spinAccelX = (aimX >= 0 ? -1 : 1) * 5.8;
      ctx.audio.playSlice();
      ctx.fx.spawnBurst(ball.pos, SHOT_COLORS.slice, 14, 'sparkle');
      ctx.fx.spawnCallout(ball.pos, 'SLICE!', 'great');
      ctx.input.rumble({ strong: 0.22, weak: 0.35, duration: 85 });
    } else if (shotType === 'tornadoSlice') {
      // Tornado Super Slice: extreme 2.2× lateral curve, cyan-white wind rings
      targetZ = -6.6;
      flightTime = 0.94;
      spinAccelX = (aimX >= 0 ? -1 : 1) * 5.8 * 2.2;
      ctx.audio.playTornadoWhoosh();
      ctx.fx.spawnBurst(ball.pos, SHOT_COLORS.tornadoSlice, 18, 'sparkle');
      ctx.fx.spawnCallout(ball.pos, 'TORNADO SLICE! 🌀', 'smash');
      ctx.input.rumble({ strong: 0.35, weak: 0.45, duration: 95 });
    } else if (shotType === 'smash') {
      // Blazing Smash: +30% faster, fiery ribbon trail + per-frame flame trail
      targetZ = -7.4;
      flightTime = (idealTiming ? 0.68 : 0.78) * 0.77;
      ctx.audio.playSmash();
      ctx.audio.playFireCrackle();
      ctx.fx.spawnBurst(ball.pos, SHOT_COLORS.smash, 20, 'confetti');
      ctx.fx.spawnCallout(ball.pos, idealTiming ? 'PERFECT SMASH!' : 'SMASH!', 'smash');
      ctx.fx.triggerHitStop(0.042);
      ctx.cameraRig.punch(0.34);
      ctx.input.rumble({ strong: 0.8, weak: 0.55, duration: 150 });
    } else if (shotType === 'fireSmash') {
      // Meteor Fire Smash: +52% faster, blazing crimson-gold ribbon + scorch bounce
      targetZ = -7.8;
      flightTime = (idealTiming ? 0.68 : 0.78) * 0.66;
      ctx.audio.playFireBoom();
      ctx.audio.playFireCrackle();
      ctx.fx.spawnBurst(ball.pos, SHOT_COLORS.fireSmash, 26, 'confetti');
      ctx.fx.spawnCallout(ball.pos, 'METEOR SMASH! 🔥', 'smash');
      ctx.fx.triggerHitStop(0.055);
      ctx.cameraRig.punch(0.48);
      ctx.input.rumble({ strong: 0.95, weak: 0.6, duration: 180 });
    } else if (shotType === 'drop') {
      // Feather Drop Shot: short court target, soft low bounce, feather puff
      targetZ = -(2.4 + Math.random() * 1.2);
      flightTime = 0.72;
      restitution = 0.42;
      ctx.audio.playFeatherChime();
      ctx.fx.spawnFeatherPuff(ball.pos);
      ctx.fx.spawnCallout(ball.pos, 'FEATHER DROP!', 'great');
      ctx.input.rumble({ strong: 0.1, weak: 0.18, duration: 60 });
    } else if (shotType === 'dive') {
      // Diving Lunge Save: acrobatic horizontal lunge burst toward the ball
      dashDir.set(ball.pos.x - playerPos.x, 0, ball.pos.z - playerPos.z);
      if (dashDir.lengthSq() > 0.04) dashDir.normalize();
      else dashDir.set(0, 0, -1);
      dashTimer = 0.2;
      ctx.audio.playDiveSparkle();
      ctx.audio.playThwack(0.8, 1.05);
      ctx.fx.spawnBurst(playerPos.clone().add(new THREE.Vector3(0, 0.2, 0)), 0xf7e8c8, 12, 'dust');
      ctx.fx.spawnCallout(ball.pos, 'SUPER SAVE! ✨', 'perfect');
      ctx.input.rumble({ strong: 0.3, weak: 0.4, duration: 100 });
      // Pop the save back as a clean reliable drive
      targetZ = -6.8;
      flightTime = 1.0;
    } else if (shotType === 'charge') {
      const power = Math.max(0.45, chargeLevel);
      targetZ = -7.8 - power * 1.1;
      flightTime = 0.88 - power * 0.22;
      ctx.audio.playSmash();
      ctx.fx.spawnBurst(ball.pos, SHOT_COLORS.charge, 24, 'confetti');
      ctx.fx.spawnCallout(ball.pos, power > 0.8 ? 'SUPER CHARGE!' : 'CHARGED!', 'perfect');
      ctx.fx.triggerHitStop(SUNNY_COURT_TUNING.hitStopSeconds);
      ctx.cameraRig.punch(0.32);
      ctx.input.rumble({ strong: 0.75, weak: 0.55, duration: 135 });
    } else {
      // Standard reliable rally shot
      targetZ = -6.9 - Math.random() * 1.2;
      flightTime = idealTiming ? 0.96 : 1.06;
      ctx.audio.playThwack(idealTiming ? 0.9 : 0.65, 1.0 + Math.min(0.28, rallyCount * 0.015));
      ctx.fx.spawnBurst(ball.pos, SHOT_COLORS.normal, idealTiming ? 14 : 9, 'sparkle');
      ctx.fx.spawnCallout(ball.pos, idealTiming ? 'PERFECT!' : 'Great!', idealTiming ? 'perfect' : 'good');
      ctx.input.rumble({ strong: idealTiming ? 0.3 : 0.18, weak: 0.28, duration: 75 });
    }

    launchBall({
      startPos: ball.pos.clone(),
      targetX: aimX,
      targetZ,
      flightTime,
      spinAccelX,
      owner: 'player',
      shotType,
      extraApex,
      restitution,
    });

    rallyCount += 1;
    progressApi.recordRally(rallyCount);

    // --- Milestone B: mastery progression + tier celebration hooks ---
    if (progressApi.recordSpecialtyShot && ['lob', 'slice', 'smash', 'fireSmash', 'tornadoSlice'].includes(shotType)) {
      celebrateTierResult(progressApi.recordSpecialtyShot(), ctx);
    }
    if (progressApi.recordDropSmashShot && ['drop', 'smash', 'fireSmash'].includes(shotType)) {
      celebrateTierResult(progressApi.recordDropSmashShot(), ctx);
    }

    // Tutorial progression checks
    if (subMode === 'tutorial') {
      if (tutorialStage === 2) {
        stage2Hits += 1;
        refreshCoachHUD(ctx);
        if (stage2Hits >= 4) stageAdvanceTimer = 0.65;
      } else if (tutorialStage === 3) {
        if (shotType === 'lob') stage3Checklist.lob = true;
        if (shotType === 'slice') stage3Checklist.slice = true;
        if (shotType === 'smash') stage3Checklist.smash = true;
        if (shotType === 'normal') {
          const nextHint = !stage3Checklist.lob
            ? `${ctx.input.getLabel('RIGHT')} Lob`
            : !stage3Checklist.slice
              ? `${ctx.input.getLabel('LEFT')} Slice`
              : `${ctx.input.getLabel('TOP')} Smash`;
          ctx.fx.spawnCallout(playerPos.clone().add(new THREE.Vector3(0, 2.25, 0)), `Try ${nextHint}!`, 'info');
        }
        refreshCoachHUD(ctx);
        if (stage3Checklist.lob && stage3Checklist.slice && stage3Checklist.smash) {
          stageAdvanceTimer = 0.7;
        }
      } else if (tutorialStage === 4 && (shotType === 'charge' || chargeLevel >= 0.35)) {
        stage4Charges += 1;
        refreshCoachHUD(ctx);
        if (stage4Dashes >= 2 && stage4Charges >= 2) {
          stageAdvanceTimer = 0.7;
        }
      }
    }

    refreshScoreHUD(ctx);
    return true;
  }

  /** Shared match-finish presentation: trophy, records, next-match modal. */
  function showMatchEndModal(ctx, playerWon, scoreLine) {
    matchFinished = true;
    const championWin = playerWon && matchConfig.difficulty === 'champion';
    if (!matchRecorded) {
      matchRecorded = true;
      if (playerWon) {
        progressApi.recordMatchWin(tennis.pGames || playerScore, tennis.bGames || botScore);
        if (championWin && progressApi.recordChampionWin) progressApi.recordChampionWin();
        if ((matchConfig.difficulty === 'pro' || championWin) && progressApi.recordProChampionWin) {
          celebrateTierResult(progressApi.recordProChampionWin(), ctx);
        }
      }
      ctx.fx.spawnBurst(playerPos.clone().add(new THREE.Vector3(0, 2.2, 0)), 0xffd166, 40, 'confetti');
    }
    refreshScoreHUD(ctx);

    ctx.hud.showModal({
      title: playerWon
        ? championWin
          ? '🏆 Island Champion!'
          : 'Game, Set & Match!'
        : 'Great Friendly Match!',
      subtitle: playerWon
        ? `You won ${scoreLine}${championWin ? ' — Champion Trophy earned!' : '!'} What a sunny rally!`
        : `Lob-Bot took it ${scoreLine}. Ready for a sunny rematch?`,
      confirmLabel: ctx.input.getLabel('BOTTOM'),
      backLabel: ctx.input.getLabel('RIGHT'),
      buttons: [
        {
          label: 'Play Next Match',
          accent: 'accent-sky',
          onClick: () => startSubMode('match', ctx),
        },
        {
          label: 'Match Setup',
          onClick: () => openMatchSetup(ctx, () => showMatchEndModal(ctx, playerWon, scoreLine, true)),
        },
        {
          label: 'Switch to Chill Endless Rally',
          onClick: () => startSubMode('rally', ctx),
        },
        {
          label: 'Return to Hub',
          accent: 'accent-coral',
          onClick: () => {
            ctx.hud.hideModal();
            onReturnHub();
          },
        },
      ],
    });
  }

  /**
   * Classic tennis point award: 0 → 15 → 30 → 40 → Game with authentic
   * DEUCE / ADVANTAGE win-by-2 drama. First to 2 games takes the match.
   */
  function awardTennisPoint(winner, ctx) {
    const playerWon = winner === 'player';
    if (playerWon) tennis.p += 1;
    else tennis.b += 1;
    const { p, b } = tennis;
    rallyCount = 0;

    const playerAnchor = new THREE.Vector3(0, 2.4, 4.5);
    const botAnchor = new THREE.Vector3(0, 2.4, -2);

    let gameWonBy = null;
    if (p >= 4 && p - b >= 2) gameWonBy = 'player';
    else if (b >= 4 && b - p >= 2) gameWonBy = 'bot';

    if (gameWonBy) {
      if (gameWonBy === 'player') tennis.pGames += 1;
      else tennis.bGames += 1;
      tennis.p = 0;
      tennis.b = 0;
      lobBot.setMood(gameWonBy === 'player' ? 'surprised' : 'happy', 1.5);
      ctx.audio.playStageClear();
      ctx.fx.spawnBurst(
        (gameWonBy === 'player' ? playerPos : botPos).clone().add(new THREE.Vector3(0, 2.0, 0)),
        0xffd166,
        26,
        'confetti'
      );
      ctx.fx.spawnCallout(
        gameWonBy === 'player' ? playerAnchor : botAnchor,
        gameWonBy === 'player' ? 'GAME, YOU!' : 'GAME, LOB-BOT!',
        'perfect'
      );
    } else {
      // Cheerful score callout with deuce/advantage drama
      if (p >= 3 && b >= 3 && p === b) {
        ctx.fx.spawnCallout(playerAnchor, 'DEUCE!', 'great');
      } else if (p >= 3 && b >= 3) {
        const advPlayer = p > b;
        ctx.fx.spawnCallout(
          advPlayer ? playerAnchor : botAnchor,
          advPlayer ? 'ADVANTAGE YOU!' : 'ADVANTAGE LOB-BOT!',
          'great'
        );
      } else {
        ctx.fx.spawnCallout(
          playerAnchor,
          `${POINT_LABELS[Math.min(p, 3)]} - ${POINT_LABELS[Math.min(b, 3)]}!`,
          playerWon ? 'good' : 'info'
        );
      }

      if (playerWon) {
        lobBot.setMood('star', 1.3);
        ctx.audio.playBotChirp('wow');
        ctx.fx.spawnBurst(playerPos.clone().add(new THREE.Vector3(0, 2.0, 0)), 0xffe866, 14, 'confetti');
      } else {
        ctx.audio.playPointMiss();
      }

      // Dramatic pre-announcements for the side that just scored
      const scorer = playerWon ? 'p' : 'b';
      if (isMatchPoint(scorer)) {
        ctx.fx.spawnCallout(playerAnchor, 'MATCH POINT!', 'smash');
      } else if (isGamePoint(scorer)) {
        ctx.fx.spawnCallout(playerAnchor, 'GAME POINT!', 'great');
      }
    }

    refreshScoreHUD(ctx);

    if (tennis.pGames >= GAMES_TO_WIN_MATCH || tennis.bGames >= GAMES_TO_WIN_MATCH) {
      showMatchEndModal(ctx, tennis.pGames > tennis.bGames, `${tennis.pGames}–${tennis.bGames} (games)`);
      return;
    }
    botServeTimer = 1.25;
  }

  function awardPoint(winner, ctx) {
    ball.active = false;
    ballGroup.visible = false;
    contactShadow.visible = false;
    landingGroup.visible = false;
    if (ballTrail) ballTrail.reset();

    if (subMode === 'match') {
      if (matchConfig.format === 'tennis') {
        awardTennisPoint(winner, ctx);
        return;
      }
      // Quick 5-Point format: fast friendly race to 5 points
      if (winner === 'player') {
        playerScore += 1;
        lobBot.setMood('star', 1.5);
        ctx.audio.playStageClear();
        ctx.fx.spawnBurst(playerPos.clone().add(new THREE.Vector3(0, 2.0, 0)), 0xffd166, 22, 'confetti');
        ctx.fx.spawnCallout(new THREE.Vector3(0, 2.4, -2), 'YOUR POINT!', 'perfect');
      } else {
        botScore += 1;
        lobBot.setMood('happy', 1.4);
        ctx.audio.playPointMiss();
        ctx.fx.spawnCallout(new THREE.Vector3(0, 2.2, 2), 'Lob-Bot Point!', 'info');
      }
      rallyCount = 0;
      refreshScoreHUD(ctx);

      if (playerScore >= SUNNY_COURT_TUNING.matchPointsToWin || botScore >= SUNNY_COURT_TUNING.matchPointsToWin) {
        showMatchEndModal(ctx, playerScore > botScore, `${Math.max(playerScore, botScore)}–${Math.min(playerScore, botScore)} pts`);
        return;
      }
      botServeTimer = 1.25;
    } else if (subMode === 'rally') {
      if (winner === 'bot') {
        if (rallyCount >= 3) {
          ctx.fx.spawnCallout(playerPos.clone().add(new THREE.Vector3(0, 2.2, 0)), `Nice ${rallyCount} Rally!`, 'great');
        }
        rallyCount = 0;
        ctx.audio.playPointMiss();
      } else {
        lobBot.setMood('star', 1.2);
        ctx.fx.spawnCallout(botPos.clone().add(new THREE.Vector3(0, 2.2, 0)), 'Lob-Bot Stunned!', 'perfect');
        ctx.audio.playBotChirp('wow');
      }
      refreshScoreHUD(ctx);
      botServeTimer = 1.05;
    } else {
      // Zero-stress tutorial: never punish misses, Lob-Bot happily feeds again!
      ctx.audio.playPointMiss();
      if (winner === 'bot') {
        ctx.fx.spawnCallout(playerPos.clone().add(new THREE.Vector3(0, 2.1, 0)), 'No worries! Next feed!', 'info');
      }
      botServeTimer = 0.9;
    }
  }

  return createBaseMode({
    id: 'sunny-court',
    title: 'Sunny Court 3D',
    musicTheme: 'court',
    playable: true,

    enter(ctx) {
      ctx.scene.add(root);
      ctx.lighting.setShadowBounds(new THREE.Vector3(0, 0, 0), 22);
      ctx.hud.setScreen('court');
      refreshCourtLegend(ctx);

      // Apply the persisted venue theme (sky/ocean/court/scenery) on entry
      applyEnvironment(currentEnvId, ctx);

      if (!ballTrail) {
        ballTrail = ctx.fx.createRibbonTrail(22);
      }

      // Start tutorial for first-timers, or let returning graduates jump right into Stage 5 / Rally
      const prog = progressApi.get();
      startSubMode(prog.tutorialCompleted ? 'rally' : 'tutorial', ctx);

      const preset = ctx.cameraRig.getCourtPreset();
      ctx.cameraRig.swoopTo(preset.offset.clone(), preset.lookOffset.clone(), 0.85);
    },

    exit(ctx) {
      ctx.scene.remove(root);
      ctx.audio.stopChargeSwell();
      if (ballTrail) {
        ballTrail.dispose();
        ballTrail = null;
      }
      paused = false;
      // Reset the shared scene theme so the Hub always shows the classic cove look
      ctx.lighting.applyTheme('cove');
      ocean.applyTheme('cove');
    },

    update(dt, ctx) {
      elapsed += dt;
      const st = ctx.input.getState();

      // Pause menu trigger (START or Escape)
      if ((st.justPressed.START || st.escJustPressed) && !matchFinished) {
        if (paused) {
          paused = false;
          ctx.hud.hideModal();
        } else {
          openPauseMenu(ctx);
        }
        return;
      }

      // Ambient scenery always breathes gently (active venue group only)
      if (activeScenery) activeScenery.update(elapsed, dt);
      for (const c of clouds) {
        c.mesh.position.x = c.baseX + Math.sin(elapsed * 0.14 + c.phase) * 3.0;
      }

      if (paused || matchFinished) {
        return;
      }

      // Stage 5: Allow choosing Chill Endless Rally vs. Friendly 5-Pt Match directly on GameSir Super Nova
      if (subMode === 'tutorial' && tutorialStage === 5) {
        if (ctx.hud.updateCoachNav(st, dt, () => ctx.audio.playUiClick(1.08))) {
          return;
        }
      }

      // Update layout-dependent HUD prompts seamlessly if Xbox/Switch flipped mid-match
      // (cheaply handled via event in main.js, plus we refresh coach when needed)

      // Apply Chill Speed (0.78x) multiplier cleanly to ball & serve timers
      const speedMult = ctx.isChillSpeed() ? SUNNY_COURT_TUNING.chillSpeedMultiplier : 1.0;
      const simDt = dt * speedMult;

      // D-Pad Up/Down cycles 2 cozy camera presets
      if (st.justPressed.DU || st.justPressed.DD) {
        const preset = ctx.cameraRig.cycleCourtPreset(st.justPressed.DU ? 1 : -1);
        ctx.audio.playUiClick(1.1);
        ctx.fx.spawnCallout(playerPos.clone().add(new THREE.Vector3(0, 2.3, 0)), `Cam: ${preset.name}`, 'info');
      }

      // D-Pad Left/Right triggers cheerful mascot emotes!
      if (st.justPressed.DL || st.justPressed.DR) {
        player.triggerEmote(st.justPressed.DR ? 'spin' : 'wave');
        ctx.audio.playBotChirp('happy');
        ctx.fx.spawnBurst(playerPos.clone().add(new THREE.Vector3(0, 1.9, 0)), 0xffd166, 12, 'confetti');
        ctx.fx.spawnCallout(playerPos.clone().add(new THREE.Vector3(0, 2.3, 0)), st.justPressed.DR ? 'Woohoo!' : 'Hey Lob-Bot!', 'good');
      }

      // --- Player Movement & LT Quick-Step Dash ---
      dashCooldown = Math.max(0, dashCooldown - dt);
      if (st.ltJustPressed && dashCooldown <= 0) {
        dashTimer = SUNNY_COURT_TUNING.playerDashDuration;
        dashCooldown = SUNNY_COURT_TUNING.playerDashCooldown;
        if (st.ls.mag > 0.12) {
          dashDir.set(st.ls.x, 0, st.ls.y).normalize();
        } else {
          // Dash toward predicted ball landing spot if stick neutral — super helpful!
          if (ball.active && ball.owner === 'bot') {
            dashDir.set(ball.landPos.x - playerPos.x, 0, ball.landPos.z - playerPos.z);
            if (dashDir.lengthSq() > 0.04) dashDir.normalize();
            else dashDir.set(0, 0, -1);
          } else {
            dashDir.set(0, 0, -1);
          }
        }
        ctx.audio.playDash();
        ctx.fx.spawnBurst(playerPos.clone().add(new THREE.Vector3(0, 0.25, 0)), 0xf7e8c8, 10, 'dust');
        ctx.fx.spawnCallout(playerPos.clone().add(new THREE.Vector3(0, 2.1, 0)), 'DASH!', 'great');
        ctx.input.rumble({ strong: 0.12, weak: 0.28, duration: 60 });

        if (subMode === 'tutorial' && tutorialStage === 4) {
          stage4Dashes += 1;
          refreshCoachHUD(ctx);
          if (stage4Dashes >= 2 && stage4Charges >= 2) stageAdvanceTimer = 0.7;
        }
      }

      if (dashTimer > 0) {
        dashTimer = Math.max(0, dashTimer - dt);
        playerVel.copy(dashDir).multiplyScalar(SUNNY_COURT_TUNING.playerDashSpeed);
      } else {
        const moveScale = st.rtActive ? 0.72 : 1.0; // slight focus slow while charging RT
        const targetVx = st.ls.x * SUNNY_COURT_TUNING.playerBaseSpeed * moveScale;
        const targetVz = st.ls.y * SUNNY_COURT_TUNING.playerBaseSpeed * moveScale;
        playerVel.x = THREE.MathUtils.lerp(playerVel.x, targetVx, Math.min(1, dt * 14));
        playerVel.z = THREE.MathUtils.lerp(playerVel.z, targetVz, Math.min(1, dt * 14));
      }

      playerPos.x = THREE.MathUtils.clamp(playerPos.x + playerVel.x * dt, -6.6, 6.6);
      playerPos.z = THREE.MathUtils.clamp(playerPos.z + playerVel.z * dt, 1.35, 11.2);
      player.group.position.set(playerPos.x, COURT_TOP_Y, playerPos.z);
      playerContactShadow.position.set(playerPos.x, COURT_TOP_Y + 0.015, playerPos.z);

      // Gentle torso turn toward movement while keeping facing mostly across net
      const faceYaw = Math.PI - THREE.MathUtils.clamp(playerVel.x * 0.045, -0.45, 0.45);
      player.group.rotation.y = THREE.MathUtils.lerp(player.group.rotation.y, faceYaw, dt * 10);

      // --- RT Super Charge Tracking ---
      if (st.rtActive) {
        storedCharge = Math.max(storedCharge, st.rtCharge);
        chargeDecayTimer = 0.25;
        ctx.audio.updateChargeSwell(st.rtCharge);
      } else {
        ctx.audio.stopChargeSwell();
        if (st.rtJustReleased && storedCharge > 0.15) {
          bufferedShot = { type: 'charge', charge: storedCharge };
          bufferedTimer = SUNNY_COURT_TUNING.inputBufferSeconds + 0.08;
        }
        if (chargeDecayTimer > 0) {
          chargeDecayTimer -= dt;
        } else {
          storedCharge = 0;
        }
      }

      // --- Milestone B: Combo-Priority Input Block ---
      // Trigger + Face combos are checked BEFORE standalone triggers/buttons.
      // Locked combos always fall back to the base shot + a gentle unlock hint.
      const prog = progressApi.get();
      const curTier = prog.masteryTier || 1;
      const unlockAll = Boolean(prog.unlockAllMoves);
      const ltHeld = st.lt > 0.35;
      const rtComboHeld = st.rtActive || storedCharge > 0.22;

      function lockedMoveHint(text) {
        ctx.fx.spawnCallout(
          playerPos.clone().add(new THREE.Vector3(0, 2.25, 0)),
          text,
          'info'
        );
        ctx.audio.playUiClick(0.82);
      }

      if (st.justPressed.BOTTOM) {
        if (ltHeld) {
          // LT + A (Xbox) / B (Switch) = Diving Lunge (Tier 4)
          if (isMoveUnlocked('diveLunge', curTier, unlockAll)) {
            bufferedShot = { type: 'dive', charge: 0 };
          } else {
            bufferedShot = { type: 'normal', charge: 0 };
            lockedMoveHint('Unlock Diving Lunge at Tier 4!');
          }
        } else {
          bufferedShot = { type: 'normal', charge: 0 };
        }
        bufferedTimer = SUNNY_COURT_TUNING.inputBufferSeconds;
      } else if (st.justPressed.RIGHT) {
        if (ltHeld) {
          // LT + B (Xbox) / A (Switch) = Feather Drop Shot (Tier 4)
          if (isMoveUnlocked('dropShot', curTier, unlockAll)) {
            bufferedShot = { type: 'drop', charge: 0 };
          } else {
            bufferedShot = { type: 'lob', charge: 0 };
            lockedMoveHint('Unlock Drop Shot at Tier 4!');
          }
        } else {
          bufferedShot = { type: 'lob', charge: 0 };
        }
        bufferedTimer = SUNNY_COURT_TUNING.inputBufferSeconds;
      } else if (st.justPressed.LEFT) {
        if (rtComboHeld) {
          // RT + X (Xbox) / Y (Switch) = Tornado Super Slice (Tier 5)
          if (isMoveUnlocked('tornadoSlice', curTier, unlockAll)) {
            bufferedShot = { type: 'tornadoSlice', charge: storedCharge };
            storedCharge = 0;
            chargeDecayTimer = 0;
          } else {
            bufferedShot = { type: 'slice', charge: 0 };
            lockedMoveHint('Unlock Tornado Slice at Tier 5!');
          }
        } else {
          bufferedShot = { type: 'slice', charge: 0 };
        }
        bufferedTimer = SUNNY_COURT_TUNING.inputBufferSeconds;
      } else if (st.justPressed.TOP) {
        if (rtComboHeld) {
          // RT + Y (Xbox) / X (Switch) = Meteor Fire Smash (Tier 5)
          if (isMoveUnlocked('fireSmash', curTier, unlockAll)) {
            bufferedShot = { type: 'fireSmash', charge: storedCharge };
            storedCharge = 0;
            chargeDecayTimer = 0;
          } else {
            bufferedShot = { type: 'smash', charge: 0 };
            lockedMoveHint('Unlock Meteor Smash at Tier 5!');
          }
        } else {
          bufferedShot = { type: 'smash', charge: 0 };
        }
        bufferedTimer = SUNNY_COURT_TUNING.inputBufferSeconds;
      }

      if (bufferedTimer > 0) {
        bufferedTimer -= dt;
        if (bufferedShot) {
          const hit = checkAndExecutePlayerShot(bufferedShot.type, bufferedShot.charge, ctx);
          if (hit) {
            bufferedShot = null;
            bufferedTimer = 0;
            storedCharge = 0;
          } else if (bufferedTimer <= 0) {
            // Play cute practice whiff swing if no ball was in reach
            const whiffAnim =
              bufferedShot.type === 'smash' || bufferedShot.type === 'fireSmash'
                ? bufferedShot.type
                : bufferedShot.type === 'dive'
                  ? 'dive'
                  : bufferedShot.type === 'drop'
                    ? 'drop'
                    : 'forehand';
            player.triggerSwing(whiffAnim);
            ctx.audio.playDash();
            bufferedShot = null;
          }
        }
      }

      player.update(dt, {
        speed: Math.hypot(playerVel.x, playerVel.z),
        charge: st.rtActive ? st.rtCharge : 0,
        dashing: dashTimer > 0,
      });

      // --- Stage 1 Footwork Rings ---
      if (subMode === 'tutorial' && tutorialStage === 1) {
        let remaining = 0;
        for (const r of footworkRings) {
          if (r.collected) continue;
          remaining += 1;
          r.holder.position.y = 0.08 + Math.sin(elapsed * 3.4 + r.phase) * 0.06;
          r.holder.rotation.y = elapsed * 1.1;
          if (Math.hypot(playerPos.x - r.x, playerPos.z - r.z) < 1.25) {
            r.collected = true;
            r.holder.visible = false;
            remaining -= 1;
            ctx.audio.playUiClick(1.2 + (4 - remaining) * 0.14);
            ctx.fx.spawnBurst(new THREE.Vector3(r.x, 0.7, r.z), 0xffd166, 16, 'sparkle');
            ctx.fx.spawnCallout(new THREE.Vector3(r.x, 1.4, r.z), 'Nice!', 'good');
            ctx.input.rumble({ strong: 0.12, weak: 0.22, duration: 55 });
            refreshCoachHUD(ctx);
          }
        }
        if (remaining === 0 && stageAdvanceTimer <= 0) {
          footworkGroup.visible = false;
          stageAdvanceTimer = 0.55;
        }
      }

      if (stageAdvanceTimer > 0) {
        stageAdvanceTimer -= dt;
        if (stageAdvanceTimer <= 0 && subMode === 'tutorial' && tutorialStage < 5) {
          advanceTutorialStage(tutorialStage + 1, ctx);
        }
      }

      // --- Lob-Bot Movement & Feeding ---
      let botTargetX = 0;
      let botTargetZ = -7.2;
      if (ball.active && ball.owner === 'player') {
        botTargetX = THREE.MathUtils.clamp(ball.landPos.x, -4.6, 4.6);
        botTargetZ = THREE.MathUtils.clamp(ball.landPos.z, -8.8, -4.5);
      } else {
        botTargetX = Math.sin(elapsed * 0.9) * 1.6;
      }

      // Lob-Bot speed scales by difficulty in Match mode so clever shots can score!
      const botMaxSpeed = subMode === 'match' ? currentDifficulty().speed : 8.5;
      const bdx = botTargetX - botPos.x;
      const bdz = botTargetZ - botPos.z;
      const bDist = Math.hypot(bdx, bdz);
      if (bDist > 0.05) {
        const step = Math.min(bDist, botMaxSpeed * simDt);
        botPos.x += (bdx / bDist) * step;
        botPos.z += (bdz / bDist) * step;
      }
      lobBot.group.position.set(botPos.x, COURT_TOP_Y, botPos.z);
      botContactShadow.position.set(botPos.x, COURT_TOP_Y + 0.015, botPos.z);
      lobBot.update(dt);

      // Subtle bounce ripple & net flex decay
      if (bounceRippleLife > 0) {
        bounceRippleLife = Math.max(0, bounceRippleLife - dt * 2.6);
        const k = 1 - bounceRippleLife;
        bounceRipple.scale.setScalar(1 + k * 2.6);
        bounceRipple.material.opacity = bounceRippleLife * 0.7;
      }
      if (netFlexTimer > 0) {
        netFlexTimer = Math.max(0, netFlexTimer - dt * 5.0);
        netMesh.position.z = Math.sin(netFlexTimer * Math.PI * 3) * 0.14 * netFlexTimer;
      } else {
        netMesh.position.z = 0;
      }
      if (promptSprite.visible) {
        promptSprite.position.y = 1.15 + Math.sin(elapsed * 4.5) * 0.14;
      }

      // Lob-Bot Serve Timer
      const shouldFeed =
        (subMode === 'tutorial' && tutorialStage >= 2 && tutorialStage <= 4) ||
        subMode === 'rally' ||
        subMode === 'match';

      if (shouldFeed && !ball.active && stageAdvanceTimer <= 0) {
        botServeTimer -= dt;
        if (botServeTimer <= 0) {
          lobBotFeed(ctx, subMode === 'tutorial');
        }
      }

      // --- Ball 3D Parabolic Physics ---
      if (ball.active) {
        ball.elapsedFlight += simDt;
        ball.vel.x += ball.spinAccelX * simDt;
        ball.vel.y += SUNNY_COURT_TUNING.gravity * simDt;
        ball.pos.addScaledVector(ball.vel, simDt);

        // Rotate ball visually
        ballGroup.rotation.x += simDt * 8;
        ballGroup.rotation.z += simDt * (ball.spinAccelX !== 0 ? 18 : 5);
        ballGroup.position.copy(ball.pos);

        // Update Cue 1: Ground Contact Shadow
        contactShadow.position.set(ball.pos.x, COURT_TOP_Y + 0.018, ball.pos.z);
        const hRatio = Math.min(1, Math.max(0, ball.pos.y / 6.5));
        const shadowScale = 1.15 - hRatio * 0.55;
        contactShadow.scale.setScalar(shadowScale);
        contactShadow.material.opacity = 0.74 - hRatio * 0.48;

        // Update Cue 2: Shrinking Sweet-Spot Timing Ring
        if (ball.owner === 'bot' && landingGroup.visible) {
          const remain = Math.max(0, 1 - ball.elapsedFlight / Math.max(0.2, ball.totalFlightTime));
          const ringScale = 0.85 + remain * 1.65;
          timingRing.scale.setScalar(ringScale);
          // Glow radiant gold right in the sweet-spot timing window!
          const inSweetWindow = remain < 0.28 || ball.bounces === 1;
          timingRing.material.color.setHex(inSweetWindow ? 0xffe047 : 0x7ef5d8);
          landingOuter.material.color.setHex(inSweetWindow ? 0xffd166 : 0xffffff);
        }

        // Update Cue 3: Colored 3D Ribbon Trail
        if (ballTrail) {
          const w =
            ball.shotType === 'charge' || ball.shotType === 'smash' || ball.shotType === 'fireSmash'
              ? 0.32
              : 0.22;
          ballTrail.push(ball.pos, w);
        }

        // --- Milestone B: per-frame specialty VFX while the ball flies ---
        if (ball.shotType === 'smash') {
          ctx.fx.spawnFlameTrail(ball.pos, 0.7);
        } else if (ball.shotType === 'fireSmash') {
          ctx.fx.spawnFlameTrail(ball.pos, 1.35);
        } else if (ball.shotType === 'tornadoSlice') {
          windRingTimer -= simDt;
          if (windRingTimer <= 0) {
            ctx.fx.spawnWindRing(ball.pos);
            windRingTimer = 0.09;
          }
        }

        // Pulsing fiery aura shell on smash / meteor smash flights
        if (auraShell.visible) {
          auraShell.scale.setScalar(1 + Math.sin(elapsed * 24) * 0.14);
          auraMat.opacity =
            (ball.shotType === 'fireSmash' ? 0.72 : 0.5) + Math.sin(elapsed * 18) * 0.14;
        }

        // Court bounce handling
        const bounceFloor = COURT_TOP_Y + ballRadius;
        if (ball.pos.y <= bounceFloor && ball.vel.y < 0) {
          ball.pos.y = bounceFloor;
          ball.vel.y = Math.abs(ball.vel.y) * ball.restitution;
          ball.vel.x *= 0.92;
          ball.vel.z *= 0.92;
          ball.spinAccelX *= 0.3;
          ball.bounces += 1;

          ctx.audio.playBounce(Math.min(1, ball.vel.y / 8));
          ctx.fx.spawnBurst(new THREE.Vector3(ball.pos.x, COURT_TOP_Y + 0.08, ball.pos.z), 0xffffff, 5, 'dust');
          // Meteor Fire Smash scorches the court on every bounce!
          if (ball.shotType === 'fireSmash') {
            ctx.fx.spawnScorchRing(new THREE.Vector3(ball.pos.x, 0.2, ball.pos.z), 0xff6b2b);
            ctx.audio.playFireCrackle();
          }
          bounceRipple.position.set(ball.pos.x, COURT_TOP_Y + 0.022, ball.pos.z);
          bounceRipple.scale.setScalar(1);
          bounceRippleLife = 1.0;

          if (ball.bounces >= 2) {
            if (ball.owner === 'bot') {
              awardPoint('bot', ctx);
            } else {
              awardPoint('player', ctx);
            }
          }
        }

        // Subtle net flex ripple when ball skims near net
        if (Math.abs(ball.pos.z) < 0.35 && ball.pos.y < SUNNY_COURT_TUNING.netHeight + 0.55) {
          netFlexTimer = Math.max(netFlexTimer, 0.65);
        }

        // Lob-Bot interception when player hit ball across the net
        if (ball.active && ball.owner === 'player' && ball.pos.z < -2.2) {
          const diff = currentDifficulty();
          const distBot = Math.hypot(ball.pos.x - botPos.x, ball.pos.z - botPos.z);
          const botReach = subMode === 'match' ? diff.reach : 3.2;
          const canReachHeight = ball.pos.y < 2.8;

          // Smashes whizzing past Lob-Bot leave it dizzy!
          if (
            !ball.smashDizzy &&
            (ball.shotType === 'smash' || ball.shotType === 'fireSmash') &&
            ball.pos.z < -8.4 &&
            distBot < 5.0
          ) {
            ball.smashDizzy = true;
            lobBot.triggerDizzy?.(1.6);
            ctx.fx.spawnCallout(botPos.clone().add(new THREE.Vector3(0, 2.3, 0)), 'LOB-BOT DIZZY! 💫', 'great');
          }

          if (distBot < botReach && canReachHeight && (ball.bounces >= 1 || ball.pos.z < -6.2)) {
            botReturnDelay = 0;
            lobBot.triggerPaddleHit();
            player.triggerSplitStep?.(); // Lob-Bot returns hop the player onto their toes
            ctx.audio.playThwack(0.6, 0.92);
            ctx.audio.playBotChirp('happy');
            ctx.fx.spawnBurst(ball.pos, 0x7ae5c5, 10, 'sparkle');

            // Difficulty-driven return selection (tutorial stays gentle)
            const gentle = subMode === 'tutorial';
            const inMatch = subMode === 'match';
            let rx;
            let rz;
            let rt;
            let spinAccelX = 0;
            let extraApex = 0;
            let shotType = 'bot';
            let botCallout = null;

            if (gentle) {
              rx = THREE.MathUtils.clamp((Math.random() - 0.5) * 4.6, -3.5, 3.5);
              rz = 5.6 + Math.random() * 1.8;
              rt = 1.48;
            } else if (inMatch && Math.random() < diff.errorRate) {
              // Tough-shot mishit: weak short ball the player can punish
              rx = THREE.MathUtils.clamp(playerPos.x * 0.4 + (Math.random() - 0.5) * 3.0, -3.2, 3.2);
              rz = 2.4 + Math.random() * 1.8;
              rt = 1.75 / diff.pace;
              botCallout = 'Lob-Bot Mishit!';
            } else if (
              inMatch &&
              diff.smashChance > 0 &&
              ball.bounces >= 1 &&
              ball.pos.y > 0.85 &&
              Math.random() < diff.smashChance
            ) {
              // Aggressive corner smash on short high balls
              rx = (Math.random() < 0.5 ? -1 : 1) * (2.6 + Math.random() * 1.6);
              rz = 5.8 + Math.random() * 3.2;
              rt = Math.max(0.5, 0.66 / diff.pace);
              shotType = 'smash';
              botCallout = 'LOB-BOT SMASH!';
            } else if (inMatch && Math.random() < diff.lobs) {
              // Deep floating lob to push the player back
              rx = (Math.random() - 0.5) * 5.6;
              rz = 6.8 + Math.random() * 2.2;
              rt = 1.62 / diff.pace;
              extraApex = 1.6;
              shotType = 'lob';
            } else if (inMatch && Math.random() < diff.slices) {
              // Sharp curving slice with cross-court angle
              rx = (Math.random() < 0.5 ? -1 : 1) * (1.8 + Math.random() * 2.2);
              rz = 4.8 + Math.random() * 3.0;
              rt = 0.98 / diff.pace;
              spinAccelX = (rx >= 0 ? -1 : 1) * 4.8;
              shotType = 'slice';
            } else {
              // Standard drive, corner-biased by difficulty
              const cornered = inMatch && Math.random() < diff.cornerBias;
              rx = cornered
                ? (Math.random() < 0.5 ? -1 : 1) * (3.2 + Math.random() * 1.2)
                : THREE.MathUtils.clamp((Math.random() - 0.5) * 7.6, -4.1, 4.1);
              rz = 4.4 + Math.random() * 4.2;
              rt = inMatch
                ? Math.max(0.92, (1.36 - rallyCount * 0.02) / diff.pace)
                : Math.max(1.02, 1.36 - rallyCount * 0.02);
            }

            if (botCallout) {
              ctx.fx.spawnCallout(ball.pos, botCallout, shotType === 'smash' ? 'smash' : 'info');
              if (shotType === 'smash') {
                ctx.fx.triggerHitStop(SUNNY_COURT_TUNING.hitStopSeconds);
                ctx.cameraRig.punch(0.2);
              }
            }

            launchBall({
              startPos: ball.pos.clone(),
              targetX: rx,
              targetZ: rz,
              flightTime: rt,
              spinAccelX,
              owner: 'bot',
              shotType,
              extraApex,
            });
          } else if (ball.pos.z < -11.5) {
            // Clean winner past Lob-Bot!
            lobBot.setMood('surprised', 1.4);
            lobBot.triggerDizzy?.(1.8);
            awardPoint('player', ctx);
          }
        }

        // Out of bounds safety (past player baseline)
        if (ball.active && ball.pos.z > 13.5) {
          awardPoint('bot', ctx);
        }
      }

      // --- Telephoto Spring Camera Follow ---
      if (!ctx.cameraRig.isSwooping()) {
        const preset = ctx.cameraRig.getCourtPreset();
        const camPos = preset.offset.clone();
        camPos.x += playerPos.x * preset.followX;
        camPos.z += (playerPos.z - 7.5) * preset.followZ;
        const lookAt = preset.lookOffset.clone();
        lookAt.x += playerPos.x * 0.25;
        if (ball.active) {
          lookAt.x += ball.pos.x * 0.1;
          lookAt.z += THREE.MathUtils.clamp(ball.pos.z * 0.08, -0.9, 0.9);
        }
        ctx.cameraRig.setTarget(camPos, lookAt);
      }

      void botReturnDelay;
    },

    togglePause(ctx) {
      if (matchFinished) return;
      if (paused) {
        paused = false;
        ctx.hud.hideModal();
      } else {
        openPauseMenu(ctx);
      }
    },

    onLayoutChanged(ctx) {
      refreshCourtLegend(ctx);
      refreshCoachHUD(ctx);
    },

    // --- Milestone A public API (used by main.js URL preview & Hub button) ---

    /** Swap the full venue theme (sky, lighting, ocean, court, scenery). */
    applyEnvironment(envId, ctx) {
      applyEnvironment(envId, ctx);
      refreshScoreHUD(ctx);
    },

    /** Open the gamepad-navigable Match Setup modal. */
    openMatchSetup(ctx, onCancel = null) {
      openMatchSetup(ctx, onCancel);
    },

    /** Start a Tennis Set / Quick 5-Pt match with optional overrides. */
    startMatch(ctx, opts = {}) {
      if (opts.difficulty && DIFFICULTY_PROFILES[opts.difficulty]) {
        matchConfig.difficulty = opts.difficulty;
      }
      if (opts.format && FORMAT_ORDER.includes(opts.format)) {
        matchConfig.format = opts.format;
      }
      if (opts.venue && VENUE_ORDER.includes(opts.venue)) {
        matchConfig.venue = opts.venue;
      }
      persistMatchConfig(matchConfig);
      startSubMode('match', ctx);
    },

    getMatchConfig() {
      return { ...matchConfig };
    },

    /**
     * Milestone B dev/visual-verification hook (?demoSmash=1): enter match
     * mode and immediately launch a fiery Meteor Smash demonstration ball
     * across the court so screenshots capture the trail & animation.
     */
    startDemoSmash(ctx) {
      startSubMode('match', ctx);
      const startPos = new THREE.Vector3(playerPos.x * 0.4, 2.15, playerPos.z - 1.4);
      player.triggerSwing('fireSmash');
      player.triggerSplitStep?.();
      storedCharge = 0;
      chargeDecayTimer = 0;
      launchBall({
        startPos,
        targetX: 0.9,
        targetZ: -7.6,
        flightTime: 0.62,
        owner: 'player',
        shotType: 'fireSmash',
        extraApex: 0.35,
      });
      ctx.audio.playFireBoom();
      ctx.audio.playFireCrackle();
      ctx.fx.spawnFlameTrail(ball.pos, 1.35);
      ctx.fx.spawnCallout(ball.pos, 'METEOR SMASH! 🔥', 'smash');
      ctx.fx.triggerHitStop(0.055);
      ctx.cameraRig.punch(0.48);
      ctx.input.rumble({ strong: 0.9, weak: 0.55, duration: 170 });
      refreshScoreHUD(ctx);
    },
  });
}
