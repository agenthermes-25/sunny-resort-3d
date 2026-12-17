import * as THREE from 'three';

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function createCameraRig(aspect) {
  const camera = new THREE.PerspectiveCamera(38, aspect, 0.5, 420);

  const currentPos = new THREE.Vector3(0, 18, 34);
  const currentLook = new THREE.Vector3(0, 1, 0);
  const targetPos = currentPos.clone();
  const targetLook = currentLook.clone();

  const velPos = new THREE.Vector3();
  const velLook = new THREE.Vector3();

  // Swoop transition state
  let swoop = null;

  // Screen punch state
  let punchStrength = 0;
  let punchTime = 0;

  // 2 gentle Sunny Court presets (cycleable via D-Pad Up/Down)
  const courtPresets = [
    {
      name: 'Classic Cozy',
      offset: new THREE.Vector3(0, 12.6, 22.8),
      lookOffset: new THREE.Vector3(0, 1.0, -1.6),
      followX: 0.34,
      followZ: 0.14,
    },
    {
      name: 'Wide Diorama',
      offset: new THREE.Vector3(0, 15.8, 27.6),
      lookOffset: new THREE.Vector3(0, 0.8, -1.1),
      followX: 0.22,
      followZ: 0.08,
    },
  ];
  let courtPresetIndex = 0;

  function snapTo(pos, look) {
    swoop = null;
    currentPos.copy(pos);
    currentLook.copy(look);
    targetPos.copy(pos);
    targetLook.copy(look);
    velPos.set(0, 0, 0);
    velLook.set(0, 0, 0);
    camera.position.copy(currentPos);
    camera.lookAt(currentLook);
  }

  function setTarget(pos, look) {
    targetPos.copy(pos);
    targetLook.copy(look);
  }

  function swoopTo(endPos, endLook, duration = 0.85, onComplete = null) {
    swoop = {
      startPos: currentPos.clone(),
      startLook: currentLook.clone(),
      endPos: endPos.clone(),
      endLook: endLook.clone(),
      elapsed: 0,
      duration,
      onComplete,
    };
    velPos.set(0, 0, 0);
    velLook.set(0, 0, 0);
  }

  function punch(amount = 0.24) {
    punchStrength = Math.max(punchStrength, amount);
    punchTime = 0;
  }

  function cycleCourtPreset(delta = 1) {
    courtPresetIndex = (courtPresetIndex + delta + courtPresets.length) % courtPresets.length;
    return courtPresets[courtPresetIndex];
  }

  function getCourtPreset() {
    return courtPresets[courtPresetIndex];
  }

  function dampSpring(current, target, velocity, stiffness, dt) {
    // Critically damped spring step
    const omega = stiffness;
    const x = current.clone().sub(target);
    const temp = velocity.clone().addScaledVector(x, omega).multiplyScalar(dt);
    const exp = Math.exp(-omega * dt);
    velocity.sub(temp.clone().multiplyScalar(omega)).multiplyScalar(exp);
    current.copy(target).add(x.add(temp).multiplyScalar(exp));
  }

  function update(dt) {
    if (swoop) {
      swoop.elapsed += dt;
      const t = Math.min(1, swoop.elapsed / swoop.duration);
      const e = easeInOutCubic(t);
      currentPos.lerpVectors(swoop.startPos, swoop.endPos, e);
      // Slight celebratory arc lift mid-swoop
      currentPos.y += Math.sin(t * Math.PI) * 2.2;
      currentLook.lerpVectors(swoop.startLook, swoop.endLook, e);
      targetPos.copy(swoop.endPos);
      targetLook.copy(swoop.endLook);

      if (t >= 1) {
        const cb = swoop.onComplete;
        swoop = null;
        if (cb) cb();
      }
    } else {
      dampSpring(currentPos, targetPos, velPos, 6.2, dt);
      dampSpring(currentLook, targetLook, velLook, 7.5, dt);
    }

    camera.position.copy(currentPos);

    if (punchStrength > 0.002) {
      punchTime += dt * 44;
      const shakeX = Math.sin(punchTime * 1.7) * punchStrength * 0.42;
      const shakeY = Math.cos(punchTime * 2.3) * punchStrength * 0.35;
      camera.position.x += shakeX;
      camera.position.y += shakeY;
      punchStrength *= Math.exp(-15 * dt);
    } else {
      punchStrength = 0;
    }

    camera.lookAt(currentLook);
  }

  return {
    camera,
    snapTo,
    setTarget,
    swoopTo,
    punch,
    cycleCourtPreset,
    getCourtPreset,
    isSwooping: () => Boolean(swoop),
    update,
  };
}
