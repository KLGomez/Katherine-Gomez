'use client';

import { useEffect, useRef, useState } from 'react';
import type * as ThreeTypes from 'three';

export function TiloStage() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState(false);
  const [greeting, setGreeting] = useState('');
  const sayHiTriggerRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    const mount = mountRef.current;
    if (!host || !mount) return;

    let disposed = false;
    let raf = 0;
    let cleanup = () => {};

    const init = async () => {
      try {
        const THREE = await import('three');
        const [{ RoundedBoxGeometry }, { RoomEnvironment }] = await Promise.all([
          import('three/examples/jsm/geometries/RoundedBoxGeometry.js'),
          import('three/examples/jsm/environments/RoomEnvironment.js'),
        ]);

        if (disposed) return;

        let renderer: ThreeTypes.WebGLRenderer;
        try {
          renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          });
        } catch {
          return;
        }

        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
        let paused = reduced.matches;
        let visible = true;
        let last = 0;
        let elapsed = 0;
        let sayHi = 0;

        const pointer = new THREE.Vector2(0, 0);
        const smooth = new THREE.Vector2(0, 0);

        renderer.setPixelRatio(
          Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.25 : 1.75),
        );
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 0.76;
        renderer.setClearColor(0x000000, 0);

        mount.innerHTML = '';
        mount.append(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
        camera.position.set(0, 0.15, 7.8);
        camera.lookAt(0, 0, 0);

        const group = new THREE.Group();
        scene.add(group);

        const geometries = new Set<ThreeTypes.BufferGeometry>();
        const materials = new Set<ThreeTypes.Material>();
        const textures = new Set<ThreeTypes.Texture>();

        const geo = <T extends ThreeTypes.BufferGeometry>(g: T): T => {
          geometries.add(g);
          return g;
        };
        const mat = <T extends ThreeTypes.Material>(m: T): T => {
          materials.add(m);
          return m;
        };

        const mesh = (
          g: ThreeTypes.BufferGeometry,
          m: ThreeTypes.Material,
          parent: ThreeTypes.Object3D = group,
          pos: [number, number, number] = [0, 0, 0],
        ) => {
          const n = new THREE.Mesh(geo(g), m);
          n.position.set(...pos);
          parent.add(n);
          return n;
        };

        const pmrem = new THREE.PMREMGenerator(renderer);
        const room = new RoomEnvironment();
        const envTarget = pmrem.fromScene(room, 0.025);
        scene.environment = envTarget.texture;
        room.dispose();
        scene.environmentIntensity = 0.7;

        scene.add(new THREE.HemisphereLight(0xffffff, 0x434137, 0.75));
        const key = new THREE.DirectionalLight(0xffebd5, 2.3);
        key.position.set(-3, 5, 5);
        scene.add(key);
        const fill = new THREE.DirectionalLight(0xd4ecff, 1.3);
        fill.position.set(4, 1, 2);
        scene.add(fill);
        const rim = new THREE.DirectionalLight(0xffffff, 3);
        rim.position.set(0, 3, -3);
        scene.add(rim);

        const ceramic = mat(
          new THREE.MeshPhysicalMaterial({
            color: 0xe9e3c7,
            roughness: 0.27,
            metalness: 0.16,
            clearcoat: 1,
            clearcoatRoughness: 0.25,
          }),
        );
        const copper = mat(
          new THREE.MeshStandardMaterial({
            color: 0xb4532e,
            roughness: 0.3,
            metalness: 0.7,
          }),
        );
        const dark = mat(
          new THREE.MeshPhysicalMaterial({
            color: 0x101b1a,
            roughness: 0.16,
            metalness: 0.35,
            clearcoat: 1,
          }),
        );
        const trim = mat(
          new THREE.MeshStandardMaterial({
            color: 0x777867,
            roughness: 0.25,
            metalness: 1,
          }),
        );
        const glow = mat(new THREE.MeshBasicMaterial({ color: 0xe4ffb3 }));

        const head = new THREE.Group();
        head.position.y = 0.43;
        group.add(head);

        mesh(new RoundedBoxGeometry(2.15, 1.76, 1.5, 5, 0.47), ceramic, head);
        mesh(new RoundedBoxGeometry(1.83, 1.16, 0.28, 5, 0.3), trim, head, [0, -0.04, 0.69]);
        mesh(new RoundedBoxGeometry(1.73, 1.06, 0.35, 5, 0.3), dark, head, [0, -0.04, 0.77]);

        const eyes: ThreeTypes.Mesh[] = [];
        for (const x of [-0.43, 0.43]) {
          const eye = mesh(new THREE.CapsuleGeometry(0.09, 0.18, 6, 14), glow, head, [
            x,
            0.03,
            0.967,
          ]);
          eyes.push(eye);
          const ear = mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.15, 40), copper, head, [
            Math.sign(x) * 1.15,
            0,
            0,
          ]);
          ear.rotation.z = Math.PI / 2;
          const cap = mesh(new THREE.CylinderGeometry(0.255, 0.255, 0.17, 40), ceramic, head, [
            Math.sign(x) * 1.23,
            0,
            0,
          ]);
          cap.rotation.z = Math.PI / 2;
        }

        const antenna = mesh(new THREE.CapsuleGeometry(0.018, 0.23, 3, 8), copper, head, [
          0.15,
          0.98,
          0,
        ]);
        antenna.rotation.z = -0.2;
        mesh(new THREE.SphereGeometry(0.07, 20, 12), glow, head, [0.18, 1.13, 0]);
        mesh(new THREE.CylinderGeometry(0.33, 0.38, 0.38, 36), trim, group, [0, -0.57, 0]);
        mesh(new RoundedBoxGeometry(1.53, 1.2, 0.97, 5, 0.4), ceramic, group, [0, -1.2, 0]);
        mesh(new THREE.CircleGeometry(0.16, 32), copper, group, [0, -1.05, 0.49]);
        mesh(new THREE.CircleGeometry(0.075, 24), dark, group, [0, -1.05, 0.494]);

        for (const s of [-1, 1]) {
          const arm = mesh(new THREE.CapsuleGeometry(0.2, 0.52, 6, 24), ceramic, group, [
            s * 0.99,
            -1.13,
            0,
          ]);
          arm.rotation.z = s * 0.3;
          mesh(new THREE.SphereGeometry(0.19, 24, 16), copper, group, [s * 1.1, -1.5, 0]);
        }

        group.rotation.y = -0.14;
        group.rotation.z = -0.035;
        group.position.y = 0.25;

        const shadowCanvas = document.createElement('canvas');
        shadowCanvas.width = 128;
        shadowCanvas.height = 128;
        const ctx = shadowCanvas.getContext('2d');
        if (ctx) {
          const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
          gradient.addColorStop(0, 'rgba(54,49,26,.22)');
          gradient.addColorStop(1, 'rgba(54,49,26,0)');
          ctx.fillStyle = gradient;
          ctx.fillRect(0, 0, 128, 128);
        }
        const st = new THREE.CanvasTexture(shadowCanvas);
        textures.add(st);
        const sm = mat(
          new THREE.MeshBasicMaterial({ map: st, transparent: true, depthWrite: false }),
        );
        const shadow = mesh(new THREE.PlaneGeometry(4, 1), sm, scene, [0, -2.03, -0.5]);
        shadow.rotation.x = -0.2;

        const render = (now = performance.now()) => {
          raf = 0;
          if (disposed || !visible || document.hidden) return;
          const rawDt = (now - (last || now)) / 1000;
          const dt = Math.min(rawDt, 0.05);
          last = now;
          if (!paused) elapsed += dt;

          const damping = 1 - Math.exp(-dt * 6);
          if (!paused) {
            smooth.lerp(pointer, damping);
            head.rotation.y = smooth.x * 0.4;
            head.rotation.x = -smooth.y * 0.23;
            head.rotation.z = Math.sin(elapsed * 0.7) * 0.025;
            group.position.y = 0.25 + Math.sin(elapsed * 1.35) * 0.055;

            const blink = Math.pow(Math.max(0, Math.cos(elapsed * 1.25)), 50);
            for (let i = 0; i < eyes.length; i++) {
              const eyeMesh = eyes[i];
              if (!eyeMesh) continue;
              eyeMesh.scale.y = 1 - blink * 0.91;
              eyeMesh.position.x = (i ? 0.43 : -0.43) + smooth.x * 0.035;
            }
            if (sayHi > 0) {
              sayHi = Math.max(0, sayHi - dt);
              head.rotation.z += Math.sin(sayHi * 9) * 0.09;
            }
          }

          renderer.render(scene, camera);
          setWebglReady(true);

          if (!paused) {
            raf = window.requestAnimationFrame(render);
          }
        };

        const wake = () => {
          if (!raf && !disposed) {
            last = performance.now();
            raf = window.requestAnimationFrame(render);
          }
        };

        const resize = () => {
          const r = host.getBoundingClientRect();
          if (!r.width || !r.height) return;
          renderer.setSize(r.width, r.height);
          camera.aspect = r.width / r.height;
          camera.updateProjectionMatrix();
          wake();
        };

        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(host);

        const onMove = (e: PointerEvent) => {
          const r = host.getBoundingClientRect();
          pointer.set(
            THREE.MathUtils.clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1),
            THREE.MathUtils.clamp(1 - ((e.clientY - r.top) / r.height) * 2, -1, 1),
          );
          wake();
        };
        const onLeave = () => {
          pointer.set(0, 0);
          wake();
        };
        const onKey = (e: KeyboardEvent) => {
          if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home'].includes(e.key)) {
            e.preventDefault();
            if (e.key === 'Home') {
              pointer.set(0, 0);
            } else {
              pointer.x = THREE.MathUtils.clamp(
                pointer.x + (e.key === 'ArrowLeft' ? -0.2 : e.key === 'ArrowRight' ? 0.2 : 0),
                -1,
                1,
              );
              pointer.y = THREE.MathUtils.clamp(
                pointer.y + (e.key === 'ArrowUp' ? 0.2 : e.key === 'ArrowDown' ? -0.2 : 0),
                -1,
                1,
              );
            }
            wake();
          }
        };

        const onPreference = () => {
          paused = reduced.matches;
          wake();
        };
        const onVisibility = () => {
          if (document.hidden) {
            window.cancelAnimationFrame(raf);
            raf = 0;
          } else {
            wake();
          }
        };
        const observer = new IntersectionObserver(
          (entries) => {
            const entry = entries[0];
            visible = Boolean(entry?.isIntersecting);
            if (visible) wake();
            else {
              window.cancelAnimationFrame(raf);
              raf = 0;
            }
          },
          { threshold: 0.01 },
        );
        observer.observe(host);

        const onContextLost = (e: Event) => {
          e.preventDefault();
          window.cancelAnimationFrame(raf);
          raf = 0;
          setWebglReady(false);
          disposed = true;
        };

        host.addEventListener('pointermove', onMove);
        host.addEventListener('pointerdown', onMove);
        host.addEventListener('pointerleave', onLeave);
        host.addEventListener('keydown', onKey);
        reduced.addEventListener('change', onPreference);
        document.addEventListener('visibilitychange', onVisibility);
        renderer.domElement.addEventListener('webglcontextlost', onContextLost);

        sayHiTriggerRef.current = () => {
          sayHi = 2;
          if (paused) head.rotation.z = 0.12;
          wake();
        };

        resize();
        wake();

        cleanup = () => {
          disposed = true;
          window.cancelAnimationFrame(raf);
          resizeObserver.disconnect();
          observer.disconnect();
          host.removeEventListener('pointermove', onMove);
          host.removeEventListener('pointerdown', onMove);
          host.removeEventListener('pointerleave', onLeave);
          host.removeEventListener('keydown', onKey);
          reduced.removeEventListener('change', onPreference);
          document.removeEventListener('visibilitychange', onVisibility);
          renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
          geometries.forEach((g) => g.dispose());
          materials.forEach((m) => m.dispose());
          textures.forEach((t) => t.dispose());
          envTarget.dispose();
          pmrem.dispose();
          renderer.dispose();
        };
      } catch {
        // Mantiene la ilustración SVG estática si Three.js falla
      }
    };

    void init();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  const handleSayHi = () => {
    setGreeting('Hola. Ya tienes toda mi atención.');
    sayHiTriggerRef.current?.();
  };

  return (
    <div className="w-full min-w-0">
      <div
        ref={hostRef}
        tabIndex={0}
        role="region"
        aria-label="Escena interactiva 3D de Tilo. Usa el cursor o las flechas del teclado para mover la mirada y la tecla Inicio para centrar."
        className="relative grid h-[360px] w-full cursor-grab touch-pan-y place-items-center rounded-[28px] active:cursor-grabbing sm:h-[440px] lg:h-[clamp(480px,62svh,640px)]"
      >
        <div
          ref={mountRef}
          className="absolute inset-0 h-full w-full [&_canvas]:block [&_canvas]:h-full [&_canvas]:w-full [&_canvas]:saturate-[1.28] [&_canvas]:contrast-[1.045]"
        />

        <svg
          className={`relative z-[1] h-auto w-[min(86%,380px)] pointer-events-none transition-opacity duration-300 ${
            webglReady ? 'hidden' : 'block'
          }`}
          viewBox="0 0 440 440"
          width="440"
          height="440"
          role="img"
          aria-label="Ilustración estática de Tilo en cerámica crema y cobre"
        >
          <defs>
            <radialGradient id="tiloShadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#36311a" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#36311a" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="tiloCeramic" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f7f5ea" />
              <stop offset="100%" stopColor="#ded8ba" />
            </linearGradient>
            <linearGradient id="tiloCopper" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#cd5a33" />
              <stop offset="100%" stopColor="#9e3918" />
            </linearGradient>
          </defs>
          <ellipse cx="220" cy="364" rx="112" ry="20" fill="url(#tiloShadow)" />
          <line
            x1="234"
            y1="88"
            x2="244"
            y2="54"
            stroke="url(#tiloCopper)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="246" cy="48" r="9" fill="#dfee97" stroke="#171918" strokeWidth="2" />
          <rect x="197" y="218" width="46" height="32" rx="10" fill="#777867" />
          <rect
            x="130"
            y="280"
            width="26"
            height="58"
            rx="13"
            fill="url(#tiloCeramic)"
            transform="rotate(14 143 309)"
          />
          <circle cx="133" cy="339" r="15" fill="url(#tiloCopper)" />
          <rect
            x="284"
            y="280"
            width="26"
            height="58"
            rx="13"
            fill="url(#tiloCeramic)"
            transform="rotate(-14 297 309)"
          />
          <circle cx="307" cy="339" r="15" fill="url(#tiloCopper)" />
          <rect
            x="158"
            y="240"
            width="124"
            height="94"
            rx="34"
            fill="url(#tiloCeramic)"
            stroke="#171918"
            strokeOpacity="0.12"
            strokeWidth="2"
          />
          <circle cx="220" cy="283" r="15" fill="url(#tiloCopper)" />
          <circle cx="220" cy="283" r="7" fill="#101b1a" />
          <circle cx="116" cy="158" r="24" fill="url(#tiloCopper)" />
          <circle cx="112" cy="158" r="16" fill="url(#tiloCeramic)" />
          <circle cx="324" cy="158" r="24" fill="url(#tiloCopper)" />
          <circle cx="328" cy="158" r="16" fill="url(#tiloCeramic)" />
          <rect
            x="122"
            y="88"
            width="196"
            height="142"
            rx="44"
            fill="url(#tiloCeramic)"
            stroke="#171918"
            strokeOpacity="0.12"
            strokeWidth="2"
          />
          <rect x="142" y="114" width="156" height="94" rx="28" fill="#777867" />
          <rect x="148" y="119" width="144" height="84" rx="24" fill="#101b1a" />
          <rect x="180" y="148" width="16" height="28" rx="8" fill="#dfee97" />
          <rect x="244" y="148" width="16" height="28" rx="8" fill="#dfee97" />
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-1">
        <button
          type="button"
          onClick={handleSayHi}
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-line-strong bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-btn-bg hover:bg-btn-bg hover:text-btn-ink cursor-pointer"
        >
          Saludar a Tilo
        </button>
        <p
          role="status"
          aria-live="polite"
          className="min-h-[1.5em] text-sm font-medium text-copper-ink"
        >
          {greeting}
        </p>
      </div>
    </div>
  );
}
