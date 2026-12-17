/**
 * Shared Scene / Mode Contract for Sunny Resort 3D
 * Designed so Phase 1 (Sunny Court 3D), Phase 2 (Breezy Bay Glide),
 * and Phase 3 (Pebble Putt Resort) all plug cleanly into src/main.js.
 */

export function createBaseMode(config) {
  return {
    ...config,
    id: config.id || 'mode',
    title: config.title || 'Island',
    subtitle: config.subtitle || '',
    phase: config.phase || 1,
    playable: Boolean(config.playable),
    musicTheme: config.musicTheme || 'hub',
    enter: config.enter || (() => {}),
    exit: config.exit || (() => {}),
    update: config.update || (() => {}),
    getHighlightedControls: config.getHighlightedControls || (() => []),
    onPointerClick: config.onPointerClick || (() => {}),
    onLayoutChanged: config.onLayoutChanged || (() => {}),
  };
}
