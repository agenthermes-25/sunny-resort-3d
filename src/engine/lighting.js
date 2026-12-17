import * as THREE from 'three';
import { getEnvironmentTheme } from './environments.js';

function createSkyDomeTexture(skyStops) {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  for (const [stop, color] of skyStops) grad.addColorStop(stop, color);

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

export function createLighting(scene) {
  const defaultTheme = getEnvironmentTheme('cove');

  scene.background = new THREE.Color(defaultTheme.backgroundColor);
  scene.fog = new THREE.FogExp2(defaultTheme.fogColor, defaultTheme.fogDensity);

  const sunLight = new THREE.DirectionalLight(defaultTheme.sun.color, defaultTheme.sun.intensity);
  sunLight.position.set(...defaultTheme.sun.position);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 2;
  sunLight.shadow.camera.far = 96;
  sunLight.shadow.camera.left = -28;
  sunLight.shadow.camera.right = 28;
  sunLight.shadow.camera.top = 28;
  sunLight.shadow.camera.bottom = -28;
  sunLight.shadow.bias = -0.0004;
  sunLight.shadow.normalBias = 0.03;
  scene.add(sunLight);
  scene.add(sunLight.target);

  const hemiLight = new THREE.HemisphereLight(defaultTheme.hemi.sky, defaultTheme.hemi.ground, defaultTheme.hemi.intensity);
  scene.add(hemiLight);

  const rimLight = new THREE.DirectionalLight(defaultTheme.rim.color, defaultTheme.rim.intensity);
  rimLight.position.set(-14, 10, -18);
  scene.add(rimLight);

  // Soft pastel sky dome (texture swapped per environment theme)
  const skyGeo = new THREE.SphereGeometry(210, 32, 24);
  const skyMat = new THREE.MeshBasicMaterial({
    map: createSkyDomeTexture(defaultTheme.skyStops),
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  });
  const skyDome = new THREE.Mesh(skyGeo, skyMat);
  scene.add(skyDome);

  // Warm sun halo disc + soft radial morning glow in the distance
  const sunDiscGeo = new THREE.CircleGeometry(14, 32);
  const sunDiscMat = new THREE.MeshBasicMaterial({
    color: defaultTheme.sunDisc.color,
    transparent: true,
    opacity: 0.82,
    fog: false,
    depthWrite: false,
  });
  const sunDisc = new THREE.Mesh(sunDiscGeo, sunDiscMat);
  sunDisc.position.set(62, 86, 54);
  sunDisc.lookAt(0, 0, 0);
  scene.add(sunDisc);

  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = 128;
  glowCanvas.height = 128;
  const gctx = glowCanvas.getContext('2d');
  const gGrad = gctx.createRadialGradient(64, 64, 6, 64, 64, 64);
  gGrad.addColorStop(0, 'rgba(255, 248, 214, 0.72)');
  gGrad.addColorStop(0.45, 'rgba(255, 236, 179, 0.25)');
  gGrad.addColorStop(1, 'rgba(255, 236, 179, 0)');
  gctx.fillStyle = gGrad;
  gctx.fillRect(0, 0, 128, 128);
  const glowTex = new THREE.CanvasTexture(glowCanvas);
  glowTex.colorSpace = THREE.SRGBColorSpace;
  const sunGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: glowTex, transparent: true, fog: false, depthWrite: false })
  );
  sunGlow.position.copy(sunDisc.position);
  sunGlow.scale.set(62, 62, 1);
  scene.add(sunGlow);

  // Starlight Pier extras: twinkling stars + glowing pale moon disc
  const starCount = 150;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    // Gate C fix: spread stars across the visible twilight sky band
    // (y = 0.5..14, z = -65..-95) so they read clearly from the court camera
    starPos[i * 3] = (Math.random() - 0.5) * 120;
    starPos[i * 3 + 1] = 0.5 + Math.random() * 13.5;
    starPos[i * 3 + 2] = -65 - Math.random() * 30;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0xfdf6d8,
    size: 2.1,
    sizeAttenuation: false,
    transparent: true,
    opacity: 0.9,
    fog: false,
    depthWrite: false,
  });
  const stars = new THREE.Points(starGeo, starMat);
  stars.visible = false;
  scene.add(stars);

  const moonDisc = new THREE.Mesh(
    new THREE.CircleGeometry(3.6, 32),
    new THREE.MeshBasicMaterial({ color: 0xfff6d6, fog: false, depthWrite: false })
  );
  // Placed right along the visible upper-left horizon ray from the court camera
  moonDisc.position.set(-20, -0.3, -84);
  moonDisc.lookAt(0, 12.6, 22.8);
  moonDisc.visible = false;
  scene.add(moonDisc);

  const moonGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: glowTex, color: 0xfff2cf, transparent: true, opacity: 0.78, fog: false, depthWrite: false })
  );
  moonGlow.position.copy(moonDisc.position);
  moonGlow.scale.set(18, 18, 1);
  moonGlow.visible = false;
  scene.add(moonGlow);

  // Subtle sunlit sea-breeze motes drifting gently across the bay
  const moteCount = 44;
  const motePos = new Float32Array(moteCount * 3);
  const moteSeeds = new Float32Array(moteCount);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = (Math.random() - 0.5) * 42;
    motePos[i * 3 + 1] = 1.4 + Math.random() * 11.5;
    motePos[i * 3 + 2] = (Math.random() - 0.5) * 42;
    moteSeeds[i] = Math.random() * Math.PI * 2;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const moteMat = new THREE.PointsMaterial({
    map: glowTex,
    color: defaultTheme.moteColor,
    size: 0.52,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });
  const breezeMotes = new THREE.Points(moteGeo, moteMat);
  scene.add(breezeMotes);

  // Theme-aware sun offset so setShadowBounds keeps the per-env sun angle
  const sunOffset = new THREE.Vector3(...defaultTheme.sun.position);
  let currentEnvId = 'cove';
  let nightMode = false;

  /** Swap sky gradient, fog, sun/hemi/rim, sun disc, stars & moon for a venue. */
  function applyTheme(envId) {
    const theme = getEnvironmentTheme(envId);
    currentEnvId = theme.id;
    nightMode = theme.night;

    // Sky dome: dispose old gradient texture, build the venue's gradient
    const oldSkyTex = skyMat.map;
    skyMat.map = createSkyDomeTexture(theme.skyStops);
    skyMat.needsUpdate = true;
    if (oldSkyTex) oldSkyTex.dispose();

    scene.background.setHex(theme.backgroundColor);
    scene.fog.color.setHex(theme.fogColor);
    scene.fog.density = theme.fogDensity;

    sunLight.color.setHex(theme.sun.color);
    sunLight.intensity = theme.sun.intensity;
    sunOffset.set(...theme.sun.position);
    sunLight.position.copy(sunOffset);

    hemiLight.color.setHex(theme.hemi.sky);
    hemiLight.groundColor.setHex(theme.hemi.ground);
    hemiLight.intensity = theme.hemi.intensity;

    rimLight.color.setHex(theme.rim.color);
    rimLight.intensity = theme.rim.intensity;

    sunDisc.visible = theme.sunDisc.visible;
    sunGlow.visible = theme.sunDisc.visible;
    sunDiscMat.color.setHex(theme.sunDisc.color);

    stars.visible = nightMode;
    moonDisc.visible = nightMode;
    moonGlow.visible = nightMode;

    moteMat.color.setHex(theme.moteColor);
    moteMat.opacity = nightMode ? 0.4 : 0.55;
  }

  function updateAtmosphere(elapsed) {
    const arr = moteGeo.attributes.position.array;
    for (let i = 0; i < moteCount; i++) {
      const idx = i * 3;
      const seed = moteSeeds[i];
      arr[idx] += Math.sin(elapsed * 0.35 + seed) * 0.008;
      arr[idx + 1] += Math.cos(elapsed * 0.55 + seed * 1.3) * 0.005;
      if (arr[idx] > 22) arr[idx] = -22;
      if (arr[idx] < -22) arr[idx] = 22;
    }
    moteGeo.attributes.position.needsUpdate = true;

    // Twinkling stars + gentle moon glow pulse at Starlight Pier
    if (stars.visible) {
      starMat.opacity = 0.72 + Math.sin(elapsed * 2.3) * 0.18;
      moonGlow.material.opacity = 0.5 + Math.sin(elapsed * 1.4) * 0.08;
    }
    void currentEnvId;
  }

  function setShadowBounds(targetPos, radius = 26) {
    sunLight.target.position.copy(targetPos);
    sunLight.position.set(
      targetPos.x + sunOffset.x,
      targetPos.y + sunOffset.y,
      targetPos.z + sunOffset.z
    );
    sunLight.shadow.camera.left = -radius;
    sunLight.shadow.camera.right = radius;
    sunLight.shadow.camera.top = radius;
    sunLight.shadow.camera.bottom = -radius;
    sunLight.shadow.camera.updateProjectionMatrix();
  }

  return {
    sunLight,
    hemiLight,
    rimLight,
    skyDome,
    stars,
    moonDisc,
    applyTheme,
    setShadowBounds,
    updateAtmosphere,
  };
}