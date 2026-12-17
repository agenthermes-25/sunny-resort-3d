/**
 * Minimal Floating Frosted-Glass HUD (Wii Sports Resort aesthetic)
 * - Top-Left: Hub brand / Court Back + Mode + Score/Rally + Stars
 * - Top-Right: Xbox/Switch ABXY toggle, Chill Speed 0.78x toggle, Music/SFX mutes, Pad HUD toggle
 * - Top-Center: Contextual tutorial coaching banner + progress dots + Skip to Free Play
 * - Hub Bottom Dock: Selected island info card + Test Controller live drawer
 * - Light frosted Pause / Match-End modal
 */

import { masteryPillText } from '../engine/progression.js';

function el(tag, className = '', text = null) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== null) node.textContent = text;
  return node;
}

function makeStarsEl(count = 0, max = 3) {
  const wrap = el('span', 'star-row');
  for (let i = 0; i < max; i++) {
    wrap.append(el('span', i < count ? 'star-on' : 'star-off', '★'));
  }
  return wrap;
}

function makeBadge(label, colorClass = 'c-bottom') {
  return el('span', `btn-badge ${colorClass}`, label);
}

/**
 * Renders structured rich text segments like:
 * ['Move with ', { badge: 'LS', tone: 'c-stick' }, ' through the golden rings!']
 */
function appendRichSegments(parent, segments) {
  parent.replaceChildren();
  for (const seg of segments) {
    if (typeof seg === 'string') {
      parent.append(document.createTextNode(seg));
    } else if (seg && seg.badge) {
      parent.append(makeBadge(seg.badge, seg.tone || 'c-bottom'));
    }
  }
}

export function createHUD(root, callbacks) {
  const topRow = el('div', 'hud-top-row');
  const topLeft = el('div', 'hud-group');
  const topRight = el('div', 'hud-group');
  topRow.append(topLeft, topRight);

  // Top-Center Coaching Banner
  const coachWrap = el('div', 'coach-wrap');
  const coachCard = el('div', 'coach-card');
  coachCard.style.display = 'none';

  // Cheerful transient venue announcement banner ("Now Playing: Sunset Clay • Pro")
  const bannerEl = el('div', 'venue-banner');
  bannerEl.style.display = 'none';
  coachWrap.append(bannerEl, coachCard);
  root.append(coachWrap);
  let bannerTimer = null;

  function showBanner(text, ms = 2400) {
    if (bannerTimer) clearTimeout(bannerTimer);
    bannerEl.textContent = text;
    bannerEl.style.display = 'block';
    bannerTimer = setTimeout(() => {
      bannerEl.style.display = 'none';
      bannerTimer = null;
    }, ms);
  }

  // Bottom slot (switches between Hub dock and Sunny Court quick legend)
  const bottomArea = el('div', 'hud-bottom-area');

  // Modal layer
  const modalBackdrop = el('div', 'modal-backdrop');
  modalBackdrop.style.display = 'none';

  root.append(topRow, bottomArea, modalBackdrop);

  // --- Persistent Top-Right Utility Pills ---
  const abxyBtn = el('button', 'glass-pill', 'ABXY: Xbox');
  abxyBtn.title = 'Swap magnetic GameSir ABXY layout (Xbox <-> Switch)';
  abxyBtn.addEventListener('click', () => callbacks.onToggleLayout());

  const chillBtn = el('button', 'glass-pill', 'Chill 0.78x');
  chillBtn.title = 'Toggle relaxed 0.78x ball speed';
  chillBtn.addEventListener('click', () => callbacks.onToggleChillSpeed());

  const musicBtn = el('button', 'glass-pill', 'Music: On');
  musicBtn.addEventListener('click', () => callbacks.onToggleMusic());

  const sfxBtn = el('button', 'glass-pill', 'SFX: On');
  sfxBtn.addEventListener('click', () => callbacks.onToggleSfx());

  const padBtn = el('button', 'glass-pill active', 'Pad HUD');
  padBtn.title = 'Show/Hide floating controller overlay (Tab)';
  padBtn.addEventListener('click', () => callbacks.onToggleOverlay());

  topRight.append(abxyBtn, chillBtn, musicBtn, sfxBtn, padBtn);

  // --- Hub Top-Left Elements ---
  const hubBrandPill = el('div', 'glass-pill');
  const brandDot = el('span', 'brand-dot kbd');
  const brandTitle = el('span', '', 'Sunny Resort 3D');
  hubBrandPill.append(brandDot, brandTitle);

  const hubCtrlPill = el('div', 'glass-pill', 'Keyboard Ready');
  const hubStarsPill = el('div', 'glass-pill');

  // --- Court Top-Left Elements ---
  const backHubBtn = el('button', 'glass-pill', '← Hub');
  backHubBtn.addEventListener('click', () => callbacks.onReturnHub());

  const pauseBtn = el('button', 'glass-pill', 'Menu');
  pauseBtn.addEventListener('click', () => callbacks.onTogglePause());

  const scorePill = el('div', 'glass-pill score-pill');

  // --- Hub Bottom Dock + Test Controller Drawer ---
  const hubDock = el('div', 'hub-bottom-dock');
  const testerDrawer = el('div', 'tester-drawer');
  testerDrawer.style.display = 'none';
  let testerOpen = false;

  // Build Test Controller Drawer DOM
  const testerHeader = el('div', 'tester-header');
  const testerTitle = el('div', 'tester-title', 'GameSir Super Nova • Live Controller Check');
  const testerHeaderBtns = el('div', 'hud-group');
  const rumbleToggleBtn = el('button', 'glass-pill active', 'Rumble: On');
  rumbleToggleBtn.style.padding = '5px 12px';
  rumbleToggleBtn.style.fontSize = '0.78rem';
  rumbleToggleBtn.addEventListener('click', () => callbacks.onToggleRumble && callbacks.onToggleRumble());
  const rumbleTestBtn = el('button', 'glass-pill accent-sky', 'Test Rumble');
  rumbleTestBtn.style.padding = '5px 12px';
  rumbleTestBtn.style.fontSize = '0.78rem';
  rumbleTestBtn.addEventListener('click', () => callbacks.onTestRumble());
  const closeTesterBtn = el('button', 'mini-link-btn', 'Close');
  closeTesterBtn.addEventListener('click', () => setTesterOpen(false));
  testerHeaderBtns.append(rumbleToggleBtn, rumbleTestBtn, closeTesterBtn);
  testerHeader.append(testerTitle, testerHeaderBtns);

  const testerGrid = el('div', 'tester-grid');

  function makeStickBox(label) {
    const box = el('div', 'stick-box');
    const radar = el('div', 'stick-radar');
    radar.append(el('div', 'stick-deadzone'));
    const dot = el('div', 'stick-dot');
    radar.append(dot);
    const cap = el('div', 'stick-caption', label);
    box.append(radar, cap);
    return { box, dot, cap };
  }

  const lsBox = makeStickBox('LS (0.00, 0.00)');
  const rsBox = makeStickBox('RS (0.00, 0.00)');

  const testerRight = el('div', 'tester-right');
  const trigBars = el('div', 'trigger-bars');

  const ltMeter = el('div', 'trig-meter');
  const ltLabelRow = el('div', 'trig-label');
  const ltNameEl = el('span', '', 'LT');
  const ltValEl = el('span', '', '0%');
  ltLabelRow.append(ltNameEl, ltValEl);
  const ltTrack = el('div', 'trig-track');
  const ltFill = el('div', 'trig-fill');
  ltTrack.append(ltFill);
  ltMeter.append(ltLabelRow, ltTrack);

  const rtMeter = el('div', 'trig-meter');
  const rtLabelRow = el('div', 'trig-label');
  const rtNameEl = el('span', '', 'RT');
  const rtValEl = el('span', '', '0%');
  rtLabelRow.append(rtNameEl, rtValEl);
  const rtTrack = el('div', 'trig-track');
  const rtFill = el('div', 'trig-fill rt');
  rtTrack.append(rtFill);
  rtMeter.append(rtLabelRow, rtTrack);

  trigBars.append(ltMeter, rtMeter);

  const chipsRow = el('div', 'btn-chips-row');
  const chipKeys = ['BOTTOM', 'RIGHT', 'LEFT', 'TOP', 'LB', 'RB', 'DU', 'DD', 'DL', 'DR'];
  const chipEls = {};
  for (const k of chipKeys) {
    const c = el('span', 'tester-chip', k);
    chipEls[k] = c;
    chipsRow.append(c);
  }

  const hairTriggerNote = el('div', 'stick-caption', 'Tip: Flip Xbox/Switch above to match magnetic ABXY caps. Hair-trigger locks auto-ramp!');
  testerRight.append(trigBars, chipsRow, hairTriggerNote);
  testerGrid.append(lsBox.box, rsBox.box, testerRight);
  testerDrawer.append(testerHeader, testerGrid);

  // Island Info Card
  const islandCard = el('div', 'island-card');
  const prevIslandBtn = el('button', 'island-nav-btn', '‹');
  prevIslandBtn.setAttribute('aria-label', 'Previous island');
  prevIslandBtn.addEventListener('click', () => callbacks.onCycleIsland(-1));

  const nextIslandBtn = el('button', 'island-nav-btn', '›');
  nextIslandBtn.setAttribute('aria-label', 'Next island');
  nextIslandBtn.addEventListener('click', () => callbacks.onCycleIsland(1));

  const islandInfo = el('div', 'island-info');
  const islandTitleRow = el('div', 'island-title-row');
  const islandTitleEl = el('span', 'island-title', 'Sunny Court 3D');
  const islandBadgeEl = el('span', 'phase-badge playable', 'Playable Now');
  islandTitleRow.append(islandTitleEl, islandBadgeEl);

  const islandDescEl = el('div', 'island-desc', '');
  const islandMetaEl = el('div', 'island-meta-row');
  islandInfo.append(islandTitleRow, islandDescEl, islandMetaEl);

  const islandCtaCol = el('div', 'island-cta-col');
  const playIslandBtn = el('button', 'glass-pill accent-sky', 'Play Island ▸');
  playIslandBtn.addEventListener('click', () => callbacks.onSelectIsland());
  islandCtaCol.append(playIslandBtn);

  islandCard.append(prevIslandBtn, islandInfo, islandCtaCol, nextIslandBtn);

  // Hub Sub Row (Test Controller toggle + Match Setup + hint)
  const hubSubRow = el('div', 'hub-sub-row');
  const testerToggleBtn = el('button', 'glass-pill', 'Test Controller');
  testerToggleBtn.addEventListener('click', () => setTesterOpen(!testerOpen));
  const hubSetupBtn = el('button', 'glass-pill', 'Match Setup');
  hubSetupBtn.addEventListener('click', () => callbacks.onOpenMatchSetup());
  const hubHintPill = el('div', 'glass-pill hub-hint-pill', 'Move LS / Click Island • Press A or Space to Play');
  const hubMasteryPill = el('div', 'glass-pill hub-mastery-pill', '🌟 Tier 1/5 • Island Footwork');
  hubSubRow.append(testerToggleBtn, hubSetupBtn, hubHintPill, hubMasteryPill);

  hubDock.append(testerDrawer, islandCard, hubSubRow);

  // --- Sunny Court Bottom Legend ---
  const courtBottomBar = el('div', 'court-bottom-bar');
  const courtLegend = el('div', 'court-quick-legend');
  courtBottomBar.append(courtLegend);

  function setTesterOpen(open) {
    testerOpen = Boolean(open);
    testerDrawer.style.display = testerOpen ? 'flex' : 'none';
    testerToggleBtn.classList.toggle('active', testerOpen);
  }

  let currentScreen = 'hub';

  function setScreen(screen) {
    currentScreen = screen;
    topLeft.replaceChildren();
    bottomArea.replaceChildren();
    hideModal();

    if (screen === 'hub') {
      topLeft.append(hubBrandPill, hubCtrlPill, hubStarsPill);
      bottomArea.append(hubDock);
      chillBtn.style.display = 'none';
      coachCard.style.display = 'none';
      if (bannerTimer) clearTimeout(bannerTimer);
      bannerEl.style.display = 'none';
    } else {
      topLeft.append(backHubBtn, pauseBtn, scorePill);
      bottomArea.append(courtBottomBar);
      chillBtn.style.display = 'inline-flex';
      setTesterOpen(false);
    }
  }

  function updateGlobalPills({ layout, chillSpeed, musicMuted, sfxMuted, overlayVisible, rumbleEnabled = true, connected, gamepadName, totalStars, masteryTier = 1 }) {
    hubMasteryPill.textContent = `🌟 ${masteryPillText(masteryTier)}`;
    abxyBtn.textContent = `ABXY: ${layout === 'switch' ? 'Switch' : 'Xbox'}`;
    chillBtn.classList.toggle('active', chillSpeed);
    chillBtn.textContent = chillSpeed ? 'Chill 0.78x: On' : 'Chill 0.78x';
    musicBtn.textContent = musicMuted ? 'Music: Off' : 'Music: On';
    musicBtn.classList.toggle('active', !musicMuted);
    sfxBtn.textContent = sfxMuted ? 'SFX: Off' : 'SFX: On';
    sfxBtn.classList.toggle('active', !sfxMuted);
    padBtn.classList.toggle('active', overlayVisible);
    rumbleToggleBtn.textContent = rumbleEnabled ? 'Rumble: On' : 'Rumble: Off';
    rumbleToggleBtn.classList.toggle('active', rumbleEnabled);

    brandDot.className = connected ? 'brand-dot' : 'brand-dot kbd';
    const shortPad = connected
      ? gamepadName.includes('Super Nova')
        ? 'GameSir Super Nova'
        : 'Gamepad Connected'
      : 'Keyboard + Mouse';
    hubCtrlPill.textContent = shortPad;

    hubStarsPill.replaceChildren(
      el('span', '', 'Stars '),
      makeStarsEl(totalStars, 3)
    );
  }

  function updateHubIsland(island, inputApi) {
    islandTitleEl.textContent = island.title;
    islandDescEl.textContent = island.description;

    islandBadgeEl.textContent = island.playable ? 'Playable Now' : island.badge;
    islandBadgeEl.className = island.playable ? 'phase-badge playable' : 'phase-badge';

    islandMetaEl.replaceChildren();
    if (island.playable) {
      const starsLabel = el('span', '', 'Mastery:');
      const bestLabel = el('span', '', `Best Rally: ${island.bestRally || 0}`);
      islandMetaEl.append(starsLabel, makeStarsEl(island.stars || 0, 3), bestLabel);
      playIslandBtn.textContent = 'Play Sunny Court ▸';
      playIslandBtn.className = 'glass-pill accent-sky';
      playIslandBtn.disabled = false;
    } else {
      islandMetaEl.append(el('span', '', island.previewNote || 'Miniature 3D diorama preview'));
      playIslandBtn.textContent = island.badge;
      playIslandBtn.className = 'glass-pill';
      playIslandBtn.disabled = false;
    }

    const confirmLbl = inputApi.getLabel('BOTTOM');
    hubHintPill.textContent = `Browse: LS / Arrows / Click • Enter: ${confirmLbl} or Space`;
  }

  function updateTester(inputState, inputApi) {
    if (!testerOpen || currentScreen !== 'hub') return;

    lsBox.dot.style.left = `${50 + inputState.ls.x * 36}%`;
    lsBox.dot.style.top = `${50 + inputState.ls.y * 36}%`;
    lsBox.cap.textContent = `LS (${inputState.ls.x.toFixed(2)}, ${inputState.ls.y.toFixed(2)})`;

    rsBox.dot.style.left = `${50 + inputState.rs.x * 36}%`;
    rsBox.dot.style.top = `${50 + inputState.rs.y * 36}%`;
    rsBox.cap.textContent = `RS (${inputState.rs.x.toFixed(2)}, ${inputState.rs.y.toFixed(2)})`;

    const ltPct = Math.round(inputState.lt * 100);
    const rtVal = Math.max(inputState.rt, inputState.rtCharge);
    const rtPct = Math.round(rtVal * 100);
    ltNameEl.textContent = inputApi.getLabel('LT');
    ltValEl.textContent = `${ltPct}%`;
    ltFill.style.width = `${ltPct}%`;

    rtNameEl.textContent = inputApi.getLabel('RT') + (inputState.hairTriggerDetected ? ' (Ramp)' : '');
    rtValEl.textContent = `${rtPct}%`;
    rtFill.style.width = `${rtPct}%`;

    for (const k of chipKeys) {
      chipEls[k].textContent = inputApi.getLabel(k);
      chipEls[k].classList.toggle('lit', Boolean(inputState.held[k]));
    }
  }

  function updateCourtScore({
    modeLabel,
    rally,
    bestRally,
    matchMode,
    playerScore,
    botScore,
    stars,
    badgeText = null,
    youLabel = null,
    botLabel = null,
    gamesText = null,
    trophy = false,
  }) {
    scorePill.replaceChildren();

    const modeBlock = el('div', 'score-block');
    modeBlock.append(el('span', 'score-label', 'Mode'), el('span', 'score-val', modeLabel));
    scorePill.append(modeBlock, el('div', 'score-sep'));

    if (matchMode) {
      if (badgeText) {
        scorePill.append(el('span', 'venue-badge', badgeText), el('div', 'score-sep'));
      }
      const pBlock = el('div', 'score-block');
      pBlock.append(el('span', 'score-label', 'You'), el('span', 'score-val', youLabel ?? String(playerScore)));
      const bBlock = el('div', 'score-block');
      bBlock.append(el('span', 'score-label', 'Lob-Bot'), el('span', 'score-val', botLabel ?? String(botScore)));
      scorePill.append(pBlock, el('span', '', '–'), bBlock);
      if (gamesText) {
        const gBlock = el('div', 'score-block');
        gBlock.append(el('span', 'score-label', 'Games'), el('span', 'score-val', gamesText));
        scorePill.append(gBlock);
      }
      scorePill.append(el('div', 'score-sep'));
    }

    const rBlock = el('div', 'score-block');
    rBlock.append(el('span', 'score-label', 'Rally'), el('span', 'score-val', String(rally)));
    scorePill.append(rBlock);

    if (!matchMode) {
      const bestBlock = el('div', 'score-block');
      bestBlock.append(el('span', 'score-label', 'Best'), el('span', 'score-val', String(bestRally)));
      scorePill.append(el('div', 'score-sep'), bestBlock);
    }

    if (trophy) {
      scorePill.append(el('span', 'trophy-badge', '🏆'), el('div', 'score-sep'));
    }
    scorePill.append(makeStarsEl(stars, 3));
  }

  function updateCourtLegend(inputApi, mastery = null) {
    courtLegend.replaceChildren();
    const tier = mastery?.tier || 1;
    const unlockAll = Boolean(mastery?.unlockAll);
    const L = (k) => inputApi.getLabel(k);

    // Mastery tier pill (always first, gold accent)
    const tierPill = el('div', 'glass-pill legend-pill mastery-pill');
    tierPill.append(el('span', '', `🌟 ${masteryPillText(tier)}`));
    courtLegend.append(tierPill);

    // Move pills gated by Mastery Tier (unlockAll bypasses every gate)
    const items = [
      [L('BOTTOM'), 'c-bottom', 'Topspin Drive', 1],
      [L('RIGHT'), 'c-right', 'Lob', 2],
      [L('LEFT'), 'c-left', 'Slice', 2],
      [L('TOP'), 'c-top', 'Blazing Smash', 2],
      [L('LT'), 'c-stick', 'Quick-Step Dash', 3],
      [L('RT'), 'c-trigger', 'Super Charge', 3],
      [`${L('LT')}+${L('RIGHT')}`, 'c-right', 'Feather Drop', 4],
      [`${L('LT')}+${L('BOTTOM')}`, 'c-bottom', 'Diving Lunge', 4],
      [`${L('RT')}+${L('TOP')}`, 'c-top', 'Meteor Fire Smash', 5],
      [`${L('RT')}+${L('LEFT')}`, 'c-left', 'Tornado Slice', 5],
      ['D-Pad', 'c-stick', 'Cam / Wave', 1],
    ];

    let nextLocked = null;
    for (const [keyLbl, tone, actionLbl, reqTier] of items) {
      if (unlockAll || tier >= reqTier) {
        const pill = el('div', 'glass-pill legend-pill');
        pill.append(makeBadge(keyLbl, tone), el('span', '', actionLbl));
        courtLegend.append(pill);
      } else if (nextLocked === null) {
        nextLocked = reqTier;
      }
    }
    if (nextLocked !== null && !unlockAll) {
      const hint = el('div', 'glass-pill legend-pill locked-hint');
      hint.append(el('span', '', `🔒 Tier ${nextLocked} unlocks more!`));
      courtLegend.append(hint);
    }
  }

  /**
   * Contextual coaching banner for 5-stage guided tutorial
   */
  let modalButtons = [];
  let modalFocusIdx = 0;
  let modalOnDismiss = null;
  let modalNavCooldown = 0;

  // --- Milestone A: Match Setup modal state ---
  let setupMode = false;
  let setupRows = [];
  let setupRowEls = [];
  let setupFocusIdx = 0;
  let setupNavCooldown = 0;
  let setupCallbacks = null;

  let coachActionButtons = [];
  let coachFocusIdx = 0;
  let coachNavEnabled = false;
  let coachNavCooldown = 0;

  function applyModalFocus() {
    for (let i = 0; i < modalButtons.length; i++) {
      modalButtons[i].el.classList.toggle('gamepad-focus', i === modalFocusIdx);
    }
  }

  function applyCoachFocus() {
    for (let i = 0; i < coachActionButtons.length; i++) {
      coachActionButtons[i].el.classList.toggle('gamepad-focus', coachNavEnabled && i === coachFocusIdx);
    }
  }

  function updateCoach(coachState) {
    coachActionButtons = [];
    coachFocusIdx = 0;
    coachNavEnabled = false;
    if (!coachState || !coachState.visible) {
      coachCard.style.display = 'none';
      return;
    }

    coachCard.style.display = 'flex';
    coachCard.replaceChildren();

    const header = el('div', 'coach-header');
    header.append(el('span', 'coach-stage-tag', coachState.stageTag || 'Guided Lesson'));

    if (coachState.totalStages) {
      const dots = el('div', 'coach-dots');
      for (let i = 1; i <= coachState.totalStages; i++) {
        const cls =
          i < coachState.stageIndex
            ? 'coach-dot done'
            : i === coachState.stageIndex
              ? 'coach-dot current'
              : 'coach-dot';
        dots.append(el('span', cls));
      }
      header.append(dots);
    }

    const title = el('div', 'coach-title', coachState.title);
    const body = el('div', 'coach-body');
    appendRichSegments(body, coachState.segments || []);

    coachCard.append(header, title, body);

    if (coachState.checklist && coachState.checklist.length > 0) {
      const list = el('div', 'coach-checklist');
      for (const item of coachState.checklist) {
        const chip = el('span', `check-chip ${item.done ? 'done' : ''}`);
        chip.textContent = `${item.done ? '✓ ' : ''}${item.label}`;
        list.append(chip);
      }
      coachCard.append(list);
    }

    if (coachState.actions && coachState.actions.length > 0) {
      const actRow = el('div', 'coach-actions');
      for (const act of coachState.actions) {
        const btn = el('button', act.primary ? 'glass-pill accent-sky' : 'mini-link-btn', act.label);
        if (act.primary) {
          btn.style.padding = '6px 14px';
          btn.style.fontSize = '0.82rem';
        }
        btn.addEventListener('click', act.onClick);
        actRow.append(btn);
        if (act.primary) {
          coachActionButtons.push({ el: btn, onClick: act.onClick });
        }
      }
      coachCard.append(actRow);
      if (coachState.enableGamepadSelect && coachActionButtons.length > 0) {
        coachNavEnabled = true;
        applyCoachFocus();
      }
    }
  }

  function showModal({ title, subtitle, buttons = [], onDismiss = null, confirmLabel = 'A', backLabel = 'B' }) {
    modalBackdrop.replaceChildren();
    modalButtons = [];
    modalFocusIdx = 0;
    modalOnDismiss = onDismiss;
    modalNavCooldown = 0.18;

    const card = el('div', 'modal-card');
    card.append(el('div', 'modal-title', title));
    if (subtitle) card.append(el('div', 'modal-sub', subtitle));

    const btnCol = el('div', 'modal-btn-col');
    for (let i = 0; i < buttons.length; i++) {
      const b = buttons[i];
      const btn = el('button', `glass-pill ${b.accent || ''}`, b.label);
      btn.addEventListener('mouseenter', () => {
        modalFocusIdx = i;
        applyModalFocus();
      });
      btn.addEventListener('click', () => {
        b.onClick();
      });
      btnCol.append(btn);
      modalButtons.push({ el: btn, onClick: b.onClick });
    }
    card.append(btnCol);

    if (modalButtons.length > 0) {
      const hint = el(
        'div',
        'modal-gamepad-hint',
        onDismiss
          ? `LS / D-Pad: Choose • ${confirmLabel} / Space: Select • ${backLabel} / Esc: Back`
          : `LS / D-Pad: Choose • ${confirmLabel} / Space: Select`
      );
      card.append(hint);
      applyModalFocus();
    }

    modalBackdrop.append(card);
    modalBackdrop.style.display = 'flex';
  }

  /**
   * Milestone A — Match Setup modal: cycle Difficulty / Format / Venue rows
   * with D-Pad + Left/Right (or Left Stick), confirm with A, cancel with B.
   * rows: [{ key, label, options: string[], index: number }]
   */
  function showSetupModal({
    title,
    subtitle,
    rows = [],
    onCycle = null,
    onConfirm = null,
    onCancel = null,
    confirmLabel = 'A',
    backLabel = 'B',
  }) {
    setupMode = true;
    setupRows = rows;
    setupRowEls = [];
    setupFocusIdx = 0;
    setupNavCooldown = 0.18;
    setupCallbacks = { onCycle, onConfirm, onCancel };
    modalButtons = [];
    modalOnDismiss = onCancel;

    modalBackdrop.replaceChildren();
    const card = el('div', 'modal-card setup-card');
    card.append(el('div', 'modal-title', title));
    if (subtitle) card.append(el('div', 'modal-sub', subtitle));

    const rowCol = el('div', 'setup-row-col');
    rows.forEach((row, i) => {
      const rowEl = el('div', 'setup-row');
      rowEl.append(el('span', 'setup-label', row.label));

      const ctrl = el('div', 'setup-ctrl');
      const leftBtn = el('button', 'setup-arrow', '‹');
      leftBtn.addEventListener('click', () => {
        setupFocusIdx = i;
        applySetupFocus();
        if (onCycle) onCycle(row.key, -1);
        renderSetupRowValues();
      });
      const valEl = el('span', 'setup-value', row.options[row.index] ?? '');
      const rightBtn = el('button', 'setup-arrow', '›');
      rightBtn.addEventListener('click', () => {
        setupFocusIdx = i;
        applySetupFocus();
        if (onCycle) onCycle(row.key, 1);
        renderSetupRowValues();
      });
      ctrl.append(leftBtn, valEl, rightBtn);
      rowEl.append(ctrl);
      rowEl.addEventListener('mouseenter', () => {
        setupFocusIdx = i;
        applySetupFocus();
      });
      rowEl.addEventListener('click', (ev) => {
        if (ev.target.closest('.setup-arrow')) return;
        setupFocusIdx = i;
        applySetupFocus();
        if (onConfirm) onConfirm();
      });

      rowCol.append(rowEl);
      setupRowEls.push({ rowEl, valEl });
    });
    card.append(rowCol);

    card.append(
      el(
        'div',
        'modal-gamepad-hint',
        `D-Pad / LS: Move • Left/Right: Change • ${confirmLabel} / Space: Start Match • ${backLabel} / Esc: Back`
      )
    );

    modalBackdrop.append(card);
    modalBackdrop.style.display = 'flex';
    renderSetupRowValues();
    applySetupFocus();
  }

  function renderSetupRowValues() {
    setupRowEls.forEach((entry, i) => {
      const row = setupRows[i];
      if (row) entry.valEl.textContent = row.options[row.index] ?? '';
    });
  }

  function applySetupFocus() {
    setupRowEls.forEach((entry, i) => {
      entry.rowEl.classList.toggle('gamepad-focus', i === setupFocusIdx);
    });
  }

  function hideModal() {
    modalBackdrop.style.display = 'none';
    modalBackdrop.replaceChildren();
    modalButtons = [];
    modalFocusIdx = 0;
    modalOnDismiss = null;
    setupMode = false;
    setupRows = [];
    setupRowEls = [];
    setupCallbacks = null;
  }

  function updateModalNav(inputState, dt = 0.016, onMoveSound = null) {
    if (modalBackdrop.style.display === 'none') return false;

    // --- Match Setup modal navigation branch ---
    if (setupMode) {
      setupNavCooldown = Math.max(0, setupNavCooldown - dt);
      if (setupRows.length === 0) return true;

      // Move focus between rows (D-Pad up/down or Left Stick Y)
      const rowDir =
        inputState.justPressed.DD || inputState.arrowDownJustPressed || (setupNavCooldown <= 0 && inputState.ls.y > 0.55)
          ? 1
          : inputState.justPressed.DU || inputState.arrowUpJustPressed || (setupNavCooldown <= 0 && inputState.ls.y < -0.55)
            ? -1
            : 0;
      if (rowDir !== 0) {
        setupFocusIdx = (setupFocusIdx + rowDir + setupRows.length) % setupRows.length;
        setupNavCooldown = 0.22;
        applySetupFocus();
        if (onMoveSound) onMoveSound();
      }

      // Cycle focused row value (D-Pad left/right or Left Stick X)
      const cycleDir =
        inputState.justPressed.DR || inputState.arrowRightJustPressed || (setupNavCooldown <= 0 && inputState.ls.x > 0.55)
          ? 1
          : inputState.justPressed.DL || inputState.arrowLeftJustPressed || (setupNavCooldown <= 0 && inputState.ls.x < -0.55)
            ? -1
            : 0;
      if (cycleDir !== 0 && setupCallbacks?.onCycle) {
        setupCallbacks.onCycle(setupRows[setupFocusIdx].key, cycleDir);
        setupNavCooldown = 0.22;
        renderSetupRowValues();
        if (onMoveSound) onMoveSound();
      }

      // A / Enter starts the match; B / Esc cancels
      if (inputState.justPressed.BOTTOM || inputState.enterJustPressed) {
        if (setupCallbacks?.onConfirm) setupCallbacks.onConfirm();
        return true;
      }
      if (inputState.justPressed.RIGHT && setupCallbacks?.onCancel) {
        setupCallbacks.onCancel();
        return true;
      }
      return true;
    }

    // --- Standard button-list modal navigation ---
    if (modalButtons.length === 0) return false;
    modalNavCooldown = Math.max(0, modalNavCooldown - dt);

    const dir =
      inputState.justPressed.DD || inputState.arrowDownJustPressed || (modalNavCooldown <= 0 && inputState.ls.y > 0.55)
        ? 1
        : inputState.justPressed.DU || inputState.arrowUpJustPressed || (modalNavCooldown <= 0 && inputState.ls.y < -0.55)
          ? -1
          : 0;

    if (dir !== 0) {
      modalFocusIdx = (modalFocusIdx + dir + modalButtons.length) % modalButtons.length;
      modalNavCooldown = 0.22;
      applyModalFocus();
      if (onMoveSound) onMoveSound();
    }

    if (inputState.justPressed.BOTTOM || inputState.enterJustPressed) {
      const chosen = modalButtons[modalFocusIdx];
      if (chosen) chosen.onClick();
      return true;
    }

    if (inputState.justPressed.RIGHT && modalOnDismiss) {
      modalOnDismiss();
      return true;
    }

    return true;
  }

  function updateCoachNav(inputState, dt = 0.016, onMoveSound = null) {
    if (!coachNavEnabled || coachActionButtons.length === 0 || modalBackdrop.style.display !== 'none') return false;
    coachNavCooldown = Math.max(0, coachNavCooldown - dt);

    const dir =
      inputState.justPressed.DR || inputState.arrowRightJustPressed || (coachNavCooldown <= 0 && inputState.ls.x > 0.55)
        ? 1
        : inputState.justPressed.DL || inputState.arrowLeftJustPressed || (coachNavCooldown <= 0 && inputState.ls.x < -0.55)
          ? -1
          : 0;

    if (dir !== 0) {
      coachFocusIdx = (coachFocusIdx + dir + coachActionButtons.length) % coachActionButtons.length;
      coachNavCooldown = 0.24;
      applyCoachFocus();
      if (onMoveSound) onMoveSound();
    }

    if (inputState.justPressed.BOTTOM || inputState.enterJustPressed) {
      const chosen = coachActionButtons[coachFocusIdx];
      if (chosen) chosen.onClick();
      return true;
    }

    return false;
  }

  return {
    setScreen,
    updateGlobalPills,
    updateHubIsland,
    updateTester,
    updateCourtScore,
    updateCourtLegend,
    updateCoach,
    showModal,
    showSetupModal,
    showBanner,
    hideModal,
    updateModalNav,
    updateCoachNav,
    isModalOpen: () => modalBackdrop.style.display !== 'none',
  };
}
