import * as THREE from 'three';

const cache = new Map();

function getCached(key, builder) {
  if (!cache.has(key)) {
    cache.set(key, builder());
  }
  return cache.get(key);
}

function addFineGrain(ctx, w, h, alpha = 10) {
  const img = ctx.getImageData(0, 0, w, h);
  const data = img.data;
  let seed = 1337;
  for (let i = 0; i < data.length; i += 4) {
    seed = (seed * 16807) % 2147483647;
    const n = ((seed & 255) - 128) * (alpha / 255);
    data[i] = Math.min(255, Math.max(0, data[i] + n));
    data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + n));
    data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + n));
  }
  ctx.putImageData(img, 0, 0);
}

/**
 * Per-environment court surface palettes (Milestone A venues):
 *   cove      — Mediterranean blue court, warm apricot apron, chalk lines
 *   sunset    — Roland-Garros terracotta clay, cream-sand apron
 *   sakura    — Wimbledon pastel emerald grass with mowed stripes, sage apron
 *   starlight — midnight-teal tournament court, luminous white-gold lines,
 *               warm driftwood-pier apron
 */
const COURT_PALETTES = {
  cove: {
    apron: '#f2a679',
    apronAccent: 'rgba(255, 245, 232, 0.22)',
    top: '#62bee9',
    mid: '#5bb8e8',
    bot: '#54b2e4',
    highlight: 'rgba(255, 255, 255, 0.055)',
    grain: 14,
    lines: '#fffdf7',
    netShadow: 'rgba(35, 76, 102, 0.14)',
    stripes: false,
    stripeColor: 'rgba(255, 255, 255, 0.05)',
  },
  sunset: {
    apron: '#f3cfb3',
    apronAccent: 'rgba(255, 240, 220, 0.20)',
    top: '#e08a68',
    mid: '#d97757',
    bot: '#cf6b4b',
    highlight: 'rgba(255, 240, 220, 0.05)',
    grain: 20,
    lines: '#fff6e8',
    netShadow: 'rgba(120, 60, 40, 0.16)',
    stripes: false,
    stripeColor: 'rgba(255, 255, 255, 0.05)',
  },
  sakura: {
    apron: '#9bd99b',
    apronAccent: 'rgba(240, 255, 240, 0.22)',
    top: '#66c47e',
    mid: '#5cb874',
    bot: '#52ac6a',
    highlight: 'rgba(255, 255, 255, 0.045)',
    grain: 12,
    lines: '#ffffff',
    netShadow: 'rgba(40, 90, 60, 0.15)',
    stripes: true,
    stripeColor: 'rgba(255, 255, 255, 0.06)',
  },
  starlight: {
    apron: '#8d6e53',
    apronAccent: 'rgba(255, 240, 210, 0.14)',
    top: '#3188aa',
    mid: '#2b7a9b',
    bot: '#246b8a',
    highlight: 'rgba(255, 248, 214, 0.05)',
    grain: 10,
    lines: '#fff8d6',
    netShadow: 'rgba(10, 30, 50, 0.22)',
    stripes: false,
    stripeColor: 'rgba(255, 255, 255, 0.05)',
  },
};

/**
 * Full court surface texture for one environment venue:
 * Plane world dims: width = 16 (X), length = 26 (Z)
 * Inner playable court: width = 10, length = 20
 * Cached per env — zero leaks on venue swap.
 */
export function createCourtTextureForEnv(envId) {
  const palette = COURT_PALETTES[envId] || COURT_PALETTES.cove;
  return getCached(`courtColor:${envId}`, () => {
    const w = 1024;
    const h = 1536;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    // Apron
    ctx.fillStyle = palette.apron;
    ctx.fillRect(0, 0, w, h);

    // Subtle soft apron border accent
    ctx.strokeStyle = palette.apronAccent;
    ctx.lineWidth = 18;
    ctx.strokeRect(24, 24, w - 48, h - 48);

    // Inner playable court rect (10/16 width, 20/26 height)
    const cw = (10 / 16) * w;
    const ch = (20 / 26) * h;
    const cx = (w - cw) * 0.5;
    const cy = (h - ch) * 0.5;

    // Slight tonal variation for matte warmth
    const courtGrad = ctx.createLinearGradient(cx, cy, cx + cw, cy + ch);
    courtGrad.addColorStop(0, palette.top);
    courtGrad.addColorStop(0.5, palette.mid);
    courtGrad.addColorStop(1, palette.bot);
    ctx.fillStyle = courtGrad;
    ctx.fillRect(cx, cy, cw, ch);

    // Mowed grass stripes (Wimbledon pastel emerald lawn)
    if (palette.stripes) {
      const stripes = 8;
      const sw = cw / stripes;
      ctx.fillStyle = palette.stripeColor;
      for (let i = 0; i < stripes; i += 2) {
        ctx.fillRect(cx + i * sw, cy, sw, ch);
      }
    }

    // Gentle service-box highlight tint
    const serviceOffset = ch * 0.24;
    ctx.fillStyle = palette.highlight;
    ctx.fillRect(cx, cy + serviceOffset, cw, ch - serviceOffset * 2);

    // Fine chalky surface grain
    addFineGrain(ctx, w, h, palette.grain);

    // Crisp court lines
    ctx.strokeStyle = palette.lines;
    ctx.lineCap = 'square';
    ctx.lineWidth = 11;

    // Outer sidelines & baselines
    ctx.strokeRect(cx, cy, cw, ch);

    // Singles inner tramlines (decorative subtle court authenticity)
    const tramInset = cw * 0.11;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(cx + tramInset, cy);
    ctx.lineTo(cx + tramInset, cy + ch);
    ctx.moveTo(cx + cw - tramInset, cy);
    ctx.lineTo(cx + cw - tramInset, cy + ch);
    ctx.stroke();

    // Service lines
    const topSvcY = cy + serviceOffset;
    const botSvcY = cy + ch - serviceOffset;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(cx + tramInset, topSvcY);
    ctx.lineTo(cx + cw - tramInset, topSvcY);
    ctx.moveTo(cx + tramInset, botSvcY);
    ctx.lineTo(cx + cw - tramInset, botSvcY);

    // Center service line
    ctx.moveTo(w * 0.5, topSvcY);
    ctx.lineTo(w * 0.5, botSvcY);

    // Center baseline hash marks
    ctx.moveTo(w * 0.5, cy);
    ctx.lineTo(w * 0.5, cy + 28);
    ctx.moveTo(w * 0.5, cy + ch);
    ctx.lineTo(w * 0.5, cy + ch - 28);
    ctx.stroke();

    // Soft net shadow strip across center
    ctx.fillStyle = palette.netShadow;
    ctx.fillRect(cx - 24, h * 0.5 - 6, cw + 48, 12);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  });
}

/** Classic Sunny Cove court (default venue — keeps hub diorama compatible). */
export function createCourtTexture() {
  return createCourtTextureForEnv('cove');
}

export function createCourtBumpTexture() {
  return getCached('courtBump', () => {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);
    addFineGrain(ctx, size, size, 42);

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    // Must stay (1, 1) to match createCourtTexture() since MeshStandardMaterial shares UV transform
    tex.repeat.set(1, 1);
    return tex;
  });
}

export function createGrassTexture() {
  return getCached('grass', () => {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    const stripeCount = 8;
    const stripeW = size / stripeCount;
    for (let i = 0; i < stripeCount; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#74d680' : '#8ce08a';
      ctx.fillRect(i * stripeW, 0, stripeW, size);
    }

    addFineGrain(ctx, size, size, 12);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 4);
    tex.anisotropy = 4;
    return tex;
  });
}

export function createSandTexture() {
  return getCached('sand', () => {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#f6e3b4';
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = 'rgba(235, 206, 152, 0.42)';
    ctx.lineWidth = 4;
    for (let y = 16; y < size; y += 32) {
      ctx.beginPath();
      for (let x = 0; x <= size; x += 16) {
        const wy = y + Math.sin((x / size) * Math.PI * 4) * 3.5;
        if (x === 0) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      ctx.stroke();
    }

    addFineGrain(ctx, size, size, 16);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 3);
    return tex;
  });
}

export function createWoodTexture() {
  return getCached('wood', () => {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#e2c290';
    ctx.fillRect(0, 0, size, size);

    for (let y = 0; y < size; y += 32) {
      ctx.fillStyle = y % 64 === 0 ? 'rgba(210, 174, 120, 0.25)' : 'rgba(255, 240, 212, 0.2)';
      ctx.fillRect(0, y, size, 30);
      ctx.fillStyle = 'rgba(168, 129, 80, 0.22)';
      ctx.fillRect(0, y + 30, size, 2);
    }

    addFineGrain(ctx, size, size, 10);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  });
}

export function createNetTexture() {
  return getCached('net', () => {
    const w = 512;
    const h = 128;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, w, h);

    // Woven translucent mesh
    ctx.strokeStyle = 'rgba(255, 253, 248, 0.72)';
    ctx.lineWidth = 2;
    const step = 12;
    ctx.beginPath();
    for (let x = 0; x <= w; x += step) {
      ctx.moveTo(x, 14);
      ctx.lineTo(x, h);
    }
    for (let y = 16; y <= h; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();

    // Crisp white top tape band
    ctx.fillStyle = '#fffdf7';
    ctx.fillRect(0, 0, w, 16);
    ctx.fillStyle = 'rgba(92, 130, 152, 0.22)';
    ctx.fillRect(0, 14, w, 2);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.repeat.set(3, 1);
    return tex;
  });
}

export function createShadowBlobTexture() {
  return getCached('shadowBlob', () => {
    const size = 128;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(28, 58, 78, 0.56)');
    grad.addColorStop(0.55, 'rgba(28, 58, 78, 0.22)');
    grad.addColorStop(1, 'rgba(28, 58, 78, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  });
}
