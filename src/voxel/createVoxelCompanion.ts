import * as THREE from 'three';
import { buildArchivistModel } from './buildArchivistModel';

export interface VoxelCompanionController {
  poke: (clientX: number) => { action: 'hi' | 'walk'; targetWorldX: number; targetScreenX: number };
  hello: () => void;
  setPixelSize: (pixelSize: number) => void;
  dispose: () => void;
}

export interface VoxelCompanionOptions {
  container: HTMLElement;
  pixelSize: number;
  reducedMotion: boolean;
  onScreenX: (screenX: number) => void;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

const CANVAS_HEIGHT_PX = 76;
const ORTHO_TOP = 24;
const ORTHO_BOTTOM = -14;

/**
 * Creates a low-resolution, pixelated 3D Three.js voxel companion stage.
 * - Autonomous wandering across the landscape
 * - Independent eye and head cursor tracking
 * - Smooth turning, quantized step bobbing, and limb swing
 * - Click-to-walk and click-to-greet (wave + jump)
 * - 30fps throttled loop, IntersectionObserver & visibility pause, reduced-motion safe
 */
export function createVoxelCompanion({
  container,
  pixelSize: initialPixelSize,
  reducedMotion,
  onScreenX,
}: VoxelCompanionOptions): VoxelCompanionController {
  let pixelSize = initialPixelSize;
  let internalWidth = 180;
  let halfWorldWidth = 45;

  const renderer = new THREE.WebGLRenderer({
    antialias: false,
    alpha: true,
    powerPreference: 'low-power',
  });
  renderer.setPixelRatio(1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const canvas = renderer.domElement;
  canvas.style.imageRendering = 'pixelated';
  canvas.style.display = 'block';
  canvas.style.margin = '0 auto';
  container.appendChild(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(
    -halfWorldWidth,
    halfWorldWidth,
    ORTHO_TOP,
    ORTHO_BOTTOM,
    0.1,
    200,
  );
  camera.position.set(0, 18, 60);
  camera.lookAt(0, 11, 0);

  // Editorial studio lighting
  const hemiLight = new THREE.HemisphereLight('#f2f6fa', '#5c7285', 1.45);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight('#fff8ed', 1.65);
  keyLight.position.set(-20, 32, 28);
  scene.add(keyLight);

  // Character rig
  const rig = buildArchivistModel();
  rig.root.rotation.y = -0.34;
  scene.add(rig.root);

  // Ground contact shadow
  const shadowMat = new THREE.MeshBasicMaterial({
    color: '#1d3b53',
    transparent: true,
    opacity: 0.2,
  });
  const shadowMesh = new THREE.Mesh(new THREE.CircleGeometry(5.2, 20), shadowMat);
  shadowMesh.rotation.x = -Math.PI / 2;
  shadowMesh.scale.set(1.25, 0.78, 1);
  shadowMesh.position.y = 0.04;
  scene.add(shadowMesh);

  // Subtle theme synchronization
  const syncTheme = () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    rig.applyTheme(isDark);
    shadowMat.color.set(isDark ? '#06080a' : '#1d3b53');
    shadowMat.opacity = isDark ? 0.42 : 0.18;
    hemiLight.color.set(isDark ? '#c6d8ea' : '#f2f6fa');
    hemiLight.groundColor.set(isDark ? '#24303c' : '#5c7285');
  };
  syncTheme();

  const themeObserver = new MutationObserver(() => {
    syncTheme();
    renderer.render(scene, camera);
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });

  // Simulation state
  let disposed = false;
  let rafId = 0;
  let lastFrameMs = 0;
  let isInView = true;

  const pointerNorm = { x: 0, y: 0 };
  let targetX = 0;
  let isWalking = false;
  let walkPhase = 0;
  let nextWanderAt = 2.4;
  let waveStart = -1;
  let jumpStart = -1;
  let blinkUntil = -1;
  let nextBlinkAt = 2.2;

  const clock = new THREE.Timer();
  clock.connect(document);

  const getHorizontalBound = () => Math.max(6, halfWorldWidth - 8);

  const getCharacterScreenX = () => {
    const canvasLeftOffset = (container.clientWidth - internalWidth * pixelSize) / 2;
    return canvasLeftOffset + (rig.root.position.x + halfWorldWidth) * 2 * pixelSize;
  };

  const worldXToScreenX = (wx: number) => {
    const canvasLeftOffset = (container.clientWidth - internalWidth * pixelSize) / 2;
    return canvasLeftOffset + (wx + halfWorldWidth) * 2 * pixelSize;
  };

  const resize = () => {
    const containerWidth = container.clientWidth || 640;
    internalWidth = Math.max(72, Math.floor(containerWidth / pixelSize));
    // Maintain square orthographic world aspect ratio:
    // internalHeight = 76, worldHeight = ORTHO_TOP - ORTHO_BOTTOM = 38 => 2 px per world unit.
    halfWorldWidth = internalWidth / 4;

    renderer.setSize(internalWidth, CANVAS_HEIGHT_PX, false);
    canvas.style.width = `${internalWidth * pixelSize}px`;
    canvas.style.height = `${CANVAS_HEIGHT_PX * pixelSize}px`;
    container.style.height = `${CANVAS_HEIGHT_PX * pixelSize}px`;

    camera.left = -halfWorldWidth;
    camera.right = halfWorldWidth;
    camera.updateProjectionMatrix();

    const bound = getHorizontalBound();
    rig.root.position.x = clamp(rig.root.position.x, -bound, bound);
    targetX = clamp(targetX, -bound, bound);
    shadowMesh.position.x = rig.root.position.x;

    onScreenX(getCharacterScreenX());
    renderer.render(scene, camera);
  };

  // Start character slightly right-of-center on wide viewports for balanced hero composition
  const initWidth = container.clientWidth || 640;
  internalWidth = Math.max(72, Math.floor(initWidth / pixelSize));
  halfWorldWidth = internalWidth / 4;
  rig.root.position.x = halfWorldWidth > 55 ? halfWorldWidth * 0.34 : 0;
  targetX = rig.root.position.x;
  resize();

  const handlePointerMove = (event: PointerEvent) => {
    if (reducedMotion) return;
    const rect = container.getBoundingClientRect();
    const headScreenX = rect.left + getCharacterScreenX();
    const headScreenY = rect.top + rect.height * 0.32;

    pointerNorm.x = clamp((event.clientX - headScreenX) / (window.innerWidth * 0.45), -1, 1);
    pointerNorm.y = clamp((event.clientY - headScreenY) / (window.innerHeight * 0.45), -1, 1);
  };
  window.addEventListener('pointermove', handlePointerMove, { passive: true });

  const intersectionObserver = new IntersectionObserver(([entry]) => {
    isInView = Boolean(entry?.isIntersecting);
    if (isInView && !reducedMotion) {
      startLoop();
    }
  });
  intersectionObserver.observe(container);

  const resizeObserver = new ResizeObserver(() => resize());
  resizeObserver.observe(container);

  const stepSimulation = (dt: number, elapsed: number) => {
    const bound = getHorizontalBound();

    // 1. Trigger autonomous wandering when idle
    if (!isWalking && elapsed > nextWanderAt && waveStart < 0) {
      let nextTarget = -bound + Math.random() * (bound * 2);
      if (Math.abs(nextTarget - rig.root.position.x) < 12) {
        nextTarget = rig.root.position.x > 0 ? rig.root.position.x - 16 : rig.root.position.x + 16;
      }
      targetX = clamp(nextTarget, -bound, bound);
      isWalking = true;
    }

    // 2. Walk movement & arrival
    if (isWalking) {
      const dx = targetX - rig.root.position.x;
      const step = Math.sign(dx) * Math.min(Math.abs(dx), 8.5 * dt);
      rig.root.position.x += step;
      if (Math.abs(dx) < 0.08) {
        rig.root.position.x = targetX;
        isWalking = false;
        nextWanderAt = elapsed + 2.8 + Math.random() * 3.6;
      }
    }

    // 3. Smooth directional turning
    const targetYaw = isWalking ? 1.18 * Math.sign(targetX - rig.root.position.x) : -0.34;
    rig.root.rotation.y += (targetYaw - rig.root.rotation.y) * Math.min(1, 10 * dt);

    // 4. Limb swing & idle breathing
    if (isWalking) {
      walkPhase += 11.2 * dt;
      const swing = Math.sin(walkPhase);
      rig.legL.rotation.x = 0.62 * swing;
      rig.legR.rotation.x = -0.62 * swing;
      rig.armL.rotation.x = -0.52 * swing;
      if (waveStart < 0) {
        rig.armR.rotation.x = 0.52 * swing;
      }
    } else {
      walkPhase = 0;
      rig.legL.rotation.x += (0 - rig.legL.rotation.x) * 0.28;
      rig.legR.rotation.x += (0 - rig.legR.rotation.x) * 0.28;
      rig.armL.rotation.x = 0.06 * Math.sin(1.4 * elapsed);
      if (waveStart < 0) {
        rig.armR.rotation.x = -0.06 * Math.sin(1.4 * elapsed);
      }
    }

    // 5. Quantized pixel-art vertical hop / breath
    const hop = isWalking
      ? Math.abs(Math.sin(walkPhase)) > 0.72
        ? 0.45
        : 0
      : Math.sin(2.1 * elapsed) > 0.65
        ? 0.35
        : 0;

    rig.body.position.y = rig.baseY.body + hop;
    rig.head.position.y = rig.baseY.head + hop;
    rig.armL.position.y = rig.baseY.armL + hop;
    rig.armR.position.y = rig.baseY.armR + hop;
    rig.legL.position.y = rig.baseY.legL + hop * 0.45;
    rig.legR.position.y = rig.baseY.legR + hop * 0.45;

    // 6. Independent head rotation + faster sub-voxel eye tracking
    const targetHeadYaw = isWalking ? 0 : pointerNorm.x * 0.62;
    const targetHeadPitch = isWalking ? 0 : pointerNorm.y * 0.26;
    rig.head.rotation.y += (targetHeadYaw - rig.head.rotation.y) * 0.14;
    rig.head.rotation.x += (targetHeadPitch - rig.head.rotation.x) * 0.14;

    const targetEyeX = isWalking ? 0 : pointerNorm.x * 0.38;
    const targetEyeY = isWalking ? 3.45 : 3.45 - pointerNorm.y * 0.22;
    rig.eyes.position.x += (targetEyeX - rig.eyes.position.x) * 0.32;
    rig.eyes.position.y += (targetEyeY - rig.eyes.position.y) * 0.32;

    // 7. Natural random blinking
    if (elapsed > nextBlinkAt) {
      blinkUntil = elapsed + 0.11;
      nextBlinkAt = elapsed + 2.4 + Math.random() * 3.2;
    }
    rig.eyes.scale.y = elapsed < blinkUntil ? 0.12 : 1;

    // 8. Greeting wave animation
    if (waveStart >= 0) {
      const waveElapsed = elapsed - waveStart;
      if (waveElapsed > 1.85) {
        waveStart = -1;
        rig.armR.rotation.z = 0;
      } else {
        const envelope = Math.min(1, waveElapsed / 0.22) * Math.min(1, (1.85 - waveElapsed) / 0.22);
        rig.armR.rotation.z = envelope * (2.65 + 0.32 * Math.sin(14 * waveElapsed));
        rig.armR.rotation.x = 0;
      }
    }

    // 9. Quantized jump arc
    if (jumpStart >= 0) {
      const jumpProgress = (elapsed - jumpStart) / 0.46;
      if (jumpProgress >= 1) {
        jumpStart = -1;
        rig.root.position.y = 0;
      } else {
        rig.root.position.y = Math.round(6 * Math.sin(jumpProgress * Math.PI)) / 2;
      }
    }

    // 10. Sync contact shadow and screen bubble coordinate
    shadowMesh.position.x = rig.root.position.x;
    shadowMesh.scale.set(
      1.25 - 0.06 * rig.root.position.y,
      0.78 - 0.04 * rig.root.position.y,
      1,
    );
    onScreenX(getCharacterScreenX());
  };

  function startLoop() {
    cancelAnimationFrame(rafId);
    const tick = (nowMs: number) => {
      if (!isInView || document.hidden || disposed || reducedMotion) return;
      rafId = requestAnimationFrame(tick);

      // Throttle to ~30 fps for crisp retro cadence and low GPU load
      if (nowMs - lastFrameMs < 1000 / 30 - 2) return;
      lastFrameMs = nowMs;

      clock.update(nowMs);
      stepSimulation(Math.min(0.1, clock.getDelta()), clock.getElapsed());
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(tick);
  }

  if (!reducedMotion) {
    startLoop();
  } else {
    renderer.render(scene, camera);
  }

  const handleVisibilityChange = () => {
    if (!document.hidden && isInView && !reducedMotion && !disposed) {
      startLoop();
    }
  };
  document.addEventListener('visibilitychange', handleVisibilityChange);

  const triggerHello = () => {
    const elapsed = clock.getElapsed();
    isWalking = false;
    nextWanderAt = elapsed + 4.2;
    waveStart = elapsed;
    if (jumpStart < 0) {
      jumpStart = elapsed;
    }
  };

  return {
    poke(clientX: number) {
      const rect = container.getBoundingClientRect();
      const canvasOffset = (rect.width - internalWidth * pixelSize) / 2;
      const clickWorldX = (clientX - rect.left - canvasOffset) / (2 * pixelSize) - halfWorldWidth;

      if (Math.abs(clickWorldX - rig.root.position.x) < 6.5 || reducedMotion) {
        triggerHello();
        return {
          action: 'hi',
          targetWorldX: rig.root.position.x,
          targetScreenX: getCharacterScreenX(),
        };
      }

      const bound = getHorizontalBound();
      targetX = clamp(clickWorldX, -bound, bound);
      isWalking = true;
      return {
        action: 'walk',
        targetWorldX: targetX,
        targetScreenX: worldXToScreenX(targetX),
      };
    },

    hello: triggerHello,

    setPixelSize(nextPixelSize: number) {
      if (pixelSize === nextPixelSize) return;
      pixelSize = nextPixelSize;
      resize();
    },

    dispose() {
      disposed = true;
      cancelAnimationFrame(rafId);
      clock.dispose();
      themeObserver.disconnect();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('visibilitychange', handleVisibilityChange);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });

      renderer.dispose();
      canvas.remove();
    },
  };
}
