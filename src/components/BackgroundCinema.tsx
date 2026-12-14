import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import bakeryCinemaVideo from '../assets/bakery_cinema.mp4';
import breadHeroPoster from '../assets/stills/bread_hero.webp';
import { PageId, PAGES } from '../utils/ordering';

interface BackgroundCinemaProps {
  activePage: PageId;
  reducedMotion: boolean;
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
 * - Uses the single Vite-bundled watermark-free H.264 MP4 (`bakery_cinema.mp4`) for instant, reliable playback on GitHub Pages, mobile iOS/Android, and desktop
 * - Loops full film on Hero ('home'), and loops each page's dedicated scene segment on inside pages
 * - Layered with real-time Three.js 3D champagne-gold particles, flour mist, and floating wheat
 */
export const BackgroundCinema: React.FC<BackgroundCinemaProps> = ({
  activePage,
  reducedMotion,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const threeMountRef = useRef<HTMLDivElement>(null);
  const activePageRef = useRef<PageId>(activePage);
  const normalizedProgressRef = useRef<number>(0);

  useEffect(() => {
    activePageRef.current = activePage;
  }, [activePage]);

  // Hardware-accelerated HTML5 Video Playback & Scene-Range Looping
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const getRange = (): [number, number] => {
      if (activePage === 'home') return [0, 1];
      const meta = PAGES.find((p) => p.id === activePage) ?? PAGES[1];
      return meta.sceneRange;
    };

    const tryPlay = () => {
      if (reducedMotion) {
        video.pause();
        return;
      }
      video.muted = true;
      video.defaultMuted = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Will retry on first user interaction if restricted
        });
      }
    };

    const syncPageToVideo = () => {
      const duration =
        Number.isFinite(video.duration) && video.duration > 0
          ? video.duration
          : 10;
      const [minP, maxP] = getRange();
      const minTime = minP * duration;
      const maxTime = maxP * duration;

      if (reducedMotion) {
        video.currentTime = (minTime + maxTime) * 0.5;
        normalizedProgressRef.current = (minP + maxP) * 0.5;
        video.pause();
        return;
      }

      if (activePage !== 'home') {
        if (video.currentTime < minTime || video.currentTime >= maxTime) {
          video.currentTime = minTime;
        }
      }
      video.playbackRate = activePage === 'home' ? 0.85 : 0.72;
      tryPlay();
    };

    if (video.readyState >= 1) {
      syncPageToVideo();
    }
    video.addEventListener('loadedmetadata', syncPageToVideo);
    video.addEventListener('canplay', tryPlay);

    const onTimeUpdate = () => {
      const duration =
        Number.isFinite(video.duration) && video.duration > 0
          ? video.duration
          : 10;
      normalizedProgressRef.current = Math.max(
        0,
        Math.min(1, video.currentTime / duration)
      );

      if (activePage !== 'home' && !reducedMotion) {
        const [minP, maxP] = getRange();
        const minTime = minP * duration;
        const maxTime = maxP * duration;
        if (video.currentTime >= maxTime - 0.08 || video.currentTime < minTime - 0.25) {
          video.currentTime = minTime;
        }
      }
    };

    video.addEventListener('timeupdate', onTimeUpdate);

    const onFirstInteraction = () => {
      if (!reducedMotion && video.paused) {
        tryPlay();
      }
    };
    window.addEventListener('pointerdown', onFirstInteraction, { passive: true });
    window.addEventListener('touchstart', onFirstInteraction, { passive: true });

    return () => {
      video.removeEventListener('loadedmetadata', syncPageToVideo);
      video.removeEventListener('canplay', tryPlay);
      video.removeEventListener('timeupdate', onTimeUpdate);
      window.removeEventListener('pointerdown', onFirstInteraction);
      window.removeEventListener('touchstart', onFirstInteraction);
    };
  }, [activePage, reducedMotion]);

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
      const p = normalizedProgressRef.current;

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
      {/* Vite-bundled watermark-free H.264 cinema video + poster fallback */}
      <video
        ref={videoRef}
        src={bakeryCinemaVideo}
        poster={breadHeroPoster}
        autoPlay={!reducedMotion}
        muted
        loop
        playsInline
        preload="auto"
        className="w-full h-full object-cover block"
      />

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
