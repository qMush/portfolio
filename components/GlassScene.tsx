"use client";

import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";
import { heroProgress, subscribeScroll } from "@/lib/scroll";

const COBALT = "#5b8cff";
const BG = new THREE.Color("#07080d"); // фон страницы — его «видит» стекло
const { damp, smoothstep, lerp } = THREE.MathUtils;

/** Текстура мягкого свечения (радиальный градиент), рисуется один раз */
function makeGlow() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, "rgba(140,170,255,0.95)");
  g.addColorStop(0.35, "rgba(91,140,255,0.55)");
  g.addColorStop(1, "rgba(91,140,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

type Props = { mobile: boolean; reduced: boolean; section: RefObject<HTMLElement | null> };

/**
 * Стеклянный узел. Кадры рисуются только когда что-то меняется
 * (скролл, мышь, «влёт» при загрузке) — в покое видеокарта отдыхает.
 *
 * Сценарий скролла (p: 0 → 1):
 * 0–0.45 — узел выезжает в центр и разворачивается;
 * 0.45–1 — растёт, летит на зрителя и проходит сквозь камеру (на телефоне — просто растёт и крутится).
 */
function Knot({ mobile, reduced, section }: Props) {
  const mesh = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Group>(null);
  const invalidate = useThree((s) => s.invalidate);
  const geometry = useMemo(
    () => new THREE.TorusKnotGeometry(1, 0.34, mobile ? 140 : 220, mobile ? 20 : 32, 2, 3),
    [mobile],
  );
  const glow = useMemo(makeGlow, []);
  const pointer = useRef({ x: 0, y: 0 });
  const born = useRef<number | null>(null);

  // Перерисовка только по событиям
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
      invalidate();
    };
    if (!mobile && !reduced) window.addEventListener("pointermove", onMove, { passive: true });
    const off = subscribeScroll(() => invalidate());
    return () => {
      window.removeEventListener("pointermove", onMove);
      off();
    };
  }, [mobile, reduced, invalidate]);

  useFrame((state, delta) => {
    const m = mesh.current;
    if (!m) return;
    const dt = Math.min(delta, 1 / 30); // после паузы не «прыгаем»

    // «Влёт» при загрузке: 0 → 1 за 1,6 с
    if (born.current === null) born.current = state.clock.elapsedTime;
    const intro = reduced ? 1 : smoothstep(state.clock.elapsedTime - born.current, 0, 1.6);

    const p = reduced || !section.current ? 0 : heroProgress(section.current);
    const toCenter = smoothstep(p, 0, 0.45);
    const fly = mobile ? 0 : smoothstep(p, 0.45, 1);

    const baseX = mobile ? 0.1 : 1.75;
    const baseY = mobile ? 0.95 : 0.3;
    const baseS = mobile ? 0.42 : 0.68;

    const tx = lerp(baseX, 0, toCenter);
    const ty = lerp(baseY, mobile ? 0.35 : 0, toCenter);
    const tz = fly * 5.4; // камера на z=6: под конец узел проходит сквозь неё
    const ts = baseS * (0.35 + 0.65 * intro) * (1 + toCenter * (mobile ? 0.6 : 0.35));
    const ry = (1 - intro) * -2.4 + p * Math.PI * 2 + pointer.current.x * 0.5;
    const rx = 0.35 + p * 1.4 + pointer.current.y * 0.3;

    const k = 5;
    m.position.x = damp(m.position.x, tx, k, dt);
    m.position.y = damp(m.position.y, ty, k, dt);
    m.position.z = damp(m.position.z, tz, k, dt);
    m.scale.setScalar(damp(m.scale.x, ts, k, dt));
    m.rotation.y = damp(m.rotation.y, ry, k, dt);
    m.rotation.x = damp(m.rotation.x, rx, k, dt);

    if (halo.current) {
      halo.current.position.set(m.position.x, m.position.y, -2.5);
      halo.current.scale.setScalar((m.scale.x / 0.68) * (1 + m.position.z * 0.25));
    }

    // Пока объект не доехал до цели или идёт «влёт» — просим следующий кадр
    const moving =
      intro < 1 ||
      Math.abs(m.position.x - tx) > 0.001 ||
      Math.abs(m.position.y - ty) > 0.001 ||
      Math.abs(m.position.z - tz) > 0.001 ||
      Math.abs(m.scale.x - ts) > 0.001 ||
      Math.abs(m.rotation.y - ry) > 0.001 ||
      Math.abs(m.rotation.x - rx) > 0.001;
    if (moving) invalidate();
  });

  return (
    <>
      {/* Мягкое синее свечение позади — его и преломляет стекло */}
      <group ref={halo} position={[0, 0, -2.5]}>
        <mesh scale={6.5}>
          <planeGeometry />
          <meshBasicMaterial map={glow} transparent depthWrite={false} toneMapped={false} />
        </mesh>
      </group>

      <mesh ref={mesh} geometry={geometry} scale={0.2}>
        <MeshTransmissionMaterial
          background={BG}
          samples={mobile ? 2 : 4}
          resolution={mobile ? 256 : 512}
          thickness={1.1}
          roughness={0.04}
          ior={1.35}
          chromaticAberration={0.35}
          anisotropy={0.25}
          distortion={0.3}
          distortionScale={0.4}
          temporalDistortion={0}
          backside
          backsideThickness={0.4}
          color="#e4ebff"
          attenuationColor="#9db8ff"
          attenuationDistance={6}
        />
      </mesh>
    </>
  );
}

/** 3D-сцена первого экрана. Не рисует ничего, когда первый экран не виден или вкладка скрыта. */
export default function GlassScene({ mobile, reduced, section }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    io.observe(el);
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const active = onScreen && tabVisible;

  return (
    <div
      ref={wrap}
      aria-hidden="true"
      className={`absolute inset-0 transition-opacity duration-[1200ms] ${ready ? "opacity-100" : "opacity-0"}`}
    >
      <Canvas
        dpr={mobile ? [1, 1.25] : [1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 35 }}
        gl={{ antialias: !mobile, alpha: true, powerPreference: "high-performance" }}
        frameloop={active ? "demand" : "never"}
        onCreated={() => setReady(true)}
      >
        <Knot mobile={mobile} reduced={reduced} section={section} />
        <Environment resolution={128} frames={1} environmentIntensity={1.4}>
          <Lightformer intensity={3} position={[0, 4, -6]} scale={[12, 3, 1]} color="#ffffff" />
          <Lightformer intensity={4} position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} color={COBALT} />
          <Lightformer intensity={2} position={[5, -1, 1]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} color="#c9d6ff" />
          <Lightformer form="ring" intensity={3} position={[0, 0, 6]} scale={3} color={COBALT} />
        </Environment>
      </Canvas>
    </div>
  );
}
