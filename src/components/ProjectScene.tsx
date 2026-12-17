"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import {
  MathUtils,
  QuadraticBezierCurve3,
  TubeGeometry,
  Vector3,
  type Group,
  type Mesh,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { HEIGHT, spots, unitY } from "./projectSpots";

const FOV = 32;
const DISTANCE = HEIGHT / 2 / Math.tan(MathUtils.degToRad(FOV / 2));
const [FLOWDESK, EVITAL, MEDI, SUPPORT] = spots;

type Triple = [number, number, number];

function Box({
  size,
  at = [0, 0, 0],
  color,
  round = 0.06,
  glow = 0,
  turn = 0,
}: {
  size: Triple;
  at?: Triple;
  color: string;
  round?: number;
  glow?: number;
  turn?: number;
}) {
  const [w, h, d] = size;
  const shape = useMemo(
    () => new RoundedBoxGeometry(w, h, d, 4, Math.min(round, w / 2.01, h / 2.01, d / 2.01)),
    [w, h, d, round],
  );
  return (
    <mesh geometry={shape} position={at} rotation-z={turn}>
      <meshStandardMaterial
        color={color}
        roughness={0.35}
        metalness={0.1}
        emissive={color}
        emissiveIntensity={glow}
      />
    </mesh>
  );
}

/** A round badge with a tick. */
function Tick({ at, color }: { at: Triple; color: string }) {
  return (
    <group position={at}>
      <mesh rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[0.32, 0.32, 0.14, 40]} />
        <meshStandardMaterial
          color={color}
          roughness={0.3}
          emissive={color}
          emissiveIntensity={0.25}
        />
      </mesh>
      <Box
        size={[0.17, 0.07, 0.06]}
        at={[-0.09, -0.04, 0.09]}
        turn={-Math.PI / 4}
        color="#ffffff"
        glow={0.4}
      />
      <Box
        size={[0.31, 0.07, 0.06]}
        at={[0.06, 0.015, 0.09]}
        turn={Math.PI / 4}
        color="#ffffff"
        glow={0.4}
      />
    </group>
  );
}

const line = "#c3cadb";

/** FlowDesk: a request form that has been approved. */
function Request() {
  return (
    <>
      <Box size={[1.1, 1.36, 0.12]} color="#ffffff" round={0.06} />
      <Box size={[0.5, 0.11, 0.04]} at={[-0.16, 0.46, 0.07]} color={FLOWDESK.color} />
      {[0.2, 0, -0.2].map((y, i) => (
        <Box
          key={y}
          size={[i === 2 ? 0.45 : 0.8, 0.07, 0.04]}
          at={[i === 2 ? -0.175 : 0, y, 0.07]}
          color={line}
        />
      ))}
      <Tick at={[0.42, -0.5, 0.16]} color={FLOWDESK.color} />
    </>
  );
}

/** EvitalRx: a digital health card with a medical cross. */
function HealthCard() {
  return (
    <>
      <Box size={[1.6, 1.06, 0.12]} color="#ffffff" round={0.06} />
      <Box size={[1.6, 0.28, 0.13]} at={[0, 0.39, 0.01]} color={EVITAL.color} round={0.06} />
      <mesh position={[-0.46, 0, 0.1]}>
        <sphereGeometry args={[0.13, 24, 24]} />
        <meshStandardMaterial color={EVITAL.color} />
      </mesh>
      <Box size={[0.42, 0.2, 0.1]} at={[-0.46, -0.26, 0.08]} color={EVITAL.color} round={0.05} />
      <Box size={[0.66, 0.08, 0.04]} at={[0.22, 0.02, 0.07]} color={line} />
      <Box size={[0.46, 0.08, 0.04]} at={[0.12, -0.18, 0.07]} color={line} />
      <group position={[0.68, -0.46, 0.2]}>
        <Box size={[0.2, 0.58, 0.18]} color={EVITAL.light} glow={0.3} round={0.05} />
        <Box size={[0.58, 0.2, 0.18]} color={EVITAL.light} glow={0.3} round={0.05} />
      </group>
    </>
  );
}

/** MediAssist: an answer in a chat bubble, with its source page attached. */
function Answer() {
  return (
    <>
      <Box size={[1.6, 1, 0.24]} color={MEDI.color} round={0.12} glow={0.12} />
      <mesh position={[-0.52, -0.56, 0]} rotation-z={Math.PI * 0.94}>
        <coneGeometry args={[0.17, 0.36, 4]} />
        <meshStandardMaterial color={MEDI.color} emissive={MEDI.color} emissiveIntensity={0.12} />
      </mesh>
      {[0.24, 0.02, -0.2].map((y, i) => (
        <Box
          key={y}
          size={[i === 2 ? 0.5 : 1.1, 0.09, 0.05]}
          at={[i === 2 ? -0.35 : -0.05, y, 0.13]}
          color="#ffffff"
          glow={0.3}
        />
      ))}
      <group position={[0.68, -0.36, 0.24]} rotation-z={-0.1}>
        <Box size={[0.5, 0.64, 0.07]} color="#ffffff" round={0.035} />
        <Box size={[0.3, 0.06, 0.03]} at={[0, 0.16, 0.04]} color={MEDI.light} />
        <Box size={[0.3, 0.06, 0.03]} at={[0, 0.02, 0.04]} color={line} />
        <Box size={[0.3, 0.06, 0.03]} at={[0, -0.12, 0.04]} color={line} />
      </group>
    </>
  );
}

/** AI Support Desk: a helpdesk headset, with the tick of the person who approves each reply. */
function Headset() {
  const { color, light } = SUPPORT;
  return (
    <group position-y={0.1} scale={0.92}>
      <mesh position-y={0.02}>
        <torusGeometry args={[0.56, 0.065, 16, 48, Math.PI]} />
        <meshStandardMaterial color="#ffffff" roughness={0.35} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.56, -0.14, 0]}>
          <Box size={[0.27, 0.54, 0.36]} color={color} round={0.12} glow={0.15} />
          <Box size={[0.12, 0.4, 0.28]} at={[side * -0.16, 0, 0]} color={light} round={0.06} />
        </group>
      ))}
      <mesh position={[-0.12, -0.36, 0.06]} rotation-z={Math.PI}>
        <torusGeometry args={[0.44, 0.035, 12, 32, Math.PI / 2]} />
        <meshStandardMaterial color="#ffffff" roughness={0.35} />
      </mesh>
      <Box
        size={[0.26, 0.15, 0.15]}
        at={[-0.06, -0.8, 0.06]}
        color={light}
        round={0.07}
        glow={0.2}
      />
      <Tick at={[0.5, -0.46, 0.3]} color={color} />
    </group>
  );
}

const pictures = [Request, HealthCard, Answer, Headset];

/** The backend: one server unit per project, each with its project's light. */
function Server() {
  const lights = useRef<(Mesh | null)[]>([]);
  useFrame(({ clock }) => {
    lights.current.forEach((l, i) =>
      l?.scale.setScalar(1 + Math.sin(clock.elapsedTime * 2.4 + i * 2) * 0.22),
    );
  });
  return (
    <>
      {spots.map((s, i) => (
        <group key={s.line} position-y={unitY(i)}>
          <Box size={[1.5, 0.36, 1]} color="#7183b5" round={0.07} />
          <Box size={[1.36, 0.23, 0.04]} at={[0, 0, 0.5]} color="#1b2747" round={0.02} />
          <mesh
            ref={(el) => {
              lights.current[i] = el;
            }}
            position={[-0.52, 0, 0.54]}
          >
            <sphereGeometry args={[0.055, 16, 16]} />
            <meshBasicMaterial color={s.light} />
          </mesh>
          <Box size={[0.62, 0.05, 0.03]} at={[0.24, 0, 0.53]} color="#8fa0cc" />
        </group>
      ))}
    </>
  );
}

/** The path between the server and a project, with requests going out and answers coming back. */
function Link({ spot, n, light }: { spot: (typeof spots)[number]; n: number; light: boolean }) {
  const dots = useRef<(Mesh | null)[]>([]);
  const { curve, tube } = useMemo(() => {
    const x = spot.at[0];
    // The headset is open in the middle, so its line stops at the headband.
    const y = spot === SUPPORT ? spot.at[1] + 0.62 : spot.at[1];
    const curve = new QuadraticBezierCurve3(
      new Vector3(0, 0, 0),
      x ? new Vector3(x, 0, -0.15) : new Vector3(0, y / 2, -0.1),
      new Vector3(x, y, -0.15),
    );
    return { curve, tube: new TubeGeometry(curve, 40, 0.022, 8) };
  }, [spot]);
  useFrame(({ clock }) => {
    dots.current.forEach((dot, i) => {
      const t = (clock.elapsedTime * 0.32 + i * 0.5 + n * 0.3) % 2;
      if (dot) curve.getPoint(t < 1 ? t : 2 - t, dot.position);
    });
  });
  return (
    <>
      <mesh geometry={tube}>
        <meshBasicMaterial color={light ? spot.color : spot.light} transparent opacity={0.55} />
      </mesh>
      {[0, 1, 2, 3].map((i) => (
        <mesh
          key={i}
          ref={(el) => {
            dots.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshBasicMaterial color={light ? spot.color : "#ffffff"} />
        </mesh>
      ))}
    </>
  );
}

function Model({ still, light }: { still: boolean; light: boolean }) {
  const all = useRef<Group>(null);
  const items = useRef<(Group | null)[]>([]);
  const time = useRef(0);

  useFrame(({ pointer }, delta) => {
    // Own clock: the shared one restarts whenever the scene pauses off screen.
    time.current += Math.min(delta, 0.05);
    const now = time.current;
    items.current.forEach((item, i) => {
      if (!item) return;
      // Projects grow into place one after another, then float gently.
      const p = still ? 1 : MathUtils.clamp((now - 0.15 - i * 0.22) / 0.8, 0.001, 1);
      item.scale.setScalar(1 - Math.pow(1 - p, 3));
      if (still) return;
      item.position.y = spots[i].at[1] + Math.sin(now * 1.1 + i * 2) * 0.07;
      item.rotation.y = Math.sin(now * 0.7 + i * 1.6) * 0.32;
    });
    if (all.current && !still) {
      const ease = 1 - Math.exp(-4 * delta);
      all.current.rotation.y = MathUtils.lerp(all.current.rotation.y, pointer.x * 0.28, ease);
      all.current.rotation.x = MathUtils.lerp(all.current.rotation.x, -pointer.y * 0.16, ease);
    }
  });

  return (
    <group ref={all}>
      <group rotation={[0.28, -0.42, 0]}>
        <Server />
      </group>
      {spots.map((s, i) => {
        const Picture = pictures[i];
        return (
          <group key={s.line}>
            <Link spot={s} n={i} light={light} />
            <group
              ref={(el) => {
                items.current[i] = el;
              }}
              position={[s.at[0], s.at[1], 0.1]}
              rotation={[0.08, -0.25, 0]}
            >
              <Picture />
            </group>
          </group>
        );
      })}
    </group>
  );
}

export default function ProjectScene({
  running,
  still,
  light,
}: {
  running: boolean;
  still: boolean;
  light: boolean;
}) {
  return (
    <Canvas
      flat
      camera={{ position: [0, 0, DISTANCE], fov: FOV }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      frameloop={still ? "demand" : running ? "always" : "never"}
      // Lets touch scrolling pass through the picture.
      style={{ touchAction: "pan-y" }}
    >
      <ambientLight intensity={1.5} />
      <directionalLight position={[3, 6, 8]} intensity={2.2} />
      <pointLight position={[-5, 1, 4]} intensity={30} color="#4f94ff" />
      <pointLight position={[5, -2, 4]} intensity={30} color="#ef5b62" />
      <Model still={still} light={light} />
    </Canvas>
  );
}
