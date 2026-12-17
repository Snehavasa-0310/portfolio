"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";
import { Component, useEffect, useRef, useState } from "react";
import { useTheme } from "@/lib/theme";
import { HEIGHT, spots, unitY, WIDTH } from "./projectSpots";

const ProjectScene = dynamic(() => import("./ProjectScene"), {
  ssr: false,
  loading: () => <Flat />,
});

const place = ([x, y]: readonly [number, number]) => ({
  left: `${50 + (x / WIDTH) * 100}%`,
  top: `${50 - (y / HEIGHT) * 100}%`,
});

function hasWebGL() {
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
}

/** If the 3D scene fails, the flat drawing takes its place. */
class Quiet extends Component<{ children: React.ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <Flat /> : this.props.children;
  }
}

/** 3D picture of the main projects. Loads after the page, and rests while out of view. */
export function ProjectModel({ className = "" }: { className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const still = useReducedMotion() ?? false;
  const [mode, setMode] = useState<"flat" | "3d">("flat");
  const [running, setRunning] = useState(true);
  const theme = useTheme();

  useEffect(() => {
    if (!box.current) return;
    const watcher = new IntersectionObserver(([entry]) => {
      setRunning(entry.isIntersecting);
      if (entry.isIntersecting && hasWebGL()) setMode("3d");
    });
    watcher.observe(box.current);
    return () => watcher.disconnect();
  }, []);

  return (
    <div
      ref={box}
      className={`relative ${className}`}
      style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}
    >
      <div aria-hidden className="absolute inset-0">
        {mode === "flat" ? (
          <Flat />
        ) : (
          <Quiet>
            <ProjectScene running={running} still={still} light={theme === "light"} />
          </Quiet>
        )}
      </div>
      <p
        className="pointer-events-none absolute -translate-x-1/2 text-center whitespace-nowrap text-[0.8125rem] leading-tight text-muted sm:text-sm"
        style={place([0, -1.12])}
      >
        The backend
        <br />I build
      </p>
      {spots.map((s) => (
        <a
          key={s.line}
          href={s.href}
          data-project={s.line}
          style={place(s.label)}
          // The ::after area makes the 3D object beside the text clickable too.
          className={`group absolute -translate-x-1/2 text-center leading-tight whitespace-nowrap after:absolute after:inset-x-0 after:h-28 ${
            s.side === "above" ? "-translate-y-full after:top-full" : "after:bottom-full"
          }`}
        >
          <span className="block font-heading text-lg font-bold underline-offset-4 group-hover:underline sm:text-xl text-(--accent-text)">
            {s.name}
          </span>
          <span className="text-xs sm:text-sm">{s.text}</span>
        </a>
      ))}
    </div>
  );
}

/** Simple drawing for before the 3D loads, and for browsers without it. */
function Flat() {
  return (
    <svg viewBox={`${-WIDTH / 2} ${-HEIGHT / 2} ${WIDTH} ${HEIGHT}`} className="size-full">
      {spots.map((s) => (
        <g key={s.line} data-project={s.line}>
          <path
            d={`M0 0Q${s.at[0]} 0 ${s.at[0]} ${-s.at[1]}`}
            fill="none"
            stroke="var(--accent-mid)"
            strokeOpacity={0.55}
            strokeWidth={0.045}
          />
          <rect
            x={s.at[0] - 0.7}
            y={-s.at[1] - 0.5}
            width={1.4}
            height={1}
            rx={0.14}
            fill={s.color}
          />
        </g>
      ))}
      {spots.map((s, i) => (
        <g key={s.line} transform={`translate(0 ${-unitY(i)})`}>
          <rect x={-0.75} y={-0.18} width={1.5} height={0.36} rx={0.07} fill="#7183b5" />
          <circle cx={-0.52} r={0.06} fill={s.light} />
        </g>
      ))}
    </svg>
  );
}
