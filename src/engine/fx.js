import * as THREE from 'three';

const CONFETTI_COLORS = [0xffd166, 0x5bb8e8, 0xf5826f, 0x74d680, 0xc3a6ff, 0xffffff];

export function createFXSystem(scene, camera, calloutContainer) {
  const particleGroup = new THREE.Group();
  scene.add(particleGroup);

  const particles = [];
  const boxGeo = new THREE.BoxGeometry(0.14, 0.08, 0.04);
  const sphereGeo = new THREE.SphereGeometry(0.09, 8, 8);
  const starGeo = new THREE.OctahedronGeometry(0.1, 0);

  let hitStopRemaining = 0;

  // --- Milestone B: 60 FPS-safe particle budget + transient VFX meshes ---
  const MAX_PARTICLES = 280;
  const transientMeshes = []; // { mesh, life, maxLife, kind }

  function budgetLeft(count) {
    return Math.max(0, Math.min(count, MAX_PARTICLES - particles.length));
  }

  /** Warm-gold radial glow texture shared by flame wisps & bulb halos. */
  const flameGlowCanvas = document.createElement('canvas');
  flameGlowCanvas.width = 64;
  flameGlowCanvas.height = 64;
  {
    const fctx = flameGlowCanvas.getContext('2d');
    const fg = fctx.createRadialGradient(32, 32, 2, 32, 32, 32);
    fg.addColorStop(0, 'rgba(255, 236, 170, 0.95)');
    fg.addColorStop(0.4, 'rgba(255, 150, 60, 0.5)');
    fg.addColorStop(1, 'rgba(255, 80, 30, 0)');
    fctx.fillStyle = fg;
    fctx.fillRect(0, 0, 64, 64);
  }
  const flameGlowTex = new THREE.CanvasTexture(flameGlowCanvas);
  flameGlowTex.colorSpace = THREE.SRGBColorSpace;

  const FLAME_COLORS = [0xff6b2b, 0xff3b1f, 0xffd93d];

  /** Continuous fiery flame & rising ember particles along a moving ball path. */
  function spawnFlameTrail(pos, intensity = 1) {
    const n = budgetLeft(2 + Math.round(intensity * 2));
    for (let i = 0; i < n; i++) {
      const col = FLAME_COLORS[(Math.random() * FLAME_COLORS.length) | 0];
      const mat = new THREE.SpriteMaterial({
        map: flameGlowTex,
        color: col,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.position.copy(pos);
      sprite.position.x += (Math.random() - 0.5) * 0.16;
      sprite.position.y += (Math.random() - 0.5) * 0.16;
      sprite.position.z += (Math.random() - 0.5) * 0.16;
      const scale = (0.3 + Math.random() * 0.34) * (0.7 + intensity * 0.5);
      sprite.scale.setScalar(scale);
      particleGroup.add(sprite);
      particles.push({
        mesh: sprite,
        vel: new THREE.Vector3((Math.random() - 0.5) * 0.9, 1.1 + Math.random() * 1.6, (Math.random() - 0.5) * 0.9),
        rotVel: new THREE.Vector3(0, 0, 0),
        gravity: 1.6, // embers rise!
        drag: 2.4,
        life: 0,
        maxLife: 0.34 + Math.random() * 0.3,
        baseScale: scale,
        style: 'flame',
      });
    }
  }

  /** Soft mint-lavender feather/sparkle puff for the Feather Drop Shot. */
  function spawnFeatherPuff(pos) {
    const n = budgetLeft(9);
    for (let i = 0; i < n; i++) {
      const col = i % 2 === 0 ? 0xb8f5df : 0xd8ccff;
      const mat = new THREE.MeshStandardMaterial({
        color: col,
        roughness: 0.9,
        metalness: 0,
        transparent: true,
        opacity: 0.85,
      });
      const mesh = new THREE.Mesh(boxGeo, mat);
      mesh.position.copy(pos);
      const angle = (Math.PI * 2 * i) / Math.max(1, n) + Math.random() * 0.6;
      const speed = 0.7 + Math.random() * 1.1;
      const scale = 0.8 + Math.random() * 0.8;
      mesh.scale.setScalar(scale);
      particleGroup.add(mesh);
      particles.push({
        mesh,
        vel: new THREE.Vector3(Math.cos(angle) * speed, 0.5 + Math.random() * 0.9, Math.sin(angle) * speed),
        rotVel: new THREE.Vector3((Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4),
        gravity: -0.55,
        drag: 2.2,
        life: 0,
        maxLife: 0.8 + Math.random() * 0.4,
        baseScale: scale,
        style: 'feather',
      });
    }
  }

  /** Spiraling cyan-white wind ring for the Tornado Super Slice. */
  function spawnWindRing(pos) {
    const n = budgetLeft(10);
    for (let i = 0; i < n; i++) {
      const mat = new THREE.SpriteMaterial({
        map: flameGlowTex,
        color: i % 3 === 0 ? 0xffffff : 0x9be8ff,
        transparent: true,
        opacity: 0.8,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const sprite = new THREE.Sprite(mat);
      const angle = (Math.PI * 2 * i) / Math.max(1, n);
      sprite.position.copy(pos);
      sprite.position.x += Math.cos(angle) * 0.42;
      sprite.position.z += Math.sin(angle) * 0.42;
      const scale = 0.26 + Math.random() * 0.2;
      sprite.scale.setScalar(scale);
      particleGroup.add(sprite);
      particles.push({
        mesh: sprite,
        vel: new THREE.Vector3(Math.cos(angle) * 1.7, 0.35, Math.sin(angle) * 1.7),
        rotVel: new THREE.Vector3(0, 0, 0),
        gravity: 0.2,
        drag: 1.6,
        life: 0,
        maxLife: 0.4 + Math.random() * 0.22,
        baseScale: scale,
        style: 'wind',
      });
    }
  }

  /** 3D curved glowing crescent swing-arc smear around the player (fades in 0.18s). */
  function spawnSwingArc(origin, colorHex = 0xffe866, radius = 1.15) {
    const geo = new THREE.RingGeometry(radius * 0.72, radius, 26, 1, -0.4, 2.4);
    const mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(origin);
    // Face the broadcast camera roughly (billboard-ish tilt toward +Z / up)
    mesh.rotation.set(-0.5, Math.random() * 0.4 - 0.2, Math.PI * 0.25);
    scene.add(mesh);
    transientMeshes.push({ mesh, life: 0, maxLife: 0.18, kind: 'arc' });
  }

  /** Fiery scorch ring stamped on the court where a Meteor Fire Smash bounces. */
  function spawnScorchRing(pos, colorHex = 0xff6b2b) {
    const geo = new THREE.RingGeometry(0.3, 0.62, 30);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.8,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(pos.x, pos.y - 0.16, pos.z);
    scene.add(mesh);
    transientMeshes.push({ mesh, life: 0, maxLife: 0.55, kind: 'scorch' });
  }

  function spawnBurst(origin, colorHex = 0xffd166, count = 14, style = 'sparkle') {
    const allowed = budgetLeft(count);
    for (let i = 0; i < allowed; i++) {
      const geo =
        style === 'confetti' ? boxGeo : style === 'dust' || style === 'puff' ? sphereGeo : starGeo;
      const col =
        style === 'confetti'
          ? CONFETTI_COLORS[i % CONFETTI_COLORS.length]
          : style === 'dust'
            ? 0xf7e8c8
            : style === 'puff'
              ? 0xf4fbff
              : colorHex;

      const mat = new THREE.MeshStandardMaterial({
        color: col,
        roughness: 0.72,
        metalness: 0.0,
        transparent: true,
        opacity: 0.95,
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(origin);

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const speed =
        style === 'confetti'
          ? 2.8 + Math.random() * 4.2
          : style === 'dust'
            ? 1.1 + Math.random() * 1.9
            : style === 'puff'
              ? 1.4 + Math.random() * 2.2
              : 2.0 + Math.random() * 3.4;

      const upSpeed =
        style === 'confetti'
          ? 4.2 + Math.random() * 3.4
          : style === 'dust'
            ? 0.6 + Math.random() * 1.1
            : style === 'puff'
              ? 1.8 + Math.random() * 1.8
              : 1.6 + Math.random() * 2.6;

      const scale =
        style === 'dust' || style === 'puff' ? 1.1 + Math.random() * 1.1 : 0.7 + Math.random() * 0.85;
      mesh.scale.setScalar(scale);

      particleGroup.add(mesh);

      particles.push({
        mesh,
        vel: new THREE.Vector3(Math.cos(angle) * speed, upSpeed, Math.sin(angle) * speed),
        rotVel: new THREE.Vector3(
          (Math.random() - 0.5) * 9,
          (Math.random() - 0.5) * 9,
          (Math.random() - 0.5) * 9
        ),
        gravity: style === 'puff' ? -1.8 : style === 'dust' ? -3.2 : -9.8,
        drag: style === 'confetti' ? 2.4 : 1.8,
        life: 0,
        maxLife:
          style === 'confetti'
            ? 0.95 + Math.random() * 0.5
            : style === 'dust'
              ? 0.42 + Math.random() * 0.22
              : 0.55 + Math.random() * 0.25,
        baseScale: scale,
        style,
      });
    }
  }

  function createRibbonTrail(maxPoints = 22) {
    const positions = new Float32Array(maxPoints * 2 * 3);
    const colors = new Float32Array(maxPoints * 2 * 3);
    const indices = [];

    for (let i = 0; i < maxPoints - 1; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setIndex(indices);

    const mat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.frustumCulled = false;
    scene.add(mesh);

    const points = [];
    const trailColor = new THREE.Color(0xfff176);
    const tempDir = new THREE.Vector3();
    const tempRight = new THREE.Vector3();
    const upAxis = new THREE.Vector3(0, 1, 0);

    function reset(pos) {
      points.length = 0;
      if (pos) {
        for (let i = 0; i < maxPoints; i++) {
          points.push(pos.clone());
        }
      }
      mesh.visible = false;
    }

    function setColor(hex) {
      trailColor.setHex(hex);
    }

    function push(pos, width = 0.22) {
      if (points.length === 0) {
        for (let i = 0; i < maxPoints; i++) {
          points.push(pos.clone());
        }
      } else {
        points.unshift(pos.clone());
        if (points.length > maxPoints) points.pop();
      }

      mesh.visible = true;
      const posArr = geo.attributes.position.array;
      const colArr = geo.attributes.color.array;

      for (let i = 0; i < maxPoints; i++) {
        const p = points[i];
        const prev = points[Math.max(0, i - 1)];
        const next = points[Math.min(maxPoints - 1, i + 1)];
        tempDir.subVectors(prev, next);
        if (tempDir.lengthSq() < 0.00001) {
          tempRight.set(1, 0, 0);
        } else {
          tempDir.normalize();
          tempRight.crossVectors(tempDir, upAxis);
          if (tempRight.lengthSq() < 0.0001) tempRight.set(1, 0, 0);
          else tempRight.normalize();
        }

        const t = 1 - i / (maxPoints - 1);
        const halfW = width * 0.5 * t;

        const idx = i * 6;
        posArr[idx] = p.x - tempRight.x * halfW;
        posArr[idx + 1] = p.y - tempRight.y * halfW;
        posArr[idx + 2] = p.z - tempRight.z * halfW;

        posArr[idx + 3] = p.x + tempRight.x * halfW;
        posArr[idx + 4] = p.y + tempRight.y * halfW;
        posArr[idx + 5] = p.z + tempRight.z * halfW;

        // Brighten near head, fade softly along tail
        const lum = 0.65 + 0.35 * t;
        colArr[idx] = Math.min(1, trailColor.r * lum);
        colArr[idx + 1] = Math.min(1, trailColor.g * lum);
        colArr[idx + 2] = Math.min(1, trailColor.b * lum);

        colArr[idx + 3] = Math.min(1, trailColor.r * lum);
        colArr[idx + 4] = Math.min(1, trailColor.g * lum);
        colArr[idx + 5] = Math.min(1, trailColor.b * lum);
      }

      geo.attributes.position.needsUpdate = true;
      geo.attributes.color.needsUpdate = true;
    }

    function dispose() {
      scene.remove(mesh);
      geo.dispose();
      mat.dispose();
    }

    return { mesh, reset, setColor, push, dispose };
  }

  const projVec = new THREE.Vector3();

  function spawnCallout(worldPos, text, tone = 'good') {
    if (!calloutContainer) return;
    projVec.copy(worldPos);
    projVec.project(camera);

    // Clamp safely inside viewport so callouts never clip offscreen
    const x = Math.min(window.innerWidth - 90, Math.max(90, (projVec.x * 0.5 + 0.5) * window.innerWidth));
    const y = Math.min(
      window.innerHeight - 90,
      Math.max(84, (-projVec.y * 0.5 + 0.5) * window.innerHeight)
    );

    const el = document.createElement('div');
    el.className = `fx-callout tone-${tone}`;
    el.textContent = text;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    calloutContainer.appendChild(el);

    window.setTimeout(() => {
      el.remove();
    }, 980);
  }

  function triggerHitStop(seconds = 0.035) {
    hitStopRemaining = Math.max(hitStopRemaining, seconds);
  }

  function consumeHitStop(dt) {
    if (hitStopRemaining > 0) {
      hitStopRemaining = Math.max(0, hitStopRemaining - dt);
      return true;
    }
    return false;
  }

  function update(dt) {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        particleGroup.remove(p.mesh);
        p.mesh.material.dispose();
        particles.splice(i, 1);
        continue;
      }

      const ratio = p.life / p.maxLife;
      p.vel.y += p.gravity * dt;
      p.vel.multiplyScalar(Math.exp(-p.drag * dt));
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.rotation.x += p.rotVel.x * dt;
      p.mesh.rotation.y += p.rotVel.y * dt;
      p.mesh.rotation.z += p.rotVel.z * dt;

      if (p.style === 'dust' || p.style === 'puff' || p.style === 'feather' || p.style === 'wind') {
        p.mesh.scale.setScalar(p.baseScale * (1 + ratio * 0.85));
      } else {
        p.mesh.scale.setScalar(p.baseScale * (1 - ratio * 0.72));
      }
      p.mesh.material.opacity = Math.max(0, 1 - ratio * ratio);
    }

    // Transient VFX meshes (swing-arc smears, scorch rings) fade & dispose
    for (let i = transientMeshes.length - 1; i >= 0; i--) {
      const t = transientMeshes[i];
      t.life += dt;
      const ratio = Math.min(1, t.life / t.maxLife);
      t.mesh.material.opacity = (t.kind === 'arc' ? 0.65 : 0.8) * (1 - ratio);
      if (t.kind === 'scorch') t.mesh.scale.setScalar(1 + ratio * 1.4);
      if (ratio >= 1) {
        t.mesh.parent?.remove(t.mesh);
        t.mesh.geometry.dispose();
        t.mesh.material.dispose();
        transientMeshes.splice(i, 1);
      }
    }
  }

  function clear() {
    for (const p of particles) {
      particleGroup.remove(p.mesh);
      p.mesh.material.dispose();
    }
    particles.length = 0;
    for (const t of transientMeshes) {
      t.mesh.parent?.remove(t.mesh);
      t.mesh.geometry.dispose();
      t.mesh.material.dispose();
    }
    transientMeshes.length = 0;
    if (calloutContainer) calloutContainer.replaceChildren();
  }

  return {
    spawnBurst,
    spawnFlameTrail,
    spawnFeatherPuff,
    spawnWindRing,
    spawnSwingArc,
    spawnScorchRing,
    createRibbonTrail,
    spawnCallout,
    triggerHitStop,
    consumeHitStop,
    update,
    clear,
  };
}
