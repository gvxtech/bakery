import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { PageId, PAGES } from '../utils/ordering';

interface BackgroundCinemaProps {
  activePage: PageId;
  reducedMotion: boolean;
}

const TOTAL_FRAMES = 240;
const ANCHOR_FRAMES = [
  1, 8, 16, 24, 30, 36, 45, 52, 56, 65, 76, 85, 92, 105, 115, 125, 135, 145, 155,
  165, 175, 185, 196, 205, 218, 230, 240,
];

// function getFramePath(index: number): string {
//   const clamped = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(index)));
//   return `/frames/frame_${String(clamped).padStart(4, '0')}.webp`;
// }
function getFramePath(index: number): string {
  const clamped = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(index)));

  return `${import.meta.env.BASE_URL}frames/frame_${String(clamped).padStart(4, '0')}.webp`;
}

// Pre-allocated vectors for zero-GC Three.js render loop
const _targetCam = new THREE.Vector3();
const _lookAt = new THREE.Vector3(0, 0, -4);

function createSoftParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, 'rgba(255, 248, 226, 1)');
    grad.addColorStop(0.28, 'rgba(214, 193, 138, 0.85)');
    grad.addColorStop(0.65, 'rgba(182, 155, 98, 0.25)');
    grad.addColorStop(1, 'rgba(182, 155, 98, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Full-page continuous background animation active across BOTH the hero page and EVERY inside page:
 * - On Hero ('home'): smoothly sweeps through the entire 240-frame cinema journey (bread -> wheat -> butter -> cheesecakes -> desserts -> savoury -> whole cakes -> finale)
 * - On Every Inside Page: continuously animates smoothly across that page's dedicated scene range
 * - Always layered with real-time Three.js 3D champagne-gold particles, flour mist, and floating wheat
 */
export const BackgroundCinema: React.FC<BackgroundCinemaProps> = ({
  activePage,
  reducedMotion,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const threeMountRef = useRef<HTMLDivElement>(null);
  const framesCacheRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const cacheDirtyRef = useRef<boolean>(false);
  const activePageRef = useRef<PageId>(activePage);
  const smoothProgressRef = useRef<number>(0);
  const canvasSizeRef = useRef<{ w: number; h: number }>({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 720,
  });

  useEffect(() => {
    activePageRef.current = activePage;
    cacheDirtyRef.current = true;
  }, [activePage]);

  // Progressive background frame preloading (first frame & anchors immediately, then all 240 frames)
  useEffect(() => {
    let cancelled = false;
    const cache = framesCacheRef.current;

    const loadFrame = (idx: number): Promise<void> => {
      if (cache.has(idx)) return Promise.resolve();
      return new Promise((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = getFramePath(idx);
        img.onload = () => {
          if (!cancelled) {
            cache.set(idx, img);
            cacheDirtyRef.current = true;
          }
          resolve();
        };
        img.onerror = () => resolve();
      });
    };

    (async () => {
      await loadFrame(1);
      await Promise.all(ANCHOR_FRAMES.map(loadFrame));

      const remaining: number[] = [];
      for (let i = 1; i <= TOTAL_FRAMES; i++) {
        if (!cache.has(i)) remaining.push(i);
      }

      const batchSize = 10;
      for (let i = 0; i < remaining.length; i += batchSize) {
        if (cancelled) break;
        await Promise.all(remaining.slice(i, i + batchSize).map(loadFrame));
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // Zero-reflow ResizeObserver + window resize + Continuous 60fps Sub-Frame Interpolated Canvas Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const updateSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const vw = document.documentElement.clientWidth || window.innerWidth;
      const vh = window.innerHeight;
      const w = Math.max(1, Math.floor(vw * dpr));
      const h = Math.max(1, Math.floor(vh * dpr));
      canvasSizeRef.current = { w, h };
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        cacheDirtyRef.current = true;
      }
    };
    updateSize();

    const ro = new ResizeObserver(updateSize);
    ro.observe(document.documentElement);
    window.addEventListener('resize', updateSize, { passive: true });
    window.addEventListener('orientationchange', updateSize, { passive: true });

    const findNearestLoaded = (
      targetIdx: number
    ): HTMLImageElement | undefined => {
      const cache = framesCacheRef.current;
      const direct = cache.get(targetIdx);
      if (direct && direct.complete && direct.naturalWidth > 0) return direct;
      let bestDist = Infinity;
      let bestImg: HTMLImageElement | undefined;
      for (const [k, candidate] of cache.entries()) {
        if (candidate.complete && candidate.naturalWidth > 0) {
          const dist = Math.abs(k - targetIdx);
          if (dist < bestDist) {
            bestDist = dist;
            bestImg = candidate;
          }
        }
      }
      return bestImg;
    };

    const drawCover = (img: HTMLImageElement, alpha: number) => {
      const { w: targetW, h: targetH } = canvasSizeRef.current;
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = targetW / targetH;
      let drawW = targetW;
      let drawH = targetH;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasRatio > imgRatio) {
        drawW = targetW;
        drawH = targetW / imgRatio;
        offsetY = (targetH - drawH) / 2;
      } else {
        drawH = targetH;
        drawW = targetH * imgRatio;
        offsetX = (targetW - drawW) / 2;
      }

      ctx.globalAlpha = alpha;
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    };

    let rafId = 0;
    let lastTime = performance.now();
    const startTime = lastTime;
    let lastDrawnFrame = -1;

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      const elapsed = (now - startTime) / 1000;
      lastTime = now;

      const page = activePageRef.current;
      let target = 0;

      if (page === 'home') {
        if (reducedMotion) {
          target = 0.03;
        } else {
          // Smooth continuous loop across the full bakery cinema journey without transitions
          const wave = (1 - Math.cos(elapsed * 0.24)) * 0.5;
          target = wave * 0.98;
        }
      } else {
        const meta = PAGES.find((p) => p.id === page) ?? PAGES[1];
        const [minP, maxP] = meta.sceneRange;
        if (reducedMotion) {
          target = (minP + maxP) * 0.5;
        } else {
          const wave = (1 - Math.cos(elapsed * 0.45)) * 0.5;
          target = minP + (maxP - minP) * wave;
        }
      }

      if (reducedMotion) {
        smoothProgressRef.current = target;
      } else {
        const factor = 1 - Math.exp(-7.5 * dt);
        smoothProgressRef.current +=
          (target - smoothProgressRef.current) * factor;
      }

      const exactFrame = 1 + smoothProgressRef.current * (TOTAL_FRAMES - 1);
      const baseIdx = Math.max(1, Math.min(TOTAL_FRAMES, Math.floor(exactFrame)));
      const nextIdx = Math.min(TOTAL_FRAMES, baseIdx + 1);
      const blend = exactFrame - baseIdx;

      const imgA = findNearestLoaded(baseIdx);
      const imgB = nextIdx !== baseIdx ? findNearestLoaded(nextIdx) : undefined;

      if (
        imgA &&
        (cacheDirtyRef.current ||
          Math.abs(exactFrame - lastDrawnFrame) > 0.002 ||
          lastDrawnFrame < 0)
      ) {
        cacheDirtyRef.current = false;
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        drawCover(imgA, 1);
        if (imgB && imgB !== imgA && blend > 0.01) {
          drawCover(imgB, blend);
        }
        ctx.globalAlpha = 1;
        lastDrawnFrame = exactFrame;
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('resize', updateSize);
      window.removeEventListener('orientationchange', updateSize);
    };
  }, [reducedMotion]);

  // Continuous Three.js WebGL 3D Particle & Golden Atmosphere Layer
  useEffect(() => {
    const container = threeMountRef.current;
    if (!container || reducedMotion) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b2118, 0.028);

    const camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / window.innerHeight,
      0.1,
      80
    );
    camera.position.set(0, 0, 8);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const hemiLight = new THREE.HemisphereLight(0xf4ebdd, 0x0b2118, 0.75);
    scene.add(hemiLight);
    const keyLight = new THREE.DirectionalLight(0xffe7b3, 1.45);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const particleTexture = createSoftParticleTexture();

    // Layer 1: Champagne-gold floating motes
    const goldCount = 260;
    const goldPositions = new Float32Array(goldCount * 3);
    const goldSpeeds = new Float32Array(goldCount);
    for (let i = 0; i < goldCount; i++) {
      goldPositions[i * 3] = (Math.random() - 0.5) * 18;
      goldPositions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      goldPositions[i * 3 + 2] = 6 - Math.random() * 34;
      goldSpeeds[i] = 0.25 + Math.random() * 0.65;
    }
    const goldGeo = new THREE.BufferGeometry();
    goldGeo.setAttribute('position', new THREE.BufferAttribute(goldPositions, 3));
    const goldMat = new THREE.PointsMaterial({
      size: 0.17,
      map: particleTexture,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: new THREE.Color(0xd6c18a),
    });
    scene.add(new THREE.Points(goldGeo, goldMat));

    // Layer 2: Fine flour / sugar mist
    const flourCount = 190;
    const flourPositions = new Float32Array(flourCount * 3);
    for (let i = 0; i < flourCount; i++) {
      flourPositions[i * 3] = (Math.random() - 0.5) * 20;
      flourPositions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      flourPositions[i * 3 + 2] = 6 - Math.random() * 34;
    }
    const flourGeo = new THREE.BufferGeometry();
    flourGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(flourPositions, 3)
    );
    const flourMat = new THREE.PointsMaterial({
      size: 0.095,
      map: particleTexture,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      color: new THREE.Color(0xf4ebdd),
    });
    scene.add(new THREE.Points(flourGeo, flourMat));

    // Layer 3: Sculptural golden wheat grains
    const wheatCount = 34;
    const wheatGeo = new THREE.CapsuleGeometry(0.025, 0.08, 4, 8);
    const wheatMat = new THREE.MeshStandardMaterial({
      color: 0xd6c18a,
      metalness: 0.62,
      roughness: 0.28,
      transparent: true,
      opacity: 0.72,
    });
    const wheatMesh = new THREE.InstancedMesh(wheatGeo, wheatMat, wheatCount);
    wheatMesh.frustumCulled = false;

    const dummy = new THREE.Object3D();
    const wheatSeeds = Array.from({ length: wheatCount }, () => ({
      x: (Math.random() - 0.5) * 14,
      y: (Math.random() - 0.5) * 8,
      z: 3 - Math.random() * 28,
      rx: Math.random() * Math.PI,
      ry: Math.random() * Math.PI,
      scale: 0.75 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
    }));
    scene.add(wheatMesh);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 0.8;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 0.5;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      const vw = document.documentElement.clientWidth || window.innerWidth;
      const vh = window.innerHeight;
      camera.aspect = vw / vh;
      camera.updateProjectionMatrix();
      renderer.setSize(vw, vh);
    };
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('orientationchange', onResize, { passive: true });

    let contextLost = false;
    const canvasEl = renderer.domElement;
    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const onContextRestored = () => {
      contextLost = false;
    };
    canvasEl.addEventListener('webglcontextlost', onContextLost);
    canvasEl.addEventListener('webglcontextrestored', onContextRestored);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync
        ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
        : null;
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state =
          sync && gl.getSyncParameter
            ? gl.getSyncParameter(sync, gl.SYNC_STATUS)
            : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync && gl.deleteSync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      if (contextLost) {
        frameId = requestAnimationFrame(tick);
        return;
      }

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const p = smoothProgressRef.current;

      const desiredZ = 8 - p * 22;
      const desiredX = Math.sin(p * Math.PI * 2) * 0.65 + pointerX * 0.45;
      const desiredY = Math.cos(p * Math.PI * 1.5) * 0.28 - pointerY * 0.35;

      _targetCam.set(desiredX, desiredY, desiredZ);
      camera.position.x = THREE.MathUtils.damp(
        camera.position.x,
        _targetCam.x,
        5.5,
        delta
      );
      camera.position.y = THREE.MathUtils.damp(
        camera.position.y,
        _targetCam.y,
        5.5,
        delta
      );
      camera.position.z = THREE.MathUtils.damp(
        camera.position.z,
        _targetCam.z,
        5.5,
        delta
      );

      _lookAt.set(pointerX * 0.25, -pointerY * 0.2, camera.position.z - 8);
      camera.lookAt(_lookAt);

      const gPos = goldGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < goldCount; i++) {
        let y = gPos.getY(i) + delta * 0.16 * goldSpeeds[i];
        if (y > 5.5) y = -5.5;
        gPos.setY(i, y);
      }
      gPos.needsUpdate = true;

      const fPos = flourGeo.attributes.position as THREE.BufferAttribute;
      const flourMultiplier = p > 0.1 && p < 0.28 ? 2.2 : 0.8;
      for (let i = 0; i < flourCount; i++) {
        let y = fPos.getY(i) - delta * 0.22 * flourMultiplier;
        if (y < -6) y = 6;
        fPos.setY(i, y);
      }
      fPos.needsUpdate = true;

      for (let i = 0; i < wheatCount; i++) {
        const s = wheatSeeds[i];
        dummy.position.set(
          s.x + Math.sin(elapsed * 0.4 + s.phase) * 0.18,
          s.y + Math.cos(elapsed * 0.35 + s.phase) * 0.22 - p * 1.2,
          s.z
        );
        dummy.rotation.set(s.rx + elapsed * 0.25, s.ry + elapsed * 0.3, 0.4);
        dummy.scale.setScalar(s.scale);
        dummy.updateMatrix();
        wheatMesh.setMatrixAt(i, dummy.matrix);
      }
      wheatMesh.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
      canvasEl.removeEventListener('webglcontextlost', onContextLost);
      canvasEl.removeEventListener('webglcontextrestored', onContextRestored);
      goldGeo.dispose();
      goldMat.dispose();
      flourGeo.dispose();
      flourMat.dispose();
      wheatGeo.dispose();
      wheatMat.dispose();
      particleTexture.dispose();
      envTex.dispose();
      renderer.dispose();
      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl);
      }
    };
  }, [reducedMotion]);

  const isHome = activePage === 'home';

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#0B2118]"
    >
      {/* Continuous Animated 240-Frame Watermark-Free WebP Cinema Canvas */}
      <canvas ref={canvasRef} className="w-full h-full block" />

      {/* Three.js 3D Particles & Floating Wheat Layer */}
      <div ref={threeMountRef} className="absolute inset-0" />

      {/* Balanced Perimeter Veil so animated food & 3D particles stay vivid on EVERY page */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(11, 33, 24, 0.14) 0%, rgba(11, 33, 24, 0.72) 100%)',
          opacity: isHome ? 0.5 : 0.78,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: isHome
            ? 'linear-gradient(180deg, rgba(11,33,24,0.42) 0%, rgba(11,33,24,0.06) 42%, rgba(11,33,24,0.52) 100%)'
            : 'linear-gradient(180deg, rgba(11,33,24,0.48) 0%, rgba(11,33,24,0.28) 50%, rgba(11,33,24,0.62) 100%)',
        }}
      />
    </div>
  );
};
