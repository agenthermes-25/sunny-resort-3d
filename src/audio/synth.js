/**
 * Procedural Upbeat Web Audio Music & SFX Engine
 * ~114 BPM cheerful Wii-Sports-style marimba / Rhodes / bouncy bass / shaker
 * Smoothly shifts harmonies between Hub (C major) and Sunny Court (F major).
 */

const STORAGE_AUDIO_KEY = 'sunnyResort.audio';

function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// 4-bar chord progressions & sunny marimba phrases
const MUSIC_THEMES = {
  hub: {
    // C major: Cmaj7 -> Am7 -> Fmaj7 -> G6
    chords: [
      [60, 64, 67, 71],
      [57, 60, 64, 67],
      [53, 57, 60, 64],
      [55, 59, 62, 64],
    ],
    bass: [48, 45, 41, 43],
    melody: [
      72, null, 76, 79, null, 76, 74, null,
      72, null, 69, 72, null, 76, 72, null,
      69, null, 72, 76, null, 74, 72, 69,
      67, null, 71, 74, 76, null, 74, null,
    ],
  },
  court: {
    // F major: Fmaj7 -> Dm7 -> Bbmaj7 -> C9
    chords: [
      [53, 57, 60, 64],
      [50, 53, 57, 60],
      [58, 62, 65, 69],
      [60, 64, 67, 70],
    ],
    bass: [41, 38, 46, 48],
    melody: [
      77, null, 81, 84, null, 81, 79, null,
      77, 74, null, 77, 81, null, 77, null,
      74, null, 77, 81, 82, null, 81, 77,
      79, null, 76, 79, 84, null, 81, null,
    ],
  },
};

export function createAudioEngine() {
  let ctx = null;
  let masterGain = null;
  let musicGain = null;
  let sfxGain = null;
  let noiseBuffer = null;

  let musicMuted = false;
  let sfxMuted = false;
  let musicVolume = 0.28;
  let sfxVolume = 0.62;

  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_AUDIO_KEY) || '{}');
    if (typeof saved.musicMuted === 'boolean') musicMuted = saved.musicMuted;
    if (typeof saved.sfxMuted === 'boolean') sfxMuted = saved.sfxMuted;
  } catch {
    // ignore
  }

  let currentTheme = 'hub';
  let stepIndex = 0;
  let nextNoteTime = 0;
  let schedulerId = null;

  // Sustained RT charge shimmer nodes
  let chargeOsc = null;
  let chargeGain = null;

  function persist() {
    try {
      window.localStorage.setItem(
        STORAGE_AUDIO_KEY,
        JSON.stringify({ musicMuted, sfxMuted })
      );
    } catch {
      // ignore
    }
  }

  function applyGains() {
    if (!ctx) return;
    const now = ctx.currentTime;
    musicGain.gain.setTargetAtTime(musicMuted ? 0 : musicVolume, now, 0.04);
    sfxGain.gain.setTargetAtTime(sfxMuted ? 0 : sfxVolume, now, 0.02);
  }

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.9;
      masterGain.connect(ctx.destination);

      musicGain = ctx.createGain();
      musicGain.connect(masterGain);

      sfxGain = ctx.createGain();
      sfxGain.connect(masterGain);

      // Soft noise buffer for brushed shaker & swoosh SFX
      const sampleRate = ctx.sampleRate;
      noiseBuffer = ctx.createBuffer(1, sampleRate * 0.5, sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      applyGains();
      nextNoteTime = ctx.currentTime + 0.08;
      if (!schedulerId) {
        schedulerId = window.setInterval(scheduleSteps, 45);
      }
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playMarimbaNote(time, midi, vol = 0.22) {
    const freq = midiToFreq(midi);
    const osc = ctx.createOscillator();
    const harm = ctx.createOscillator();
    const g = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    harm.type = 'triangle';
    harm.frequency.setValueAtTime(freq * 4, time);

    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.08, time);
    harmGain.gain.exponentialRampToValueAtTime(0.001, time + 0.06);

    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0008, time + 0.28);

    osc.connect(g);
    harm.connect(harmGain);
    harmGain.connect(g);
    g.connect(musicGain);

    osc.start(time);
    harm.start(time);
    osc.stop(time + 0.3);
    harm.stop(time + 0.08);
  }

  function playRhodesChord(time, notes, dur = 0.95) {
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1650, time);
    filter.frequency.exponentialRampToValueAtTime(900, time + dur);
    filter.connect(musicGain);

    for (const midi of notes) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(midiToFreq(midi), time);
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(0.062, time + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, time + dur);
      osc.connect(g);
      g.connect(filter);
      osc.start(time);
      osc.stop(time + dur + 0.05);
    }
  }

  function playBassNote(time, midi, dur = 0.34) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(midiToFreq(midi), time);

    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(0.24, time + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, time + dur);

    osc.connect(g);
    g.connect(musicGain);
    osc.start(time);
    osc.stop(time + dur + 0.04);
  }

  function playShaker(time, accent = false) {
    if (!noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(accent ? 6800 : 5200, time);
    filter.Q.value = 2.4;

    const g = ctx.createGain();
    g.gain.setValueAtTime(accent ? 0.055 : 0.028, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.045);

    src.connect(filter);
    filter.connect(g);
    g.connect(musicGain);
    src.start(time);
    src.stop(time + 0.06);
  }

  function scheduleSteps() {
    if (!ctx || ctx.state !== 'running') return;
    // 114 BPM -> eighth note = 60 / 114 / 2 = ~0.263s
    const stepDur = 60 / 114 / 2;
    const lookahead = 0.14;

    while (nextNoteTime < ctx.currentTime + lookahead) {
      const theme = MUSIC_THEMES[currentTheme] || MUSIC_THEMES.hub;
      const bar = Math.floor(stepIndex / 8) % 4;
      const stepInBar = stepIndex % 8;

      if (stepInBar === 0) {
        playRhodesChord(nextNoteTime, theme.chords[bar], stepDur * 4.2);
        playBassNote(nextNoteTime, theme.bass[bar], stepDur * 1.8);
      } else if (stepInBar === 3) {
        playBassNote(nextNoteTime, theme.bass[bar] + 7, stepDur * 1.1);
      } else if (stepInBar === 5) {
        playRhodesChord(nextNoteTime, theme.chords[bar], stepDur * 2.2);
        playBassNote(nextNoteTime, theme.bass[bar], stepDur * 1.4);
      }

      const mel = theme.melody[stepIndex % theme.melody.length];
      if (mel !== null) {
        playMarimbaNote(nextNoteTime, mel, currentTheme === 'court' ? 0.19 : 0.15);
      }

      playShaker(nextNoteTime, stepInBar % 2 === 1);

      nextNoteTime += stepDur;
      stepIndex = (stepIndex + 1) % 32;
    }
  }

  function unlock() {
    ensureContext();
  }

  function setTheme(themeName) {
    if (themeName === 'hub' || themeName === 'court') {
      currentTheme = themeName;
    }
  }

  function toggleMusicMute() {
    ensureContext();
    musicMuted = !musicMuted;
    applyGains();
    persist();
    return musicMuted;
  }

  function toggleSfxMute() {
    ensureContext();
    sfxMuted = !sfxMuted;
    applyGains();
    persist();
    return sfxMuted;
  }

  // --- Expressive SFX ---
  function playThwack(power = 0.7, pitchShift = 1.0) {
    if (!ensureContext() || sfxMuted) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    const base = (240 + power * 140) * pitchShift;
    osc.frequency.setValueAtTime(base * 1.35, now);
    osc.frequency.exponentialRampToValueAtTime(base * 0.48, now + 0.09);

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.32 + power * 0.16, now + 0.006);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    osc.connect(g);
    g.connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.13);

    // Crisp string snap
    if (noiseBuffer) {
      const n = ctx.createBufferSource();
      n.buffer = noiseBuffer;
      const f = ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.value = 1800 * pitchShift;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.18, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      n.connect(f);
      f.connect(ng);
      ng.connect(sfxGain);
      n.start(now);
      n.stop(now + 0.06);
    }
  }

  function playLob() {
    if (!ensureContext() || sfxMuted) return;
    playThwack(0.5, 1.12);
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(1040, now + 0.24);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.16, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.connect(g);
    g.connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  function playSlice() {
    if (!ensureContext() || sfxMuted) return;
    playThwack(0.65, 1.24);
    const now = ctx.currentTime;
    if (noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer;
      const f = ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.Q.value = 3.2;
      f.frequency.setValueAtTime(2800, now);
      f.frequency.exponentialRampToValueAtTime(900, now + 0.2);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.24, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      src.connect(f);
      f.connect(g);
      g.connect(sfxGain);
      src.start(now);
      src.stop(now + 0.24);
    }
  }

  function playSmash() {
    if (!ensureContext() || sfxMuted) return;
    playThwack(1.0, 0.92);
    const now = ctx.currentTime;
    // Sparkle pop chord
    [76, 81, 88].forEach((midi, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(midiToFreq(midi), now + idx * 0.025);
      g.gain.setValueAtTime(0.001, now + idx * 0.025);
      g.gain.linearRampToValueAtTime(0.16, now + idx * 0.025 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.025 + 0.24);
      osc.connect(g);
      g.connect(sfxGain);
      osc.start(now + idx * 0.025);
      osc.stop(now + idx * 0.025 + 0.26);
    });
  }

  function updateChargeSwell(charge) {
    if (!ensureContext() || sfxMuted) {
      stopChargeSwell();
      return;
    }
    const now = ctx.currentTime;
    if (charge > 0.04) {
      if (!chargeOsc) {
        chargeOsc = ctx.createOscillator();
        chargeGain = ctx.createGain();
        chargeOsc.type = 'sine';
        chargeGain.gain.setValueAtTime(0.001, now);
        chargeOsc.connect(chargeGain);
        chargeGain.connect(sfxGain);
        chargeOsc.start(now);
      }
      chargeOsc.frequency.setTargetAtTime(320 + charge * 460, now, 0.03);
      chargeGain.gain.setTargetAtTime(0.05 + charge * 0.11, now, 0.04);
    } else {
      stopChargeSwell();
    }
  }

  function stopChargeSwell() {
    if (chargeOsc && ctx) {
      try {
        chargeGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.02);
        chargeOsc.stop(ctx.currentTime + 0.06);
      } catch {
        // ignore
      }
    }
    chargeOsc = null;
    chargeGain = null;
  }

  function playBounce(intensity = 0.6) {
    if (!ensureContext() || sfxMuted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(210 + intensity * 60, now);
    osc.frequency.exponentialRampToValueAtTime(115, now + 0.08);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.18 * Math.min(1, intensity + 0.2), now + 0.006);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(g);
    g.connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  function playDash() {
    if (!ensureContext() || sfxMuted) return;
    const now = ctx.currentTime;
    if (!noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.setValueAtTime(900, now);
    f.frequency.exponentialRampToValueAtTime(2400, now + 0.14);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    src.connect(f);
    f.connect(g);
    g.connect(sfxGain);
    src.start(now);
    src.stop(now + 0.18);
  }

  function playBotChirp(mood = 'launch') {
    if (!ensureContext() || sfxMuted) return;
    const now = ctx.currentTime;
    const notes =
      mood === 'launch' ? [74, 81] : mood === 'wow' ? [79, 84, 88] : [72, 76];
    notes.forEach((m, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(midiToFreq(m), now + i * 0.055);
      g.gain.setValueAtTime(0.001, now + i * 0.055);
      g.gain.linearRampToValueAtTime(0.14, now + i * 0.055 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.1);
      osc.connect(g);
      g.connect(sfxGain);
      osc.start(now + i * 0.055);
      osc.stop(now + i * 0.055 + 0.12);
    });
  }

  function playUiClick(pitch = 1.0) {
    if (!ensureContext() || sfxMuted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(640 * pitch, now);
    osc.frequency.exponentialRampToValueAtTime(840 * pitch, now + 0.05);
    g.gain.setValueAtTime(0.12, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
    osc.connect(g);
    g.connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  function playStageClear() {
    if (!ensureContext() || sfxMuted) return;
    const now = ctx.currentTime;
    [72, 76, 79, 84].forEach((m, i) => {
      const t = now + i * 0.085;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(midiToFreq(m), t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.22, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
      osc.connect(g);
      g.connect(sfxGain);
      osc.start(t);
      osc.stop(t + 0.36);
    });
  }

  function playPointMiss() {
    if (!ensureContext() || sfxMuted) return;
    const now = ctx.currentTime;
    [69, 65].forEach((m, i) => {
      const t = now + i * 0.11;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(midiToFreq(m), t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.13, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(g);
      g.connect(sfxGain);
      osc.start(t);
      osc.stop(t + 0.24);
    });
  }

  // --- Milestone B combo-shot SFX ---

  /** Fiery crackle-boom for the Blazing Smash impact. */
  function playFireCrackle() {
    if (!ensureContext() || sfxMuted) return;
    const now = ctx.currentTime;
    if (noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer;
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.setValueAtTime(2600, now);
      f.frequency.exponentialRampToValueAtTime(320, now + 0.22);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.24, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      src.connect(f);
      f.connect(g);
      g.connect(sfxGain);
      src.start(now);
      src.stop(now + 0.26);
    }
    const osc = ctx.createOscillator();
    const og = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(58, now + 0.2);
    og.gain.setValueAtTime(0.2, now);
    og.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(og);
    og.connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  /** Triumphant booming synth impact for the METEOR FIRE SMASH. */
  function playFireBoom() {
    if (!ensureContext() || sfxMuted) return;
    const now = ctx.currentTime;
    playFireCrackle();
    [48, 55, 60, 67].forEach((m, i) => {
      const t = now + 0.05 + i * 0.07;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(midiToFreq(m), t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.16, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
      osc.connect(g);
      g.connect(sfxGain);
      osc.start(t);
      osc.stop(t + 0.32);
    });
  }

  /** Gentle harp chime for the Feather Drop Shot. */
  function playFeatherChime() {
    if (!ensureContext() || sfxMuted) return;
    const now = ctx.currentTime;
    [84, 88, 91].forEach((m, i) => {
      const t = now + i * 0.06;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(midiToFreq(m), t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.11, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
      osc.connect(g);
      g.connect(sfxGain);
      osc.start(t);
      osc.stop(t + 0.52);
    });
  }

  /** Spiraling whoosh for the Tornado Super Slice. */
  function playTornadoWhoosh() {
    if (!ensureContext() || sfxMuted || !noiseBuffer) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = 2.5;
    f.frequency.setValueAtTime(500, now);
    f.frequency.exponentialRampToValueAtTime(3200, now + 0.3);
    f.frequency.exponentialRampToValueAtTime(700, now + 0.55);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.2, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
    src.connect(f);
    f.connect(g);
    g.connect(sfxGain);
    src.start(now);
    src.stop(now + 0.58);
  }

  /** Joyful fanfare when a new Mastery Tier unlocks. */
  function playTierFanfare() {
    if (!ensureContext() || sfxMuted) return;
    const now = ctx.currentTime;
    [72, 76, 79, 84, 88].forEach((m, i) => {
      const t = now + i * 0.1;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(midiToFreq(m), t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.2, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
      osc.connect(g);
      g.connect(sfxGain);
      osc.start(t);
      osc.stop(t + 0.44);
    });
  }

  /** Sparkly zip for the Diving Lunge Save. */
  function playDiveSparkle() {
    if (!ensureContext() || sfxMuted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.exponentialRampToValueAtTime(1760, now + 0.18);
    g.gain.setValueAtTime(0.13, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(g);
    g.connect(sfxGain);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  return {
    unlock,
    setTheme,
    toggleMusicMute,
    toggleSfxMute,
    isMusicMuted: () => musicMuted,
    isSfxMuted: () => sfxMuted,
    playThwack,
    playLob,
    playSlice,
    playSmash,
    playFireCrackle,
    playFireBoom,
    playFeatherChime,
    playTornadoWhoosh,
    playTierFanfare,
    playDiveSparkle,
    updateChargeSwell,
    stopChargeSwell,
    playBounce,
    playDash,
    playBotChirp,
    playUiClick,
    playStageClear,
    playPointMiss,
    dispose() {
      stopChargeSwell();
      if (schedulerId) window.clearInterval(schedulerId);
      if (ctx) ctx.close().catch(() => {});
    },
  };
}
