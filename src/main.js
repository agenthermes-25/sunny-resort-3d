import * as THREE from 'three';
import { createRenderer } from './engine/renderer.js';
import { createLighting } from './engine/lighting.js';
import { createOcean } from './engine/water.js';
import { createCameraRig } from './engine/cameraRig.js';
import { createFXSystem } from './engine/fx.js';
import { createInputManager } from './input/gamepad.js';
import { createAudioEngine } from './audio/synth.js';
import { createControllerOverlay } from './ui/controllerOverlay.js';
import { createHUD } from './ui/hud.js';
import { syncMasteryTier } from './engine/progression.js';
import { createHubMode } from './modes/hub.js';
import { createSunnyCourtMode } from './modes/sunnyCourt.js';

const STORAGE_PROGRESS_KEY = 'sunnyResort.progress.v1';

function createProgressStore() {
  let data = {
    tutorialCompleted: false,
    bestRally: 0,
    matchWins: 0,
    sunnyStars: 0,
    chillSpeed: false,
    championTrophy: false,
    // Milestone B — Controller Mastery progression fields
    tutorialStageReached: 0,
    specialtyShots: 0,
    dropSmashShots: 0,
    proChampionWins: 0,
    masteryTier: 1,
    unlockAllMoves: false,
  };

  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_PROGRESS_KEY) || '{}');
    data = { ...data, ...saved };
  } catch {
    // ignore storage errors
  }

  // Session-only override (?unlockAll=1 URL param) — never persisted.
  let sessionUnlockAll = false;

  // Keep the persisted tier in sync with loaded progress on boot.
  data.masteryTier = syncMasteryTier(data).tier;

  function isUnlockAll() {
    return Boolean(data.unlockAllMoves) || sessionUnlockAll;
  }

  function recomputeStars() {
    let stars = 0;
    if (data.tutorialCompleted || data.bestRally >= 5) stars = 1;
    if (data.bestRally >= 10 || data.matchWins >= 1) stars = 2;
    if (data.matchWins >= 1 && data.bestRally >= 12) stars = 3;
    data.sunnyStars = Math.max(data.sunnyStars, stars);
  }

  function save() {
    recomputeStars();
    try {
      window.localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(data));
    } catch {
      // ignore
    }
  }

  /** Run syncMasteryTier + persist, returning { tier, newlyUnlocked, tierInfo }. */
  function syncAndSave() {
    const result = syncMasteryTier(data);
    data.masteryTier = result.tier;
    save();
    return result;
  }

  return {
    get: () => ({ ...data, unlockAllMoves: isUnlockAll() }),
    isUnlockAll,
    setSessionUnlockAll(v) {
      sessionUnlockAll = Boolean(v);
    },
    recordTutorialComplete() {
      data.tutorialCompleted = true;
      save();
    },
    recordRally(count) {
      if (count > data.bestRally) {
        data.bestRally = count;
        save();
      }
    },
    recordMatchWin() {
      data.matchWins += 1;
      save();
    },
    recordChampionWin() {
      data.championTrophy = true;
      save();
    },
    setChillSpeed(v) {
      data.chillSpeed = Boolean(v);
      save();
    },

    // --- Milestone B mastery helpers (each returns syncMasteryTier result) ---
    recordTutorialStage(stage) {
      const s = Math.max(0, Math.round(stage) || 0);
      if (s > (data.tutorialStageReached || 0)) data.tutorialStageReached = s;
      return syncAndSave();
    },
    recordSpecialtyShot() {
      data.specialtyShots = (data.specialtyShots || 0) + 1;
      return syncAndSave();
    },
    recordDropSmashShot() {
      data.dropSmashShots = (data.dropSmashShots || 0) + 1;
      return syncAndSave();
    },
    recordProChampionWin() {
      data.proChampionWins = (data.proChampionWins || 0) + 1;
      return syncAndSave();
    },
    setUnlockAllMoves(val) {
      data.unlockAllMoves = Boolean(val);
      save();
      return isUnlockAll();
    },
    toggleUnlockAllMoves() {
      data.unlockAllMoves = !data.unlockAllMoves;
      save();
      return isUnlockAll();
    },
  };
}

// --- Bootstrap Sunny Resort 3D ---
const canvas = document.getElementById('game-canvas');
const hudRoot = document.getElementById('hud-root');
const fxCallouts = document.getElementById('fx-callouts');
const overlayRoot = document.getElementById('controller-overlay-root');

const scene = new THREE.Scene();
const rendererApi = createRenderer(canvas);
const cameraRig = createCameraRig(window.innerWidth / Math.max(1, window.innerHeight));
const lighting = createLighting(scene);
const ocean = createOcean(scene);
const fx = createFXSystem(scene, cameraRig.camera, fxCallouts);
const input = createInputManager(canvas);
const audio = createAudioEngine();
const controllerOverlay = createControllerOverlay(overlayRoot);
const progress = createProgressStore();

rendererApi.resize(cameraRig.camera);
window.addEventListener('resize', () => rendererApi.resize(cameraRig.camera));

// Unlock Web Audio safely on first user gesture
const unlockAudioOnce = () => {
  audio.unlock();
  window.removeEventListener('pointerdown', unlockAudioOnce);
  window.removeEventListener('keydown', unlockAudioOnce);
};
window.addEventListener('pointerdown', unlockAudioOnce);
window.addEventListener('keydown', unlockAudioOnce);

let activeMode = null;

const hud = createHUD(hudRoot, {
  onToggleLayout() {
    audio.unlock();
    audio.playUiClick(1.1);
    input.toggleLayout();
    syncGlobalHUD();
  },
  onToggleChillSpeed() {
    audio.unlock();
    audio.playUiClick(1.0);
    const next = !progress.get().chillSpeed;
    progress.setChillSpeed(next);
    syncGlobalHUD();
  },
  onToggleMusic() {
    audio.toggleMusicMute();
    syncGlobalHUD();
  },
  onToggleSfx() {
    audio.toggleSfxMute();
    syncGlobalHUD();
  },
  onToggleOverlay() {
    audio.unlock();
    audio.playUiClick(0.95);
    controllerOverlay.setVisible(!controllerOverlay.isVisible());
    syncGlobalHUD();
  },
  onReturnHub() {
    audio.unlock();
    audio.playUiClick(0.9);
    switchMode(hubMode);
  },
  onOpenMatchSetup() {
    audio.unlock();
    audio.playUiClick(1.05);
    // Jump straight into Sunny Court and open the gamepad-navigable Match Setup
    switchMode(sunnyCourtMode);
    sunnyCourtMode.openMatchSetup(modeCtx);
  },
  onTogglePause() {
    if (activeMode === sunnyCourtMode && sunnyCourtMode.togglePause) {
      sunnyCourtMode.togglePause(modeCtx);
    }
  },
  onCycleIsland(delta) {
    audio.unlock();
    if (activeMode === hubMode) {
      hubMode.cycleIsland(delta, modeCtx);
    }
  },
  onSelectIsland() {
    audio.unlock();
    if (activeMode === hubMode) {
      hubMode.activateSelected(modeCtx);
    }
  },
  onToggleRumble() {
    audio.unlock();
    audio.playUiClick(1.05);
    input.toggleRumble();
    syncGlobalHUD();
  },
  onTestRumble() {
    audio.unlock();
    audio.playUiClick(1.2);
    input.rumble({ strong: 0.55, weak: 0.65, duration: 220 });
  },
});

const modeCtx = {
  scene,
  lighting,
  ocean,
  cameraRig,
  fx,
  input,
  audio,
  hud,
  controllerOverlay,
  isChillSpeed: () => progress.get().chillSpeed,
};

const sunnyCourtMode = createSunnyCourtMode({
  ocean,
  onReturnHub: () => switchMode(hubMode),
  progressApi: progress,
});

const hubMode = createHubMode({
  ocean,
  onEnterSunnyCourt: () => switchMode(sunnyCourtMode),
  getProgress: () => progress.get(),
});

function switchMode(nextMode) {
  if (activeMode === nextMode) return;
  if (activeMode) {
    activeMode.exit(modeCtx);
  }
  fx.clear();
  activeMode = nextMode;
  audio.setTheme(activeMode.musicTheme);
  activeMode.enter(modeCtx);
  syncGlobalHUD();
}

function syncGlobalHUD() {
  const st = input.getState();
  const prog = progress.get();
  hud.updateGlobalPills({
    layout: st.layout,
    chillSpeed: prog.chillSpeed,
    musicMuted: audio.isMusicMuted(),
    sfxMuted: audio.isSfxMuted(),
    overlayVisible: controllerOverlay.isVisible(),
    rumbleEnabled: st.rumbleEnabled,
    connected: st.connected,
    gamepadName: st.gamepadName,
    totalStars: prog.sunnyStars,
    masteryTier: prog.masteryTier || 1,
    unlockAllMoves: prog.unlockAllMoves,
  });
}

// React immediately when Xbox <-> Switch ABXY layout changes
input.onLayoutChange(() => {
  if (activeMode === hubMode) hubMode.refreshHubCard(modeCtx);
  if (activeMode === sunnyCourtMode && sunnyCourtMode.onLayoutChanged) {
    sunnyCourtMode.onLayoutChanged(modeCtx);
  }
  syncGlobalHUD();
});

// Canvas pointer click forwarding (for Hub island picking)
canvas.addEventListener('click', (e) => {
  audio.unlock();
  if (activeMode && activeMode.onPointerClick) {
    activeMode.onPointerClick(e.clientX, e.clientY, modeCtx);
  }
});

// Enter the 3-Island Archipelago Hub (or Sunny Court directly via ?screen=court
// for visual checks; &env=cove|sunset|sakura|starlight, &mode=match, &diff=pro)
const startParams = new URLSearchParams(window.location.search);
if (startParams.get('unlockAll') === '1') {
  // Session-only dev preview: every mastery move unlocked, never persisted
  progress.setSessionUnlockAll(true);
}
if (startParams.get('screen') === 'court') {
  switchMode(sunnyCourtMode);
  const envParam = startParams.get('env');
  if (envParam) {
    sunnyCourtMode.applyEnvironment(envParam, modeCtx);
  }
  if (startParams.get('mode') === 'match') {
    // Explicit env param also pins the match venue so auto-rotate can't override it
    sunnyCourtMode.startMatch(modeCtx, {
      difficulty: startParams.get('diff') || undefined,
      venue: envParam || undefined,
    });
  }
  if (startParams.get('demoSmash') === '1') {
    // Visual verification hook: unlock everything, enter match mode and
    // immediately launch a fiery Meteor Smash demonstration ball.
    progress.setSessionUnlockAll(true);
    sunnyCourtMode.startDemoSmash(modeCtx);
  }
} else {
  switchMode(hubMode);
}

// --- Main Render & Fixed-Cap Simulation Loop (dt <= 0.05s) ---
let lastTime = performance.now();
let totalElapsed = 0;
let hudSyncTimer = 0;

function tick(now) {
  window.requestAnimationFrame(tick);

  const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
  lastTime = now;
  totalElapsed += dt;

  input.poll(dt);
  const st = input.getState();

  // Unlock Web Audio if player presses any gamepad button first
  if (st.connected && (st.justPressed.BOTTOM || st.justPressed.START || st.ls.mag > 0.4)) {
    audio.unlock();
  }

  // Tab or Select toggles Controller HUD overlay
  if (st.tabJustPressed || st.justPressed.SELECT) {
    controllerOverlay.setVisible(!controllerOverlay.isVisible());
    syncGlobalHUD();
  }

  // Full GameSir Super Nova navigation when any Pause / Match-End modal is open
  if (hud.isModalOpen()) {
    hud.updateModalNav(st, dt, () => audio.playUiClick(1.06));
  }

  // Hit-stop pauses simulation briefly on juicy Smash / Super Charge hits
  const inHitStop = fx.consumeHitStop(dt);
  if (!inHitStop) {
    ocean.update(totalElapsed);
    if (lighting.updateAtmosphere) lighting.updateAtmosphere(totalElapsed);
    if (activeMode) {
      activeMode.update(dt, modeCtx);
    }
    fx.update(dt);
  }

  cameraRig.update(dt);
  controllerOverlay.update(st, input);

  hudSyncTimer += dt;
  if (hudSyncTimer >= 0.35) {
    hudSyncTimer = 0;
    syncGlobalHUD();
  }

  rendererApi.renderer.render(scene, cameraRig.camera);
}

window.requestAnimationFrame(tick);
