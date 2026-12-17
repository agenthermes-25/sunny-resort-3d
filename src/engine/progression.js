/**
 * Milestone B — 5-Tier Controller Mastery Progression
 * ----------------------------------------------------
 * Persisted inside the existing `sunnyResort.progress.v1` localStorage store
 * (main.js createProgressStore). Tiers unlock gracefully: attempting a locked
 * move always executes the base shot + a gentle "Unlock at Tier X!" hint.
 *
 * Tier gates (evaluated from progress data, monotonic — never demotes):
 *  1 Island Footwork   — always available (LS move + A topspin drive)
 *  2 Shot Artist       — Tutorial Stage 2 reached OR best rally >= 5
 *  3 Trigger Control   — Tutorial Stage 3 reached OR 3 specialty shots landed
 *  4 Combo Finesse     — Tutorial complete OR 1 match win OR rally >= 8
 *  5 Grandmaster       — 3 drop-shot/smash winners landed OR Pro/Champion win
 */

export const MASTERY_TIERS = [
  {
    id: 1,
    key: 'footwork',
    label: 'Island Footwork',
    moves: ['move', 'drive'],
    blurb: 'LS Movement + A Topspin Drive',
  },
  {
    id: 2,
    key: 'shotArtist',
    label: 'Shot Artist',
    moves: ['lob', 'slice', 'smash'],
    blurb: 'B Lob · X Slice · Y Blazing Smash',
  },
  {
    id: 3,
    key: 'triggerControl',
    label: 'Trigger Control',
    moves: ['dash', 'charge'],
    blurb: 'LT Quick-Step Dash · RT Super Charge',
  },
  {
    id: 4,
    key: 'comboFinesse',
    label: 'Combo Finesse',
    moves: ['dropShot', 'diveLunge'],
    blurb: 'LT+B Feather Drop · LT+A Diving Lunge',
  },
  {
    id: 5,
    key: 'grandmaster',
    label: 'Resort Grandmaster',
    moves: ['fireSmash', 'tornadoSlice'],
    blurb: 'RT+Y Meteor Fire Smash · RT+X Tornado Slice',
  },
];

/** Highest tier a move id belongs to (1 = always unlocked). */
export function tierForMove(moveId) {
  for (const tier of MASTERY_TIERS) {
    if (tier.moves.includes(moveId)) return tier.id;
  }
  return 1;
}

/** Tier whose unlock celebration should fire when `tier` becomes available. */
export function tierInfo(tier) {
  return MASTERY_TIERS.find((t) => t.id === tier) || MASTERY_TIERS[0];
}

/** Compute the highest tier the saved progress data qualifies for. */
export function computeEligibleTier(progress) {
  let tier = 1;
  const stage = progress.tutorialStageReached || 0;
  if (stage >= 2 || (progress.bestRally || 0) >= 5) tier = 2;
  if (stage >= 3 || (progress.specialtyShots || 0) >= 3) tier = 3;
  if (progress.tutorialCompleted || (progress.matchWins || 0) >= 1 || (progress.bestRally || 0) >= 8) tier = 4;
  if ((progress.dropSmashShots || 0) >= 3 || (progress.proChampionWins || 0) >= 1) tier = 5;
  return tier;
}

/**
 * Sync the persisted mastery tier with progress data.
 * Returns { tier, newlyUnlocked, tierInfo } — newlyUnlocked is true only on
 * the frame the tier actually increases (monotonic, never demotes).
 */
export function syncMasteryTier(progressData) {
  const eligible = computeEligibleTier(progressData);
  const current = progressData.masteryTier || 1;
  const tier = Math.max(current, eligible);
  const newlyUnlocked = tier > current;
  return { tier, newlyUnlocked, tierInfo: tierInfo(tier) };
}

/** Is a move available right now? (unlockAll bypasses every gate) */
export function isMoveUnlocked(moveId, tier, unlockAll = false) {
  if (unlockAll) return true;
  return tier >= tierForMove(moveId);
}

/** Friendly pill label for the Court Legend, e.g. "Tier 3/5 • Trigger Control". */
export function masteryPillText(tier) {
  const info = tierInfo(tier);
  return `Tier ${info.id}/5 • ${info.label}`;
}