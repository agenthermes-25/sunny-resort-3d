/**
 * GameSir Super Nova Input Engine
 * - HTML5 Gamepad API polling with 0.10 Hall-effect radial deadzone + smooth rescaling
 * - Physical button positions stay fixed; Xbox <-> Switch magnetic ABXY labels swap dynamically
 * - Analog LT/RT (0..1) + graceful 0.45s hold-to-charge ramp if hair-trigger lock snaps 0 -> 1
 * - Safe try/catch dual-rumble helper
 * - Full Keyboard + Mouse fallback
 */

export const INPUT_TUNING = {
  deadzone: 0.1,
  hairTriggerJumpThreshold: 0.78,
  hairTriggerRampSeconds: 0.45,
};

const STORAGE_LAYOUT_KEY = 'sunnyResort.abxyLayout';
const STORAGE_RUMBLE_KEY = 'sunnyResort.rumbleEnabled';

export const LOGICAL_BUTTONS = [
  'BOTTOM',
  'RIGHT',
  'LEFT',
  'TOP',
  'LB',
  'RB',
  'DU',
  'DD',
  'DL',
  'DR',
  'START',
  'SELECT',
];

const STANDARD_INDEX = {
  BOTTOM: 0,
  RIGHT: 1,
  LEFT: 2,
  TOP: 3,
  LB: 4,
  RB: 5,
  SELECT: 8,
  START: 9,
  DU: 12,
  DD: 13,
  DL: 14,
  DR: 15,
};

const LAYOUT_LABELS = {
  xbox: {
    BOTTOM: 'A',
    RIGHT: 'B',
    LEFT: 'X',
    TOP: 'Y',
    LB: 'LB',
    RB: 'RB',
    LT: 'LT',
    RT: 'RT',
    LS: 'LS',
    RS: 'RS',
    DU: 'D-Up',
    DD: 'D-Down',
    DL: 'D-Left',
    DR: 'D-Right',
    START: 'Menu',
    SELECT: 'View',
  },
  switch: {
    BOTTOM: 'B',
    RIGHT: 'A',
    LEFT: 'Y',
    TOP: 'X',
    LB: 'L',
    RB: 'R',
    LT: 'ZL',
    RT: 'ZR',
    LS: 'LS',
    RS: 'RS',
    DU: 'D-Up',
    DD: 'D-Down',
    DL: 'D-Left',
    DR: 'D-Right',
    START: '+',
    SELECT: '-',
  },
};

const KBD_HINTS = {
  BOTTOM: 'Space/J',
  RIGHT: 'K',
  LEFT: 'L',
  TOP: 'I',
  RT: 'E/LClick',
  LT: 'Q/RClick',
  LS: 'WASD',
  RS: 'Arrows',
  DU: '1',
  DD: '2',
  DL: '3',
  DR: '4',
};

function applyRadialDeadzone(rawX, rawY, dz = INPUT_TUNING.deadzone) {
  const mag = Math.hypot(rawX, rawY);
  if (mag <= dz) return { x: 0, y: 0, mag: 0 };
  const clamped = Math.min(1, mag);
  const rescaled = (clamped - dz) / (1 - dz);
  return {
    x: (rawX / mag) * rescaled,
    y: (rawY / mag) * rescaled,
    mag: rescaled,
  };
}

export function createInputManager(canvasEl) {
  let layout = 'xbox';
  let rumbleEnabled = true;
  try {
    const saved = window.localStorage.getItem(STORAGE_LAYOUT_KEY);
    if (saved === 'switch' || saved === 'xbox') layout = saved;
    const savedRumble = window.localStorage.getItem(STORAGE_RUMBLE_KEY);
    if (savedRumble === 'false') rumbleEnabled = false;
  } catch {
    // ignore storage failures
  }

  const keys = new Set();
  let mouseLeft = false;
  let mouseRight = false;
  let activeSource = 'keyboard';
  let connected = false;
  let gamepadName = '';
  let gamepadIndex = -1;

  const held = {};
  const prevHeld = {};
  const justPressed = {};
  const justReleased = {};
  for (const b of LOGICAL_BUTTONS) {
    held[b] = false;
    prevHeld[b] = false;
    justPressed[b] = false;
    justReleased[b] = false;
  }

  // Trigger state (analog + hair-trigger lock compatibility)
  let lt = 0;
  let rt = 0;
  let prevRawRt = 0;
  let prevRtActive = false;
  let prevLtActive = false;
  let rtJustPressed = false;
  let rtJustReleased = false;
  let ltJustPressed = false;
  let hairTriggerDetected = false;
  let rtCharge = 0;
  let kbdRtRamp = 0;

  let ls = { x: 0, y: 0, mag: 0 };
  let rs = { x: 0, y: 0, mag: 0 };

  let tabJustPressed = false;
  let escJustPressed = false;
  let enterJustPressed = false;
  let arrowLeftJustPressed = false;
  let arrowRightJustPressed = false;
  let arrowUpJustPressed = false;
  let arrowDownJustPressed = false;
  let pendingTab = false;
  let pendingEsc = false;
  let pendingEnter = false;
  let pendingArrowLeft = false;
  let pendingArrowRight = false;
  let pendingArrowUp = false;
  let pendingArrowDown = false;

  const layoutListeners = new Set();

  function onKeyDown(e) {
    const code = e.code;
    if (code === 'Tab') {
      e.preventDefault();
      if (!e.repeat) pendingTab = true;
      return;
    }
    if (code === 'Escape') {
      if (!e.repeat) pendingEsc = true;
      return;
    }
    if (code === 'Enter') {
      if (!e.repeat) pendingEnter = true;
    }
    if (code === 'ArrowLeft' && !e.repeat) pendingArrowLeft = true;
    if (code === 'ArrowRight' && !e.repeat) pendingArrowRight = true;
    if (code === 'ArrowUp' && !e.repeat) pendingArrowUp = true;
    if (code === 'ArrowDown' && !e.repeat) pendingArrowDown = true;
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(code)) {
      e.preventDefault();
    }
    keys.add(code);
    activeSource = 'keyboard';
  }

  function onKeyUp(e) {
    keys.delete(e.code);
  }

  function onBlur() {
    keys.clear();
    mouseLeft = false;
    mouseRight = false;
  }

  function onMouseDown(e) {
    if (canvasEl && e.target !== canvasEl) return;
    if (e.button === 0) mouseLeft = true;
    if (e.button === 2) mouseRight = true;
    activeSource = 'keyboard';
  }

  function onMouseUp(e) {
    if (e.button === 0) mouseLeft = false;
    if (e.button === 2) mouseRight = false;
  }

  function onContextMenu(e) {
    if (canvasEl && e.target === canvasEl) {
      e.preventDefault();
    }
  }

  function onGamepadConnected(e) {
    gamepadIndex = e.gamepad.index;
    connected = true;
    gamepadName = e.gamepad.id || 'GameSir Super Nova';
    activeSource = 'gamepad';
  }

  function onGamepadDisconnected(e) {
    if (e.gamepad.index === gamepadIndex) {
      gamepadIndex = -1;
      connected = false;
      gamepadName = '';
    }
  }

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onBlur);
  window.addEventListener('mousedown', onMouseDown);
  window.addEventListener('mouseup', onMouseUp);
  window.addEventListener('contextmenu', onContextMenu);
  window.addEventListener('gamepadconnected', onGamepadConnected);
  window.addEventListener('gamepaddisconnected', onGamepadDisconnected);

  function getActiveGamepad() {
    if (!navigator.getGamepads) return null;
    const list = navigator.getGamepads();
    if (!list) return null;
    if (gamepadIndex >= 0 && list[gamepadIndex]) return list[gamepadIndex];
    for (let i = 0; i < list.length; i++) {
      if (list[i] && list[i].connected) {
        gamepadIndex = i;
        return list[i];
      }
    }
    return null;
  }

  function setLayout(nextLayout) {
    if (nextLayout !== 'xbox' && nextLayout !== 'switch') return;
    layout = nextLayout;
    try {
      window.localStorage.setItem(STORAGE_LAYOUT_KEY, layout);
    } catch {
      // ignore
    }
    for (const cb of layoutListeners) cb(layout);
  }

  function toggleLayout() {
    setLayout(layout === 'xbox' ? 'switch' : 'xbox');
    return layout;
  }

  function getLabel(control) {
    return (LAYOUT_LABELS[layout] && LAYOUT_LABELS[layout][control]) || control;
  }

  function getKbdHint(control) {
    return KBD_HINTS[control] || '';
  }

  function rumble({ strong = 0.25, weak = 0.2, duration = 70 } = {}) {
    if (!rumbleEnabled) return;
    try {
      const gp = getActiveGamepad();
      if (!gp) return;
      const actuator = gp.vibrationActuator || (gp.hapticActuators && gp.hapticActuators[0]);
      if (!actuator) return;
      if (typeof actuator.playEffect === 'function') {
        actuator
          .playEffect('dual-rumble', {
            startDelay: 0,
            duration,
            strongMagnitude: Math.min(1, Math.max(0, strong)),
            weakMagnitude: Math.min(1, Math.max(0, weak)),
          })
          .catch(() => {});
      } else if (typeof actuator.pulse === 'function') {
        actuator.pulse(Math.min(1, Math.max(strong, weak)), duration).catch?.(() => {});
      }
    } catch {
      // Safe no-op on unsupported browsers/devices
    }
  }

  function setRumbleEnabled(next) {
    rumbleEnabled = Boolean(next);
    try {
      window.localStorage.setItem(STORAGE_RUMBLE_KEY, String(rumbleEnabled));
    } catch {
      // ignore
    }
    return rumbleEnabled;
  }

  function poll(dt = 0.016) {
    tabJustPressed = pendingTab;
    escJustPressed = pendingEsc;
    enterJustPressed = pendingEnter;
    arrowLeftJustPressed = pendingArrowLeft;
    arrowRightJustPressed = pendingArrowRight;
    arrowUpJustPressed = pendingArrowUp;
    arrowDownJustPressed = pendingArrowDown;
    pendingTab = false;
    pendingEsc = false;
    pendingEnter = false;
    pendingArrowLeft = false;
    pendingArrowRight = false;
    pendingArrowUp = false;
    pendingArrowDown = false;

    const gp = getActiveGamepad();
    connected = Boolean(gp);
    gamepadName = gp ? gp.id || 'GameSir Super Nova' : '';

    // 1. Read keyboard stick & button state
    let kLsX = (keys.has('KeyD') ? 1 : 0) - (keys.has('KeyA') ? 1 : 0);
    let kLsY = (keys.has('KeyS') ? 1 : 0) - (keys.has('KeyW') ? 1 : 0);
    const kLsMag = Math.hypot(kLsX, kLsY);
    if (kLsMag > 1) {
      kLsX /= kLsMag;
      kLsY /= kLsMag;
    }

    let kRsX = (keys.has('ArrowRight') ? 1 : 0) - (keys.has('ArrowLeft') ? 1 : 0);
    let kRsY = (keys.has('ArrowDown') ? 1 : 0) - (keys.has('ArrowUp') ? 1 : 0);
    const kRsMag = Math.hypot(kRsX, kRsY);
    if (kRsMag > 1) {
      kRsX /= kRsMag;
      kRsY /= kRsMag;
    }

    const kButtons = {
      BOTTOM: keys.has('KeyJ') || keys.has('Space'),
      RIGHT: keys.has('KeyK'),
      LEFT: keys.has('KeyL'),
      TOP: keys.has('KeyI'),
      LB: keys.has('KeyU'),
      RB: keys.has('KeyO'),
      DU: keys.has('Digit1'),
      DD: keys.has('Digit2'),
      DL: keys.has('Digit3'),
      DR: keys.has('Digit4'),
      START: keys.has('Enter'),
      SELECT: false,
    };

    const kLtHeld = keys.has('KeyQ') || mouseRight;
    const kRtHeld = keys.has('KeyE') || mouseLeft;

    // 2. Read Gamepad state (if connected)
    let gpLs = { x: 0, y: 0, mag: 0 };
    let gpRs = { x: 0, y: 0, mag: 0 };
    let gpLt = 0;
    let gpRt = 0;
    let gpActivity = false;

    if (gp) {
      const axes = gp.axes || [];
      gpLs = applyRadialDeadzone(axes[0] || 0, axes[1] || 0);
      gpRs = applyRadialDeadzone(axes[2] || 0, axes[3] || 0);
      if (gpLs.mag > 0.05 || gpRs.mag > 0.05) gpActivity = true;

      const b6 = gp.buttons[6];
      const b7 = gp.buttons[7];
      gpLt = b6 ? (typeof b6.value === 'number' ? b6.value : b6.pressed ? 1 : 0) : 0;
      gpRt = b7 ? (typeof b7.value === 'number' ? b7.value : b7.pressed ? 1 : 0) : 0;
      if (gpLt > 0.08 || gpRt > 0.08) gpActivity = true;
    }

    // Merge sticks (prefer whichever has larger magnitude)
    ls = gpLs.mag >= Math.hypot(kLsX, kLsY) ? gpLs : { x: kLsX, y: kLsY, mag: Math.min(1, kLsMag) };
    rs = gpRs.mag >= Math.hypot(kRsX, kRsY) ? gpRs : { x: kRsX, y: kRsY, mag: Math.min(1, kRsMag) };

    // Merge buttons + edge detection
    for (const b of LOGICAL_BUTTONS) {
      let gpDown = false;
      if (gp) {
        const idx = STANDARD_INDEX[b];
        const btn = gp.buttons[idx];
        gpDown = Boolean(btn && (btn.pressed || btn.value > 0.5));
        if (gpDown) gpActivity = true;
      }
      const nextDown = Boolean(kButtons[b] || gpDown);
      justPressed[b] = nextDown && !prevHeld[b];
      justReleased[b] = !nextDown && prevHeld[b];
      held[b] = nextDown;
      prevHeld[b] = nextDown;
    }

    if (gpActivity) activeSource = 'gamepad';

    // 3. Triggers + graceful hair-trigger lock handling
    if (kRtHeld) {
      kbdRtRamp = Math.min(1, kbdRtRamp + dt / INPUT_TUNING.hairTriggerRampSeconds);
    } else {
      kbdRtRamp = 0;
    }

    // Detect hardware hair-trigger lock snapping 0 -> ~1 in a single frame
    if (gp && prevRawRt < 0.08 && gpRt > INPUT_TUNING.hairTriggerJumpThreshold) {
      hairTriggerDetected = true;
    } else if (gp && gpRt > 0.14 && gpRt < 0.72) {
      // Smooth mid-analog pull confirms full analog mode
      hairTriggerDetected = false;
    }

    const rawRt = gp ? gpRt : 0;
    prevRawRt = rawRt;

    lt = Math.max(gpLt, kLtHeld ? 1 : 0);
    rt = Math.max(rawRt, kbdRtRamp);

    const rtActive = rawRt > 0.14 || kRtHeld;
    const ltActive = lt > 0.45;

    rtJustPressed = rtActive && !prevRtActive;
    rtJustReleased = !rtActive && prevRtActive;
    ltJustPressed = ltActive && !prevLtActive;
    prevRtActive = rtActive;
    prevLtActive = ltActive;

    // Smooth unified charge ramp (0..1 over 0.45s) — guarantees super-satisfying charge
    // whether player pulls analog RT smoothly, holds RT with hair-trigger lock on, or holds E / LClick
    if (rtActive) {
      const targetRate = kRtHeld || hairTriggerDetected ? 1 : Math.max(0.55, rawRt);
      rtCharge = Math.min(1, rtCharge + (dt / INPUT_TUNING.hairTriggerRampSeconds) * targetRate);
    } else if (!rtJustReleased) {
      rtCharge = 0;
    }
  }

  return {
    poll,
    rumble,
    isRumbleEnabled: () => rumbleEnabled,
    setRumbleEnabled,
    toggleRumble: () => setRumbleEnabled(!rumbleEnabled),
    getLayout: () => layout,
    setLayout,
    toggleLayout,
    onLayoutChange(cb) {
      layoutListeners.add(cb);
      return () => layoutListeners.delete(cb);
    },
    getLabel,
    getKbdHint,
    getState: () => ({
      connected,
      gamepadName,
      activeSource,
      layout,
      rumbleEnabled,
      ls,
      rs,
      lt,
      rt,
      rtCharge,
      hairTriggerDetected,
      rtActive: prevRtActive,
      rtJustPressed,
      rtJustReleased,
      ltJustPressed,
      held,
      justPressed,
      justReleased,
      tabJustPressed,
      escJustPressed,
      enterJustPressed,
      arrowLeftJustPressed,
      arrowRightJustPressed,
      arrowUpJustPressed,
      arrowDownJustPressed,
    }),
    dispose() {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('contextmenu', onContextMenu);
      window.removeEventListener('gamepadconnected', onGamepadConnected);
      window.removeEventListener('gamepaddisconnected', onGamepadDisconnected);
    },
  };
}
