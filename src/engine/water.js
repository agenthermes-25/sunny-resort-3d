import * as THREE from 'three';
import { getEnvironmentTheme } from './environments.js';

function createWaterPatternTexture(water) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // 100% seamless periodic ocean base (no linear gradient edge seam!)
  ctx.fillStyle = water.base;
  ctx.fillRect(0, 0, size, size);

  // Subtle periodic caustic bands that wrap cleanly at 0 and size
  const rows = 4;
  for (let i = 0; i < rows; i++) {
    const baseY = (i + 0.5) * (size / rows);
    ctx.strokeStyle = i % 2 === 0 ? water.causticLight : water.causticDark;
    ctx.lineWidth = i % 2 === 0 ? 5 : 9;
    ctx.beginPath();
    for (let x = 0; x <= size; x += 8) {
      const yy = baseY + Math.sin((x / size) * Math.PI * 2 + i * 1.57) * 6.5;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 16);
  return tex;
}

export function createOcean(scene) {
  const geo = new THREE.PlaneGeometry(340, 340, 48, 48);
  geo.rotateX(-Math.PI / 2);

  const posAttr = geo.attributes.position;
  const baseY = new Float32Array(posAttr.count);
  for (let i = 0; i < posAttr.count; i++) {
    baseY[i] = posAttr.getY(i);
  }

  let waterTex = createWaterPatternTexture(getEnvironmentTheme('cove').water);
  const waterTexCache = new Map([['cove', waterTex]]);
  const mat = new THREE.MeshStandardMaterial({
    map: waterTex,
    color: 0xffffff,
    roughness: 0.42,
    metalness: 0.04,
    flatShading: false,
  });

  /** Swap the ocean palette per environment venue (cached — zero leaks). */
  function applyTheme(envId) {
    const theme = getEnvironmentTheme(envId);
    let tex = waterTexCache.get(theme.id);
    if (!tex) {
      tex = createWaterPatternTexture(theme.water);
      waterTexCache.set(theme.id, tex);
    }
    if (mat.map !== tex) {
      waterTex = tex;
      mat.map = tex;
      mat.needsUpdate = true;
    }
    // Slightly calmer, glossier water at night; warmer sheen at sunset
    mat.roughness = theme.night ? 0.34 : 0.42;

    // Gate C fix: shoreline foam hugs the island softly all 360° — gentle
    // white at day, soft pale blue & translucent at starlight night mode
    for (const f of foamRings) {
      f.baseOpacity = theme.night ? 0.2 : 0.42;
      f.mesh.material.color.setHex(theme.night ? 0x8bbbe8 : 0xf4ffff);
    }
  }

  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = -0.85;
  mesh.receiveShadow = true;
  scene.add(mesh);

  const foamRings = [];
  let normalFrame = 0;

  function registerFoamRing(ringMesh, baseScaleX = 1, baseScaleZ = 1, phase = 0, baseOpacity = 0.42) {
    foamRings.push({ mesh: ringMesh, baseScaleX, baseScaleZ, phase, baseOpacity });
  }

  function update(elapsed) {
    // Gentle sunlit ocean swell with real rolling wave normals catching sunlight
    const arr = posAttr.array;
    for (let i = 0; i < posAttr.count; i++) {
      const idx = i * 3;
      const x = arr[idx];
      const z = arr[idx + 2];
      arr[idx + 1] =
        baseY[i] +
        Math.sin(x * 0.095 + elapsed * 1.15) * 0.16 +
        Math.cos(z * 0.085 + elapsed * 0.9) * 0.14;
    }
    posAttr.needsUpdate = true;
    normalFrame = (normalFrame + 1) % 2;
    if (normalFrame === 0) {
      geo.computeVertexNormals();
    }
    waterTex.offset.x = elapsed * 0.015;
    waterTex.offset.y = elapsed * 0.01;

    for (let i = 0; i < foamRings.length; i++) {
      const f = foamRings[i];
      if (!f.mesh.parent) continue;
      const pulse = 1 + Math.sin(elapsed * 2.1 + f.phase) * 0.035;
      f.mesh.scale.set(f.baseScaleX * pulse, 1, f.baseScaleZ * pulse);
      f.mesh.material.opacity = f.baseOpacity + Math.sin(elapsed * 2.1 + f.phase) * 0.08;
    }
  }

  return {
    mesh,
    registerFoamRing,
    applyTheme,
    update,
  };
}

/** Soft radial-faded foam alpha: feathered inner & outer edges, no hard rim. */
function createFoamAlphaTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0.0, 'rgba(255, 255, 255, 0)');
  g.addColorStop(0.7, 'rgba(255, 255, 255, 0)');
  g.addColorStop(0.86, 'rgba(255, 255, 255, 0.85)');
  g.addColorStop(0.926, 'rgba(255, 255, 255, 1)');
  g.addColorStop(0.99, 'rgba(255, 255, 255, 0.3)');
  g.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createShoreFoamRing(radiusX, radiusZ, y = -0.5) {
  // Gate C fix: y = -0.50 sits cleanly above the wave crests (-0.55 max),
  // and the feathered canvas alpha replaces the razor-sharp RingGeometry
  // border that clipped into a grey-white arc behind the island.
  const geo = new THREE.PlaneGeometry(2.12, 2.12);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshBasicMaterial({
    map: createFoamAlphaTexture(),
    color: 0xf4ffff,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  const ring = new THREE.Mesh(geo, mat);
  ring.position.y = y;
  ring.scale.set(radiusX, 1, radiusZ);
  return ring;
}
